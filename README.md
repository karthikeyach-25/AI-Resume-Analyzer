# 🤖 AI Resume Analyzer & Job Matching System


## 📌 Project Overview

AI Resume Analyzer & Job Matching System is an AI-powered web application that analyzes resumes and compares them with job descriptions.

The system uses Natural Language Processing (NLP) techniques to:

- Extract text from resumes
- Calculate resume-job compatibility score
- Identify existing and missing skills
- Provide improvement suggestions
- Store previous resume analyses
- Display analytics dashboard


---

# 🚀 Features


## 🔐 Authentication

- User Registration
- Secure Login
- JWT based authentication
- Protected API routes
- Logout functionality


## 📄 Resume Analysis

- Upload resume PDF
- Extract resume content automatically
- Compare resume with job description
- Generate AI match percentage
- Detect skill gaps
- Provide learning suggestions


## 📊 Dashboard

- Resume analysis history
- Average matching score
- Best resume score
- Analytics visualization using charts


---

# 🧠 AI / ML Capabilities

The project uses NLP techniques for:

- Text similarity calculation
- Semantic matching
- Skill extraction
- Resume-job compatibility analysis


---

# 🛠 Tech Stack


## Frontend

- React.js
- Vite
- React Router
- Axios
- CSS


## Backend

- FastAPI
- Python
- MongoDB
- JWT Authentication


## Machine Learning

- NLP
- Sentence Transformers
- Similarity Models


---

# 🏗 System Architecture

User
|
|
React Frontend
|
|
FastAPI Backend
|
|
Authentication + Resume Processing
|
|
AI/NLP Engine
|
|
MongoDB Database


---

# 📂 Project Structure


AI-Resume-Analyzer

│
├── backend
│ │
│ ├── app
│ │ │
│ │ ├── auth
│ │ │ ├── jwt.py
│ │ │ ├── password.py
│ │ │ └── dependencies.py
│ │ │
│ │ ├── routes
│ │ │ ├── auth.py
│ │ │ └── analysis.py
│ │ │
│ │ ├── services
│ │ │ ├── pdf_extractor.py
│ │ │ ├── matcher.py
│ │ │ ├── skill_gap.py
│ │ │ └── database_service.py
│ │ │
│ │ └── database
│ │ └── connection.py
│ │
│ ├── uploads
│ └── requirements.txt
│
│
├── frontend
│ │
│ ├── src
│ │ │
│ │ ├── components
│ │ │
│ │ ├── pages
│ │ │
│ │ └── services
│ │
│ ├── package.json
│ └── vite.config.js
│
│
├── dataset
├── ml_models
├── docs
├── README.md
└── .gitignore


---

# ⚙ Installation & Setup


## 1. Clone Repository


```bash
git clone https://github.com/karthikeyach-25/AI-Resume-Analyzer.git

cd AI-Resume-Analyzer


🔄 Application Workflow

1. User creates an account
2. User logs in using JWT authentication
3. User uploads resume PDF
4. Resume text is extracted using PDF processing
5. AI model compares resume with job description
6. Similarity score is generated
7. Missing skills are identified
8. Suggestions are provided
9. Analysis is stored in MongoDB
10. Dashboard displays analytics



📸 Application Screenshots

Login Page : screenshots/login.png

Resume Analyzer : screenshots/analyzer_.png

AI Analysis Result : screenshots/result.png

Analytics Dashboard : screenshots/dashboard.png

Resume History : screenshots/history.png



🔮 Future Enhancements

AI generated resume improvement suggestions
Automatic job recommendation system
Resume ranking based on job roles
Cloud deployment using AWS
Email notifications
Multiple resume comparison



📈 Project Highlights

✔ Full Stack AI Application
✔ JWT Authentication System
✔ REST API Development
✔ NLP Based Resume Matching
✔ MongoDB Database Integration
✔ Interactive Analytics Dashboard
✔ Secure User Data Handling



👨‍💻 Developer

Karthikeya Chintakayala

B.Tech Computer Science Engineering
Artificial Intelligence & Machine Learning

