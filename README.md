# 🎓 LearnHub - Online Learning Management System

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |

---

## 📁 Folder Structure
```
Online-Learning-Management-System/
├── frontend/
│   ├── index.html          ← Home page
│   ├── courses.html        ← All courses
│   ├── course-detail.html  ← Course lessons & quiz
│   ├── login.html          ← Login page
│   ├── register.html       ← Register page
│   ├── dashboard.html      ← Student dashboard
│   ├── css/
│   │   └── style.css       ← All styles
│   └── js/
│       ├── app.js          ← Shared code & data
│       ├── auth.js         ← Login/Register logic
│       ├── courses.js      ← Courses page logic
│       ├── course-detail.js← Lessons & quiz logic
│       └── dashboard.js    ← Dashboard logic
│
├── backend/
│   ├── server.js           ← Main server file
│   ├── .env                ← Environment variables
│   ├── package.json
│   ├── data/
│   │   └── courses.js      ← Course data
│   ├── models/
│   │   └── User.js         ← MongoDB user model
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── courseRoutes.js
│   └── middleware/
│       └── authMiddleware.js
│
└── database/
```

---

## 🚀 How to Run

### Step 1: Frontend (No setup needed!)
Just open `frontend/index.html` in your browser — it works immediately!

### Step 2: Backend Setup
```bash
# Go to backend folder
cd backend

# Install packages
npm install

# Start server
npm run dev
```

### Step 3: MongoDB
- Install MongoDB from: https://www.mongodb.com/try/download/community
- It runs on: `mongodb://localhost:27017`
- Database name: `lms_db`

---

## ✅ Features
- 🏠 Beautiful Home Page
- 📚 Browse & Filter Courses
- 🔐 Register & Login (works without backend too!)
- 📖 Video Lessons with progress tracking
- 📝 Quizzes with instant scoring
- 📊 Student Dashboard with stats
- 📱 Fully Responsive (mobile-friendly)

---

## 🌐 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/courses | Get all courses |
| GET | /api/courses/:id | Get single course |
| POST | /api/users/enroll/:courseId | Enroll in course |
| PUT | /api/users/progress/:courseId | Update lesson progress |
| POST | /api/users/quiz/:courseId | Save quiz result |
