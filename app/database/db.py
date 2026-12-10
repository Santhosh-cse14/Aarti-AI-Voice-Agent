
import os
import sqlite3

DATABASE_NAME = os.getenv("AARTI_DATABASE_PATH", "aarti_clinic.db")


def get_connection():
    connection = sqlite3.connect(DATABASE_NAME, timeout=5)
    connection.row_factory = sqlite3.Row
    return connection
