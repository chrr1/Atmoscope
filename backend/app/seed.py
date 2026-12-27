"""Idempotent database initialization and seed script for Atmoscope."""

from datetime import datetime, timedelta, timezone
from sqlalchemy import text

from app.core.database import Base, SessionLocal, engine
from app.core.security import hash_password
from app.models import (
    AdministrativeArea,
    AirMeasurement,
    AnalysisRun,
    DataSource,
    DataSyncLog,
    MonitoringStation,
    Pollutant,
    PopulationGrid,
    PopulationStatistic,
    PriorityResult,
    Report,
    User,
)


def init_db() -> None:
    """Ensure PostGIS extension is available and create all tables."""
    with engine.begin() as conn:
        has_postgis = conn.execute(
            text("SELECT 1 FROM pg_extension WHERE extname = 'postgis';")
        ).scalar()
        if not has_postgis:
            try:
                conn.execute(text("CREATE EXTENSION IF NOT EXISTS postgis WITH SCHEMA extensions;"))
            except Exception:
                conn.execute(text("CREATE EXTENSION IF NOT EXISTS postgis;"))
    Base.metadata.create_all(bind=engine)


def seed_data() -> None:
    """Populate initial Surakarta data, sample measurements, and jury demo accounts."""
    init_db()
    db = SessionLocal()
    try:
        if db.query(User).first() is not None:
            print("Database already seeded. Skipping duplicate seed.")
            return

        now = datetime.now(timezone.utc)

        # 1. Users (including Jury Demo Accounts)
        users = [
            User(
                name="Juri Analyst (Demo)",
                email="analyst@atmoscope.id",
                password_hash=hash_password("Analyst123!"),
                role="analyst",
            ),
            User(
                name="Juri Administrator (Demo)",
                email="admin@atmoscope.id",
                password_hash=hash_password("Admin123!"),
                role="administrator",
            ),
        ]
        db.add_all(users)
        db.flush()

        # 2. Data Sources
        waqi = DataSource(
            name="WAQI / AQICN",
            provider="World Air Quality Index Project",
            source_type="api",
            endpoint="https://api.waqi.info/feed/A416908/",
            license="WAQI Terms of Service",
            attribution="Data courtesy of World Air Quality Index (waqi.info)",
            update_frequency="hourly",
            is_active=True,
        )
        dlh = DataSource(
            name="DLH Kota Surakarta",
            provider="Dinas Lingkungan Hidup Kota Surakarta",
            source_type="report",
            endpoint=None,
            license="Public Government Data",
            attribution="Dinas Lingkungan Hidup Kota Surakarta (AQMS & Passive Sampler)",
            update_frequency="monthly",
            is_active=True,
        )
        bps = DataSource(
            name="BPS Kota Surakarta",
            provider="Badan Pusat Statistik Kota Surakarta",
            source_type="dataset",
            endpoint="https://surakartakota.bps.go.id",
            license="Open Government Data",
            attribution="BPS Kota Surakarta — Statistik Kependudukan",
            update_frequency="yearly",
            is_active=True,
        )
        worldpop = DataSource(
            name="WorldPop Indonesia",
            provider="WorldPop / University of Southampton",
            source_type="dataset",
            endpoint="https://hub.worldpop.org/",
            license="CC BY 4.0",
            attribution="WorldPop (www.worldpop.org)",
            update_frequency="yearly",
            is_active=True,
        )
        big = DataSource(
            name="BIG Batas Administrasi",
            provider="Badan Informasi Geospasial",
            source_type="dataset",
            endpoint="https://tanahair.indonesia.go.id",
            license="Open Geospatial Data",
            attribution="Badan Informasi Geospasial (BIG)",
            update_frequency="yearly",
            is_active=True,
        )
        db.add_all([waqi, dlh, bps, worldpop, big])
        db.flush()

        # 3. Pollutants
        pm25 = Pollutant(code="PM25", name="PM2.5", default_unit="ug/m3", description="Partikulat halus <= 2.5 mikrometer")
        pm10 = Pollutant(code="PM10", name="PM10", default_unit="ug/m3", description="Partikulat kasar <= 10 mikrometer")
        no2 = Pollutant(code="NO2", name="Nitrogen Dioksida", default_unit="ug/m3", description="Gas polutan emisi transportasi dan industri")
        so2 = Pollutant(code="SO2", name="Sulfur Dioksida", default_unit="ug/m3", description="Gas polutan pembakaran bahan bakar fosil")
        co = Pollutant(code="CO", name="Karbon Monoksida", default_unit="mg/m3", description="Gas hasil pembakaran tidak sempurna")
        o3 = Pollutant(code="O3", name="Ozon Permukaan", default_unit="ug/m3", description="Ozon troposferik")
        db.add_all([pm25, pm10, no2, so2, co, o3])
        db.flush()

        # 4. Administrative Areas (Kota Surakarta + 5 Kecamatan)
        surakarta = AdministrativeArea(
            area_code="3372",
            area_name="Kota Surakarta",
            area_level="kota",
            geom="SRID=4326;MULTIPOLYGON(((110.770 -7.595, 110.865 -7.595, 110.865 -7.525, 110.770 -7.525, 110.770 -7.595)))",
        )
        db.add(surakarta)
        db.flush()

        kecamatan_specs = [
            ("337201", "Laweyan", 89500, "SRID=4326;MULTIPOLYGON(((110.770 -7.580, 110.815 -7.580, 110.815 -7.550, 110.770 -7.550, 110.770 -7.580)))"),
            ("337202", "Serengan", 48200, "SRID=4326;MULTIPOLYGON(((110.805 -7.595, 110.830 -7.595, 110.830 -7.572, 110.805 -7.572, 110.805 -7.595)))"),
            ("337203", "Pasar Kliwon", 78900, "SRID=4326;MULTIPOLYGON(((110.822 -7.595, 110.855 -7.595, 110.855 -7.568, 110.822 -7.568, 110.822 -7.595)))"),
            ("337204", "Jebres", 142100, "SRID=4326;MULTIPOLYGON(((110.830 -7.572, 110.865 -7.572, 110.865 -7.535, 110.830 -7.535, 110.830 -7.572)))"),
            ("337205", "Banjarsari", 168300, "SRID=4326;MULTIPOLYGON(((110.785 -7.555, 110.840 -7.555, 110.840 -7.525, 110.785 -7.525, 110.785 -7.555)))"),
        ]

        areas_by_code = {}
        for code, name, pop, wkt in kecamatan_specs:
            area = AdministrativeArea(
                parent_id=surakarta.id,
                area_code=code,
                area_name=name,
                area_level="kecamatan",
                geom=wkt,
            )
            db.add(area)
            db.flush()
            areas_by_code[code] = area
            db.add(
                PopulationStatistic(
                    area_id=area.id,
                    population=pop,
                    year=2024,
                    source_id=bps.id,
                )
            )

        # 5. Monitoring Stations
        st_manahan = MonitoringStation(
            source_id=waqi.id,
            station_code="WAQI-A416908",
            station_name="Stasiun Solo Manahan",
            station_type="open_station",
            latitude=-7.5561,
            longitude=110.8069,
            location="Kecamatan Banjarsari, Surakarta",
            geom="SRID=4326;POINT(110.8069 -7.5561)",
            is_active=True,
        )
        st_gladag = MonitoringStation(
            source_id=dlh.id,
            station_code="DLH-AQMS-01",
            station_name="AQMS Gladag Surakarta",
            station_type="AQMS",
            latitude=-7.5705,
            longitude=110.8292,
            location="Kecamatan Pasar Kliwon, Surakarta",
            geom="SRID=4326;POINT(110.8292 -7.5705)",
            is_active=True,
        )
        st_jurug = MonitoringStation(
            source_id=dlh.id,
            station_code="DLH-PS-02",
            station_name="Passive Sampler Koridor Jebres",
            station_type="passive_sampler",
            latitude=-7.5608,
            longitude=110.8542,
            location="Kecamatan Jebres, Surakarta",
            geom="SRID=4326;POINT(110.8542 -7.5608)",
            is_active=True,
        )
        db.add_all([st_manahan, st_gladag, st_jurug])
        db.flush()

        # 6. Sample Air Measurements (7 days trend)
        measurements = []
        pm25_values_manahan = [22.4, 24.1, 27.8, 25.3, 29.0, 26.2, 23.8]
        pm25_values_gladag = [26.5, 28.9, 31.2, 30.4, 33.1, 29.7, 27.4]
        for day_offset, (v1, v2) in enumerate(zip(pm25_values_manahan, pm25_values_gladag)):
            ts = now - timedelta(days=(6 - day_offset))
            measurements.append(
                AirMeasurement(
                    station_id=st_manahan.id,
                    pollutant_id=pm25.id,
                    measured_value=v1,
                    unit="ug/m3",
                    measured_at=ts,
                    fetched_at=now,
                    measurement_method="optical_sensor",
                    data_quality_status="valid",
                    source_record_id=f"waqi-{day_offset}",
                )
            )
            measurements.append(
                AirMeasurement(
                    station_id=st_gladag.id,
                    pollutant_id=pm25.id,
                    measured_value=v2,
                    unit="ug/m3",
                    measured_at=ts,
                    fetched_at=now,
                    measurement_method="AQMS",
                    data_quality_status="valid",
                    source_record_id=f"dlh-aqms-{day_offset}",
                )
            )
            measurements.append(
                AirMeasurement(
                    station_id=st_gladag.id,
                    pollutant_id=pm10.id,
                    measured_value=round(v2 * 1.45, 1),
                    unit="ug/m3",
                    measured_at=ts,
                    fetched_at=now,
                    measurement_method="AQMS",
                    data_quality_status="valid",
                    source_record_id=f"dlh-pm10-{day_offset}",
                )
            )

        measurements.append(
            AirMeasurement(
                station_id=st_jurug.id,
                pollutant_id=no2.id,
                measured_value=18.6,
                unit="ug/m3",
                measured_at=now - timedelta(days=3),
                fetched_at=now,
                measurement_method="passive_sampler",
                data_quality_status="valid",
                source_record_id="dlh-ps-no2-latest",
            )
        )
        db.add_all(measurements)

        # 7. Population Grid Metadata
        db.add(
            PopulationGrid(
                dataset_name="WorldPop Indonesia Constrained 100m",
                dataset_year=2023,
                resolution="100m",
                file_reference="worldpop_idn_2023_surakarta_100m.tif",
                source_id=worldpop.id,
                license="CC BY 4.0",
            )
        )

        # 8. Analysis Run & Priority Results
        run = AnalysisRun(
            analysis_type="monitoring_gap_and_priority",
            algorithm="weighted_scoring_v1",
            parameters={"w1_density": 0.4, "w2_distance": 0.35, "w3_gap": 0.25, "radius_km": 2.0},
            started_at=now - timedelta(minutes=2),
            completed_at=now,
            status="completed",
            result_summary={"areas_evaluated": 5, "high_priority_count": 2},
        )
        db.add(run)
        db.flush()

        priority_specs = [
            ("337201", 0.72, 0.85, 0.90, 0.81, "tinggi", "Kepadatan penduduk tinggi dan belum memiliki stasiun pemantauan aktif di dalam wilayah Laweyan."),
            ("337202", 0.68, 0.78, 0.84, 0.76, "tinggi", "Wilayah padat di selatan kota dengan jarak relatif jauh dari stasiun AQMS maupun WAQI terdekat."),
            ("337205", 0.95, 0.35, 0.45, 0.61, "sedang", "Populasi terbesar di Surakarta; sudah memiliki Stasiun Manahan namun cakupan utara masih terbatas."),
            ("337204", 0.82, 0.45, 0.50, 0.61, "sedang", "Memiliki passive sampler di koridor Jebres, namun belum memiliki pengukuran real-time kontinu."),
            ("337203", 0.64, 0.25, 0.30, 0.42, "rendah", "Sudah terwakili langsung oleh AQMS Gladag dengan jarak jangkauan relatif dekat."),
        ]
        for code, d_s, r_s, g_s, tot, lvl, exp in priority_specs:
            db.add(
                PriorityResult(
                    analysis_run_id=run.id,
                    area_id=areas_by_code[code].id,
                    density_score=d_s,
                    distance_score=r_s,
                    coverage_gap_score=g_s,
                    total_score=tot,
                    priority_level=lvl,
                    explanation=exp,
                )
            )

        # 9. Data Sync Logs & Sample Report
        db.add(
            DataSyncLog(
                source_id=waqi.id,
                started_at=now - timedelta(minutes=5),
                completed_at=now,
                records_fetched=7,
                records_inserted=7,
                records_rejected=0,
                status="success",
                error_message=None,
            )
        )
        db.add(
            Report(
                user_id=users[0].id,
                report_type="pdf",
                file_path="reports/surakarta_air_quality_baseline.pdf",
            )
        )

        db.commit()
        print("Seed completed: 12 tables populated with Surakarta baseline data and jury demo accounts.")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_data()
