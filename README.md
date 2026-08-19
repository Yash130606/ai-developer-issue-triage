# 🤖 AI Developer Issue Triage

<p align="center">
  <strong>AI-powered issue analysis, intelligent triage, and engineering operations platform.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.13-blue?logo=python" />
  <img src="https://img.shields.io/badge/FastAPI-REST%20API-009688?logo=fastapi" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/SQLAlchemy-ORM-red" />
  <img src="https://img.shields.io/badge/Pytest-Tested-green?logo=pytest" />
  <img src="https://img.shields.io/badge/JWT-Authentication-purple" />
  <img src="https://img.shields.io/badge/AI-LLM%20Powered-orange" />
</p>

---

## 📌 Overview

**AI Developer Issue Triage** is a full-stack engineering operations platform designed to help development teams automatically analyze, classify, prioritize, and route software issues.

Instead of relying entirely on manual ticket analysis, the platform uses an AI provider to analyze an issue and generate:

- 🏷️ Issue category
- ⚠️ Severity
- 🚨 Priority
- 👥 Assigned engineering team
- 🔍 Possible root cause
- 💡 Recommended action
- 🎯 AI confidence score

The system then applies deterministic business rules to normalize and validate the AI output before updating the issue.

The platform also provides:

- 🔐 User registration and JWT authentication
- 👨‍💼 Authority-side issue management
- 🕒 Complete issue history and audit trail
- 📊 Engineering Command Center
- 🔎 Issue search and filtering
- 🔄 Real-time synchronization between issue details and dashboard
- 🧪 Automated backend tests
- 🎨 Professional React frontend

---

# 🎯 Problem Statement

Software development teams receive a large number of issues every day.

Manually reviewing every issue can lead to:

- Slow triage
- Incorrect priority assignment
- Issues being routed to the wrong team
- Inconsistent severity classification
- Repeated investigation effort
- Poor visibility into the overall issue landscape

This project addresses the problem by introducing an **AI-assisted issue triage workflow**.

### Traditional workflow

```text
Developer
    ↓
Creates Issue
    ↓
Manual Review
    ↓
Manual Classification
    ↓
Manual Priority Assignment
    ↓
Manual Team Assignment
    ↓
Investigation
    ↓
Resolution
```

### AI-powered workflow

```text
Developer
    ↓
Create Issue
    ↓
FastAPI
    ↓
Issue Service
    ↓
AI Service
    ↓
LLM Provider
    ↓
AI Analysis
    ↓
Validation + Business Rules
    ↓
Database
    ↓
Authority Review
    ↓
Status Update
    ↓
Dashboard
```

---

# ✨ Key Features

## 🤖 AI-Powered Triage

The AI service analyzes issue title and description and generates structured triage information.

```text
Issue
 ↓
AI Provider
 ↓
Category
Severity
Priority
Team
Possible Cause
Recommendation
Confidence
```

The AI response is validated through a Pydantic schema before it is accepted by the application.

---

## 🧠 Deterministic Business Rules

AI output is not blindly trusted.

The application applies deterministic rules to normalize:

- Team assignment
- Priority
- Severity-based priority adjustments

For example:

```text
Critical + P1 → P1
Medium + P1   → P2
Low + P3      → P3
Invalid       → P3
```

This creates a hybrid architecture:

```text
LLM Intelligence
       +
Deterministic Business Rules
       ↓
Reliable Triage Result
```

---

# 🔐 Authentication

The platform includes authentication using:

- User registration
- User login
- Password hashing
- JWT access tokens
- Role information
- Protected API requests

Supported roles include:

```text
DEVELOPER
AUTHORITY
```

The authentication flow is:

```text
Register
   ↓
Password Hashing
   ↓
User Database
   ↓
Login
   ↓
JWT Token
   ↓
Frontend localStorage
   ↓
Authenticated API Requests
```

Sensitive credentials such as:

```text
SECRET_KEY
OPENROUTER_API_KEY
```

are stored in `.env` and excluded from Git using `.gitignore`.

---

