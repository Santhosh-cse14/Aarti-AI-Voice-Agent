
from app.database.db import get_connection
from fastapi import HTTPException


def book_appointment(data):
    connection = get_connection()

    try:
        # Prevent two simultaneous bookings for the same slot
        connection.execute("BEGIN IMMEDIATE")

        existing = connection.execute(
            """
            SELECT id
            FROM appointments
            WHERE appointment_date = ?
            AND time(appointment_time) = time(?)
            AND status != 'cancelled'
            """,
            (str(data.appointment_date), str(data.appointment_time))
        ).fetchone()

        if existing:
            raise HTTPException(
                status_code=409,
                detail="This appointment slot is already booked. Please choose another time."
            )

        cursor = connection.execute(
            """
            INSERT INTO appointments
            (patient_name, phone, service_type, appointment_date, appointment_time)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                data.patient_name.strip(),
                data.phone,
                data.service_type.strip(),
                str(data.appointment_date),
                str(data.appointment_time)
            )
        )

        connection.commit()
        return cursor.lastrowid

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


def get_all_appointments():
    connection = get_connection()

    try:
        cursor = connection.execute("SELECT * FROM appointments")
        appointments = cursor.fetchall()
        return [dict(appointment) for appointment in appointments]
    finally:
        connection.close()


def get_appointment_by_id(appointment_id):
    connection = get_connection()

    try:
        cursor = connection.execute(
            "SELECT * FROM appointments WHERE id = ?",
            (appointment_id,)
        )
        appointment = cursor.fetchone()
        return dict(appointment) if appointment else None
    finally:
        connection.close()


def update_appointment(appointment_id, appointment_date, appointment_time):
    connection = get_connection()

    try:
        connection.execute("BEGIN IMMEDIATE")

        existing_appointment = connection.execute(
            "SELECT id FROM appointments WHERE id = ?",
            (appointment_id,)
        ).fetchone()

        if not existing_appointment:
            return 0

        conflicting_slot = connection.execute(
            """
            SELECT id
            FROM appointments
            WHERE appointment_date = ?
            AND time(appointment_time) = time(?)
            AND status != 'cancelled'
            AND id != ?
            """,
            (
                str(appointment_date),
                str(appointment_time),
                appointment_id
            )
        ).fetchone()

        if conflicting_slot:
            raise HTTPException(
                status_code=409,
                detail="This appointment slot is already booked. Please choose another time."
            )

        cursor = connection.execute(
            """
            UPDATE appointments
            SET appointment_date = ?, appointment_time = ?
            WHERE id = ?
            """,
            (str(appointment_date), str(appointment_time), appointment_id)
        )

        connection.commit()
        return cursor.rowcount

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


def cancel_appointment(appointment_id):
    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            UPDATE appointments
            SET status = 'cancelled'
            WHERE id = ?
            """,
            (appointment_id,)
        )

        connection.commit()
        return cursor.rowcount
    finally:
        connection.close()
