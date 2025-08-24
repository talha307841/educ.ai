'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Info, ChevronLeft, ChevronRight, Clock, Star, BookOpen } from 'lucide-react'
import { Lesson } from '@/types'

interface LessonCardProps {
  lesson: Lesson
  onInfoClick: () => void
  onNext: () => void
  onPrev: () => void
  isFirst: boolean
  isLast: boolean
}

export default function LessonCard({
  lesson,
  onInfoClick,
  onNext,
  onPrev,
  isFirst,
  isLast
}: LessonCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showOverlay, setShowOverlay] = useState(true)

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handlePlay = () => {
    setIsPlaying(true)
    setShowOverlay(false)
    // Here you would typically start the video
  }

  const handleSwipe = (direction: 'up' | 'down') => {
    if (direction === 'up' && !isLast) {
      onNext()
    } else if (direction === 'down' && !isFirst) {
      onPrev()
    }
  }

  return (
    <motion.div
      className="lesson-card h-full w-full relative overflow-hidden"
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.1}
      onDragEnd={(_, info) => {
        if (info.offset.y < -50 && !isLast) {
          onNext()
        } else if (info.offset.y > 50 && !isFirst) {
          onPrev()
        }
      }}
    >
      {/* Background Image/Video */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60">
        <img
          src={lesson.thumbnail_url || '/placeholder.jpg'}
          alt={lesson.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
        {/* Top Section */}
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty_level)}`}>
              {lesson.difficulty_level}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-medium backdrop-blur-sm">
              {lesson.subject}
            </span>
          </div>
          
          <button
            onClick={onInfoClick}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <Info className="h-5 w-5" />
          </button>
        </div>

        {/* Middle Section */}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="text-2xl font-bold mb-3 leading-tight">
            {lesson.title}
          </h3>
          
          <p className="text-white/90 text-sm leading-relaxed mb-4">
            {lesson.description}
          </p>

          {/* Play Button */}
          {!isPlaying && (
            <motion.button
              onClick={handlePlay}
              className="btn-primary self-center flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="h-5 w-5" />
              <span>Start Lesson</span>
            </motion.button>
          )}
        </div>

        {/* Bottom Section */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4 text-sm text-white/80">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDuration(lesson.duration_seconds)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <BookOpen className="h-4 w-4" />
              <span>Lesson</span>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex space-x-2">
            {!isFirst && (
              <button
                onClick={onPrev}
                className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {!isLast && (
              <button
                onClick={onNext}
                className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Swipe Instructions */}
      {showOverlay && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="text-center text-white/60">
            <div className="mb-2">
              <ChevronRight className="h-8 w-8 mx-auto rotate-90" />
            </div>
            <p className="text-sm">Swipe up for next lesson</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
