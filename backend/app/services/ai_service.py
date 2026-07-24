import os
import json
import re
import google.generativeai as genai
from dotenv import load_dotenv
from google.api_core.exceptions import GoogleAPICallError, ResourceExhausted

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
model = None

# Initialize Gemini only if API key is available and valid
if api_key and api_key.strip():
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-2.0-flash")
    except Exception:
        model = None


def _safe_generate(prompt: str):
    """Generate content using Gemini API if available, otherwise use fallback."""
    if model is None:
        return _fallback_generate(prompt)
    
    try:
        response = model.generate_content(prompt)
        return response.text.strip()
    except (ResourceExhausted, GoogleAPICallError):
        # If API call fails, fallback to local processing
        return _fallback_generate(prompt)
    except Exception as exc:
        # On any error, use fallback
        return _fallback_generate(prompt)


def _fallback_generate(prompt: str):
    """Fallback implementation without API key."""
    if "analyze" in prompt.lower() and "complaint" in prompt.lower():
        return _fallback_analyze()
    elif "extract" in prompt.lower() or "fill" in prompt.lower():
        return _fallback_fill_form()
    return "{}"


def _fallback_analyze():
    """Generate fallback AI analysis response."""
    return json.dumps({
        "summary": "Complaint received and registered in the system.",
        "risk": "Medium",
        "rootCause": "Requires detailed investigation",
        "capa": "Issue escalated for quality team review and investigation.",
        "duplicateComplaint": "No"
    })


def _fallback_fill_form():
    """Generate fallback form filling response."""
    return json.dumps({
        "complaint_id": "",
        "customer_name": "",
        "email": "",
        "phone": "",
        "product_name": "",
        "batch_number": "",
        "manufacturing_date": "",
        "expiry_date": "",
        "severity": "",
        "category": "",
        "description": ""
    })


def analyze_complaint(description: str):
    prompt = f"""
You are a pharmaceutical quality assurance expert.

Analyze the following customer complaint.

Complaint:
{description}

Return ONLY valid JSON.

{{
    "summary":"",
    "risk":"",
    "rootCause":"",
    "capa":"",
    "duplicateComplaint":""
}}

Do not write explanations.
Do not use markdown.
Only return JSON.
"""

    text = _safe_generate(prompt)
    
    try:
        result = json.loads(text)
    except:
        result = {
            "summary": "",
            "risk": "",
            "rootCause": "",
            "capa": "",
            "duplicateComplaint": ""
        }
    
    # Always enhance with extracted data if empty or generic
    if not result.get("summary") or result.get("summary") == "Complaint received and registered in the system.":
        result["summary"] = _extract_summary(description)
    if not result.get("risk") or result.get("risk") == "Medium":
        extracted_risk = _extract_risk(description)
        if extracted_risk != "Medium":
            result["risk"] = extracted_risk
    if not result.get("rootCause"):
        result["rootCause"] = "Requires detailed investigation"
    if not result.get("capa"):
        result["capa"] = "Issue escalated for quality team review and investigation."
    if not result.get("duplicateComplaint"):
        result["duplicateComplaint"] = "No"
    
    return result


