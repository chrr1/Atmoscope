import json
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import desc, func
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import require_roles
from app.models.analysis import AnalysisRun, PriorityResult
from app.models.geography import AdministrativeArea, PopulationStatistic
from app.models.monitoring_station import MonitoringStation
from app.models.system import User
from app.schemas.api import AnalysisRunRequest

router = APIRouter(tags=["Geography & Gap Analysis"])


@router.get("/areas")
def list_administrative_areas(db: Session = Depends(get_db)):
    """Return Surakarta kecamatan areas with population statistics and GeoJSON geometry."""
    rows = (
        db.query(
            AdministrativeArea,
            func.ST_AsGeoJSON(AdministrativeArea.geom).label("geojson"),
        )
        .filter(AdministrativeArea.area_level == "kecamatan")
        .order_by(AdministrativeArea.area_code.asc())
        .all()
    )

    items = []
    for area, geojson_str in rows:
        pop = (
            db.query(PopulationStatistic)
            .filter(PopulationStatistic.area_id == area.id)
            .order_by(desc(PopulationStatistic.year))
            .first()
        )
        items.append(
            {
                "id": area.id,
                "area_code": area.area_code,
                "area_name": area.area_name,
                "area_level": area.area_level,
                "population": pop.population if pop else None,
                "population_year": pop.year if pop else None,
                "geometry": json.loads(geojson_str) if geojson_str else None,
            }
        )
    return {"items": items, "total": len(items)}


@router.get("/analysis/latest")
def get_latest_analysis(db: Session = Depends(get_db)):
    """Return the latest monitoring gap and priority scoring results."""
    run = db.query(AnalysisRun).order_by(desc(AnalysisRun.started_at)).first()
    if not run:
        return {"run": None, "results": []}

    results = (
        db.query(PriorityResult)
        .filter(PriorityResult.analysis_run_id == run.id)
        .order_by(desc(PriorityResult.total_score))
        .all()
    )

    formatted = []
    for r in results:
        pop = (
            db.query(PopulationStatistic)
            .filter(PopulationStatistic.area_id == r.area_id)
            .order_by(desc(PopulationStatistic.year))
            .first()
        )
        formatted.append(
            {
                "area_id": r.area_id,
                "area_code": r.area.area_code if r.area else None,
                "area_name": r.area.area_name if r.area else None,
                "population": pop.population if pop else None,
                "density_score": r.density_score,
                "distance_score": r.distance_score,
                "coverage_gap_score": r.coverage_gap_score,
                "total_score": r.total_score,
                "priority_level": r.priority_level,
                "explanation": r.explanation,
            }
        )

    return {
        "run": {
            "id": run.id,
            "analysis_type": run.analysis_type,
            "algorithm": run.algorithm,
            "parameters": run.parameters,
            "started_at": run.started_at,
            "completed_at": run.completed_at,
            "status": run.status,
            "result_summary": run.result_summary,
        },
        "results": formatted,
    }


@router.post("/analysis/run", status_code=status.HTTP_201_CREATED)
def run_priority_analysis(
    payload: AnalysisRunRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles("analyst", "administrator")),
):
    """Run PostGIS distance & weighted scoring priority analysis across Surakarta kecamatan."""
    weight_sum = payload.w1_density + payload.w2_distance + payload.w3_gap
    if abs(weight_sum - 1.0) > 0.01:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Jumlah bobot (w1 + w2 + w3) harus sama dengan 1.0",
        )

    areas = (
        db.query(AdministrativeArea)
        .filter(AdministrativeArea.area_level == "kecamatan")
        .all()
    )
    stations = (
        db.query(MonitoringStation)
        .filter(MonitoringStation.is_active.is_(True))
        .all()
    )
    if not areas or not stations:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Data wilayah atau stasiun pemantauan belum tersedia",
        )

    metrics = []
    for area in areas:
        pop_row = (
            db.query(PopulationStatistic)
            .filter(PopulationStatistic.area_id == area.id)
            .order_by(desc(PopulationStatistic.year))
            .first()
        )
        population = pop_row.population if pop_row else 0

        # Minimum distance (meters) from area centroid to nearest active station via PostGIS
        min_dist_m = (
            db.query(
                func.min(
                    func.ST_Distance(
                        func.ST_Centroid(area.geom),
                        MonitoringStation.geom,
                        True,
                    )
                )
            )
            .filter(MonitoringStation.is_active.is_(True))
            .scalar()
        ) or 5000.0

        stations_within_area = (
            db.query(MonitoringStation)
            .filter(
                MonitoringStation.is_active.is_(True),
                func.ST_Contains(area.geom, MonitoringStation.geom),
            )
            .count()
        )

        metrics.append(
            {
                "area": area,
                "population": population,
                "min_dist_km": round(float(min_dist_m) / 1000.0, 2),
                "stations_inside": stations_within_area,
            }
        )

    max_pop = max((m["population"] for m in metrics), default=1) or 1
    max_dist = max((m["min_dist_km"] for m in metrics), default=1.0) or 1.0

    now = datetime.now(timezone.utc)
    run = AnalysisRun(
        analysis_type="monitoring_gap_and_priority",
        algorithm="postgis_weighted_scoring_v1",
        parameters=payload.model_dump(),
        started_at=now,
        completed_at=now,
        status="completed",
        result_summary={},
    )
    db.add(run)
    db.flush()

    high_count = 0
    for m in metrics:
        d_score = round(m["population"] / max_pop, 3)
        r_score = round(m["min_dist_km"] / max_dist, 3)
        g_score = 0.90 if m["stations_inside"] == 0 else 0.35
        total = round(
            payload.w1_density * d_score
            + payload.w2_distance * r_score
            + payload.w3_gap * g_score,
            3,
        )

        if total >= 0.70:
            level = "tinggi"
            high_count += 1
        elif total >= 0.50:
            level = "sedang"
        else:
            level = "rendah"

        explanation = (
            f"Penduduk {m['population']:,} jiwa, jarak stasiun terdekat {m['min_dist_km']} km, "
            f"jumlah stasiun di dalam wilayah: {m['stations_inside']}."
        )

        db.add(
            PriorityResult(
                analysis_run_id=run.id,
                area_id=m["area"].id,
                density_score=d_score,
                distance_score=r_score,
                coverage_gap_score=g_score,
                total_score=total,
                priority_level=level,
                explanation=explanation,
            )
        )

    run.result_summary = {
        "areas_evaluated": len(metrics),
        "high_priority_count": high_count,
        "triggered_by": current_user.email,
    }
    db.commit()

    return get_latest_analysis(db=db)
