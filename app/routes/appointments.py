
import json
from datetime import date, time, datetime, timedelta

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, ValidationError

from app.auth import verify_admin_token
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


class SarvamPayload(BaseModel):
    payload: str


def parse_sarvam_payload(data):
    try:
        parsed = json.loads(data.payload)
        return AppointmentRequest(**parsed)
    except (ValueError, TypeError, ValidationError):
        raise HTTPException(
            status_code=422,
            detail="Invalid appointment payload. Check all required fields."
        )


# PUBLIC: Patient booking
@router.post("/appointments")
def create_appointment(data: AppointmentRequest):
    appointment_id = book_appointment(data)

    return {
        "message": "Appointment booked successfully",
        "appointment_id": appointment_id
    }


# PUBLIC: Sarvam booking
@router.post("/sarvam/appointments")
def sarvam_create_appointment(data: SarvamPayload):
    appointment_data = parse_sarvam_payload(data)
    appointment_id = book_appointment(appointment_data)

    return {
        "message": "Appointment booked successfully",
        "appointment_id": appointment_id
    }


# ADMIN: View all appointments
@router.get("/appointments")
def read_appointments(
    admin: str = Depends(verify_admin_token)
):
    return get_all_appointments()


# ADMIN: Search appointments
@router.get("/appointments/search")
def search_appointments(
    phone: str,
    admin: str = Depends(verify_admin_token)
):
    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            SELECT id, patient_name, phone, service_type,
                   appointment_date, appointment_time, status
            FROM appointments
            WHERE phone = %s
            ORDER BY id DESC
            """,
            (phone,)
        )

        appointments = []

        for row in cursor.fetchall():
            item = dict(row)
            item["appointment_date"] = str(item["appointment_date"])
            item["appointment_time"] = item["appointment_time"].strftime("%H:%M:%S")
            appointments.append(item)

    finally:
        connection.close()

    return {
        "count": len(appointments),
        "appointments": appointments
    }


# PUBLIC: Sarvam appointment search with phone verification
@router.get("/sarvam/appointments/search")
def sarvam_search_appointments(phone: str):
    phone = phone.strip()

    if len(phone) != 10 or not phone.isdigit():
        raise HTTPException(
            status_code=400,
            detail="Please provide a valid 10-digit phone number"
        )

    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            SELECT id, patient_name, service_type,
                   appointment_date, appointment_time, status
            FROM appointments
            WHERE phone = %s
            ORDER BY id DESC
            """,
            (phone,)
        )

        appointments = []

        for row in cursor.fetchall():
            item = dict(row)
            item["appointment_date"] = str(item["appointment_date"])
            item["appointment_time"] = item["appointment_time"].strftime("%H:%M:%S")
            appointments.append(item)

    finally:
        connection.close()

    return {
        "count": len(appointments),
        "appointments": appointments
    }


# PUBLIC: Check available slots
@router.get("/appointments/availability")
def check_availability(appointment_date: date):

    if appointment_date < date.today():
        raise HTTPException(
            status_code=400,
            detail="Cannot check availability for a past date"
        )

    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            SELECT appointment_time
            FROM appointments
            WHERE appointment_date = %s
            AND status != 'cancelled'
            """,
            (appointment_date,)
        )
        booked_records = cursor.fetchall()

    finally:
        connection.close()

    booked_times = set()

    for record in booked_records:
        raw_time = record["appointment_time"]
        booked_times.add(raw_time.strftime("%H:%M"))

    available_slots = []

    current_slot = datetime.combine(
        appointment_date, time(10, 0)
    )
    closing_time = datetime.combine(
        appointment_date, time(18, 0)
    )

    while current_slot < closing_time:
        slot = current_slot.strftime("%H:%M")

        if slot not in booked_times:
            available_slots.append(slot)

        current_slot += timedelta(minutes=30)

    return {
        "appointment_date": str(appointment_date),
        "clinic_hours": "10:00 AM - 6:00 PM",
        "slot_duration": "30 minutes",
        "available_slots": available_slots,
        "available_count": len(available_slots)
    }


# ADMIN: View appointment details
@router.get("/appointments/{appointment_id}")
def read_appointment(
    appointment_id: int,
    admin: str = Depends(verify_admin_token)
):
    appointment = get_appointment_by_id(appointment_id)

    if appointment is None:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return appointment


# ADMIN: Reschedule appointment
@router.put("/appointments/{appointment_id}")
def reschedule_appointment(
    appointment_id: int,
    data: AppointmentUpdate,
    admin: str = Depends(verify_admin_token)
):
    updated = update_appointment(
        appointment_id,
        data.appointment_date,
        data.appointment_time
    )

    if updated == 0:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return {
        "message": "Appointment rescheduled successfully",
        "appointment_id": appointment_id
    }


# PUBLIC: Sarvam rescheduling
@router.put("/sarvam/appointments/{appointment_id}")
def sarvam_reschedule_appointment(
    appointment_id: int,
    data: SarvamPayload
):
    try:
        parsed_payload = json.loads(data.payload)
        update_data = AppointmentUpdate(**parsed_payload)

    except (ValueError, TypeError, ValidationError):
        raise HTTPException(
            status_code=422,
            detail="Invalid reschedule payload"
        )

    updated = update_appointment(
        appointment_id,
        update_data.appointment_date,
        update_data.appointment_time
    )

    if updated == 0:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return {
        "message": "Appointment rescheduled successfully",
        "appointment_id": appointment_id
    }


# ADMIN: Cancel appointment
@router.delete("/appointments/{appointment_id}")
def cancel_existing_appointment(
    appointment_id: int,
    admin: str = Depends(verify_admin_token)
):
    cancelled = cancel_appointment(appointment_id)

    if cancelled == 0:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return {
        "message": "Appointment cancelled successfully",
        "appointment_id": appointment_id
    }


# PUBLIC: Sarvam cancellation with phone verification
@router.delete("/sarvam/appointments/{appointment_id}")
def sarvam_cancel_appointment(
    appointment_id: int,
    phone: str
):
    phone = phone.strip()
    appointment = get_appointment_by_id(appointment_id)

    if appointment is None or appointment["phone"] != phone:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    if appointment["status"] == "cancelled":
        raise HTTPException(
            status_code=400,
            detail="Appointment is already cancelled"
        )

    cancelled = cancel_appointment(appointment_id)

    if cancelled == 0:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return {
        "message": "Appointment cancelled successfully",
        "appointment_id": appointment_id
    }


# ADMIN: Update appointment status
@router.patch("/appointments/{appointment_id}/status")
def update_appointment_status(
    appointment_id: int,
    status: str,
    admin: str = Depends(verify_admin_token)
):
    if status not in ["booked", "completed"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be booked or completed"
        )

    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            UPDATE appointments
            SET status = %s
            WHERE id = %s AND status != 'cancelled'
            """,
            (status, appointment_id)
        )

        connection.commit()
        updated = cursor.rowcount

    finally:
        connection.close()

    if updated == 0:
        appointment = get_appointment_by_id(appointment_id)

        if appointment is None:
            raise HTTPException(
                status_code=404,
                detail="Appointment not found"
            )

        raise HTTPException(
            status_code=400,
            detail="Cancelled appointments cannot be updated"
        )

    return {
        "message": "Appointment status updated successfully",
        "appointment_id": appointment_id,
        "status": status
    }
