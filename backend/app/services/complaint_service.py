from sqlalchemy.orm import Session
from app.models.complaint import Complaint


# Create Complaint
def create_complaint(db: Session, complaint_data):

    # Duplicate Complaint ID Check
    existing = db.query(Complaint).filter(
        Complaint.complaint_id == complaint_data.complaint_id
    ).first()

    if existing:
        return None

    complaint = Complaint(**complaint_data.model_dump())

    db.add(complaint)
    db.commit()
    db.refresh(complaint)

    return complaint


# Get All Complaints
def get_all_complaints(db: Session):
    return db.query(Complaint).all()


# Get Complaint by ID
def get_complaint(db: Session, complaint_id: int):
    return db.query(Complaint).filter(
        Complaint.id == complaint_id
    ).first()


# Delete Complaint
def delete_complaint(db: Session, complaint_id: int):

    complaint = get_complaint(db, complaint_id)

    if complaint:
        db.delete(complaint)
        db.commit()

    return complaint