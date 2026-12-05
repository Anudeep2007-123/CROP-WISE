from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, JSON, ForeignKey, inspect, text
from sqlalchemy.orm import sessionmaker, declarative_base
from datetime import datetime
from pathlib import Path
import os
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise RuntimeError("Set DATABASE_URL in the PS/.env file before starting CropWise.")

engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Officer(Base):
    __tablename__ = "officers"
    id = Column(Integer, primary_key=True)
    username = Column(String(100), unique=True, nullable=False)
    password = Column(String(100), nullable=False)

class Farmer(Base):
    __tablename__ = "farmers"
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    officer_id = Column(Integer, ForeignKey("officers.id"), nullable=True)
    preferred_language = Column(String(20), nullable=False, default="en")

class Prediction(Base):
    __tablename__ = "prediction_history"
    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), nullable=True)
    state = Column(String(100))
    district = Column(String(100))
    season = Column(String(50))
    ph = Column(Float)
    nitrogen = Column(Float)
    soc = Column(Float)
    clay = Column(Float)
    sand = Column(Float)
    status = Column(String(50))
    prediction_result = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

class CropGuide(Base):
    __tablename__ = "crop_guide"
    crop_name = Column(String(150), primary_key=True)
    record_count = Column(Integer, default=0)
    season_data = Column(JSON)
    conditions = Column(JSON)
    image_url = Column(String(500))
    source_note = Column(String(500))

Base.metadata.create_all(bind=engine)


def ensure_farmer_language_column():
    """Add preferred_language column to existing farmers tables if missing."""
    inspector = inspect(engine)
    if "farmers" in inspector.get_table_names():
        columns = [col["name"] for col in inspector.get_columns("farmers")]
        if "preferred_language" not in columns:
            with engine.begin() as conn:
                conn.execute(
                    text("ALTER TABLE farmers ADD COLUMN preferred_language VARCHAR(20) NOT NULL DEFAULT 'en'")
                )


ensure_farmer_language_column()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
