export interface User {
  id: number
  email: string
  username: string
  full_name: string
  is_active: boolean
  created_at: string
  updated_at?: string
}

export interface Lesson {
  id: number
  title: string
  description?: string
  video_url: string
  thumbnail_url?: string
  tags?: string
  duration_seconds: number
  difficulty_level: string
  subject: string
  created_at: string
}

export interface Quiz {
  id: number
  lesson_id: number
  question: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_answer: string
  explanation?: string
}

export interface Progress {
  id: number
  user_id: number
  lesson_id: number
  status: 'not_started' | 'in_progress' | 'completed'
  mastery_level: number
  quiz_score?: number
  time_spent_seconds: number
  completed_at?: string
  created_at: string
  updated_at?: string
}

export interface LessonWithQuiz extends Lesson {
  quiz?: Quiz
}

export interface ProgressWithLesson extends Progress {
  lesson: Lesson
}

export interface DashboardStats {
  total_lessons: number
  completed_lessons: number
  total_time_spent: number
  average_mastery: number
  current_streak: number
  badges_earned: number
}

export interface LessonFeedItem {
  lesson: Lesson
  progress?: Progress
  is_completed: boolean
}

export interface AuthResponse {
  access_token: string
  token_type: string
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterCredentials {
  email: string
  username: string
  full_name: string
  password: string
}
