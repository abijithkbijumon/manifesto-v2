from sqlalchemy import (
    Column,
    String,
    Integer,
    Text,
    ForeignKey,
    DateTime,
    Float,
    Boolean,
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime


Base = declarative_base()


class Category(Base):
    """Aligned with Supabase schema: categories table with TEXT id."""
    __tablename__ = "categories"
    id = Column(String(128), primary_key=True)
    name = Column(String(200), nullable=False)
    description = Column(Text)

    promises = relationship("Promise", back_populates="category")


class Promise(Base):
    """Aligned with Supabase schema: promises table with TEXT id and categoryId FK."""
    __tablename__ = "promises"
    id = Column(String(128), primary_key=True)
    title = Column(String(512), nullable=False)
    description = Column(Text)
    categoryId = Column(String(128), ForeignKey("categories.id"))
    status = Column(String(64), default="pending")
    progress = Column(Integer, default=0)
    featured = Column(Boolean, default=False)
    priority = Column(String(64), default="medium")

    category = relationship("Category", back_populates="promises")
    evidences = relationship("Evidence", back_populates="promise")
    analyses = relationship("Analysis", back_populates="promise")


class Analysis(Base):
    """Analysis results stored separately for each promise."""
    __tablename__ = "analysis"
    id = Column(Integer, primary_key=True)
    promise_id = Column(String(128), ForeignKey("promises.id"))
    progress_score = Column(Float)
    status = Column(String(64))
    confidence_score = Column(Float)
    summary = Column(Text)
    reasoning = Column(Text)
    analyzed_at = Column(DateTime, default=datetime.utcnow)

    promise = relationship("Promise", back_populates="analyses")


class Source(Base):
    """Normalized source records (URLs) that can be referenced by evidence/updates."""
    __tablename__ = "sources"
    id = Column(Integer, primary_key=True)
    url = Column(String(1024), nullable=False, unique=True)
    title = Column(String(512))
    source_type = Column(String(64))
    created_at = Column(DateTime, default=datetime.utcnow)

    evidences = relationship("Evidence", back_populates="source")
    updates = relationship("Update", back_populates="source")


class Evidence(Base):
    """Evidence sources gathered during analysis."""
    __tablename__ = "evidence"
    id = Column(Integer, primary_key=True)
    promise_id = Column(String(128), ForeignKey("promises.id"))
    source_id = Column(Integer, ForeignKey("sources.id"), nullable=True)
    source_title = Column(String(512))
    source_url = Column(String(1024))
    source_type = Column(String(64))
    extracted_text = Column(Text)
    published_date = Column(DateTime)
    credibility_score = Column(Float, default=0.5)

    promise = relationship("Promise", back_populates="evidences")
    source = relationship("Source", back_populates="evidences")


class Update(Base):
    """Government updates related to promise implementation."""
    __tablename__ = "updates"
    id = Column(Integer, primary_key=True)
    promise_id = Column(String(128), ForeignKey("promises.id"))
    source_id = Column(Integer, ForeignKey("sources.id"), nullable=True)
    title = Column(String(512))
    description = Column(Text)
    source_url = Column(String(1024))
    verification_status = Column(String(64))
    created_at = Column(DateTime, default=datetime.utcnow)

    source = relationship("Source", back_populates="updates")
