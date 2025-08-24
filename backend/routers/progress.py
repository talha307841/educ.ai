from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from database import get_db
from models import Progress, User, Lesson, Quiz
from schemas import ProgressCreate, ProgressUpdate, Progress as ProgressSchema, DashboardStats, ProgressWithLesson
from auth import get_current_active_user

router = APIRouter(prefix="/progress", tags=["progress"])

@router.get("/", response_model=List[ProgressWithLesson])
def get_user_progress(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get all progress for the current user"""
    progress = db.query(Progress).filter(Progress.user_id == current_user.id).all()
    return progress

@router.get("/{lesson_id}", response_model=ProgressSchema)
def get_lesson_progress(
    lesson_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get progress for a specific lesson"""
    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        # Create new progress entry if it doesn't exist
        progress = Progress(
            user_id=current_user.id,
            lesson_id=lesson_id,
            status="not_started"
        )
        db.add(progress)
        db.commit()
        db.refresh(progress)
    
    return progress

@router.post("/{lesson_id}/start", response_model=ProgressSchema)
def start_lesson(
    lesson_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Mark a lesson as started"""
    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        progress = Progress(
            user_id=current_user.id,
            lesson_id=lesson_id,
            status="in_progress"
        )
        db.add(progress)
    else:
        progress.status = "in_progress"
    
    db.commit()
    db.refresh(progress)
    return progress

@router.post("/{lesson_id}/complete", response_model=ProgressSchema)
def complete_lesson(
    lesson_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Mark a lesson as completed"""
    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Progress not found. Start the lesson first."
        )
    
    progress.status = "completed"
    progress.mastery_level = 1.0  # Full mastery when completed
    
    db.commit()
    db.refresh(progress)
    return progress

@router.post("/{lesson_id}/quiz", response_model=ProgressSchema)
def submit_quiz(
    lesson_id: int,
    answer: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Submit quiz answer and update progress"""
    # Get the quiz for this lesson
    quiz = db.query(Quiz).filter(Quiz.lesson_id == lesson_id).first()
    if not quiz:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz not found for this lesson"
        )
    
    # Check if answer is valid
    if answer not in ['a', 'b', 'c', 'd']:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid answer. Must be 'a', 'b', 'c', or 'd'"
        )
    
    # Get or create progress
    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        progress = Progress(
            user_id=current_user.id,
            lesson_id=lesson_id,
            status="in_progress"
        )
        db.add(progress)
    
    # Calculate quiz score
    is_correct = answer == quiz.correct_answer
    quiz_score = 1.0 if is_correct else 0.0
    
    # Update progress
    progress.quiz_score = quiz_score
    progress.mastery_level = min(1.0, progress.mastery_level + (0.3 if is_correct else 0.1))
    
    # Mark as completed if quiz is correct
    if is_correct and progress.status != "completed":
        progress.status = "completed"
    
    db.commit()
    db.refresh(progress)
    return progress

@router.get("/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get dashboard statistics for the current user"""
    # Get total lessons
    total_lessons = db.query(Lesson).count()
    
    # Get user progress
    user_progress = db.query(Progress).filter(Progress.user_id == current_user.id).all()
    
    # Calculate stats
    completed_lessons = len([p for p in user_progress if p.status == "completed"])
    total_time_spent = sum([p.time_spent_seconds for p in user_progress])
    
    # Calculate average mastery
    if user_progress:
        average_mastery = sum([p.mastery_level for p in user_progress]) / len(user_progress)
    else:
        average_mastery = 0.0
    
    # Calculate current streak (simplified - consecutive completed lessons)
    current_streak = 0
    for progress in user_progress:
        if progress.status == "completed":
            current_streak += 1
        else:
            break
    
    # Calculate badges (simplified - based on completion milestones)
    badges_earned = 0
    if completed_lessons >= 1:
        badges_earned += 1  # First lesson badge
    if completed_lessons >= 3:
        badges_earned += 1  # Explorer badge
    if completed_lessons >= 5:
        badges_earned += 1  # Master badge
    if average_mastery >= 0.8:
        badges_earned += 1  # High achiever badge
    
    return DashboardStats(
        total_lessons=total_lessons,
        completed_lessons=completed_lessons,
        total_time_spent=total_time_spent,
        average_mastery=average_mastery,
        current_streak=current_streak,
        badges_earned=badges_earned
    )

@router.put("/{lesson_id}/time", response_model=ProgressSchema)
def update_time_spent(
    lesson_id: int,
    time_spent: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update time spent on a lesson"""
    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.lesson_id == lesson_id
    ).first()
    
    if not progress:
        progress = Progress(
            user_id=current_user.id,
            lesson_id=lesson_id,
            status="in_progress"
        )
        db.add(progress)
    
    progress.time_spent_seconds = time_spent
    
    db.commit()
    db.refresh(progress)
    return progress
