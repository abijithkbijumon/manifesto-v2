from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class CategoryRead(BaseModel):
    id: str
    name: str
    description: Optional[str]

    model_config = {"from_attributes": True}


class PromiseCreate(BaseModel):
    id: str
    title: str
    description: Optional[str]
    categoryId: str
    status: Optional[str] = "pending"
    progress: Optional[int] = 0
    featured: Optional[bool] = False
    priority: Optional[str] = "medium"


class PromiseRead(BaseModel):
    id: str
    title: str
    description: Optional[str]
    categoryId: str
    status: Optional[str]
    progress: Optional[int]
    featured: Optional[bool]
    priority: Optional[str]

    model_config = {"from_attributes": True}


class PromiseUpdate(BaseModel):
    status: Optional[str] = None
    progress: Optional[int] = None
    featured: Optional[bool] = None
    priority: Optional[str] = None
