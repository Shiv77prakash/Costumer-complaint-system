import sys
sys.path.insert(0, r'c:\Users\hp\Desktop\AIVOA-Customer-Complaint-System\backend')
from app.services.ai_service import fill_complaint_form

try:
    result = fill_complaint_form('Sample defective product arrived with broken package and missing label')
    print(result)
except Exception as e:
    import traceback
    traceback.print_exc()
