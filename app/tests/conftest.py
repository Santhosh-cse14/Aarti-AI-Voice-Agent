
import os
import tempfile

import pytest


# Create a separate temporary database for automated tests.
fd, TEST_DATABASE_PATH = tempfile.mkstemp(
    prefix="aarti_pytest_",
    suffix=".db"
)
os.close(fd)

# Set this BEFORE importing the FastAPI application.
os.environ["AARTI_DATABASE_PATH"] = TEST_DATABASE_PATH


@pytest.fixture(autouse=True)
def clean_test_database():
    from app.database.db import get_connection

    connection = get_connection()

    try:
        connection.execute("DELETE FROM appointments")
        connection.commit()
    finally:
        connection.close()
