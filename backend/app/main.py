from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from datetime import date

from .database import engine, SessionLocal
from . import models, schemas, crud

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# EMPLOYEE ENDPOINTS


@app.post("/employees", response_model=schemas.EmployeeResponse)
def create_employee(employee: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    existing = db.query(models.Employee).filter(
        (models.Employee.employee_id == employee.employee_id) |
        (models.Employee.email == employee.email)
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Employee already exists")

    return crud.create_employee(db, employee)


@app.get("/employees", response_model=list[schemas.EmployeeResponse])
def get_employees(db: Session = Depends(get_db)):
    return crud.get_employees(db)


@app.delete("/employees/{emp_id}")
def delete_employee(emp_id: int, db: Session = Depends(get_db)):
    employee = crud.delete_employee(db, emp_id)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return {"message": "Employee deleted"}



# ATTENDANCE ENDPOINTS

@app.post("/attendance", response_model=schemas.AttendanceResponse)
def mark_attendance(attendance: schemas.AttendanceCreate, db: Session = Depends(get_db)):

    existing = db.query(models.Attendance).filter(
        models.Attendance.employee_id == attendance.employee_id,
        models.Attendance.date == attendance.date
    ).first()

    # If attendance already exists for that date → update it
    if existing:
        existing.status = attendance.status
        db.commit()
        db.refresh(existing)
        return existing

    #  Else create new
    new_attendance = models.Attendance(**attendance.dict())
    db.add(new_attendance)
    db.commit()
    db.refresh(new_attendance)

    return new_attendance



# ✅ Filter attendance by date
@app.get("/attendance/{emp_id}", response_model=list[schemas.AttendanceResponse])
def get_attendance(
    emp_id: int,
    filter_date: Optional[date] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Attendance).filter(
        models.Attendance.employee_id == emp_id
    )

    if filter_date:
        query = query.filter(models.Attendance.date == filter_date)

    return query.all()


# =========================
# BONUS FEATURES
# =========================

# ✅ Total present days per employee
@app.get("/employees/{emp_id}/present-count")
def get_present_count(emp_id: int, db: Session = Depends(get_db)):
    count = db.query(models.Attendance).filter(
        models.Attendance.employee_id == emp_id,
        models.Attendance.status == "Present"
    ).count()

    return {
        "employee_id": emp_id,
        "total_present_days": count
    }


# ✅ Basic dashboard summary
@app.get("/dashboard")
def get_dashboard(db: Session = Depends(get_db)):
    total_employees = db.query(models.Employee).count()
    total_attendance = db.query(models.Attendance).count()

    total_present = db.query(models.Attendance).filter(
        models.Attendance.status == "Present"
    ).count()

    total_absent = db.query(models.Attendance).filter(
        models.Attendance.status == "Absent"
    ).count()

    return {
        "total_employees": total_employees,
        "total_attendance_records": total_attendance,
        "total_present": total_present,
        "total_absent": total_absent
    }
