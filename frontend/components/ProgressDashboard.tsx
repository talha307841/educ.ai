'use client'

import { motion } from 'framer-motion'
import { Trophy, Star, Clock, BookOpen, TrendingUp, Award } from 'lucide-react'

interface ProgressStats {
  totalLessons: number
  completedLessons: number
  totalTimeSpent: number
  averageMastery: number
  currentStreak: number
  badgesEarned: number
}

interface ProgressDashboardProps {
  stats: ProgressStats
}

export default function ProgressDashboard({ stats }: ProgressDashboardProps) {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  const formatPercentage = (value: number) => {
    return Math.round(value * 100)
  }

  const getStreakColor = (streak: number) => {
    if (streak >= 7) return 'text-orange-500'
    if (streak >= 3) return 'text-yellow-500'
    return 'text-green-500'
  }

  const getMasteryColor = (mastery: number) => {
    if (mastery >= 0.8) return 'text-purple-500'
    if (mastery >= 0.6) return 'text-blue-500'
    if (mastery >= 0.4) return 'text-yellow-500'
    return 'text-green-500'
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
          <Trophy className="h-5 w-5 text-primary-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Your Progress</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Total Lessons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Lessons</p>
              <p className="text-2xl font-bold text-blue-900">{stats.totalLessons}</p>
            </div>
          </div>
        </motion.div>

        {/* Completed Lessons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-green-600 font-medium">Completed</p>
              <p className="text-2xl font-bold text-green-900">{stats.completedLessons}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm font-medium text-gray-700">
            {formatPercentage(stats.completedLessons / stats.totalLessons)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stats.completedLessons / stats.totalLessons) * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Time Spent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center p-4 bg-gray-50 rounded-xl"
        >
          <Clock className="h-8 w-8 text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">Time Spent</p>
          <p className="text-lg font-semibold text-gray-900">{formatTime(stats.totalTimeSpent)}</p>
        </motion.div>

        {/* Average Mastery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center p-4 bg-gray-50 rounded-xl"
        >
          <Star className="h-8 w-8 text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">Mastery</p>
          <p className={`text-lg font-semibold ${getMasteryColor(stats.averageMastery)}`}>
            {formatPercentage(stats.averageMastery)}%
          </p>
        </motion.div>

        {/* Current Streak */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center p-4 bg-gray-50 rounded-xl"
        >
          <TrendingUp className="h-8 w-8 text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">Streak</p>
          <p className={`text-lg font-semibold ${getStreakColor(stats.currentStreak)}`}>
            {stats.currentStreak} days
          </p>
        </motion.div>

        {/* Badges Earned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center p-4 bg-gray-50 rounded-xl"
        >
          <Award className="h-8 w-8 text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">Badges</p>
          <p className="text-lg font-semibold text-gray-900">{stats.badgesEarned}</p>
        </motion.div>
      </div>

      {/* Achievement Message */}
      {stats.completedLessons > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 p-4 bg-gradient-to-r from-accent-50 to-accent-100 rounded-xl border border-accent-200"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center">
              <Trophy className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="font-medium text-accent-800">Great Progress!</p>
              <p className="text-sm text-accent-700">
                You've completed {stats.completedLessons} lesson{stats.completedLessons !== 1 ? 's' : ''} so far. Keep up the amazing work!
              </p>
            </div>
          </div>
        </motion.div>
      )}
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
