from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

from app.config import DATABASE_URL

# Create MySQL Engine
engine = create_engine(
    DATABASE_URL,
    echo=True,          # SQL queries terminal me dikhenge
    pool_pre_ping=True  # Connection automatically check karega
)

# Session Factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base Class for Models
Base = declarative_base()


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()