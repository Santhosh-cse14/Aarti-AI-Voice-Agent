# ?? Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built using **Python, FastAPI, Neon PostgreSQL, HTML, CSS, JavaScript, and Sarvam AI**.

Aarti is an AI dental clinic receptionist that supports appointment management through a web dashboard, REST APIs, and Tamil/English voice interactions.

This project demonstrates backend development, cloud database integration, AI voice-agent integration, frontend development, authentication, and automated software testing.

## ?? Live Demo

- **Backend API:** https://aarti-ai-voice-agent.onrender.com
- **API Documentation:** https://aarti-ai-voice-agent.onrender.com/docs
- **Frontend Dashboard:** https://aarti-ai-voice-agent-1.onrender.com

*Note: Hosted services may take some time to wake up when using a free hosting plan.*

## ? Features

### Appointment Management
- Book dental appointments
- View all appointments
- View individual appointment details
- Reschedule appointments
- Cancel appointments
- Mark appointments as completed
- Search appointments by patient name or phone number
- Filter appointments by status
- Check available appointment slots
- Input validation and error handling

### AI Voice Agent
- Tamil and English voice interactions
- AI-powered dental clinic receptionist
- Voice-based appointment booking
- Check appointment availability
- Find appointments using phone numbers
- Retrieve appointment details and status
- Reschedule existing appointments
- Cancel appointments after user confirmation
- Sarvam AI integration

### Admin Dashboard
- Admin login and authentication
- View all appointments
- Track total appointments
- Monitor booked, cancelled, and completed appointments
- View individual appointment details
- Manage appointment status
- Search and filter appointment records

### Backend and Database
- REST API using FastAPI
- Neon PostgreSQL cloud database
- PostgreSQL integration using pg8000
- Input validation using Pydantic
- JWT-based admin authentication
- Argon2 password hashing
- Frontend HTML escaping for displayed data
- Automated testing using Pytest
- GitHub Actions CI workflow
- CodeQL security analysis

## ?? Dashboard Preview

![Aarti AI Voice Agent Dashboard](dashboard.png)

## ??? Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| Neon PostgreSQL | Cloud database |
| pg8000 | PostgreSQL driver |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Sarvam AI | Tamil/English voice agent |
| JWT | Admin authentication |
| Argon2 | Password hashing |
| Render | Cloud deployment |
| Pytest | Automated testing |
| Git & GitHub | Version control |
| GitHub Actions | Continuous integration |
| CodeQL | Static code security analysis |

## ?? Project Structure

```text
Aarti-AI-Voice-Agent/
¦
+-- .github/
¦   +-- workflows/
¦       +-- main.yml
¦
+-- app/
¦   +-- database/
¦   ¦   +-- __init__.py
¦   ¦   +-- db.py
¦   ¦
¦   +-- routes/
¦   ¦   +-- __init__.py
¦   ¦   +-- appointments.py
¦   ¦
¦   +-- services/
¦   ¦   +-- __init__.py
¦   ¦   +-- appointment_service.py
¦   ¦   +-- clinic_service.py
¦   ¦
¦   +-- tests/
¦   ¦   +-- conftest.py
¦   ¦   +-- test_appointments.py
¦   ¦   +-- frontend/
¦   ¦       +-- index.html
¦   ¦       +-- script.js
¦   ¦       +-- style.css
¦   ¦
¦   +-- main.py
¦   +-- models.py
¦   +-- schemas.py
¦
+-- .gitignore
+-- requirements.txt
+-- README.md
```

## ?? Local Installation and Setup

### Prerequisites

- Python 3.12 or compatible Python version
- Git
- VS Code
- Neon PostgreSQL database

### 1. Clone the Repository

```bash
git clone https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent.git
```

### 2. Open the Project Folder

```bash
cd Aarti-AI-Voice-Agent
```

### 3. Install Dependencies

```powershell
py -m pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Configure your Neon PostgreSQL connection string and the required authentication settings according to the application's configuration.

Example database variable:

```env
DATABASE_URL=your_neon_postgresql_connection_string
```

Use secure values for authentication secrets and admin credentials.

**Important:** Never commit `.env` files, database passwords, API keys, or other secrets to GitHub. The `.gitignore` file excludes environment files.

### 5. Run the Backend

Start the FastAPI application:

```powershell
py -m uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

### 6. Open API Documentation

Open the interactive Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

### 7. Run the Frontend

1. Open the project in VS Code.
2. Navigate to `app/tests/frontend/index.html`.
3. Open the file using the VS Code Live Server extension.
4. Access the frontend through your browser.

The current frontend configuration uses the deployed Render backend.

For local frontend-backend testing, update the `API_URL` in `app/tests/frontend/script.js` to:

```javascript
const API_URL = "http://127.0.0.1:8000";
```

Make sure the local FastAPI backend is running before testing the frontend locally.

## ?? API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/admin/login` | Admin authentication |
| POST | `/appointments` | Create appointment |
| GET | `/appointments` | Get all appointments |
| GET | `/appointments/{id}` | Get appointment details |
| GET | `/appointments/availability` | Check available slots |
| PUT | `/appointments/{id}` | Reschedule appointment |
| PATCH | `/appointments/{id}/status` | Update appointment status |
| DELETE | `/appointments/{id}` | Cancel appointment |

Protected endpoints require valid authentication.

## ?? Sarvam AI Voice Agent Integration

