from app.database.db import get_connection


def book_appointment(data):
    connection = get_connection()

    cursor = connection.execute(
        """
        INSERT INTO appointments
        (patient_name, phone, service_type, appointment_date, appointment_time)
        VALUES (?, ?, ?, ?, ?)
        """,
        (
            data.patient_name,
            data.phone,
            data.service_type,
            str(data.appointment_date),
            str(data.appointment_time)
        )
    )

    connection.commit()
    appointment_id = cursor.lastrowid
    connection.close()

    return appointment_id


def get_all_appointments():
    connection = get_connection()

    cursor = connection.execute(
        "SELECT * FROM appointments"
    )

    appointments = cursor.fetchall()
    connection.close()

    return [dict(appointment) for appointment in appointments]

def get_appointment_by_id(appointment_id):
    connection = get_connection()

    cursor = connection.execute(
        "SELECT * FROM appointments WHERE id = ?",
        (appointment_id,)
    )

    appointment = cursor.fetchone()
    connection.close()

    if appointment:
        return dict(appointment)

    return None

def update_appointment(appointment_id, appointment_date, appointment_time):
    connection = get_connection()

    cursor = connection.execute(
        """
        UPDATE appointments
        SET appointment_date = ?, appointment_time = ?
        WHERE id = ?
        """,
        (str(appointment_date), str(appointment_time), appointment_id)
    )

    connection.commit()
    updated = cursor.rowcount
    connection.close()

    return updated

def cancel_appointment(appointment_id):
    connection = get_connection()

    cursor = connection.execute(
        """
        UPDATE appointments
        SET status = 'cancelled'
        WHERE id = ?
        """,
        (appointment_id,)
    )

    connection.commit()
    updated = cursor.rowcount
    connection.close()

    return updated