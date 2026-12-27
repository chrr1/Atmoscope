from datetime import datetime, timezone
from geoalchemy2 import Geometry
from sqlalchemy import Boolean, Column, DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.core.database import Base


class MonitoringStation(Base):
    """Air quality monitoring station or sampling point."""

    __tablename__ = "monitoring_stations"

    id = Column(Integer, primary_key=True, index=True)
    source_id = Column(Integer, ForeignKey("data_sources.id"), nullable=False, index=True)
    station_code = Column(String(100), nullable=False, unique=True, index=True)
    station_name = Column(String(200), nullable=False)
    station_type = Column(String(50), nullable=False)  # AQMS, passive_sampler, open_station
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    location = Column(String(200), nullable=True)
    geom = Column(Geometry(geometry_type="POINT", srid=4326), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)

    source = relationship("DataSource", back_populates="stations")
    measurements = relationship("AirMeasurement", back_populates="station")
