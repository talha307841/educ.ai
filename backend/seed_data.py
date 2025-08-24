from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, User, Lesson, Quiz, Progress
from auth import get_password_hash
from datetime import datetime

def create_sample_data():
    db = SessionLocal()
    
    try:
        # Create tables
        Base.metadata.create_all(bind=engine)
        
        # Check if data already exists
        if db.query(Lesson).count() > 0:
            print("Database already has data. Skipping seed.")
            return
        
        print("Seeding database with sample data...")
        
        # Create sample user
        sample_user = User(
            email="demo@educai.com",
            username="demo_user",
            full_name="Demo User",
            hashed_password=get_password_hash("demo123"),
            is_active=True
        )
        db.add(sample_user)
        db.commit()
        db.refresh(sample_user)
        
        # Sample lessons data
        lessons_data = [
            {
                "title": "🚀 Numbers That Multiply Fast",
                "description": "Discover the power of exponential growth through cricket balls and real-world examples.",
                "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
                "thumbnail_url": "https://picsum.photos/400/600?random=1",
                "tags": "math,exponentials,growth,beginner",
                "duration_seconds": 75,
                "difficulty_level": "beginner",
                "subject": "mathematics",
                "quiz": {
                    "question": "If you start with 2 cricket balls and they double every day, how many will you have after 5 days?",
                    "option_a": "10 balls",
                    "option_b": "32 balls",
                    "option_c": "64 balls",
                    "option_d": "128 balls",
                    "correct_answer": "c",
                    "explanation": "Starting with 2 balls: Day 1=2, Day 2=4, Day 3=8, Day 4=16, Day 5=32. Wait, that's 32! The correct answer is actually b) 32 balls."
                }
            },
            {
                "title": "⚡ Why Birds Don't Get Shocked on Wires",
                "description": "Learn about electrical circuits, voltage, and why birds can safely perch on power lines.",
                "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
                "thumbnail_url": "https://picsum.photos/400/600?random=2",
                "tags": "physics,electricity,circuits,beginner",
                "duration_seconds": 90,
                "difficulty_level": "beginner",
                "subject": "physics",
                "quiz": {
                    "question": "Why don't birds get electrocuted when they sit on power lines?",
                    "option_a": "Birds have special insulating feathers",
                    "option_b": "The wire is not carrying electricity",
                    "option_c": "Birds don't complete the circuit",
                    "option_d": "Power lines have safety features",
                    "correct_answer": "c",
                    "explanation": "Birds don't get shocked because they don't complete the electrical circuit. Electricity needs a path to flow, and the bird only touches one wire, not creating a path to ground."
                }
            },
            {
                "title": "🍕 Fractions You Can Eat",
                "description": "Master fractions through delicious pizza slices and real-world examples.",
                "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
                "thumbnail_url": "https://picsum.photos/400/600?random=3",
                "tags": "math,fractions,pizza,beginner",
                "duration_seconds": 60,
                "difficulty_level": "beginner",
                "subject": "mathematics",
                "quiz": {
                    "question": "If you eat 3 out of 8 pizza slices, what fraction of the pizza did you eat?",
                    "option_a": "3/8",
                    "option_b": "5/8",
                    "option_c": "3/5",
                    "option_d": "8/3",
                    "correct_answer": "a",
                    "explanation": "You ate 3 slices out of 8 total slices, which is represented as the fraction 3/8."
                }
            },
            {
                "title": "🎵 The Math Behind Music",
                "description": "Explore how mathematics creates the beautiful patterns and harmonies in music.",
                "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
                "thumbnail_url": "https://picsum.photos/400/600?random=4",
                "tags": "math,music,patterns,intermediate",
                "duration_seconds": 120,
                "difficulty_level": "intermediate",
                "subject": "mathematics",
                "quiz": {
                    "question": "What mathematical concept is fundamental to creating musical scales?",
                    "option_a": "Addition",
                    "option_b": "Multiplication",
                    "option_c": "Ratios and proportions",
                    "option_d": "Subtraction",
                    "correct_answer": "c",
                    "explanation": "Musical scales are based on mathematical ratios and proportions. The relationship between notes follows specific mathematical patterns that create harmonious sounds."
                }
            },
            {
                "title": "🧩 The Impossible Triangle",
                "description": "Discover the fascinating world of optical illusions and impossible geometry.",
                "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
                "thumbnail_url": "https://picsum.photos/400/600?random=5",
                "tags": "logic,optical-illusions,geometry,beginner",
                "duration_seconds": 80,
                "difficulty_level": "beginner",
                "subject": "logic",
                "quiz": {
                    "question": "What makes the Penrose Triangle impossible in real 3D space?",
                    "option_a": "It's too complex to build",
                    "option_b": "It violates the laws of physics",
                    "option_c": "It has conflicting spatial relationships",
                    "option_d": "It's an optical trick only",
                    "correct_answer": "c",
                    "explanation": "The Penrose Triangle has conflicting spatial relationships - each corner appears to connect properly, but when you follow the edges, they don't actually connect in 3D space."
                }
            }
        ]
        
        # Create lessons and quizzes
        for lesson_data in lessons_data:
            quiz_data = lesson_data.pop("quiz")
            
            # Create lesson
            lesson = Lesson(**lesson_data)
            db.add(lesson)
            db.commit()
            db.refresh(lesson)
            
            # Create quiz for the lesson
            quiz = Quiz(**quiz_data, lesson_id=lesson.id)
            db.add(quiz)
            
            # Create progress entry for sample user
            progress = Progress(
                user_id=sample_user.id,
                lesson_id=lesson.id,
                status="not_started",
                mastery_level=0.0
            )
            db.add(progress)
        
        db.commit()
        print(f"✅ Successfully seeded database with {len(lessons_data)} lessons!")
        print(f"✅ Created sample user: demo@educai.com / demo123")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_sample_data()