# 👨‍💼 Authority Workflow

The platform supports an authority-side workflow for managing issues.

An authority can:

- View issues
- Open issue details
- Review AI analysis
- Change status
- Change priority
- Reassign engineering team
- Review issue history
- Track previous changes

Example:

```text
Issue Created
     ↓
AI Analysis
     ↓
IN_PROGRESS
     ↓
Authority Review
     ↓
Priority / Team / Status Update
     ↓
RESOLVED
```

---

# 🕒 Issue History & Audit Trail

Every important issue operation can be recorded in the issue history system.

History events contain:

```text
ID
Issue ID
Event Type
Description
Old Value
New Value
Created At
```

This allows the system to maintain an audit trail instead of only storing the current state.

Example:

```text
Issue #8

OPEN
 ↓
AI ANALYSIS
 ↓
IN_PROGRESS
 ↓
TEAM: BACKEND
 ↓
PRIORITY: P2
 ↓
RESOLVED
```

---

# 📊 Command Center

The frontend includes an engineering operations dashboard.

The Command Center provides an overview of:

- Total issues
- Open issues
- In-progress issues
- Resolved issues
- Issue status distribution
- Priority distribution
- Team distribution

Example dashboard metrics:

```text
┌──────────────┐
│ Total Issues │
│      17      │
└──────────────┘

┌──────────────┐
│     Open     │
│       7      │
└──────────────┘

┌──────────────┐
│ In Progress  │
│       6      │
└──────────────┘

┌──────────────┐
│   Resolved   │
│       4      │
└──────────────┘
```

The dashboard obtains issue data from the backend and reflects updated issue states.

---

# 🏗️ System Architecture

![System Architecture](docs/images/system-architecture.png)

The system follows a layered architecture.

```text
                    ┌─────────────────────┐
                    │      Developer      │
                    │   React Web / API   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │      FastAPI        │
                    │     API Layer       │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    Service Layer    │
                    │  Business Logic     │
                    └───────┬───────┬─────┘
                            │       │
                  ┌─────────┘       └─────────┐
                  ▼                           ▼
        ┌──────────────────┐        ┌──────────────────┐
        │   SQL Database   │        │    AI Service    │
        │                  │        │                  │
        │ Issues           │        │ LLM Provider     │
        │ Users            │        │ Classification   │
        │ AI Analysis      │        │ RCA              │
        │ Issue History    │        │ Recommendation   │
        └──────────────────┘        └────────┬─────────┘
                                             │
                                             ▼
                                  ┌────────────────────┐
                                  │ Validation + Rules │
                                  └─────────┬──────────┘
                                            │
                                            ▼
                                  ┌────────────────────┐
                                  │   Database Update  │
                                  └────────────────────┘
```

---

# 🔄 End-to-End Request Flow

![Request Flow](docs/images/request-flow.png)

A typical issue analysis request follows this flow:

```text
1. Developer creates issue
              ↓
2. FastAPI receives request
              ↓
3. Pydantic validates request
              ↓
4. IssueService processes request
              ↓
5. IssueRepository stores issue
              ↓
6. AIService analyzes issue
              ↓
7. AI Provider / LLM generates analysis
              ↓
8. Pydantic validates AI response
              ↓
9. Triage rules normalize AI output
              ↓
10. Issue is updated
              ↓
11. AI analysis is stored
              ↓
12. API returns structured JSON
              ↓
13. React frontend displays result
```

---

# 🧰 Technology Stack

![Technology Stack](docs/images/technology-stack.png)

## Backend

| Technology | Purpose |
|---|---|
| Python | Core backend language |
| FastAPI | REST API framework |
| Pydantic | Request/response validation |
| SQLAlchemy | ORM and database access |
| SQLite | Local development database |
| JWT | Authentication |
| Passlib | Password hashing |
| Python-JOSE | JWT encoding/decoding |
| Pytest | Automated testing |

## Frontend

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| Vite | Frontend development/build tool |
| JavaScript | Frontend logic |
| CSS | UI styling |
| Fetch API | Backend communication |

