from geoalchemy2 import Geometry
from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.core.database import Base


class AdministrativeArea(Base):
    """Administrative boundary (city, kecamatan, kelurahan)."""

    __tablename__ = "administrative_areas"

    id = Column(Integer, primary_key=True, index=True)
    parent_id = Column(Integer, ForeignKey("administrative_areas.id"), nullable=True)
    area_code = Column(String(50), nullable=False, unique=True, index=True)
    area_name = Column(String(150), nullable=False)
    area_level = Column(String(50), nullable=False)  # kota, kecamatan, kelurahan
    geom = Column(Geometry(geometry_type="MULTIPOLYGON", srid=4326), nullable=True)

    parent = relationship("AdministrativeArea", remote_side=[id], backref="children")
    population_stats = relationship("PopulationStatistic", back_populates="area")
    priority_results = relationship("PriorityResult", back_populates="area")


class PopulationStatistic(Base):
    """Official population statistics per administrative area."""

    __tablename__ = "population_statistics"

    id = Column(Integer, primary_key=True, index=True)
    area_id = Column(Integer, ForeignKey("administrative_areas.id"), nullable=False, index=True)
    population = Column(Integer, nullable=False)
    year = Column(Integer, nullable=False, index=True)
    source_id = Column(Integer, ForeignKey("data_sources.id"), nullable=False)

    area = relationship("AdministrativeArea", back_populates="population_stats")
    source = relationship("DataSource", back_populates="population_stats")


class PopulationGrid(Base):
    """Metadata for gridded population raster datasets (e.g., WorldPop)."""

    __tablename__ = "population_grids"

    id = Column(Integer, primary_key=True, index=True)
    dataset_name = Column(String(150), nullable=False)
    dataset_year = Column(Integer, nullable=False)
    resolution = Column(String(50), nullable=False)
    file_reference = Column(String(255), nullable=False)
    source_id = Column(Integer, ForeignKey("data_sources.id"), nullable=False)
    license = Column(String(150), nullable=True)

    source = relationship("DataSource", back_populates="population_grids")
