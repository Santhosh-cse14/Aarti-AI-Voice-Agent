
import os
from pathlib import Path

import pytest
from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Load the dedicated local test database connection.
load_dotenv(PROJECT_ROOT / ".env.test", override=True)

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL missing in .env.test. Tests stopped for safety."
    )


@pytest.fixture(autouse=True)
def clean_test_database():
    from app.database.db import get_connection

    connection = get_connection()

    try:
        connection.execute("DELETE FROM appointments")
        connection.commit()
    finally:
        connection.close()
