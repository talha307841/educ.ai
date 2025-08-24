const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

class ApiService {
  private baseUrl: string

  constructor() {
    this.baseUrl = `${API_BASE_URL}/api/v1`
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    // Add auth token if available
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers = {
        ...config.headers,
        'Authorization': `Bearer ${token}`,
      }
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth endpoints
  async login(credentials: { username: string; password: string }) {
    const formData = new FormData()
    formData.append('username', credentials.username)
    formData.append('password', credentials.password)
    
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      body: formData,
    })
    
    if (!response.ok) {
      throw new Error('Login failed')
    }
    
    return response.json()
  }

  async register(userData: {
    email: string
    username: string
    full_name: string
    password: string
  }) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  async getCurrentUser() {
    return this.request('/auth/me')
  }

  // Lesson endpoints
  async getLessons(params?: {
    subject?: string
    difficulty?: string
    skip?: number
    limit?: number
  }) {
    const queryParams = new URLSearchParams()
    if (params?.subject) queryParams.append('subject', params.subject)
    if (params?.difficulty) queryParams.append('difficulty', params.difficulty)
    if (params?.skip) queryParams.append('skip', params.skip.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    
    const queryString = queryParams.toString()
    const endpoint = queryString ? `/lessons?${queryString}` : '/lessons'
    
    return this.request(endpoint)
  }

  async getLessonFeed() {
    return this.request('/lessons/feed')
  }

  async getLesson(lessonId: number) {
    return this.request(`/lessons/${lessonId}`)
  }

  async getSubjects() {
    return this.request('/lessons/subjects/list')
  }

  async getDifficultyLevels() {
    return this.request('/lessons/difficulty-levels/list')
  }

  async getTags() {
    return this.request('/lessons/tags/list')
  }

  // Progress endpoints
  async getUserProgress() {
    return this.request('/progress')
  }

  async getLessonProgress(lessonId: number) {
    return this.request(`/progress/${lessonId}`)
  }

  async startLesson(lessonId: number) {
    return this.request(`/progress/${lessonId}/start`, {
      method: 'POST',
    })
  }

  async completeLesson(lessonId: number) {
    return this.request(`/progress/${lessonId}/complete`, {
      method: 'POST',
    })
  }

  async submitQuiz(lessonId: number, answer: string) {
    return this.request(`/progress/${lessonId}/quiz`, {
      method: 'POST',
      body: JSON.stringify({ answer }),
    })
  }

  async updateTimeSpent(lessonId: number, timeSpent: number) {
    return this.request(`/progress/${lessonId}/time`, {
      method: 'PUT',
      body: JSON.stringify({ time_spent: timeSpent }),
    })
  }

  async getDashboardStats() {
    return this.request('/progress/dashboard/stats')
  }
}

export const apiService = new ApiService()
export default apiService
