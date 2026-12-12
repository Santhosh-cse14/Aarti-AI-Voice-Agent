
import os

os.environ.setdefault("JWT_SECRET_KEY", "test-only-secret-for-ci-32-bytes-minimum")
os.environ.setdefault("ADMIN_USERNAME", "admin")

from fastapi.testclient import TestClient

from app.main import app
from app.auth import create_access_token
from app.config import ADMIN_USERNAME

client = TestClient(app)

# Generate a valid JWT for admin endpoint tests
admin_token = create_access_token(ADMIN_USERNAME)

admin_headers = {
    "Authorization": f"Bearer {admin_token}"
}


def test_home():
    response = client.get("/")
    assert response.status_code == 200


def test_invalid_phone():
    response = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "123",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "10:00:00"
        }
    )
    assert response.status_code == 422


def test_empty_patient_name():
    response = client.post(
        "/appointments",
        json={
            "patient_name": "",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "10:00:00"
        }
    )
    assert response.status_code == 422


def test_valid_appointment():
    response = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "10:00:00"
        }
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Appointment booked successfully"


def test_reschedule_appointment():
    booking = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "10:00:00"
        }
    )

    appointment_id = booking.json()["appointment_id"]

    response = client.put(
        f"/appointments/{appointment_id}",
        json={
            "appointment_date": "2026-12-20",
            "appointment_time": "11:00:00"
        },
        headers=admin_headers
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Appointment rescheduled successfully"


def test_cancel_appointment():
    booking = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "10:00:00"
        }
    )

    appointment_id = booking.json()["appointment_id"]

    response = client.delete(
        f"/appointments/{appointment_id}",
        headers=admin_headers
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Appointment cancelled successfully"


def test_appointment_not_found():
    response = client.get(
        "/appointments/99999",
        headers=admin_headers
    )

    assert response.status_code == 404
    assert response.json()["detail"] == "Appointment not found"


def test_past_appointment_date():
    response = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-01",
            "appointment_time": "10:00:00"
        }
    )

    assert response.status_code == 422


def test_get_all_appointments():
    response = client.get(
        "/appointments",
        headers=admin_headers
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_invalid_appointment_time():
    response = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "20:30:00"
        }
    )

    assert response.status_code == 422


def test_invalid_reschedule_time():
    booking = client.post(
        "/appointments",
        json={
            "patient_name": "Demo Patient",
            "phone": "9876543210",
            "service_type": "Dental Checkup",
            "appointment_date": "2026-12-15",
            "appointment_time": "10:00:00"
        }
    )

    assert booking.status_code == 200

    appointment_id = booking.json()["appointment_id"]

    response = client.put(
        f"/appointments/{appointment_id}",
        json={
            "appointment_date": "2026-12-20",
            "appointment_time": "20:30:00"
        },
        headers=admin_headers
    )

    assert response.status_code == 422


def test_admin_appointments_require_authentication():
    response = client.get("/appointments")

    assert response.status_code == 401
