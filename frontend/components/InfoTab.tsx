'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, XCircle, Lightbulb, BookOpen, Clock, Star } from 'lucide-react'
import { Lesson } from '@/types'

interface InfoTabProps {
  lesson: Lesson
  onClose: () => void
}

interface QuizQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export default function InfoTab({ lesson, onClose }: InfoTabProps) {
  const [currentStep, setCurrentStep] = useState<'info' | 'quiz' | 'result'>('info')
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  // Mock quiz data - in real app this would come from the lesson
  const quizData: QuizQuestion = {
    question: "What is the main concept taught in this lesson?",
    options: [
      "Basic arithmetic",
      "Advanced calculus",
      "The main concept of the lesson",
      "Something else entirely"
    ],
    correctAnswer: 2,
    explanation: "This lesson focuses on teaching the main concept through engaging examples and real-world applications."
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    const correct = answerIndex === quizData.correctAnswer
    setIsCorrect(correct)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentStep === 'info') {
      setCurrentStep('quiz')
    } else if (currentStep === 'quiz') {
      setCurrentStep('result')
    }
  }

  const handleClose = () => {
    setCurrentStep('info')
    setSelectedAnswer(null)
    setIsCorrect(null)
    setShowExplanation(false)
    onClose()
  }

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-end"
      onClick={handleClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 border-b border-gray-100">
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{lesson.title}</h2>
              <p className="text-gray-600 text-sm">{lesson.subject}</p>
            </div>
          </div>

          {/* Lesson Stats */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDuration(lesson.duration_seconds)}</span>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty_level)}`}>
              {lesson.difficulty_level}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <AnimatePresence mode="wait">
            {currentStep === 'info' && (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">About This Lesson</h3>
                  <p className="text-gray-700 leading-relaxed">{lesson.description}</p>
                </div>

                {/* Key Concepts */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Concepts</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-gray-700">Understanding the core concept</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-gray-700">Real-world applications</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-gray-700">Practical examples</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {lesson.tags && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Related Topics</h3>
                    <div className="flex flex-wrap gap-2">
                      {lesson.tags.split(',').map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={handleNext}
                  className="btn-primary w-full"
                >
                  Take the Quiz
                </button>
              </motion.div>
            )}

            {currentStep === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Quiz</h3>
                  <p className="text-gray-600 text-sm">Test your understanding of this lesson</p>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-900 font-medium">{quizData.question}</p>
                  
                  <div className="space-y-3">
                    {quizData.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={selectedAnswer !== null}
                        className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                          selectedAnswer === index
                            ? index === quizData.correctAnswer
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                        } disabled:opacity-50`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-sm font-medium">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="text-gray-900">{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Explanation */}
                  <AnimatePresence>
                    {showExplanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 rounded-xl bg-blue-50 border border-blue-200"
                      >
                        <div className="flex items-start space-x-3">
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                          )}
                          <div>
                            <p className={`font-medium ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                              {isCorrect ? 'Correct!' : 'Not quite right'}
                            </p>
                            <p className="text-blue-800 text-sm mt-1">{quizData.explanation}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {selectedAnswer !== null && (
                    <button
                      onClick={handleNext}
                      className="btn-primary w-full"
                    >
                      Continue
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {currentStep === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center space-y-6"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Great Job!</h3>
                  <p className="text-gray-600">You've completed this lesson and quiz successfully.</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Lesson Progress</span>
                    <span className="font-semibold text-gray-900">100%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="btn-primary w-full"
                >
                  Continue Learning
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
