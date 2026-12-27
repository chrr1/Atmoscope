from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    email: str
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: str
    role: str

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class AnalysisRunRequest(BaseModel):
    w1_density: float = Field(default=0.40, ge=0.0, le=1.0)
    w2_distance: float = Field(default=0.35, ge=0.0, le=1.0)
    w3_gap: float = Field(default=0.25, ge=0.0, le=1.0)
    radius_km: float = Field(default=2.0, gt=0.1, le=20.0)


class PriorityItemOut(BaseModel):
    area_id: int
    area_code: str
    area_name: str
    population: Optional[int] = None
    density_score: float
    distance_score: float
    coverage_gap_score: float
    total_score: float
    priority_level: str
    explanation: str


class AnalysisRunOut(BaseModel):
    id: int
    analysis_type: str
    algorithm: str
    parameters: Optional[Dict[str, Any]] = None
    started_at: datetime
    completed_at: Optional[datetime] = None
    status: str
    result_summary: Optional[Dict[str, Any]] = None
    results: List[PriorityItemOut] = []
