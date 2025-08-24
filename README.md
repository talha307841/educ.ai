# Educ.AI - Learn Smarter, Not Harder

A modern edtech web app that teaches through short reels-style lessons with in-depth info tabs and interactive quizzes.

## 🚀 Features

- **Reels-Style Learning**: Vertical scrollable feed of short educational videos
- **Interactive Info Tabs**: Detailed explanations and diagrams for each lesson
- **Mini Quizzes**: Test knowledge after each lesson
- **Progress Tracking**: Gamified dashboard with badges and streaks
- **Mobile-First Design**: Responsive UI optimized for all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + React + TypeScript + TailwindCSS
- **Backend**: FastAPI + Python + SQLAlchemy + PostgreSQL
- **Authentication**: JWT-based login/signup
- **Deployment**: Vercel (frontend) + Render/Heroku/AWS (backend)

## 📁 Project Structure

```
educ.ai/
├── frontend/          # Next.js frontend application
├── backend/           # FastAPI backend application
├── docker-compose.yml # Local development setup
└── README.md         # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- PostgreSQL 13+
- Docker (optional, for local development)

### Option 1: Docker (Recommended)

1. **Clone and setup**:
   ```bash
   git clone <your-repo>
   cd educ.ai
   ```

2. **Start with Docker**:
   ```bash
   docker-compose up -d
   ```

3. **Access the app**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

5. **Run database migrations**:
   ```bash
   alembic upgrade head
   ```

6. **Seed the database**:
   ```bash
   python seed_data.py
   ```

7. **Start the server**:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

#### Frontend Setup

1. **Navigate to frontend**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set environment variables**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your backend API URL
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Access the app**: http://localhost:3000

## 🗄️ Database Schema

- **users**: User authentication and profile data
- **lessons**: Educational content with video URLs and metadata
- **quizzes**: Interactive questions for each lesson
- **progress**: User learning progress and mastery tracking

## 🌟 Sample Lessons

The app comes pre-loaded with 5 engaging lessons:
1. 🚀 Numbers That Multiply Fast (Exponentials)
2. ⚡ Why Birds Don't Get Shocked on Wires
3. 🍕 Fractions You Can Eat (Pizza slices)
4. 🎵 The Math Behind Music
5. 🧩 The Impossible Triangle (Optical illusion)

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set environment variables
3. Deploy automatically on push

### Backend (Render/Heroku)
1. Connect your GitHub repo
2. Set environment variables (database URL, JWT secret)
3. Deploy and get your API URL
4. Update frontend environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions, please open a GitHub issue or contact the development team.
