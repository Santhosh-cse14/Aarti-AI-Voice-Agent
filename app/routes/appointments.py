
from fastapi import APIRouter, HTTPException
from app.schemas import AppointmentRequest, AppointmentUpdate
from app.services.appointment_service import (
    book_appointment,
    get_all_appointments,
    get_appointment_by_id,
    update_appointment,
    cancel_appointment
)
from app.database.db import get_connection

router = APIRouter()


@router.post("/appointments")
def create_appointment(data: AppointmentRequest):
    appointment_id = book_appointment(data)

    return {
        "message": "Appointment booked successfully",
        "appointment_id": appointment_id
    }


@router.get("/appointments")
def read_appointments():
    return get_all_appointments()


@router.get("/appointments/{appointment_id}")
def read_appointment(appointment_id: int):
    appointment = get_appointment_by_id(appointment_id)

    if appointment is None:
        raise HTTPException(status_code=404, detail="Appointment not found")

    return appointment


@router.put("/appointments/{appointment_id}")
def reschedule_appointment(appointment_id: int, data: AppointmentUpdate):
    updated = update_appointment(
        appointment_id,
        data.appointment_date,
        data.appointment_time
    )

    if updated == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")

    return {
        "message": "Appointment rescheduled successfully",
        "appointment_id": appointment_id
    }


@router.delete("/appointments/{appointment_id}")
def cancel_existing_appointment(appointment_id: int):
    cancelled = cancel_appointment(appointment_id)

    if cancelled == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")

    return {
        "message": "Appointment cancelled successfully",
        "appointment_id": appointment_id
    }


# UPDATE APPOINTMENT STATUS
@router.patch("/appointments/{appointment_id}/status")
def update_appointment_status(appointment_id: int, status: str):

    if status not in ["booked", "completed"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be booked or completed"
        )

    connection = get_connection()

    cursor = connection.execute(
        "UPDATE appointments SET status = ? WHERE id = ? AND status != 'cancelled'",
        (status, appointment_id)
    )

    connection.commit()
    updated = cursor.rowcount
    connection.close()

    if updated == 0:
        appointment = get_appointment_by_id(appointment_id)

        if appointment is None:
            raise HTTPException(status_code=404, detail="Appointment not found")

        raise HTTPException(
            status_code=400,
            detail="Cancelled appointments cannot be updated"
        )

    return {
        "message": "Appointment status updated successfully",
        "appointment_id": appointment_id,
        "status": status
    }