## AI

| Technology | Purpose |
|---|---|
| LLM API | AI-powered issue analysis |
| AI Provider Interface | Provider abstraction |
| Pydantic | AI output validation |
| Triage Rules | Deterministic validation |

## Development Tools

```text
VS Code
Git
GitHub
PowerShell
npm
pytest
Uvicorn
```

---

# 📁 Project Structure

![Project Structure](docs/images/project-structure.png)

Current project structure:

```text
ai-developer-issue-triage/
│
├── app/
│   │
│   ├── ai/
│   │   ├── base.py
│   │   └── openrouter_provider.py
│   │
│   ├── api/
│   │   ├── auth.py
│   │   ├── dependencies.py
│   │   └── issues.py
│   │
│   ├── core/
│   │   └── security.py
│   │
│   ├── database/
│   │   ├── connection.py
│   │   └── dependencies.py
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── issue.py
│   │   ├── issue_history.py
│   │   ├── analysis.py
│   │   └── user.py
│   │
│   ├── repositories/
│   │   ├── issue_repository.py
│   │   ├── analysis_repository.py
│   │   ├── issue_history_repository.py
│   │   └── user_repository.py
│   │
│   ├── schemas/
│   │   ├── issue.py
│   │   ├── ai_analysis.py
│   │   └── auth.py
│   │
│   ├── services/
│   │   ├── ai_service.py
│   │   ├── issue_service.py
│   │   ├── issue_history_service.py
│   │   ├── auth_service.py
│   │   └── triage_rules.py
│   │
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── IssueTable.jsx
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── CreateIssue.jsx
│   │   │   ├── IssueHistory.jsx
│   │   │   ├── IssueDetails.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── tests/
│   ├── test_ai_failure.py
│   ├── test_ai_service.py
│   ├── test_api.py
│   ├── test_issue_repository.py
│   └── test_triage_rules.py
│
├── docs/
│   └── images/
│       ├── system-architecture.png
│       ├── technology-stack.png
│       ├── request-flow.png
│       └── project-structure.png
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

---

# 🔌 API Endpoints

## Authentication

### Register

```http
POST /auth/register
```

Example:

```json
{
  "name": "System Administrator",
  "email": "admin@company.com",
  "password": "your-password",
  "role": "AUTHORITY"
}
```

### Login

```http
POST /auth/login
```

Returns a JWT access token.

---

## Issues

### Create Issue

```http
POST /issues
```

### Get All Issues

```http
GET /issues
```

### Get Issue

```http
GET /issues/{issue_id}
```

### Update Issue

```http
PUT /issues/{issue_id}
```

### Delete Issue

```http
DELETE /issues/{issue_id}
```

### AI Analysis

```http
POST /issues/{issue_id}/analyze
```

### Issue History

```http
GET /issues/{issue_id}/history
```

---

# 🧪 Testing

The backend contains automated tests for:

- AI analysis
- AI provider failure handling
- Issue APIs
- Issue repository
- Team normalization
- Priority normalization
- Severity/priority business rules

Run all tests:

```bash
pytest -v
```

Current test result:

```text
14 passed
```

Example:

```text
=====================================================
14 passed
=====================================================
```

The AI failure test also verifies that provider failures are handled instead of crashing the application.

---

# 🛡️ Error Handling

The application handles multiple failure scenarios.

Examples include:

```text
Issue not found
       ↓
HTTP 404
```

```text
Invalid AI response
       ↓
AIServiceError
       ↓
HTTP 503
```

```text
Invalid request
       ↓
Pydantic validation
       ↓
HTTP 422
```

This prevents malformed AI responses and invalid requests from silently corrupting issue data.

---

# 🧠 AI Provider Abstraction

The AI service uses an abstraction layer rather than directly coupling business logic to a specific LLM.

Conceptually:

```text
             ┌─────────────────┐
             │   AIService     │
             └────────┬────────┘
                      │
                      ▼
             ┌─────────────────┐
             │   AIProvider    │
             │   Interface     │
             └────────┬────────┘
                      │
             ┌────────┴─────────┐
             ▼                  ▼
      OpenRouter Provider   Future Provider
