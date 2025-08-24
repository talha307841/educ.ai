from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from models import Lesson, Quiz, Progress, User
from schemas import LessonWithQuiz, LessonFeedItem, Lesson as LessonSchema
from auth import get_current_active_user

router = APIRouter(prefix="/lessons", tags=["lessons"])

@router.get("/", response_model=List[LessonSchema])
def get_lessons(
    subject: Optional[str] = None,
    difficulty: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all lessons with optional filtering"""
    query = db.query(Lesson)
    
    if subject:
        query = query.filter(Lesson.subject == subject)
    
    if difficulty:
        query = query.filter(Lesson.difficulty_level == difficulty)
    
    lessons = query.offset(skip).limit(limit).all()
    return lessons

@router.get("/feed", response_model=List[LessonFeedItem])
def get_lesson_feed(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get lessons feed with user progress for reels-style interface"""
    # Get all lessons
    lessons = db.query(Lesson).order_by(Lesson.created_at.desc()).all()
    
    # Get user progress for all lessons
    progress_map = {}
    user_progress = db.query(Progress).filter(Progress.user_id == current_user.id).all()
    for prog in user_progress:
        progress_map[prog.lesson_id] = prog
    
    # Create feed items
    feed_items = []
    for lesson in lessons:
        progress = progress_map.get(lesson.id)
        is_completed = progress and progress.status == "completed"
        
        feed_item = LessonFeedItem(
            lesson=lesson,
            progress=progress,
            is_completed=is_completed
        )
        feed_items.append(feed_item)
    
    return feed_items

@router.get("/{lesson_id}", response_model=LessonWithQuiz)
def get_lesson(
    lesson_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific lesson with its quiz"""
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Lesson not found"
        )
    
    # Get the quiz for this lesson
    quiz = db.query(Quiz).filter(Quiz.lesson_id == lesson_id).first()
    
    lesson_with_quiz = LessonWithQuiz(
        **lesson.__dict__,
        quiz=quiz
    )
    
    return lesson_with_quiz

@router.get("/subjects/list")
def get_subjects(db: Session = Depends(get_db)):
    """Get list of all available subjects"""
    subjects = db.query(Lesson.subject).distinct().all()
    return [subject[0] for subject in subjects]

@router.get("/difficulty-levels/list")
def get_difficulty_levels():
    """Get list of all available difficulty levels"""
    return ["beginner", "intermediate", "advanced"]

@router.get("/tags/list")
def get_tags(db: Session = Depends(get_db)):
    """Get list of all available tags"""
    lessons = db.query(Lesson.tags).filter(Lesson.tags.isnot(None)).all()
    all_tags = []
    for lesson_tags in lessons:
        if lesson_tags[0]:
            tags = lesson_tags[0].split(',')
            all_tags.extend([tag.strip() for tag in tags])
    
    # Remove duplicates and return
    return list(set(all_tags))
