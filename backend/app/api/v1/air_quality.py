from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy import desc
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.air_quality import AirMeasurement, Pollutant
from app.models.analysis import AnalysisRun, PriorityResult
from app.models.data_source import DataSource
from app.models.monitoring_station import MonitoringStation

router = APIRouter(tags=["Air Quality & Monitoring"])


@router.get("/dashboard/summary")
def get_dashboard_summary(db: Session = Depends(get_db)):
    """Return summary metrics for the main intelligence dashboard."""
    total_stations = db.query(MonitoringStation).filter(MonitoringStation.is_active.is_(True)).count()
    total_sources = db.query(DataSource).filter(DataSource.is_active.is_(True)).count()

    pm25 = db.query(Pollutant).filter(Pollutant.code == "PM25").first()
    pm10 = db.query(Pollutant).filter(Pollutant.code == "PM10").first()

    latest_pm25 = (
        db.query(AirMeasurement)
        .filter(AirMeasurement.pollutant_id == pm25.id)
        .order_by(desc(AirMeasurement.measured_at))
        .first()
        if pm25
        else None
    )
    latest_pm10 = (
        db.query(AirMeasurement)
        .filter(AirMeasurement.pollutant_id == pm10.id)
        .order_by(desc(AirMeasurement.measured_at))
        .first()
        if pm10
        else None
    )

    latest_run = db.query(AnalysisRun).order_by(desc(AnalysisRun.started_at)).first()
    high_priority_count = (
        db.query(PriorityResult)
        .filter(
            PriorityResult.analysis_run_id == latest_run.id,
            PriorityResult.priority_level == "tinggi",
        )
        .count()
        if latest_run
        else 0
    )

    last_updated = latest_pm25.measured_at if latest_pm25 else None
    is_stale = False
    if last_updated:
        is_stale = (datetime.now(timezone.utc) - last_updated) > timedelta(hours=24)

    return {
        "city": "Kota Surakarta",
        "active_stations": total_stations,
        "active_sources": total_sources,
        "high_priority_areas": high_priority_count,
        "latest_pm25": {
            "value": latest_pm25.measured_value,
            "unit": latest_pm25.unit,
            "measured_at": latest_pm25.measured_at,
            "method": latest_pm25.measurement_method,
        }
        if latest_pm25
        else None,
        "latest_pm10": {
            "value": latest_pm10.measured_value,
            "unit": latest_pm10.unit,
            "measured_at": latest_pm10.measured_at,
            "method": latest_pm10.measurement_method,
        }
        if latest_pm10
        else None,
        "data_status": "stale" if is_stale else "available",
        "last_updated": last_updated,
    }


@router.get("/stations")
def list_stations(
    station_type: Optional[str] = Query(default=None),
    source_id: Optional[int] = Query(default=None),
    db: Session = Depends(get_db),
):
    """List monitoring stations with their latest measurement and source metadata."""
    query = db.query(MonitoringStation)
    if station_type:
        query = query.filter(MonitoringStation.station_type == station_type)
    if source_id:
        query = query.filter(MonitoringStation.source_id == source_id)

    stations = query.all()
    items = []
    for st in stations:
        latest = (
            db.query(AirMeasurement)
            .filter(AirMeasurement.station_id == st.id)
            .order_by(desc(AirMeasurement.measured_at))
            .first()
        )
        items.append(
            {
                "id": st.id,
                "station_code": st.station_code,
                "station_name": st.station_name,
                "station_type": st.station_type,
                "latitude": st.latitude,
                "longitude": st.longitude,
                "location": st.location,
                "is_active": st.is_active,
                "source": {
                    "id": st.source.id,
                    "name": st.source.name,
                    "provider": st.source.provider,
                }
                if st.source
                else None,
                "latest_measurement": {
                    "pollutant": latest.pollutant.code if latest.pollutant else None,
                    "value": latest.measured_value,
                    "unit": latest.unit,
                    "measured_at": latest.measured_at,
                    "method": latest.measurement_method,
                }
                if latest
                else None,
            }
        )
    return {"items": items, "total": len(items)}


@router.get("/measurements/trends")
def get_measurement_trends(
    pollutant_code: str = Query(default="PM25"),
    station_id: Optional[int] = Query(default=None),
    days: int = Query(default=30, ge=1, le=365),
    db: Session = Depends(get_db),
):
    """Return historical pollutant measurements for trend charts."""
    pollutant = db.query(Pollutant).filter(Pollutant.code == pollutant_code).first()
    if not pollutant:
        return {"pollutant": pollutant_code, "items": []}

    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    query = (
        db.query(AirMeasurement)
        .filter(
            AirMeasurement.pollutant_id == pollutant.id,
            AirMeasurement.measured_at >= cutoff,
        )
        .order_by(AirMeasurement.measured_at.asc())
    )
    if station_id:
        query = query.filter(AirMeasurement.station_id == station_id)

    rows = query.all()
    return {
        "pollutant": {
            "code": pollutant.code,
            "name": pollutant.name,
            "unit": pollutant.default_unit,
        },
        "items": [
            {
                "id": m.id,
                "station_id": m.station_id,
                "station_name": m.station.station_name if m.station else None,
                "value": m.measured_value,
                "unit": m.unit,
                "measured_at": m.measured_at,
                "method": m.measurement_method,
                "quality_status": m.data_quality_status,
            }
            for m in rows
        ],
    }


@router.get("/sources")
def list_data_sources(db: Session = Depends(get_db)):
    """List registered data sources and attribution metadata."""
    sources = db.query(DataSource).order_by(DataSource.id.asc()).all()
    return {
        "items": [
            {
                "id": s.id,
                "name": s.name,
                "provider": s.provider,
                "source_type": s.source_type,
                "license": s.license,
                "attribution": s.attribution,
                "update_frequency": s.update_frequency,
                "is_active": s.is_active,
            }
            for s in sources
        ]
    }
