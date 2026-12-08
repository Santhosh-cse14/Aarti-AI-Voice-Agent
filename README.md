# 🦷 Aarti AI Voice Agent

An AI-powered dental clinic appointment management system built using **Python, FastAPI, SQLite, HTML, CSS, and JavaScript**.

The project provides a web-based appointment management dashboard and REST API to manage dental clinic appointments efficiently.

## 🚀 Features

- Book dental appointments
- View all appointments
- View individual appointment details
- Reschedule appointments
- Cancel appointments
- Mark appointments as completed
- Search appointments by patient name or phone number
- Filter appointments by status
- Admin dashboard with appointment analytics
- REST API using FastAPI
- SQLite database integration
- Input rendering security improvements
- Automated testing using Pytest
- GitHub Actions CI workflow

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| SQLite | Database |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Pytest | Automated testing |
| GitHub Actions | Continuous integration |

## 📁 Project Structure

```text
Aarti_AI_Voice_Agent/
│
├── app/
│   ├── database/
│   │   └── db.py
│   ├── routes/
│   ├── services/
│   ├── tests/
│   │   └── frontend/
│   │       ├── index.html
│   │       └── script.js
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

### 1. Clone the repository

```bash
git clone https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent.git
```

### 2. Open the project folder

```bash
cd Aarti-AI-Voice-Agent
```

### 3. Create a virtual environment

```bash
py -m venv .venv
```

### 4. Activate the virtual environment (Windows PowerShell)

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
py -m pip install -r requirements.txt
```

## ▶️ Run the Application

Start the FastAPI backend:

```bash
py -m uvicorn app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

### API Documentation

FastAPI automatically provides interactive API documentation.

Open:

`http://127.0.0.1:8000/docs`

## 🌐 Run the Frontend

1. Open `app/tests/frontend/index.html` in VS Code.
2. Start it using the Live Server extension.
3. Open the frontend in your browser.

The frontend is configured to communicate with the local FastAPI backend.

## 🧪 Run Tests

Run the automated test suite:

```bash
py -m pytest
```

The project uses Pytest and GitHub Actions to automate testing when changes are pushed to GitHub.

## 🎯 Project Objective

The objective of this project is to build a practical dental clinic appointment management application while gaining hands-on experience in:

- Backend development
- REST API design
- Database integration
- Frontend and backend communication
- Input validation and secure rendering
- Automated testing
- Git and GitHub workflows
- Continuous Integration (CI)

## 🔮 Future Improvements

- Tamil and English AI voice interaction
- Voice-based appointment booking
- AI-powered patient query handling
- Improved voice-agent integration

## 👨‍💻 Developer

**Santhosh M**

B.E. Computer Science Engineering | 2028

GitHub: [Santhosh-cse14](https://github.com/Santhosh-cse14)

Project Repository: [Aarti AI Voice Agent](https://github.com/Santhosh-cse14/Aarti-AI-Voice-Agent)

## ⚠️ Disclaimer

This is an educational demonstration project. Use dummy patient data only. Do not store real patient medical or personal information.
