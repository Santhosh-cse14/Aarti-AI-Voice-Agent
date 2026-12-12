
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.db import get_connection
from app.models import create_appointments_table
from app.routes.appointments import router as appointments_router
from app.routes.auth_routes import router as auth_router

app = FastAPI(title="Aarti AI Voice Agent")


def initialize_database():
    connection = get_connection()

    try:
        create_appointments_table(connection)
    finally:
        connection.close()


initialize_database()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "https://aarti-ai-voice-agent-1.onrender.com"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(appointments_router)
app.include_router(auth_router)


@app.get("/")
def home():
    return {"message": "Aarti AI Voice Agent is running!"}
