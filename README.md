<div align="center">

# MAARS Enterprise

### Multi-Agent Autonomous Research System

**An AI-powered platform that autonomously plans, writes, and manages IEEE-style academic research papers using multi-agent orchestration.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3ECF8E?logo=supabase)](https://supabase.com)
[![Gemini](https://img.shields.io/badge/Google-Gemini%202.5%20Pro-4285F4?logo=google)](https://ai.google.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com)

</div>

---

## Overview

MAARS Enterprise automates the full lifecycle of academic research — from topic discovery to a fully written, citation-backed IEEE paper. Specialized AI agents handle each phase independently: planning, writing, reviewing, and exporting — all streamed in real time to the user.

---

## Features

| Feature | Description |
|---------|-------------|
| 🤖 **Autonomous Research Generation** | Describe a topic and MAARS generates a complete IEEE paper |
| 🧠 **Multi-Agent Architecture** | Dedicated agents for Planning, Writing, Editing, and Review |
| 📋 **Interactive Planner** | Review and refine the outline before full paper generation begins |
| 🔍 **Live Web Search** | Tavily-powered search grounds every section with real citations |
| 🔎 **Plagiarism Check** | Web-search based similarity scoring with matched source links |
| 📚 **Paper Library** | Save papers privately or publish to the community library |
| 📥 **Export** | Download papers as PDF or DOCX |
| 🔐 **Enterprise Auth** | Supabase-powered signup, login, email confirmation, and password recovery |

---

## Tech Stack

**Frontend**
- Next.js 14 (App Router), TypeScript, React 18
- Tailwind CSS, Lucide React
- Supabase Auth SSR (`@supabase/ssr`)

**Backend**
- FastAPI, Python 3.10+, Uvicorn
- LangChain + `langchain-google-genai` (Gemini 2.5 Pro)
- Tavily Search API
- FPDF2 (PDF generation), python-docx (DOCX generation)

**Infrastructure**
- Supabase (PostgreSQL + Auth)

---

## Project Structure

```
maars-enterprise/
├── frontend/
│   ├── app/
│   │   ├── login/                  # Sign in
│   │   ├── signup/                 # Register (name, profession, email, password)
│   │   ├── forgot-password/        # Request password reset email
│   │   ├── reset-password/         # Set new password via reset link
│   │   ├── dashboard/              # Home dashboard
│   │   ├── planner/                # Research planner
│   │   ├── editor/                 # Paper editor
│   │   ├── library/                # Paper library
│   │   └── auth/callback/          # Supabase auth callback
│   ├── components/
│   │   ├── features/               # Auth, dashboard, editor components
│   │   ├── layout/                 # Header, Sidebar
│   │   └── ui/                     # Buttons, Inputs, Cards
│   ├── hooks/                      # Custom React hooks
│   ├── utils/supabase/             # Supabase client (browser, server, middleware)
│   └── middleware.ts               # Route protection
│
└── backend/
    ├── main.py                     # FastAPI app + all endpoints
    ├── requirements.txt
    └── .env                        # API keys (not committed)
```

---

## Architecture & Flow Diagrams

### System Architecture

```mermaid
graph TD
    Client[Next.js Frontend]
    API[FastAPI Backend :8001]
    LLM[AI Agents\nGemini 2.5 Pro via LangChain]
    DB[(Supabase PostgreSQL)]
    Auth[Supabase Auth]
    Search[Tavily Search API]

    Client <-->|REST / JSON| API
    Client <-->|Auth Flow| Auth
    API <-->|Orchestrates agents| LLM
    LLM <-->|Web search & citations| Search
    API <-->|CRUD| DB
```

### Autonomous Research Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant PlannerAgent
    participant WriterAgent

    User->>Frontend: Enter topic & profession
    Frontend->>Backend: POST /suggest_topics
    Backend-->>Frontend: 3 AI-suggested topics

    User->>Frontend: Select or enter topic
    Frontend->>Backend: POST /plan_research
    Backend->>PlannerAgent: Initialize planning
    PlannerAgent-->>Backend: IEEE outline + sources
    Backend-->>Frontend: Display outline for review

    User->>Frontend: Approve outline
    Frontend->>Backend: POST /write_paper
    Backend->>WriterAgent: Stream sections
    activate WriterAgent
    WriterAgent-->>Backend: Generate each section with citations
    Backend-->>Frontend: Stream content in real time
    deactivate WriterAgent

    Frontend-->>User: Full research paper displayed
```

### Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Supabase
    participant Email

    Note over User,Email: Sign Up
    User->>Frontend: Fill signup form (name, profession, email, password)
    Frontend->>Supabase: auth.signUp() with user metadata
    Supabase-->>Email: Send confirmation email
    Supabase-->>Frontend: Pending confirmation state
    User->>Email: Click confirmation link
    Email->>Supabase: Verify token
    Supabase-->>Frontend: /auth/callback → redirect to app

    Note over User,Email: Forgot Password
    User->>Frontend: Click "Forgot password?"
    Frontend->>Supabase: auth.resetPasswordForEmail()
    Supabase-->>Email: Send reset link
    User->>Email: Click reset link
    Email->>Frontend: /auth/callback?next=/reset-password
    Frontend->>Supabase: auth.updateUser({ password })
    Supabase-->>Frontend: Password updated → redirect to /login
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- [Supabase](https://supabase.com) project
- [Google AI Studio](https://aistudio.google.com) API key
- [Tavily](https://tavily.com) API key

---

### 1. Clone the repository

```bash
git clone https://github.com/your-username/maars-enterprise.git
cd maars-enterprise
```

### 2. Configure environment variables

**`frontend/.env.local`**
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**`backend/.env`**
```env
GOOGLE_API_KEY=your_google_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
```

### 3. Run the backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux
pip install -r requirements.txt
python main.py
```

> Runs on `http://localhost:8001` · Swagger docs at `http://localhost:8001/docs`

### 4. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

> Runs on `http://localhost:3000`

---

## API Reference

### Research

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/suggest_topics` | Get 3 AI-suggested topics based on profession |
| `POST` | `/plan_research` | Generate IEEE outline with web-sourced references |
| `POST` | `/refine-topic` | Refine topic via conversational input |
| `POST` | `/refine-plan` | Update outline based on user feedback |
| `POST` | `/write_paper` | Stream full paper generation section by section |
| `POST` | `/write-section` | Stream a single section |
| `POST` | `/check_plagiarism` | Similarity check via web search |
| `POST` | `/download` | Export paper as PDF or DOCX |

### Library

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/papers` | Fetch all saved papers |
| `POST` | `/papers` | Save a paper to the library |
| `DELETE` | `/papers/{id}` | Delete a paper |
| `GET` | `/stats` | Platform statistics |

### Plagiarism Jobs (Async)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/plagiarism/start` | Start async plagiarism check job |
| `GET` | `/api/plagiarism/status/{job_id}` | Poll job status and progress |
| `GET` | `/api/plagiarism/result/{job_id}` | Fetch completed job result |

---

## Auth Routes

| Route | Description |
|-------|-------------|
| `/login` | Sign in with email and password |
| `/signup` | Register with name, profession, email, and password |
| `/forgot-password` | Request a password reset email |
| `/reset-password` | Set a new password after clicking the reset link |
| `/auth/callback` | Supabase email confirmation and OAuth handler |

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">
Built with ❤️ using Next.js, FastAPI, and Google Gemini
</div>