```

This makes it possible to change the underlying AI provider without rewriting the entire business layer.

---

# 🏛️ Architecture Principles

The backend follows separation of concerns.

### API Layer

Responsible for:

```text
HTTP requests
HTTP responses
Dependency injection
Exception handling
```

### Service Layer

Responsible for:

```text
Business logic
AI orchestration
Triage rules
Authentication logic
History management
```

### Repository Layer

Responsible for:

```text
Database operations
CRUD
Data persistence
```

### Model Layer

Responsible for:

```text
Database schema representation
```

### Schema Layer

Responsible for:

```text
Request validation
Response validation
AI response validation
```

This separation makes the application easier to test, maintain, and extend.

---

# 🔄 Data Flow Example

Suppose a developer reports:

```text
Title:
Application crashes during PDF upload

Description:
The application crashes when a PDF larger than 20 MB is uploaded.
```

The AI service may produce:

```json
{
  "category": "Crash",
  "severity": "High",
  "priority": "P2",
  "assigned_team": "BACKEND",
  "possible_cause": "File size limit or memory exhaustion",
  "recommendation": "Review upload limits and implement streaming/chunked processing",
  "confidence": 0.85
}
```

The application validates this response and applies its own business rules before persisting the result.

The authority can then review and update:

```text
Status
Priority
Assigned Team
```

The updated information becomes visible in:

```text
Issue Details
      ↓
Issue History
      ↓
Command Center
```

---

# 🔐 Environment Configuration

Create a `.env` file in the project root:

```env
DATABASE_URL=sqlite:///./issue_triage.db

SECRET_KEY=your-generated-secret-key

OPENROUTER_API_KEY=your-openrouter-api-key
```

### Important

Never commit `.env` to GitHub.

The repository `.gitignore` excludes:

```text
.env
.venv/
__pycache__/
*.db
node_modules/
.pytest_cache/
```

---

# 🚀 Backend Setup

## 1. Clone the repository

```bash
git clone https://github.com/Yash130606/ai-developer-issue-triage.git
```

```bash
cd ai-developer-issue-triage
```

## 2. Create virtual environment

Windows:

```powershell
python -m venv .venv
```

Activate:

```powershell
.\.venv\Scripts\Activate.ps1
```

## 3. Install dependencies

```powershell
pip install -r requirements.txt
```

## 4. Configure environment variables

Create:

```text
.env
```

and add the required configuration.

## 5. Start backend

```powershell
uvicorn app.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

---

# 🚀 Frontend Setup

Open another terminal:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm install
```

Start Vite:

```powershell
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🖥️ Application Workflow

The application provides three primary operational areas.

## 1. Developer Portal

```text
Create Issue
     ↓
Submit
     ↓
Issue Created
     ↓
AI Analysis
```

---

## 2. Issue History

```text
All Issues
     ↓
Search
     ↓
Filter
     ↓
Select Issue
     ↓
View Details
     ↓
Review AI Analysis
```

---

## 3. Command Center

```text
Total Issues
Open
In Progress
Resolved
     ↓
Status Distribution
     ↓
Priority Distribution
     ↓
Team Distribution
```

This provides an operational view for engineering authorities.

---

# 📈 Why This Project Is Different From a Basic CRUD Application

This project is not simply:

```text
Create
Read
Update
Delete
```

It combines:

```text
                    ┌──────────────┐
                    │ React UI     │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │ FastAPI      │
                    └──────┬───────┘
                           │
              ┌────────────┴────────────┐
              │                         │
       ┌──────▼───────┐         ┌──────▼───────┐
       │ Business     │         │ AI Service   │
       │ Logic        │         │              │
       └──────┬───────┘         └──────┬───────┘
              │                        │
              └───────────┬────────────┘
                          │
                   ┌──────▼───────┐
                   │ Validation   │
                   │ + Rules      │
                   └──────┬───────┘
                          │
                   ┌──────▼───────┐
                   │ SQL Database │
                   └──────────────┘
```

