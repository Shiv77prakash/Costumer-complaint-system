from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.complaint import ComplaintCreate, ComplaintResponse
from app.services import complaint_service

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"]
)
@router.get("/")
def get_all_complaints(db: Session = Depends(get_db)):
    return db.query(Complaint).order_by(Complaint.id.desc()).all()


# -------------------------------
# Create Complaint
# -------------------------------
@router.post(
    "/",
    response_model=ComplaintResponse,
    status_code=status.HTTP_201_CREATED
)
def create_complaint(
    complaint: ComplaintCreate,
    db: Session = Depends(get_db)
):

    result = complaint_service.create_complaint(db, complaint)

    if result is None:
        raise HTTPException(
            status_code=409,
            detail="Complaint ID already exists."
        )

    return result


# -------------------------------
# Get All Complaints
# -------------------------------
@router.get("/", response_model=list[ComplaintResponse])
def get_all(db: Session = Depends(get_db)):
    return complaint_service.get_all_complaints(db)


# -------------------------------
# Get Single Complaint
# -------------------------------
@router.get("/{id}", response_model=ComplaintResponse)
def get_one(id: int, db: Session = Depends(get_db)):

    complaint = complaint_service.get_complaint(db, id)

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint



# -------------------------------
# Delete Complaint
# -------------------------------
@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db)):

    complaint = complaint_service.delete_complaint(db, id)

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return {
        "message": "Complaint deleted successfully"
    }