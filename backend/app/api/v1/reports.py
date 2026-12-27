import csv
import io
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from sqlalchemy import desc
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import require_roles
from app.models.analysis import AnalysisRun, PriorityResult
from app.models.system import DataSyncLog, User
from app.services.waqi_sync import sync_waqi_solo_manahan

router = APIRouter(tags=["Admin & Reports"])


@router.post("/admin/sync/waqi")
def trigger_waqi_sync(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("administrator")),
):
    """Trigger live air quality sync from WAQI Solo Manahan station (Admin only)."""
    ok, message, stats = sync_waqi_solo_manahan(db)
    if not ok:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=message,
        )
    return {"status": "success", "message": message, "stats": stats}


@router.get("/admin/sync-logs")
def list_sync_logs(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("administrator")),
):
    """Return data synchronization audit logs (Administrator only)."""
    logs = db.query(DataSyncLog).order_by(desc(DataSyncLog.started_at)).limit(50).all()
    return {
        "items": [
            {
                "id": log.id,
                "source_name": log.source.name if log.source else None,
                "started_at": log.started_at,
                "completed_at": log.completed_at,
                "records_fetched": log.records_fetched,
                "records_inserted": log.records_inserted,
                "records_rejected": log.records_rejected,
                "status": log.status,
                "error_message": log.error_message,
            }
            for log in logs
        ]
    }


@router.get("/reports/export/csv")
def export_priority_csv(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("analyst", "administrator")),
):
    """Export latest monitoring priority analysis results as CSV."""
    run = db.query(AnalysisRun).order_by(desc(AnalysisRun.started_at)).first()
    results = (
        db.query(PriorityResult)
        .filter(PriorityResult.analysis_run_id == run.id)
        .order_by(desc(PriorityResult.total_score))
        .all()
        if run
        else []
    )

    buffer = io.StringIO()
    writer = csv.writer(buffer)
    writer.writerow(
        [
            "Kecamatan",
            "Skor Kepadatan",
            "Skor Jarak",
            "Skor Kesenjangan",
            "Skor Total",
            "Prioritas",
            "Keterangan",
        ]
    )
    for r in results:
        writer.writerow(
            [
                r.area.area_name if r.area else "-",
                r.density_score,
                r.distance_score,
                r.coverage_gap_score,
                r.total_score,
                r.priority_level,
                r.explanation,
            ]
        )

    buffer.seek(0)
    return StreamingResponse(
        iter([buffer.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=atmoscope_priority_report.csv"},
    )


@router.get("/reports/export/pdf")
def export_priority_pdf(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("analyst", "administrator")),
):
    """Generate and download a PDF environmental monitoring priority report."""
    run = db.query(AnalysisRun).order_by(desc(AnalysisRun.started_at)).first()
    results = (
        db.query(PriorityResult)
        .filter(PriorityResult.analysis_run_id == run.id)
        .order_by(desc(PriorityResult.total_score))
        .all()
        if run
        else []
    )

    pdf_buffer = io.BytesIO()
    c = canvas.Canvas(pdf_buffer, pagesize=A4)
    width, height = A4

    y = height - 50
    c.setFont("Helvetica-Bold", 16)
    c.drawString(50, y, "Atmoscope - Laporan Analisis Prioritas Pemantauan Udara")
    y -= 22
    c.setFont("Helvetica", 10)
    c.drawString(50, y, f"Wilayah: Kota Surakarta | Dibuat: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}")
    y -= 25
    c.line(50, y, width - 50, y)
    y -= 24

    c.setFont("Helvetica-Bold", 11)
    c.drawString(50, y, "Hasil Rekomendasi Prioritas Kecamatan:")
    y -= 20

    c.setFont("Helvetica", 10)
    for idx, r in enumerate(results, start=1):
        area_name = r.area.area_name if r.area else "-"
        c.drawString(
            50,
            y,
            f"{idx}. {area_name} | Skor: {r.total_score:.2f} | Prioritas: {r.priority_level.upper()}",
        )
        y -= 14
        c.drawString(65, y, r.explanation[:95])
        y -= 20
        if y < 80:
            c.showPage()
            y = height - 50
            c.setFont("Helvetica", 10)

    y -= 10
    c.setFont("Helvetica-Oblique", 9)
    c.drawString(
        50,
        max(y, 50),
        "Catatan: Rekomendasi ini merupakan bahan pertimbangan awal dan memerlukan survei lapangan.",
    )
    c.save()

    pdf_buffer.seek(0)
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=atmoscope_environmental_report.pdf"},
    )