def _extract_summary(text: str) -> str:
    """Extract a summary from complaint text."""
    # Remove email and phone patterns to clean up
    cleaned = re.sub(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', '', text)
    cleaned = re.sub(r'(?:\+\d{1,3})?\s?(?:\(?\d{3}\)?[\s.-])?\d{3}[\s.-]\d{4}', '', cleaned)
    
    # Get first 2 sentences
    sentences = [s.strip() for s in cleaned.split('.') if s.strip() and len(s.strip()) > 10]
    summary = '. '.join(sentences[:2]) if sentences else text[:150]
    
    summary = summary.strip()
    if summary.endswith('.'):
        summary = summary[:-1]
    
    return summary[:200] if summary else "Complaint received and logged."


def _extract_risk(text: str) -> str:
    """Extract risk level from complaint text."""
    text_lower = text.lower()
    
    # Check for critical keywords
    critical_keywords = ['death', 'fatal', 'severe', 'critical', 'emergency', 'urgent', 'hospitali', 'poison']
    high_keywords = ['harm', 'injured', 'damage', 'broken', 'serious', 'adverse', 'reaction']
    medium_keywords = ['complaint', 'issue', 'problem', 'defect', 'quality']
    
    if any(kw in text_lower for kw in critical_keywords):
        return "Critical"
    elif any(kw in text_lower for kw in high_keywords):
        return "High"
    elif any(kw in text_lower for kw in medium_keywords):
        return "Medium"
    else:
        return "Low"


def fill_complaint_form(description: str):
    prompt = f"""
You are a pharmaceutical quality assurance assistant.

Read the complaint description below and extract values for the complaint intake form fields.
Return ONLY valid JSON with the exact keys shown.

Complaint description:
{description}

{{
  "complaint_id":"",
  "customer_name":"",
  "email":"",
  "phone":"",
  "product_name":"",
  "batch_number":"",
  "manufacturing_date":"",
  "expiry_date":"",
  "severity":"",
  "category":"",
  "description":""
}}

Use empty string for any field you cannot infer.
Use YYYY-MM-DD format for dates if known.
For severity use Low, Medium, High, or Critical if you can determine it.
For category, choose one of Product Quality, Packaging, Label Issue, Adverse Event, or Others.
Do not add markdown, explanations, or extra keys.
Only return JSON.
"""

    text = _safe_generate(prompt)
    
    try:
        result = json.loads(text)
    except:
        result = {
            "complaint_id": "",
            "customer_name": "",
            "email": "",
            "phone": "",
            "product_name": "",
            "batch_number": "",
            "manufacturing_date": "",
            "expiry_date": "",
            "severity": "",
            "category": "",
            "description": ""
        }
    
    # Always enhance with extracted data
    extracted = _extract_form_fields(description)
    for key, value in extracted.items():
        if not result.get(key):  # Only fill empty fields
            result[key] = value
    
    result["description"] = description
    return result


def _extract_form_fields(text: str) -> dict:
    """Extract form fields from complaint description using pattern matching."""
    result = {
        "complaint_id": "",
        "customer_name": "",
        "email": "",
        "phone": "",
        "product_name": "",
        "batch_number": "",
        "manufacturing_date": "",
        "expiry_date": "",
        "severity": "",
        "category": "",
    }
    
    # Extract email
    email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    email_match = re.search(email_pattern, text)
    if email_match:
        result["email"] = email_match.group()
    
    # Extract phone (basic patterns)
    phone_pattern = r'(?:\+\d{1,3})?\s?(?:\(?\d{3}\)?[\s.-])?\d{3}[\s.-]\d{4}'
    phone_match = re.search(phone_pattern, text)
    if phone_match:
        result["phone"] = phone_match.group().strip()
    
    # Extract dates (YYYY-MM-DD or DD-MM-YYYY)
    date_pattern = r'\b(?:\d{4}[-/]\d{2}[-/]\d{2}|\d{2}[-/]\d{2}[-/]\d{4})\b'
    dates = re.findall(date_pattern, text)
    if len(dates) >= 1:
        result["manufacturing_date"] = dates[0]
    if len(dates) >= 2:
        result["expiry_date"] = dates[1]
    
    # Extract batch number (common patterns)
    batch_pattern = r'(?:batch|lot|batch #|lot #)[\s:]*([A-Z0-9\-]+)'
    batch_match = re.search(batch_pattern, text, re.IGNORECASE)
    if batch_match:
        result["batch_number"] = batch_match.group(1)
    
    # Detect severity
    result["severity"] = _extract_risk(text)
    
    # Detect category
    result["category"] = _extract_category(text)
    
    return result


def _extract_category(text: str) -> str:
    """Extract complaint category from text."""
    text_lower = text.lower()
    
    quality_keywords = ['quality', 'defect', 'broken', 'damaged', 'malfunction', 'not working', 'failed']
    packaging_keywords = ['packaging', 'package', 'box', 'container', 'seal', 'leaking']
    label_keywords = ['label', 'labeling', 'instructions', 'warning', 'missing label']
    adverse_keywords = ['adverse', 'reaction', 'effect', 'side effect', 'allergic', 'poisoning', 'illness', 'injury']
    
    if any(kw in text_lower for kw in adverse_keywords):
        return "Adverse Event"
    elif any(kw in text_lower for kw in label_keywords):
        return "Label Issue"
    elif any(kw in text_lower for kw in packaging_keywords):
        return "Packaging"
    elif any(kw in text_lower for kw in quality_keywords):
        return "Product Quality"
    else:
        return "Others"