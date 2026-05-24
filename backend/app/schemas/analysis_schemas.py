from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List


class AnalysisRead(BaseModel):
    id: int
    promise_id: str
    progress_score: Optional[float]
    status: Optional[str]
    confidence_score: Optional[float]
    summary: Optional[str]
    reasoning: Optional[str]
    analyzed_at: Optional[datetime]

    model_config = {"from_attributes": True}


class AnalysisCreate(BaseModel):
    promise_id: str
    progress_score: float
    status: str
    confidence_score: float
    summary: str
    reasoning: str
