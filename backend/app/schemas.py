from pydantic import BaseModel, EmailStr
from datetime import date

class EmployeeCreate(BaseModel):
    employee_id: str
    full_name: str
    email: EmailStr
    department: str


class EmployeeResponse(EmployeeCreate):
    id: int

    class Config:
        orm_mode = True


class AttendanceCreate(BaseModel):
    date: date
    status: str
    employee_id: int


class AttendanceResponse(AttendanceCreate):
    id: int

    class Config:
        orm_mode = True
