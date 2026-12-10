# 🦷 Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built using **Python, FastAPI, SQLite, HTML, CSS, JavaScript, and Sarvam AI**.

Aarti is an AI-powered dental clinic receptionist that supports appointment management through a web dashboard, REST APIs, and Tamil/English voice interaction.

This project demonstrates practical backend development, database integration, AI voice-agent integration, and automated software testing.

## 🚀 Features

### Appointment Management
- Book dental appointments
- View all appointments
- View individual appointment details
- Reschedule appointments
- Cancel appointments
- Mark appointments as completed
- Search appointments by patient name or phone number
- Filter appointments by status

### AI Voice Agent
- Tamil and English voice interaction
- AI-powered dental clinic receptionist
- Voice-based appointment booking
- Check appointment availability
- Find existing appointments
- Confirm appointment details
- Reschedule appointments
- Cancel appointments after user confirmation
- Sarvam AI API integration

### Dashboard and Backend
- Admin dashboard with appointment analytics
- REST API using FastAPI
- SQLite database integration
- Input validation
- Secure frontend rendering
- Automated testing using Pytest
- GitHub Actions CI workflow

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| SQLite | Database management |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Sarvam AI | AI voice-agent integration |
| ngrok | Exposing local backend for external integration |
| Pytest | Automated testing |
| Git & GitHub | Version control |
| GitHub Actions | Continuous integration |

## 📁 Project Structure

```text
Aarti_AI_Voice_Agent/
│
├── app/
│   ├── database/
│   │   └── db.py
│   │
│   ├── routes/
│   ├── services/
│   ├── tests/
│   │   └── frontend/
│   │       ├── index.html
│   │       ├── script.js
│   │       └── style.css
│   │
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── config.py
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── .gitignore
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent.git
```

### 2. Open the Project Folder

```bash
cd Aarti-AI-Voice-Agent
```

### 3. Create a Virtual Environment

```bash
py -m venv .venv
```

### 4. Activate the Virtual Environment

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
py -m pip install -r requirements.txt
```

## ▶️ Run the Backend

Start the FastAPI application:

```bash
py -m uvicorn app.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

### API Documentation

FastAPI provides interactive API documentation.

Open:

http://127.0.0.1:8000/docs

## 🌐 Run the Frontend

1. Open the project in VS Code.
2. Navigate to `app/tests/frontend/index.html`.
3. Open the file using the VS Code Live Server extension.
4. Access the frontend through the browser.

The frontend communicates with the local FastAPI backend.

## 🤖 AI Voice Agent Integration

Aarti AI Voice Agent integrates with Sarvam AI for Tamil and English voice-based interactions.

The backend API is connected to the voice agent through API tools.

### Supported Voice Workflows

- Check appointment availability
- Find appointments using a phone number
- Search appointments by date
- Confirm appointment details
- Book appointments
- Reschedule appointments
- Cancel appointments after confirmation

**Integration Setup:**

- FastAPI backend
- Sarvam AI voice agent
- API tool configuration
- ngrok tunnel for external API access

Note: The backend and ngrok tunnel must be running when using the locally hosted API with the external voice agent.

## 🧪 Automated Testing

Run the test suite:

```bash
py -m pytest
```

The project uses Pytest for automated backend testing.

**Latest verified backend test result:**

```text
9 passed
```

## ✅ Integration Test Results

The following AI voice-agent workflows were tested successfully.

| No. | Integration Test | Result |
|---|---|---|
| 1 | Appointment Availability | PASS |
| 2 | Find Appointment | PASS |
| 3 | Date-based Appointment Search | PASS |
| 4 | Appointment Confirmation | PASS |
| 5 | Reschedule Appointment | PASS |
| 6 | Cancel Appointment | PASS |

**Overall Integration Test Result: 6/6 PASSED**

### Database Verification

Reschedule and cancellation workflows were verified against the backend database.

- Reschedule: Updated appointment date and time successfully.
- Cancellation: Appointment status successfully changed to `cancelled`.

## 🔄 Continuous Integration

GitHub Actions is configured to run automated tests when code changes are pushed to GitHub.

Latest verified workflow:

- Workflow: Aarti AI Voice Agent Tests
- Commit: `118cee6`
- Status: Successful

This helps maintain backend test reliability and database isolation.

## 🎯 Project Objective

The objective of this project is to develop a practical AI-powered dental clinic appointment management system while gaining hands-on experience in:

- Python backend development
- REST API development
- Database management
- Frontend and backend integration
- AI and voice-agent integration
- API testing
- Input validation and secure rendering
- Automated testing
- Git and GitHub workflows
- Continuous Integration

## 🔮 Future Improvements

- Advanced conversational AI capabilities
- Improved voice recognition in noisy environments
- Appointment reminders and notifications
- Production database integration
- Cloud deployment
- Authentication and role-based access control
- Enhanced analytics dashboard

## 👨‍💻 Developer

**Santhosh M**

B.E. Computer Science Engineering | 2028

**GitHub:**  
https://github.com/Santhosh-cse14

**Project Repository:**  
https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent

## ⚠️ Disclaimer

This is an educational demonstration project.

Use dummy patient data only. Do not store real patient medical or personal information.

The appointment records and clinic interactions used during testing are demonstration data and do not represent real clinic bookings.
## Latest End-to-End Verification (December 10, 2026)

The following workflows were tested successfully:

- [x] Appointment availability check
- [x] Appointment booking through the AI voice agent
- [x] Appointment lookup by phone number
- [x] Appointment details verification
- [x] Appointment rescheduling
- [x] Appointment cancellation
- [x] Database verification after booking, rescheduling, and cancellation
- [x] Invalid appointment ID handling (404 Not Found)
- [x] Frontend dashboard, search, and filters
- [x] Backend automated tests (9 passed)

All appointment workflows were tested using demo data. No real patient appointments were created.