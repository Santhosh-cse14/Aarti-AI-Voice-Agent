

# ðŸ¦· Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built using **Python, FastAPI, Neon PostgreSQL, HTML, CSS, JavaScript, and Sarvam AI**.

Aarti is an AI dental clinic receptionist that supports appointment management through a web dashboard, REST APIs, and Tamil/English voice interactions.

This project demonstrates backend development, cloud database integration, AI voice-agent integration, frontend development, and automated software testing.

## ðŸš€ Live Demo

- **Backend API:** https://aarti-ai-voice-agent.onrender.com
- **API Documentation:** https://aarti-ai-voice-agent.onrender.com/docs
- **Frontend Dashboard:** https://aarti-ai-voice-agent-1.onrender.com

*Note: Hosted services may take some time to wake up when using a free hosting plan.*

## âœ¨ Features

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
- Frontend HTML escaping for displayed data
- Automated testing using Pytest
- GitHub Actions CI workflow

## ðŸ“¸ Dashboard Preview

![Aarti AI Voice Agent Dashboard](dashboard.png)

## ðŸ› ï¸ Tech Stack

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
| Render | Cloud deployment |
| Pytest | Automated testing |
| Git & GitHub | Version control |
| GitHub Actions | Continuous integration |

## ðŸ“ Project Structure

```text
Aarti-AI-Voice-Agent/
â”‚
â”œâ”€â”€ .github/
â”‚   â””â”€â”€ workflows/
â”‚       â””â”€â”€ main.yml
â”‚
â”œâ”€â”€ app/
â”‚   â”œâ”€â”€ database/
â”‚   â”‚   â”œâ”€â”€ __init__.py
â”‚   â”‚   â””â”€â”€ db.py
â”‚   â”‚
â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â”œâ”€â”€ __init__.py
â”‚   â”‚   â””â”€â”€ appointments.py
â”‚   â”‚
â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”œâ”€â”€ __init__.py
â”‚   â”‚   â”œâ”€â”€ appointment_service.py
â”‚   â”‚   â””â”€â”€ clinic_service.py
â”‚   â”‚
â”‚   â”œâ”€â”€ tests/
â”‚   â”‚   â”œâ”€â”€ conftest.py
â”‚   â”‚   â”œâ”€â”€ test_appointments.py
â”‚   â”‚   â””â”€â”€ frontend/
â”‚   â”‚       â”œâ”€â”€ index.html
â”‚   â”‚       â”œâ”€â”€ script.js
â”‚   â”‚       â””â”€â”€ style.css
â”‚   â”‚
â”‚   â”œâ”€â”€ main.py
â”‚   â”œâ”€â”€ models.py
â”‚   â””â”€â”€ schemas.py
â”‚
â”œâ”€â”€ .gitignore
â”œâ”€â”€ requirements.txt
â””â”€â”€ README.md
```

## âš™ï¸ Local Installation and Setup

### Prerequisites

- Python 3.12 (the version configured in GitHub Actions)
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

### 3. Create a Virtual Environment

Windows PowerShell:

```powershell
py -3.12 -m venv .venv
```

### 4. Activate the Virtual Environment

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```powershell
py -m pip install -r requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your own Neon PostgreSQL connection string:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
```

Replace the placeholder values with your actual Neon database credentials.

**Important:** Never commit `.env` files, database passwords, API keys, or other secrets to GitHub. The `.gitignore` file already excludes `.env`.

## â–¶ï¸ Run the Backend

Start the FastAPI application:

```powershell
py -m uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

### API Documentation

Open the interactive Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

## ðŸŒ Run the Frontend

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

## ðŸ¤– Sarvam AI Voice Agent Integration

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

## ðŸ§ª Automated Testing

Run the backend test suite:

```powershell
py -m pytest
```

Latest verified local backend test result:

```text
11 passed
```

## âœ… Integration Testing Results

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

## ðŸ”„ Continuous Integration

GitHub Actions is configured to run automated tests when code changes are pushed to GitHub or when a pull request is opened against the `main` branch.

- CI platform: GitHub Actions
- Test framework: Pytest
- Configured Python version: 3.12
- Database connection: GitHub Actions secret named `DATABASE_URL`

Latest verified workflow status: Successful.

## ðŸŽ¯ Project Objective

The objective of this project is to develop a practical AI-powered dental clinic appointment management system while gaining hands-on experience in:

- Python backend development
- REST API development
- PostgreSQL database management
- Cloud deployment
- Frontend and backend integration
- AI voice-agent integration
- Tamil/English conversational interfaces
- API testing and validation
- Automated testing
- Git and GitHub workflows
- Continuous Integration

## ðŸ”® Future Improvements

- Appointment reminders and notifications
- Improved speech recognition in noisy environments
- Authentication and role-based access control
- Advanced conversational AI capabilities
- Enhanced analytics dashboard
- Production-grade monitoring and logging

## ðŸ‘¨â€ðŸ’» Developer

**Santhosh M**

B.E. Computer Science Engineering | 2028

**GitHub:**
https://github.com/Santhosh-cse14

**Project Repository:**
https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent

## âš ï¸ Disclaimer

This is an educational demonstration project.

All appointment records and patient details used during testing are synthetic demo data. This project does not create real clinic appointments.

Do not use real patient personal or medical information in the demonstration environment.

---

**Project:** Aarti AI Voice Agent
**Latest End-to-End Verification:** December 11, 2026
**Backend Tests:** 11 passed
**Voice Integration:** Booking, Lookup, Rescheduling, and Cancellation Verified
