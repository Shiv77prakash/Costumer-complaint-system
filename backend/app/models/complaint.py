from sqlalchemy import Column, Integer, String, Text, Date, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_id = Column(String(50), unique=True, nullable=False)

    customer_name = Column(String(100), nullable=False)

    email = Column(String(100))

    phone = Column(String(20))

    product_name = Column(String(150))

    batch_number = Column(String(100))

    manufacturing_date = Column(Date)

    expiry_date = Column(Date)

    severity = Column(String(30))

    category = Column(String(100))

    description = Column(Text)

    file_path = Column(String(255))

    created_at = Column(DateTime(timezone=True), server_default=func.now())