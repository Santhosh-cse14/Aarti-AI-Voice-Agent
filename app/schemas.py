
from pydantic import BaseModel, field_validator
from datetime import date, time


class AppointmentRequest(BaseModel):
    patient_name: str
    phone: str
    service_type: str
    appointment_date: date
    appointment_time: time

    @field_validator("patient_name")
    @classmethod
    def validate_patient_name(cls, value: str):
        if not value.strip():
            raise ValueError("Patient name cannot be empty")
        return value

    @field_validator("appointment_date")
    @classmethod
    def validate_appointment_date(cls, value: date):
        if value < date.today():
            raise ValueError("Appointment date cannot be in the past")
        return value

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str):
        if not value.isdigit() or len(value) != 10 or value[0] not in "6789":
            raise ValueError("Enter a valid 10-digit Indian phone number")
        return value

    @field_validator("appointment_time")
    @classmethod
    def validate_appointment_time(cls, value: time):
        if value < time(10, 0) or value >= time(18, 0):
            raise ValueError("Appointment time must be between 10:00 AM and 06:00 PM")
        return value


class AppointmentUpdate(BaseModel):
    appointment_date: date
    appointment_time: time

    @field_validator("appointment_date")
    @classmethod
    def validate_appointment_date(cls, value: date):
        if value < date.today():
            raise ValueError("Appointment date cannot be in the past")
        return value

    @field_validator("appointment_time")
    @classmethod
    def validate_appointment_time(cls, value: time):
        if value < time(10, 0) or value >= time(18, 0):
            raise ValueError("Appointment time must be between 10:00 AM and 06:00 PM")
        return value
