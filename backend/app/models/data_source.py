from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text
from sqlalchemy.orm import relationship

from app.core.database import Base


class DataSource(Base):
    """External or official data source registry."""

    __tablename__ = "data_sources"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False, unique=True)
    provider = Column(String(150), nullable=False)
    source_type = Column(String(50), nullable=False)  # api, dataset, report
    endpoint = Column(Text, nullable=True)
    license = Column(String(150), nullable=True)
    attribution = Column(Text, nullable=True)
    update_frequency = Column(String(50), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)

    stations = relationship("MonitoringStation", back_populates="source")
    population_stats = relationship("PopulationStatistic", back_populates="source")
    population_grids = relationship("PopulationGrid", back_populates="source")
    sync_logs = relationship("DataSyncLog", back_populates="source")
