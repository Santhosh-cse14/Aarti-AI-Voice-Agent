
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.db import get_connection
from app.models import create_appointments_table
from app.routes.appointments import router as appointments_router

app = FastAPI(title="Aarti AI Voice Agent")

# Allow the frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(appointments_router)


@app.on_event("startup")
def startup():
    connection = get_connection()
    create_appointments_table(connection)
    connection.close()


@app.get("/")
def home():
    return {"message": "Aarti AI Voice Agent is running!"}
