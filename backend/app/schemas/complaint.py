from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import date, datetime


# ==========================
# Create Complaint Schema
# ==========================

class ComplaintCreate(BaseModel):
    complaint_id: str
    customer_name: str
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    product_name: Optional[str] = None
    batch_number: Optional[str] = None
    manufacturing_date: Optional[date] = None
    expiry_date: Optional[date] = None
    severity: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    file_path: Optional[str] = None


# ==========================
# Update Complaint Schema
# ==========================

class ComplaintUpdate(BaseModel):
    customer_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    product_name: Optional[str] = None
    batch_number: Optional[str] = None
    manufacturing_date: Optional[date] = None
    expiry_date: Optional[date] = None
    severity: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    file_path: Optional[str] = None


# ==========================
# Response Schema
# ==========================

class ComplaintResponse(BaseModel):
    id: int
    complaint_id: str
    customer_name: str
    email: Optional[str]
    phone: Optional[str]
    product_name: Optional[str]
    batch_number: Optional[str]
    manufacturing_date: Optional[date]
    expiry_date: Optional[date]
    severity: Optional[str]
    category: Optional[str]
    description: Optional[str]
    file_path: Optional[str]
    created_at: datetime

    model_config = {
        "from_attributes": True
    }