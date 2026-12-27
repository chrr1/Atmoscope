"""Service for syncing live air quality readings from WAQI / AQICN API."""

from datetime import datetime, timezone
from typing import Dict, Tuple

import httpx
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.air_quality import AirMeasurement, Pollutant
from app.models.data_source import DataSource
from app.models.monitoring_station import MonitoringStation
from app.models.system import DataSyncLog

WAQI_FEED_URL = "https://api.waqi.info/feed/A416908/"

IAQI_TO_POLLUTANT_CODE: Dict[str, str] = {
    "pm25": "PM25",
    "pm10": "PM10",
    "no2": "NO2",
    "so2": "SO2",
    "co": "CO",
    "o3": "O3",
}


def sync_waqi_solo_manahan(db: Session) -> Tuple[bool, str, Dict[str, int]]:
    """Fetch latest reading from WAQI Solo Manahan station and persist to DB."""
    started_at = datetime.now(timezone.utc)
    source = db.query(DataSource).filter(DataSource.name == "WAQI / AQICN").first()
    station = (
        db.query(MonitoringStation)
        .filter(MonitoringStation.station_code == "WAQI-A416908")
        .first()
    )

    if not source or not station:
        return False, "Data source atau stasiun WAQI-A416908 belum di-seed.", {
            "fetched": 0,
            "inserted": 0,
            "rejected": 0,
        }

    token = settings.WAQI_API_TOKEN.strip()
    if not token:
        log = DataSyncLog(
            source_id=source.id,
            started_at=started_at,
            completed_at=datetime.now(timezone.utc),
            records_fetched=0,
            records_inserted=0,
            records_rejected=0,
            status="failed",
            error_message="WAQI_API_TOKEN belum dikonfigurasi di backend/.env",
        )
        db.add(log)
        db.commit()
        return (
            False,
            "WAQI_API_TOKEN belum diisi di backend/.env. Dapatkan token gratis di aqicn.org/data-platform/token.",
            {"fetched": 0, "inserted": 0, "rejected": 0},
        )

    try:
        with httpx.Client(timeout=15.0) as client:
            resp = client.get(WAQI_FEED_URL, params={"token": token})
            resp.raise_for_status()
            payload = resp.json()

        if payload.get("status") != "ok":
            raise ValueError(f"WAQI API status: {payload.get('data', 'unknown error')}")

        data = payload.get("data", {})
        iaqi = data.get("iaqi", {})
        time_info = data.get("time", {})
        iso_str = time_info.get("iso")

        if iso_str:
            measured_at = datetime.fromisoformat(iso_str)
            if measured_at.tzinfo is None:
                measured_at = measured_at.replace(tzinfo=timezone.utc)
        else:
            measured_at = datetime.now(timezone.utc)

        fetched = 0
        inserted = 0
        rejected = 0
        now = datetime.now(timezone.utc)

        for iaqi_key, pol_code in IAQI_TO_POLLUTANT_CODE.items():
            entry = iaqi.get(iaqi_key)
            if not isinstance(entry, dict) or "v" not in entry:
                continue

            fetched += 1
            try:
                val = float(entry["v"])
            except (TypeError, ValueError):
                rejected += 1
                continue

            pollutant = db.query(Pollutant).filter(Pollutant.code == pol_code).first()
            if not pollutant:
                rejected += 1
                continue

            record_id = f"waqi-A416908-{pol_code}-{measured_at.isoformat()}"
            exists = (
                db.query(AirMeasurement)
                .filter(
                    AirMeasurement.station_id == station.id,
                    AirMeasurement.source_record_id == record_id,
                )
                .first()
            )
            if exists:
                continue

            db.add(
                AirMeasurement(
                    station_id=station.id,
                    pollutant_id=pollutant.id,
                    measured_value=val,
                    unit="IAQI",
                    measured_at=measured_at,
                    fetched_at=now,
                    measurement_method="WAQI_IAQI",
                    data_quality_status="valid",
                    source_record_id=record_id,
                )
            )
            inserted += 1

        log = DataSyncLog(
            source_id=source.id,
            started_at=started_at,
            completed_at=datetime.now(timezone.utc),
            records_fetched=fetched,
            records_inserted=inserted,
            records_rejected=rejected,
            status="success",
            error_message=None,
        )
        db.add(log)
        db.commit()

        return (
            True,
            f"Sinkronisasi WAQI selesai: {fetched} parameter diambil, {inserted} data baru disimpan.",
            {"fetched": fetched, "inserted": inserted, "rejected": rejected},
        )
    except Exception as exc:
        db.rollback()
        log = DataSyncLog(
            source_id=source.id,
            started_at=started_at,
            completed_at=datetime.now(timezone.utc),
            records_fetched=0,
            records_inserted=0,
            records_rejected=0,
            status="failed",
            error_message=str(exc),
        )
        db.add(log)
        db.commit()
        return False, f"Gagal sinkronisasi WAQI: {exc}", {
            "fetched": 0,
            "inserted": 0,
            "rejected": 0,
        }


if __name__ == "__main__":
    from app.core.database import SessionLocal

    session = SessionLocal()
    try:
        ok, msg, stats = sync_waqi_solo_manahan(session)
        print(f"ok={ok} | {msg} | {stats}")
        if not ok:
            raise SystemExit(1)
    finally:
        session.close()
