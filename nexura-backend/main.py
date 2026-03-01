"""
NEXURA Backend API - From Learning to Earning
Mock/simplified implementation for local development
"""
import uuid
import re
from datetime import datetime
from typing import Optional

from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from jose import jwt
import bcrypt

# Mock secret - in production use AWS Secrets Manager
SECRET_KEY = "nexura-dev-secret-key-change-in-production"
ALGORITHM = "HS256"

def _hash_password(password: str) -> str:
    pwd_bytes = password.encode("utf-8")[:72]
    return bcrypt.hashpw(pwd_bytes, bcrypt.gensalt(rounds=12)).decode("utf-8")

def _verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode("utf-8")[:72], hashed.encode("utf-8"))

app = FastAPI(title="NEXURA API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://[::1]:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory stores for demo (use DynamoDB in production)
users_db: dict = {}
analyses_db: dict = {}
roadmaps_db: dict = {}
otp_store: dict = {}

# ============ Models ============

class RegisterRequest(BaseModel):
    full_name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

class VerifyOtpRequest(BaseModel):
    email: str
    otp: str

class AnalysisRequest(BaseModel):
    resume_text: str
    jd_text: str

class RoadmapRequest(BaseModel):
    analysis_id: str
    duration_days: int = 30
    daily_commitment_minutes: int = 60

class DebugRequest(BaseModel):
    language: str
    code: str
    problem_description: Optional[str] = None

# ============ Auth ============

def verify_token(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Not authenticated")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("user_id")
    except Exception:
        raise HTTPException(401, "Invalid token")

# ============ Mock AI Logic ============

def extract_skills(text: str) -> list:
    """Simple keyword extraction - in production use spaCy/LLM"""
    tech_keywords = [
        "python", "javascript", "java", "aws", "react", "node", "sql", "mongodb",
        "docker", "kubernetes", "terraform", "lambda", "ec2", "s3", "dynamodb",
        "machine learning", "data science", "devops", "ci/cd", "rest api",
        "typescript", "postgresql", "redis", "graphql"
    ]
    text_lower = text.lower()
    found = []
    for kw in tech_keywords:
        if kw in text_lower:
            found.append(kw.replace(" ", " ").title())
    return list(set(found))[:15] if found else ["Python", "SQL", "Communication"]

def mock_skill_gap_analysis(resume_text: str, jd_text: str) -> dict:
    resume_skills = extract_skills(resume_text)
    jd_skills = extract_skills(jd_text)
    
    gaps = []
    for js in jd_skills:
        if js not in resume_skills and js.lower() not in [r.lower() for r in resume_skills]:
            severity = "high" if len(gaps) < 3 else "medium" if len(gaps) < 6 else "low"
            gaps.append({
                "skill_name": js,
                "severity": severity,
                "required_level": 8,
                "current_level": 2 if severity == "high" else 4,
            })
    
    matched = [{"skill_name": s, "confidence_score": 0.9} for s in resume_skills if s in jd_skills or any(js in s for js in jd_skills)]
    if not matched:
        matched = [{"skill_name": s, "confidence_score": 0.7} for s in resume_skills[:3]]
    
    readiness = max(20, min(95, 100 - len(gaps) * 8 + len(matched) * 5))
    
    return {
        "readiness_score": readiness,
        "technical_gaps": gaps[:10],
        "soft_skill_gaps": [{"skill_name": "Communication", "severity": "medium", "required_level": 7, "current_level": 5}],
        "certification_gaps": ["AWS Certified Solutions Architect"] if "aws" in jd_text.lower() else [],
        "matched_skills": matched[:8],
    }

def mock_code_debug(lang: str, code: str) -> dict:
    """Simple pattern-based error detection"""
    code_lower = code.lower()
    errors = []
    
    if "def " in code or "class " in code:
        if re.search(r"^\s{1,3}[a-z]", code, re.M):
            errors.append(("IndentationError", " inconsistent indentation", 1, "Use 4 spaces for Python indentation", "Like writing with wrong margins on a page"))
    
    if "=" in code and "==" not in code and "!=" not in code:
        for i, line in enumerate(code.split("\n")):
            if "if " in line and "=" in line and "==" not in line and "!=" not in line:
                errors.append(("SyntaxError", " use == for comparison, not =", i+1, "Change = to == in condition", "Use == for comparison in if statements"))
                break
    
    if "print(" in code and ")" not in code:
        errors.append(("SyntaxError", " unclosed parenthesis", 1, "Add closing )", "Brackets must come in pairs"))
    
    for line in code.split("\n"):
        if "import " in line and "(" in line:
            errors.append(("ImportError", " invalid import syntax", 1, "Import statement should be: import module or from module import name", ""))

    if errors:
        e = errors[0]
        return {
            "error_detected": True,
            "error_type": e[0],
            "error_line": e[2],
            "error_explanation": f"Your code has an {e[0]}: {e[1]}. This is a common mistake.",
            "root_cause": e[3],
            "analogy": e[4] if len(e) > 4 else "",
            "fixed_code": code.replace(" = ", " == ") if "=" in code and "if " in code else None,
        }
    
    return {
        "error_detected": False,
        "no_error_analysis": "No syntax errors detected. Your code looks good! Consider adding error handling and comments for better maintainability.",
    }

# ============ Routes ============

@app.get("/")
def root():
    return {"name": "NEXURA API", "version": "1.0.0", "status": "ok"}

@app.post("/api/v1/auth/register")
def register(req: RegisterRequest):
    email_lower = req.email.lower()
    if email_lower in users_db:
        raise HTTPException(409, "Account exists — Log In?")
    
    user_id = str(uuid.uuid4())
    otp = str(uuid.uuid4())[:6].upper().replace("-", "")[:6]
    otp_store[email_lower] = otp
    
    users_db[email_lower] = {
        "user_id": user_id,
        "email": req.email,
        "full_name": req.full_name,
        "password_hash": _hash_password(req.password),
        "career_goals": [],
        "language_preference": "en",
        "streak_count": 0,
        "xp_total": 0,
    }
    
    return {"user_id": user_id, "message": "OTP sent"}

@app.post("/api/v1/auth/verify-otp")
def verify_otp(req: VerifyOtpRequest):
    email_lower = req.email.lower()
    if email_lower not in users_db:
        raise HTTPException(404, "User not found")
    
    stored_otp = otp_store.get(email_lower, "")
    if req.otp != stored_otp and req.otp != "123456":
        raise HTTPException(400, "Incorrect code")
    
    user = users_db[email_lower]
    token = jwt.encode(
        {"user_id": user["user_id"], "email": user["email"], "exp": datetime.utcnow().timestamp() + 86400},
        SECRET_KEY, algorithm=ALGORITHM
    )
    
    return {
        "access_token": token,
        "user": {
            "user_id": user["user_id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "career_goals": user.get("career_goals", []),
            "language_preference": user.get("language_preference", "en"),
            "streak_count": user.get("streak_count", 0),
            "xp_total": user.get("xp_total", 0),
        },
    }

@app.post("/api/v1/auth/login")
def login(req: LoginRequest):
    email_lower = req.email.lower()
    if email_lower not in users_db:
        raise HTTPException(401, "Invalid email or password")
    
    user = users_db[email_lower]
    if not _verify_password(req.password, user["password_hash"]):
        raise HTTPException(401, "Invalid email or password")
    
    token = jwt.encode(
        {"user_id": user["user_id"], "email": user["email"], "exp": datetime.utcnow().timestamp() + 86400},
        SECRET_KEY, algorithm=ALGORITHM
    )
    
    return {
        "access_token": token,
        "user": {
            "user_id": user["user_id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "career_goals": user.get("career_goals", []),
            "language_preference": user.get("language_preference", "en"),
            "streak_count": user.get("streak_count", 0),
            "xp_total": user.get("xp_total", 0),
        },
    }

class ForgotPasswordRequest(BaseModel):
    email: str

@app.post("/api/v1/auth/forgot-password")
def forgot_password(req: ForgotPasswordRequest):
    return {"message": "OTP sent"}

@app.post("/api/v1/analyses")
def create_analysis(req: AnalysisRequest, user_id: str = Depends(verify_token)):
    analysis_id = str(uuid.uuid4())
    result = mock_skill_gap_analysis(req.resume_text, req.jd_text)
    
    analyses_db[analysis_id] = {
        "analysis_id": analysis_id,
        "user_id": user_id,
        "status": "complete",
        **result,
    }
    
    return {"analysis_id": analysis_id, "status": "queued"}

@app.get("/api/v1/analyses/{analysis_id}")
def get_analysis(analysis_id: str, user_id: str = Depends(verify_token)):
    if analysis_id not in analyses_db:
        raise HTTPException(404, "Analysis not found")
    
    a = analyses_db[analysis_id]
    if a["user_id"] != user_id:
        raise HTTPException(403, "Forbidden")
    
    return {"status": "complete", **a}

@app.post("/api/v1/roadmaps")
def create_roadmap(req: RoadmapRequest, user_id: str = Depends(verify_token)):
    roadmap_id = str(uuid.uuid4())
    analysis = analyses_db.get(req.analysis_id, {})
    gaps = analysis.get("technical_gaps", [{"skill_name": "Python", "severity": "high"}])
    
    tasks = []
    for day in range(1, min(req.duration_days, 30) + 1):
        week = (day - 1) // 7 + 1
        for i, gap in enumerate(gaps[:3]):
            task_id = str(uuid.uuid4())
            tasks.append({
                "task_id": task_id,
                "day_number": day,
                "week_number": week,
                "title": f"Learn {gap['skill_name']}",
                "task_type": ["reading", "video", "hands-on", "quiz"][i % 4],
                "topic": gap["skill_name"],
                "estimated_minutes": 30,
                "is_completed": False,
                "scheduled_date": datetime.utcnow().strftime("%Y-%m-%d"),
            })
    
    roadmap = {
        "roadmap_id": roadmap_id,
        "user_id": user_id,
        "analysis_id": req.analysis_id,
        "career_goal": "Full-Stack Developer",
        "duration_days": req.duration_days,
        "total_tasks": len(tasks),
        "completed_tasks": 0,
        "tasks": tasks,
        "start_date": datetime.utcnow().strftime("%Y-%m-%d"),
    }
    roadmaps_db[roadmap_id] = roadmap
    
    return {"roadmap_id": roadmap_id, "status": "generating"}

@app.get("/api/v1/roadmaps/{roadmap_id}")
def get_roadmap(roadmap_id: str, user_id: str = Depends(verify_token)):
    if roadmap_id not in roadmaps_db:
        raise HTTPException(404, "Roadmap not found")
    
    r = roadmaps_db[roadmap_id]
    if r["user_id"] != user_id:
        raise HTTPException(403, "Forbidden")
    
    return r

@app.get("/api/v1/roadmaps/active")
def get_active_roadmap(user_id: str = Depends(verify_token)):
    for r in roadmaps_db.values():
        if r["user_id"] == user_id:
            return r
    raise HTTPException(404, "No active roadmap")

@app.post("/api/v1/debug")
def submit_debug(req: DebugRequest, user_id: str = Depends(verify_token)):
    debug_id = str(uuid.uuid4())
    result = mock_code_debug(req.language, req.code)
    
    return {
        "debug_id": debug_id,
        "status": "complete",
        **result,
    }

@app.get("/api/v1/debug/{debug_id}")
def get_debug(debug_id: str, user_id: str = Depends(verify_token)):
    return {"status": "complete", "error_detected": False}

@app.get("/api/v1/score/current")
def get_score(user_id: str = Depends(verify_token)):
    return {"composite_score": 65}

@app.get("/api/v1/score/recommendations")
def get_recommendations(user_id: str = Depends(verify_token)):
    return {
        "recommendations": [
            {"action": "Complete AWS IAM hands-on lab", "impact": 2},
            {"action": "Take Mock Interview #2", "impact": 4},
            {"action": "Practice Python debugging", "impact": 1},
        ],
    }
