'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Play, BookOpen, Trophy, Clock, Star } from 'lucide-react'
import LessonCard from '@/components/LessonCard'
import InfoTab from '@/components/InfoTab'
import { Lesson, Quiz } from '@/types'

export default function Home() {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)
  const [showInfoTab, setShowInfoTab] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading lessons from API
    const mockLessons: Lesson[] = [
      {
        id: 1,
        title: "🚀 Numbers That Multiply Fast",
        description: "Discover the power of exponential growth through cricket balls and real-world examples.",
        video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        thumbnail_url: "https://picsum.photos/400/600?random=1",
        tags: "math,exponentials,growth,beginner",
        duration_seconds: 75,
        difficulty_level: "beginner",
        subject: "mathematics",
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        title: "⚡ Why Birds Don't Get Shocked on Wires",
        description: "Learn about electrical circuits, voltage, and why birds can safely perch on power lines.",
        video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        thumbnail_url: "https://picsum.photos/400/600?random=2",
        tags: "physics,electricity,circuits,beginner",
        duration_seconds: 90,
        difficulty_level: "beginner",
        subject: "physics",
        created_at: new Date().toISOString()
      },
      {
        id: 3,
        title: "🍕 Fractions You Can Eat",
        description: "Master fractions through delicious pizza slices and real-world examples.",
        video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        thumbnail_url: "https://picsum.photos/400/600?random=3",
        tags: "math,fractions,pizza,beginner",
        duration_seconds: 60,
        difficulty_level: "beginner",
        subject: "mathematics",
        created_at: new Date().toISOString()
      },
      {
        id: 4,
        title: "🎵 The Math Behind Music",
        description: "Explore how mathematics creates the beautiful patterns and harmonies in music.",
        video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        thumbnail_url: "https://picsum.photos/400/600?random=4",
        tags: "math,music,patterns,intermediate",
        duration_seconds: 120,
        difficulty_level: "intermediate",
        subject: "mathematics",
        created_at: new Date().toISOString()
      },
      {
        id: 5,
        title: "🧩 The Impossible Triangle",
        description: "Discover the fascinating world of optical illusions and impossible geometry.",
        video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        thumbnail_url: "https://picsum.photos/400/600?random=5",
        tags: "math,logic,optical-illusions,beginner",
        duration_seconds: 80,
        difficulty_level: "beginner",
        subject: "logic",
        created_at: new Date().toISOString()
      }
    ]

    setTimeout(() => {
      setLessons(mockLessons)
      setLoading(false)
    }, 1000)
  }, [])

  const nextLesson = () => {
    if (currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1)
    }
  }

  const prevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading amazing lessons...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Landing Page */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-90"></div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Learn Smarter, Not Harder
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-blue-100"
          >
            Master complex concepts through engaging short-form lessons and interactive quizzes
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="btn-primary text-lg px-8 py-4">
              Start Learning Free
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Watch Demo
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16"
          >
            <p className="text-blue-200 mb-4">Scroll down to explore lessons</p>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="h-8 w-8 mx-auto" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Reels-Style Lesson Feed */}
      <section className="py-20 px-4">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Learn Through Reels
            </h2>
            <p className="text-gray-600">
              Swipe through bite-sized lessons designed for maximum engagement
            </p>
          </motion.div>

          {/* Lesson Cards Container */}
          <div className="relative h-[600px] overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLessonIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <LessonCard
                  lesson={lessons[currentLessonIndex]}
                  onInfoClick={() => setShowInfoTab(true)}
                  onNext={nextLesson}
                  onPrev={prevLesson}
                  isFirst={currentLessonIndex === 0}
                  isLast={currentLessonIndex === lessons.length - 1}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {lessons.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentLessonIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentLessonIndex 
                    ? 'bg-primary-600' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Info Tab Modal */}
      <AnimatePresence>
        {showInfoTab && (
          <InfoTab
            lesson={lessons[currentLessonIndex]}
            onClose={() => setShowInfoTab(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
