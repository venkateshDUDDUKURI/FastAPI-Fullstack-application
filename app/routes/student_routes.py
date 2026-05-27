from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Student, User
from app.schemas import (
    MessageResponse,
    StudentActionResponse,
    StudentCreate,
    StudentListResponse,
    StudentResponse,
    StudentUpdate,
)

from app.auth import get_current_user

router = APIRouter(tags=["Students"])


# GET all students
@router.get("/students", response_model=StudentListResponse)
def get_students(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    students = db.query(Student).order_by(Student.name.asc()).all()

    return {
        "logged_in_user": current_user.email,
        "students": students
    }


# GET single student
@router.get("/students/{student_id}", response_model=StudentResponse)
def get_student(
    student_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    student = db.query(Student).filter(Student.id == student_id).first()

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return student


# CREATE student
@router.post("/students", response_model=StudentActionResponse, status_code=201)
def create_student(
    student: StudentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    new_student = Student(
        name=student.name,
        age=student.age
    )

    db.add(new_student)

    db.commit()

    db.refresh(new_student)

    return {
        "message": "Student created successfully",
        "logged_in_user": current_user.email,
        "student": new_student
    }


# UPDATE full student
@router.put("/students/{student_id}", response_model=StudentActionResponse)
def update_student(
    student_id: int,
    student: StudentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    existing_student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if not existing_student:

        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    existing_student.name = student.name
    existing_student.age = student.age

    db.commit()

    db.refresh(existing_student)

    return {
        "message": "Student updated successfully",
        "logged_in_user": current_user.email,
        "student": existing_student
    }


# PATCH student
@router.patch("/students/{student_id}", response_model=StudentActionResponse)
def patch_student(
    student_id: int,
    student: StudentUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    existing_student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if not existing_student:

        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    if student.name is not None:
        existing_student.name = student.name

    if student.age is not None:
        existing_student.age = student.age

    db.commit()

    db.refresh(existing_student)

    return {
        "message": "Student partially updated successfully",
        "logged_in_user": current_user.email,
        "student": existing_student
    }


# DELETE student
@router.delete("/students/{student_id}", response_model=MessageResponse)
def delete_student(
    student_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if not student:

        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    db.delete(student)

    db.commit()

    return {
        "message": "Student deleted successfully",
        "logged_in_user": current_user.email
    }
