# 🦷 Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built with Python, FastAPI, SQLite, HTML, CSS, and JavaScript.

## 🚀 Features

- Book dental appointments
- View all appointments and individual details
- Reschedule appointments
- Cancel appointments
- Mark appointments as completed
- Search appointments by patient name or phone number
- Filter appointments by status
- Dashboard analytics
- Input validation and error handling

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| SQLite | Database |
| HTML | Frontend structure |
| CSS | User interface styling |
| JavaScript | Frontend functionality |
| Pytest | Automated testing |
| Swagger UI | API documentation |

## 📁 Project Structure

```text
Aarti_AI_Voice_Agent/
├── app/
│   ├── database/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   │   └── frontend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── config.py
│   ├── requirements.txt
│   └── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent.git
```

### 2. Open the project folder

```bash
cd Aarti-AI-Voice-Agent
```

### 3. Install dependencies

```bash
py -m pip install -r app/requirements.txt
```

### 4. Start the FastAPI server

```bash
py -m uvicorn app.main:app --reload
```

### 5. Open API documentation

Visit:

http://127.0.0.1:8000/docs

### 6. Run the frontend

Open `app/tests/frontend/index.html` using VS Code Live Server.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/appointments` | Create appointment |
| GET | `/appointments` | Get all appointments |
| GET | `/appointments/{id}` | Get appointment details |
| PUT | `/appointments/{id}` | Reschedule appointment |
| PATCH | `/appointments/{id}/status` | Update appointment status |
| DELETE | `/appointments/{id}` | Cancel appointment |

## 🧪 Run Tests

```bash
py -m pytest
```

## 🎯 Project Objective

Aarti aims to simplify dental clinic appointment management through a user-friendly frontend and REST API. This project demonstrates practical skills in backend development, database integration, API design, frontend development, and software testing.

## 👨‍💻 Developer

**Santhosh M**

GitHub: [Santhosh-cse14](https://github.com/Santhosh-cse14)

## ⚠️ Disclaimer

This is an educational demonstration project. Use dummy patient information only. It is not intended for real clinic operations.