It demonstrates:

- REST API design
- Layered architecture
- OOP
- Repository pattern
- Service layer
- AI integration
- Structured AI validation
- Authentication
- Authorization concepts
- Database persistence
- Audit history
- Frontend/backend integration
- Automated testing
- Error handling
- Git/GitHub workflow

---

# 🎯 Future Improvements

Possible future extensions include:

- [ ] PostgreSQL production deployment
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Role-based route protection
- [ ] Pagination for large issue datasets
- [ ] Advanced analytics
- [ ] Email/Slack notifications
- [ ] AI-generated duplicate issue detection
- [ ] Semantic issue search using embeddings
- [ ] Vector database integration
- [ ] Multi-provider LLM fallback
- [ ] Production observability and logging
- [ ] Cloud deployment

---

# 📊 Current Status

| Component | Status |
|---|---|
| FastAPI Backend | ✅ Complete |
| Issue CRUD | ✅ Complete |
| AI Analysis | ✅ Complete |
| AI Failure Handling | ✅ Complete |
| AI Validation | ✅ Complete |
| Triage Rules | ✅ Complete |
| React Frontend | ✅ Complete |
| Issue History | ✅ Complete |
| Authority Workflow | ✅ Complete |
| Dashboard | ✅ Complete |
| JWT Authentication | ✅ Complete |
| User Registration | ✅ Complete |
| User Login | ✅ Complete |
| Audit Trail | ✅ Complete |
| Automated Tests | ✅ Complete |
| GitHub Repository | ✅ Complete |

---

# 💼 Interview Talking Points

This project demonstrates practical knowledge of:

### Backend

```text
Python
FastAPI
REST APIs
SQLAlchemy
Pydantic
Dependency Injection
Repository Pattern
Service Layer
Exception Handling
```

### AI / GenAI

```text
LLM Integration
AI Provider Abstraction
Structured AI Output
AI Response Validation
Confidence Scoring
Deterministic Triage Rules
```

### Security

```text
Password Hashing
JWT Authentication
Environment Variables
Bearer Token Authentication
```

### Frontend

```text
React
Component-Based Architecture
API Integration
State Management
Dashboard UI
Authentication Flow
```

### Engineering

```text
Unit Testing
Git
GitHub
Layered Architecture
Separation of Concerns
Audit Logging
Error Handling
```

---

# 🧪 Test Coverage

The current test suite verifies the core backend functionality:

```text
AI Service
      │
      ├── Successful analysis
      └── Provider failure

Issue API
      │
      ├── Existing issue
      └── Missing issue

Repository
      │
      └── Issue retrieval

Triage Rules
      │
      ├── Team normalization
      ├── Priority normalization
      ├── Invalid priority handling
      ├── Critical → P1
      ├── High P1 → P1
      ├── Medium P1 → P2
      └── Low P3 → P3
```

Run:

```bash
pytest -v
```

---

# 🌟 Key Benefits

- ⚡ Faster issue triage
- 🤖 AI-assisted engineering analysis
- 🎯 Consistent priority and team assignment
- 🔍 Root-cause and recommendation generation
- 🛡️ Validated AI outputs
- 🔐 Secure authentication
- 🕒 Auditable issue history
- 📊 Operational visibility
- 🧩 Modular architecture
- 🧪 Automated testing
- 🚀 Extensible AI provider architecture

---

# 👨‍💻 Author

**Yash**

Electronics & Telecommunication Engineering

Interested in:

```text
AI Engineering
Generative AI
Backend Development
Embedded AI
Computer Vision
Software Architecture
```

---

# ⭐ Project Vision

> **Smarter Analysis. Faster Resolution. Better Engineering Outcomes.**

The goal of this project is to demonstrate how modern AI systems can be integrated with traditional backend engineering, business rules, databases, authentication, testing, and frontend applications to create a practical engineering operations platform.

If you find the project useful, consider giving it a ⭐ on GitHub.