from datetime import datetime


def create_appointments_table(connection):
    connection.execute("""
        CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            patient_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            service_type TEXT NOT NULL,
            appointment_date TEXT NOT NULL,
            appointment_time TEXT NOT NULL,
            status TEXT DEFAULT 'booked',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)
    connection.commit()