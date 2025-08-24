from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: str

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    full_name: Optional[str] = None

class User(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# Lesson schemas
class LessonBase(BaseModel):
    title: str
    description: Optional[str] = None
    video_url: str
    thumbnail_url: Optional[str] = None
    tags: Optional[str] = None
    duration_seconds: int = 60
    difficulty_level: str = "beginner"
    subject: str

class LessonCreate(LessonBase):
    pass

class LessonUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    video_url: Optional[str] = None
    thumbnail_url: Optional[str] = None
    tags: Optional[str] = None
    duration_seconds: Optional[int] = None
    difficulty_level: Optional[str] = None
    subject: Optional[str] = None

class Lesson(LessonBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Quiz schemas
class QuizBase(BaseModel):
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_answer: str
    explanation: Optional[str] = None

class QuizCreate(QuizBase):
    lesson_id: int

class QuizUpdate(BaseModel):
    question: Optional[str] = None
    option_a: Optional[str] = None
    option_b: Optional[str] = None
    option_c: Optional[str] = None
    option_d: Optional[str] = None
    correct_answer: Optional[str] = None
    explanation: Optional[str] = None

class Quiz(QuizBase):
    id: int
    lesson_id: int
    
    class Config:
        from_attributes = True

# Progress schemas
class ProgressBase(BaseModel):
    status: str = "not_started"
    mastery_level: float = 0.0
    quiz_score: Optional[float] = None
    time_spent_seconds: int = 0

class ProgressCreate(ProgressBase):
    user_id: int
    lesson_id: int

class ProgressUpdate(BaseModel):
    status: Optional[str] = None
    mastery_level: Optional[float] = None
    quiz_score: Optional[float] = None
    time_spent_seconds: Optional[int] = None

class Progress(ProgressBase):
    id: int
    user_id: int
    lesson_id: int
    completed_at: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Lesson with quiz
class LessonWithQuiz(Lesson):
    quiz: Optional[Quiz] = None

# User progress with lesson details
class ProgressWithLesson(Progress):
    lesson: Lesson

# Dashboard schemas
class DashboardStats(BaseModel):
    total_lessons: int
    completed_lessons: int
    total_time_spent: int
    average_mastery: float
    current_streak: int
    badges_earned: int

class LessonFeedItem(BaseModel):
    lesson: Lesson
    progress: Optional[Progress] = None
    is_completed: bool = False
