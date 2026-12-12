# 🦷 Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built using Python, FastAPI, Neon PostgreSQL, HTML, CSS, and JavaScript.

## 🚀 Features

- Book dental appointments
- View all appointments and individual details
- Reschedule appointments
- Cancel appointments
- Mark appointments as completed
- Search appointments by patient name or phone number
- Filter appointments by status
- Dashboard analytics
- Appointment availability checking
- Input validation and error handling
- AI voice assistant integration using Sarvam AI
- Automated backend testing with Pytest

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| Neon PostgreSQL | Cloud database |
| pg8000 | PostgreSQL database connectivity |
| HTML | Frontend structure |
| CSS | User interface styling |
| JavaScript | Frontend functionality |
| Pytest | Automated testing |
| Sarvam AI | Voice assistant integration |
| Swagger UI | API documentation |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
Aarti_AI_Voice_Agent/
├── app/
│   ├── database/
│   │   └── db.py
│   ├── routes/
│   ├── services/
│   ├── tests/
│   │   ├── frontend/
│   │   ├── conftest.py
│   │   └── test_appointments.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
├── .gitignore
└── README.md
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

### 4. Configure the database

Create a `.env` file in the project root directory.

Add your Neon PostgreSQL connection string:

```env
DATABASE_URL=your_neon_postgresql_connection_string
```

Never share or commit your database credentials.

### 5. Start the FastAPI server

```bash
py -m uvicorn app.main:app --reload
```

### 6. Open API documentation

Visit:

http://127.0.0.1:8000/docs

### 7. Run the frontend

Open `app/tests/frontend/index.html` using VS Code Live Server.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/appointments` | Create appointment |
| GET | `/appointments` | Get all appointments |
| GET | `/appointments/{id}` | Get appointment details |
| GET | `/appointments/availability` | Check available slots |
| PUT | `/appointments/{id}` | Reschedule appointment |
| PATCH | `/appointments/{id}/status` | Update appointment status |
| DELETE | `/appointments/{id}` | Cancel appointment |

## 🧪 Automated Testing

The project uses Pytest for backend testing.

A separate test database configuration is used for local test execution.

The test configuration loads the dedicated `.env.test` file to keep test database operations separate from the main database.

Run tests using:

```bash
py -m pytest -v
```

Latest verified local test result:

**11 tests passed.**

### API Edge-Case Testing

The following seven planned API edge-case checks were successfully verified:

| No. | Test Case | Result |
|---|---|---|
| 1 | Booking Validation | PASS |
| 2 | Reschedule Validation | PASS |
| 3 | Duplicate Booking Prevention | PASS |
| 4 | Duplicate Reschedule Prevention | PASS |
| 5 | Appointment Cancellation Status | PASS |
| 6 | Appointment Status Update | PASS |
| 7 | Cancelled Slot Availability Verification | PASS |

**All 7 planned API edge-case checks passed.**

## 🗄️ Database

The application uses Neon PostgreSQL for cloud database storage.

- PostgreSQL database hosted on Neon.
- Separate branches for application and testing environments.
- Database connections handled using `pg8000`.
- Test database configuration maintained separately.

## 🎯 Project Objective

Aarti AI Voice Agent aims to simplify dental clinic appointment management through an AI-powered voice assistant and an appointment management system.

This project demonstrates practical skills in:

- Python backend development
- REST API development
- PostgreSQL database integration
- AI voice agent integration
- Frontend development
- Automated software testing
- Git and GitHub workflows

## 🔐 Security Notes

- Environment variables are used for database credentials.
- `.env` files are excluded from Git tracking.
- SQL queries use parameterized inputs.
- CORS settings are restricted to configured frontend origins.
- API authentication and role-based access control are not currently implemented.
- This project is an educational demo and should not be used to manage real patient information.

## 👨‍💻 Developer

**Santhosh M**

GitHub: [Santhosh-cse14](https://github.com/Santhosh-cse14)

## ⚠️ Disclaimer

This is an educational demonstration project. Use synthetic or dummy patient information only. It is not intended for real clinic operations or actual patient data management.
