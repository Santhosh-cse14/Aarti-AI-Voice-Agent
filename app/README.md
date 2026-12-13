# Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built using Python, FastAPI, Neon PostgreSQL, HTML, CSS, and JavaScript.

## Features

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
- Admin login with JWT-based authentication
- AI voice assistant integration using Sarvam AI
- Automated backend testing with Pytest
- GitHub Actions CI workflow
- CodeQL security analysis

## Tech Stack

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
| JWT | Admin authentication |
| Argon2 | Password hashing |
| Swagger UI | API documentation |
| Git & GitHub | Version control |
| GitHub Actions | Continuous integration |
| CodeQL | Static code security analysis |
| Render | Application deployment |

## Project Structure

```text
Aarti-AI-Voice-Agent/
|-- .github/
|   |-- workflows/
|       |-- main.yml
|-- app/
|   |-- database/
|   |   |-- __init__.py
|   |   |-- db.py
|   |-- routes/
|   |   |-- __init__.py
|   |   |-- appointments.py
|   |   |-- auth_routes.py
|   |-- services/
|   |   |-- __init__.py
|   |   |-- appointment_service.py
|   |   |-- clinic_service.py
|   |-- tests/
|   |   |-- conftest.py
|   |   |-- test_appointments.py
|   |   |-- frontend/
|   |       |-- index.html
|   |       |-- script.js
|   |       |-- style.css
|   |-- __init__.py
|   |-- auth.py
|   |-- config.py
|   |-- main.py
|   |-- models.py
|   |-- schemas.py
|-- .gitignore
|-- README.md
|-- app/README.md
|-- dashboard.png
|-- requirements.txt
```

## Installation and Setup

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

### 5. Configure admin authentication

Configure the required admin authentication environment variables in your local `.env` file according to the application's configuration.

Use a strong password and a secure JWT secret. Never commit credentials, passwords, tokens, or secret keys to GitHub.

### 6. Start the FastAPI server

```bash
py -m uvicorn app.main:app --reload
```

### 7. Open API documentation

Visit:

http://127.0.0.1:8000/docs

### 8. Run the frontend

Open `app/tests/frontend/index.html` using VS Code Live Server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/appointments` | Create appointment |
| GET | `/appointments` | Get all appointments |
| GET | `/appointments/{id}` | Get appointment details |
| GET | `/appointments/availability` | Check available slots |
| PUT | `/appointments/{id}` | Reschedule appointment |
| PATCH | `/appointments/{id}/status` | Update appointment status |
| DELETE | `/appointments/{id}` | Cancel appointment |
| POST | `/admin/login` | Admin authentication |

Protected endpoints require valid authentication.

## Automated Testing

The project uses Pytest for backend testing.

A separate test database configuration is used for local test execution.

The test configuration loads the dedicated `.env.test` file to keep test database operations separate from the main database.

Run tests using:

```bash
py -m pytest -v
```

### Latest Verified Test Result

**17 tests passed.**

Latest local verification: December 13, 2026.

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

### Continuous Integration

GitHub Actions automatically runs the backend test workflow when changes are pushed to the repository.

Latest verified workflow:
- Workflow: Aarti AI Voice Agent Tests
- Run: #40
- Commit: `051afc6`
- Status: Successful

CodeQL security analysis and Dependency Graph workflows also completed successfully.

## Database

The application uses Neon PostgreSQL for cloud database storage.

- PostgreSQL database hosted on Neon.
- Separate branches for application and testing environments.
- Database connections handled using `pg8000`.
- Test database configuration maintained separately.

## Deployment

The application is deployed using Render.

- Backend: https://aarti-ai-voice-agent.onrender.com
- Frontend: https://aarti-ai-voice-agent-1.onrender.com
- API Documentation: https://aarti-ai-voice-agent.onrender.com/docs

The backend deployment is verified on commit `e407b62`.

The frontend is deployed separately as a Render Static Site.

## Project Objective

Aarti AI Voice Agent aims to simplify dental clinic appointment management through an AI-powered voice assistant and an appointment management system.

This project demonstrates practical skills in:

- Python backend development
- REST API development
- PostgreSQL database integration
- AI voice agent integration
- Frontend development
- Authentication and security fundamentals
- Automated software testing
- CI/CD workflows
- Git and GitHub

## Security Notes

- Environment variables are used for database credentials and secret configuration.
- `.env` files are excluded from Git tracking.
- SQL queries use parameterized inputs.
- CORS settings are restricted to configured frontend origins.
- Admin authentication uses JWT-based token verification.
- Passwords are protected using Argon2 hashing.
- Protected API endpoints require authentication.
- Never commit database credentials, passwords, JWT secrets, or access tokens.

## Developer

**Santhosh M**

GitHub: [Santhosh-cse14](https://github.com/Santhosh-cse14)

## Disclaimer

This is an educational demonstration project. Use synthetic or dummy patient information only. It is not intended for real clinic operations or actual patient data management.

The application demonstrates appointment management and AI voice assistant integration. It has not been validated or certified for production healthcare use.
