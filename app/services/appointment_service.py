
from app.database.db import get_connection
from fastapi import HTTPException


def book_appointment(data):
    connection = get_connection()

    try:
        # Prevent simultaneous bookings for the same slot
        slot_key = (
            f"{data.appointment_date}-{data.appointment_time}"
        )

        connection.execute(
            "SELECT pg_advisory_xact_lock(hashtext(%s))",
            (slot_key,)
        )

        existing = connection.execute(
            """
            SELECT id
            FROM appointments
            WHERE appointment_date = %s
            AND appointment_time = %s
            AND status != 'cancelled'
            """,
            (data.appointment_date, data.appointment_time)
        ).fetchone()

        if existing:
            raise HTTPException(
                status_code=409,
                detail="This appointment slot is already booked. Please choose another time."
            )

        cursor = connection.execute(
            """
            INSERT INTO appointments
            (patient_name, phone, service_type,
             appointment_date, appointment_time)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING id
            """,
            (
                data.patient_name.strip(),
                data.phone,
                data.service_type.strip(),
                data.appointment_date,
                data.appointment_time
            )
        )

        appointment_id = cursor.fetchone()["id"]
        connection.commit()
        return appointment_id

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


def get_all_appointments():
    connection = get_connection()

    try:
        cursor = connection.execute(
            "SELECT * FROM appointments ORDER BY id DESC"
        )
        return [dict(row) for row in cursor.fetchall()]
    finally:
        connection.close()


def get_appointment_by_id(appointment_id):
    connection = get_connection()

    try:
        cursor = connection.execute(
            "SELECT * FROM appointments WHERE id = %s",
            (appointment_id,)
        )
        appointment = cursor.fetchone()
        return dict(appointment) if appointment else None
    finally:
        connection.close()


def update_appointment(appointment_id, appointment_date, appointment_time):
    connection = get_connection()

    try:
        slot_key = f"{appointment_date}-{appointment_time}"

        connection.execute(
            "SELECT pg_advisory_xact_lock(hashtext(%s))",
            (slot_key,)
        )

        existing_appointment = connection.execute(
            """
            SELECT id FROM appointments
            WHERE id = %s AND status != 'cancelled'
            """,
            (appointment_id,)
        ).fetchone()

        if not existing_appointment:
            return 0

        conflicting_slot = connection.execute(
            """
            SELECT id
            FROM appointments
            WHERE appointment_date = %s
            AND appointment_time = %s
            AND status != 'cancelled'
            AND id != %s
            """,
            (appointment_date, appointment_time, appointment_id)
        ).fetchone()

        if conflicting_slot:
            raise HTTPException(
                status_code=409,
                detail="This appointment slot is already booked. Please choose another time."
            )

        cursor = connection.execute(
            """
            UPDATE appointments
            SET appointment_date = %s,
                appointment_time = %s
            WHERE id = %s AND status != 'cancelled'
            """,
            (appointment_date, appointment_time, appointment_id)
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
            WHERE id = %s
            """,
            (appointment_id,)
        )

        connection.commit()
        return cursor.rowcount

    finally:
        connection.close()
