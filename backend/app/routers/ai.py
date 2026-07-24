from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import analyze_complaint, fill_complaint_form

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

class ComplaintText(BaseModel):
    description: str

@router.post("/analyze")
def analyze(data: ComplaintText):
    try:
        result = analyze_complaint(data.description)
        return result
    except Exception as exc:
        raise HTTPException(status_code=503, detail=str(exc))


@router.post("/fill")
def fill_form(data: ComplaintText):
    try:
        result = fill_complaint_form(data.description)
        return result
    except Exception as exc:
        raise HTTPException(status_code=503, detail=str(exc))
