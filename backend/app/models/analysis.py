from datetime import datetime, timezone
from sqlalchemy import JSON, Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.core.database import Base


class AnalysisRun(Base):
    """Execution metadata for monitoring gap and priority scoring runs."""

    __tablename__ = "analysis_runs"

    id = Column(Integer, primary_key=True, index=True)
    analysis_type = Column(String(100), nullable=False)
    algorithm = Column(String(100), nullable=False)
    parameters = Column(JSON, nullable=True)
    started_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    status = Column(String(50), default="completed", nullable=False)
    result_summary = Column(JSON, nullable=True)

    priority_results = relationship("PriorityResult", back_populates="analysis_run")


class PriorityResult(Base):
    """Weighted scoring recommendation output per administrative area."""

    __tablename__ = "priority_results"

    id = Column(Integer, primary_key=True, index=True)
    analysis_run_id = Column(Integer, ForeignKey("analysis_runs.id"), nullable=False, index=True)
    area_id = Column(Integer, ForeignKey("administrative_areas.id"), nullable=False, index=True)
    density_score = Column(Float, nullable=False)
    distance_score = Column(Float, nullable=False)
    coverage_gap_score = Column(Float, nullable=False)
    total_score = Column(Float, nullable=False)
    priority_level = Column(String(30), nullable=False)  # tinggi, sedang, rendah
    explanation = Column(Text, nullable=False)

    analysis_run = relationship("AnalysisRun", back_populates="priority_results")
    area = relationship("AdministrativeArea", back_populates="priority_results")
