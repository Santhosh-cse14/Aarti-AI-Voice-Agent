# Aarti AI Voice Agent 🦷

Aarti is a smart dental clinic appointment management system built using Python, FastAPI, SQLite, HTML, CSS, and JavaScript.

## 🚀 Features

- Book dental appointments
- View all appointments
- View individual appointment details
- Reschedule appointments
- Cancel appointments
- Mark appointments as completed
- Search appointments by patient name or phone number
- Filter appointments by status
- Dashboard analytics
- Input validation

## 🛠️ Technologies Used

- Python
- FastAPI
- SQLite
- HTML
- CSS
- JavaScript
- Swagger UI

## 📁 Project Structure

```text
Aarti_AI_Voice_Agent/
├── app/
│   ├── database/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── main.py
│   ├── models.py
│   └── schemas.py
└── README.md
```

## ▶️ How to Run

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
py -m pip install -r app/requirements.txt
```

4. Start the FastAPI server:

```bash
py -m uvicorn app.main:app --reload
```

5. Open the API documentation:

http://127.0.0.1:8000/docs

6. Open the frontend using VS Code Live Server.

## 🧪 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /appointments | Book appointment |
| GET | /appointments | View all appointments |
| GET | /appointments/{id} | View appointment |
| PUT | /appointments/{id} | Reschedule appointment |
| PATCH | /appointments/{id}/status | Update appointment status |
| DELETE | /appointments/{id} | Cancel appointment |

## 🎯 Project Objective

The objective of Aarti is to simplify dental clinic appointment management through a user-friendly interface and REST API.

## 👨‍💻 Developer

Santhosh M

## ⚠️ Note

This is an educational demonstration project. Use dummy patient information only. It is not intended for real clinic operations.