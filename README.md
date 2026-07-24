# 🏥 AIVOA Customer Complaint Management System

An AI-powered Pharmaceutical Customer Complaint Management System built using **React, FastAPI, MySQL, Redux, Material UI, and Gemini AI**.

---

# 🚀 Features

- Customer Complaint Registration
- Complaint Management
- AI Complaint Analysis
- AI Copilot Panel
- File Upload Support
- MySQL Database
- FastAPI REST APIs
- Redux State Management
- Responsive Dashboard
- JWT Authentication (In Progress)

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Material UI
- Redux Toolkit
- Axios
- SweetAlert2

## Backend

- FastAPI
- SQLAlchemy
- PyMySQL
- Pydantic
- Uvicorn

## Database

- MySQL

## AI

- Google Gemini API
- (Development mode supports Mock AI Response)

---

# 📂 Project Structure

```
AIVOA-Customer-Complaint-System
│
├── backend
│   ├── app
│   │   ├── models
│   │   ├── routers
│   │   ├── schemas
│   │   ├── services
│   │   ├── crud
│   │   ├── database.py
│   │   └── main.py
│   ├── uploads
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── redux
│   │   ├── services
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/AIVOA-Customer-Complaint-System.git

cd AIVOA-Customer-Complaint-System
```

---

# Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file

```env
DATABASE_URL=mysql+pymysql://root:password@localhost/aivoa_db

GOOGLE_API_KEY=YOUR_API_KEY
```

Run Backend

```bash
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Docs

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# AI Module

The AI module analyzes customer complaints and generates:

- Complaint Summary
- Risk Level
- Root Cause
- Recommended CAPA

If Gemini API quota is unavailable, the application automatically supports a mock AI response for demonstration.

---

# Current Modules

- Complaint Form
- Complaint Submission
- Complaint Upload
- AI Analyze
- AI Copilot
- Dashboard
- Redux Integration

---

# Future Enhancements

- JWT Authentication
- Admin Dashboard
- Complaint History
- Search & Filters
- Charts & Analytics
- PDF Report Export
- Email Notifications

---

# Author

**Shivprakash Sahu**

Data Analyst | AI & ML Enthusiast

Email:
shivprakashsahu004@gmail.com


