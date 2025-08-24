'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Star, Clock, BookOpen, TrendingUp, Award, Target, Zap } from 'lucide-react'
import ProgressDashboard from '@/components/ProgressDashboard'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalLessons: 5,
    completedLessons: 2,
    totalTimeSpent: 5400, // 1.5 hours in seconds
    averageMastery: 0.75,
    currentStreak: 3,
    badgesEarned: 2
  })

  const [recentAchievements, setRecentAchievements] = useState([
    {
      id: 1,
      title: "First Lesson Completed",
      description: "You completed your first lesson!",
      icon: "🎉",
      date: "2 days ago"
    },
    {
      id: 2,
      title: "3-Day Streak",
      description: "You've been learning for 3 days in a row!",
      icon: "🔥",
      date: "1 day ago"
    }
  ])

  const [upcomingGoals, setUpcomingGoals] = useState([
    {
      id: 1,
      title: "Complete 5 Lessons",
      description: "You're 3 lessons away from this goal",
      progress: 40,
      icon: "🎯"
    },
    {
      id: 2,
      title: "7-Day Streak",
      description: "You're 4 days away from this goal",
      progress: 43,
      icon: "⚡"
    }
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Learning Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Track your progress and celebrate your achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Progress Dashboard */}
          <div className="lg:col-span-2">
            <ProgressDashboard stats={stats} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                  <Trophy className="h-4 w-4 text-accent-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Recent Achievements</h3>
              </div>
              
              <div className="space-y-4">
                {recentAchievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl"
                  >
                    <span className="text-2xl">{achievement.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{achievement.title}</p>
                      <p className="text-gray-600 text-xs">{achievement.description}</p>
                      <p className="text-gray-500 text-xs mt-1">{achievement.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Goals */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <Target className="h-4 w-4 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Goals</h3>
              </div>
              
              <div className="space-y-4">
                {upcomingGoals.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{goal.icon}</span>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{goal.title}</p>
                        <p className="text-gray-600 text-xs">{goal.description}</p>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${goal.progress}%` }}
                        transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                      />
                    </div>
                    
                    <p className="text-xs text-gray-500 text-right">{goal.progress}%</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-4">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Learning Streak</h3>
                <p className="text-3xl font-bold mb-2">{stats.currentStreak}</p>
                <p className="text-primary-100 text-sm">days in a row</p>
                
                {stats.currentStreak >= 3 && (
                  <div className="mt-4 p-3 bg-white/20 rounded-xl">
                    <p className="text-sm font-medium">🔥 Keep it up!</p>
                    <p className="text-xs text-primary-100">You're on fire!</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Your Learning Path</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="w-12 h-12 mx-auto rounded-full bg-green-500 flex items-center justify-center mb-3">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-green-800 mb-1">Mathematics</h3>
              <p className="text-sm text-green-600">2 of 3 lessons completed</p>
              <div className="w-full bg-green-200 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '67%' }}></div>
              </div>
            </div>
            
            <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="w-12 h-12 mx-auto rounded-full bg-blue-500 flex items-center justify-center mb-3">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-blue-800 mb-1">Physics</h3>
              <p className="text-sm text-blue-600">1 of 1 lessons completed</p>
              <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-200">
              <div className="w-12 h-12 mx-auto rounded-full bg-purple-500 flex items-center justify-center mb-3">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-purple-800 mb-1">Logic</h3>
              <p className="text-sm text-purple-600">0 of 1 lessons completed</p>
              <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '0%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// Helper component for the checkmark icon
function CheckCircle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}
