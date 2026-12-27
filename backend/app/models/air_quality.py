from datetime import datetime, timezone
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.core.database import Base


class Pollutant(Base):
    """Pollutant reference catalog (e.g., PM2.5, PM10, SO2)."""

    __tablename__ = "pollutants"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(20), nullable=False, unique=True, index=True)
    name = Column(String(100), nullable=False)
    default_unit = Column(String(30), nullable=False)
    description = Column(Text, nullable=True)

    measurements = relationship("AirMeasurement", back_populates="pollutant")


class AirMeasurement(Base):
    """Validated air quality measurement records."""

    __tablename__ = "air_measurements"

    id = Column(Integer, primary_key=True, index=True)
    station_id = Column(Integer, ForeignKey("monitoring_stations.id"), nullable=False, index=True)
    pollutant_id = Column(Integer, ForeignKey("pollutants.id"), nullable=False, index=True)
    measured_value = Column(Float, nullable=False)
    unit = Column(String(30), nullable=False)
    measured_at = Column(DateTime(timezone=True), nullable=False, index=True)
    fetched_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)
    measurement_method = Column(String(100), nullable=False)
    data_quality_status = Column(String(50), default="valid", nullable=False)
    source_record_id = Column(String(150), nullable=True, index=True)

    station = relationship("MonitoringStation", back_populates="measurements")
    pollutant = relationship("Pollutant", back_populates="measurements")
