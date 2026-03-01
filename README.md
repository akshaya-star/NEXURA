# NEXURA — From Learning to Earning

AI-Powered Career Acceleration Platform for Indian Students and early-career developers.

## Overview

NEXURA is built from the PRD, App Flow, Design, and Backend documents. It includes:

- **Skill Gap Analyzer** — Resume + JD → Readiness Score & gap identification
- **Adaptive Learning Engine** — 30/60-day personalized roadmaps
- **Code Debug Explainer** — Multilingual error explanations
- **Mock Interview** — AI-powered interview practice with feedback
- **Employability Index** — Real-time job readiness score

## Quick Start

### 1. Backend (FastAPI)

```bash
cd nexura-backend
py -m pip install -r requirements.txt
py -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend runs at **http://localhost:8000**

### 2. Frontend (Next.js)

```bash
cd nexura-app
npm install
npm run dev
```

Frontend runs at **http://localhost:3000**

## Test Flow

1. **Register** — Create account (use OTP `123456` for demo verify)
2. **Onboarding** — Select career goals and language
3. **Upload** — Paste resume + job description text
4. **Analysis** — View readiness score and skill gaps
5. **Roadmap** — Generate 30/60-day learning plan
6. **Practice** — Code debug + quizzes
7. **Interview** — Mock interview with score feedback

## Demo Credentials

- **OTP for email verify:** `123456` (universal test code)
- Or **Login** with any email/password you registered

## Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS, Framer Motion, Recharts, Zustand
- **Backend:** Python FastAPI, JWT auth, mock AI (Bedrock/LLM in production)
- **Design:** NEXURA design system (dark mode primary, Poppins + Inter, cosmic theme)

## Project Structure

```
NEXURA/
├── nexura-app/          # Next.js frontend
│   └── src/
│       ├── app/         # Pages (welcome, auth, dashboard, upload, roadmap, practice, interview, profile)
│       ├── components/  # UI components, ScoreGauge, BottomNav
│       ├── lib/         # API client
│       └── store/       # Zustand state
├── nexura-backend/      # FastAPI backend
│   └── main.py          # All API routes, mock AI logic
└── README.md
```

## Troubleshooting

### PowerShell: "running scripts is disabled"

If `npm` fails with a script execution error, run this in PowerShell (as Administrator, or for current user):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then try `npm install` and `npm run dev` again.  
**Alternative:** Use **Command Prompt (cmd)** instead of PowerShell to run npm commands.

### Backend: pydantic-core / Rust build error

If `pip install` fails with "Rust not found" or "pydantic-core" build error (common with **Python 3.14**):

- **Option A:** Install Python 3.11 or 3.12 and use it for the backend:
  ```powershell
  py -3.11 -m pip install -r requirements.txt
  py -3.11 -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
  ```
- **Option B:** If you only have Python 3.14, try installing with pre-built binaries:
  ```powershell
  py -m pip install --upgrade pip
  py -m pip install fastapi uvicorn python-jose passlib bcrypt pydantic pydantic-settings
  ```

### Frontend: CSS @import error

The font `@import` has been moved to the top of `globals.css`. If you still see an @import error, ensure `globals.css` starts with the font import line before `@import "tailwindcss"`.

---

*Team: Divas of AI | AWS AI for Bharat Hackathon*