Aarti integrates with Sarvam AI to support Tamil and English voice-based appointment management.

The voice agent communicates with the backend through configured API tools.

### Supported Voice Workflows

1. Check appointment availability.
2. Find appointments using a phone number.
3. Retrieve appointment details and status.
4. Book a new appointment.
5. Reschedule an existing appointment.
6. Cancel an appointment after user confirmation.

### Integration Architecture

```text
User
  |
  v
Sarvam AI Voice Agent
  |
  v
Configured API Tools
  |
  v
FastAPI Backend
  |
  v
Neon PostgreSQL Database
  |
  v
Frontend Admin Dashboard
```

The deployed backend is hosted on Render, allowing the external voice agent to access the API without requiring a local ngrok tunnel.

## ?? Automated Testing

The project uses Pytest for backend testing.

A separate test database configuration is used for local test execution.

The test configuration loads the dedicated `.env.test` file to keep test database operations separate from the main database.

Run the backend test suite:

```powershell
py -m pytest
```

### Latest Verified Local Backend Test Result

```text
17 passed
```

**Latest local verification: December 13, 2026.**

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

## ? Integration Testing Results

The following workflows were tested successfully using synthetic demonstration data.

| No. | Test Case | Result |
|---|---|---|
| 1 | Appointment Availability | PASS |
| 2 | Voice Appointment Booking | PASS |
| 3 | Find Appointment by Phone | PASS |
| 4 | Appointment Details Retrieval | PASS |
| 5 | Appointment Status Lookup | PASS |
| 6 | Voice Appointment Rescheduling | PASS |
| 7 | Voice Appointment Cancellation | PASS |
| 8 | Frontend Appointment Booking | PASS |
| 9 | Frontend Rescheduling | PASS |
| 10 | Frontend Cancellation | PASS |
| 11 | Mark Appointment as Completed | PASS |
| 12 | Frontend Dashboard Synchronization | PASS |

### Database Verification

The following operations were verified against the Neon PostgreSQL database:

- New appointments were saved successfully.
- Appointment availability reflected existing bookings.
- Rescheduled dates and times were updated.
- Cancelled appointments had their status changed to `cancelled`.
- Completed appointments had their status changed to `completed`.
- Frontend dashboard displayed updated records.

### Voice Agent Verification

- Tamil conversation and responses were tested.
- Availability tool returned the requested date and available slots.
- Booking tool returned a valid appointment ID.
- Find appointment tool retrieved matching appointment records.
- Reschedule tool updated an appointment successfully.
- Cancel tool cancelled an appointment after confirmation.
- Status enquiry returned appointment information.

## ??? Database

The application uses Neon PostgreSQL for cloud database storage.

- PostgreSQL database hosted on Neon.
- Separate branches for application and testing environments.
- Database connections handled using `pg8000`.
- Test database configuration maintained separately.

## ?? Continuous Integration

GitHub Actions is configured to run automated tests when code changes are pushed to GitHub.

Latest verified workflow:

- **Workflow:** Aarti AI Voice Agent Tests
- **Latest Successful Run:** #38
- **Commit:** `ac5480e`
- **Status:** Passed
- **Branch:** `main`

Additional verification:

- CodeQL #2: Successful
- CodeQL Setup #1: Successful
- Dependency Graph #1: Successful

## ?? Deployment

The application is deployed using Render.

- **Backend:** https://aarti-ai-voice-agent.onrender.com
- **Frontend:** https://aarti-ai-voice-agent-1.onrender.com
- **API Documentation:** https://aarti-ai-voice-agent.onrender.com/docs

The backend deployment is verified on commit `e407b62`.

The frontend is deployed separately as a Render Static Site.

## ?? Project Objective

The objective of this project is to develop a practical AI-powered dental clinic appointment management system while gaining hands-on experience in:

- Python backend development
- REST API development
- PostgreSQL database management
- Cloud deployment
- Frontend and backend integration
- AI voice-agent integration
- Tamil/English conversational interfaces
- API testing and validation
- Authentication and security fundamentals
- Automated testing
- Git and GitHub workflows
- Continuous Integration

## ?? Future Improvements

- Appointment reminders and notifications
- Improved speech recognition in noisy environments
- Enhanced role-based access control
- Advanced conversational AI capabilities
- Enhanced analytics dashboard
- Production-grade monitoring and logging

## ?? Security Notes

- Environment variables are used for database credentials and secret configuration.
- `.env` files are excluded from Git tracking.
- SQL queries use parameterized inputs.
- CORS settings are restricted to configured frontend origins.
- Admin authentication uses JWT-based token verification.
- Passwords are protected using Argon2 hashing.
- Protected API endpoints require authentication.
- Never commit database credentials, passwords, JWT secrets, or access tokens.

## ????? Developer

**Santhosh M**

B.E. Computer Science Engineering | 2028

**GitHub:**

https://github.com/Santhosh-cse14

**Project Repository:**

https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent

## ?? Disclaimer

This is an educational demonstration project.

All appointment records and patient details used during testing are synthetic demo data. This project does not create real clinic appointments.

Do not use real patient personal or medical information in the demonstration environment.

The application has not been validated or certified for production healthcare use.

---

**Project:** Aarti AI Voice Agent
**Latest Verification:** December 13, 2026
**Backend Tests:** 17 passed
**CI Workflow:** Successful
**Voice Integration:** Booking, Lookup, Rescheduling, and Cancellation Verified
