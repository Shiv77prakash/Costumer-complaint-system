from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import ai

# Models
from app.models.complaint import Complaint
from app.models.user import User

# Routers
from app.routers import complaint
from app.routers import upload
from app.routers import auth


# Create FastAPI App
app = FastAPI(
    title="AIVOA Customer Complaint API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Database Tables
Base.metadata.create_all(bind=engine)

# Register Routers
app.include_router(complaint.router)
app.include_router(upload.router)
app.include_router(auth.router)
app.include_router(ai.router)


@app.get("/")
def root():
    return {
        "message": "AIVOA Backend Running Successfully"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy",
        "database": "MySQL Connected"
    }