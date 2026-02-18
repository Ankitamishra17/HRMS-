# 🚀 HRMS Lite – Full Stack Application

HRMS Lite is a lightweight Human Resource Management System built using **React (Frontend)** and **FastAPI (Backend)**.

This application allows an admin to:

- Manage employee records
- Track and filter attendance
- View dashboard summary

---

##  Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router

### Backend
- FastAPI
- SQLAlchemy
- SQLite (Local Development)
- PostgreSQL (Production via Render)


### Deployment
- Frontend → Vercel  
- Backend → Render  
- Database → Render PostgreSQL  

---

## ✨ Features

### 👨‍💼 Employee Management
- Add Employee
- View Employee List
- Delete Employee
- Unique Email & Employee ID validation

### 📅 Attendance Management
- Mark Attendance (Present / Absent)
- Filter Attendance by Date
- View Attendance by Employee

### 📊 Dashboard
- Total Employees
- Total Attendance Records
- Total Present
- Total Absent

---

## ⚙️ Setup Instructions (Run Locally)

### 🔹 1️⃣ Clone Repository

```bash
git clone https://github.com/Ankitamishra17/HRMS-.git
cd HRMS-
```

---

### 🔹 2️⃣ Backend Setup

Go to backend folder:

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
venv\Scripts\activate   # Windows
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `.env` file inside backend folder:

```env
DATABASE_URL=sqlite:///./hrms.db
```

Run backend server:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

### 🔹 3️⃣ Frontend Setup

Open new terminal and go to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env` file inside frontend folder:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start frontend:

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🛠️ Assumptions & Limitations

- Single admin user (No authentication implemented)
- Basic validation only
- No pagination
- No edit functionality

---

