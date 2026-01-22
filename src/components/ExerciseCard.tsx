import React from 'react'
import { Badge } from './Badge'

interface ExerciseCardProps {
  id: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  mode: 'tdd' | 'skills'
  completed: boolean
  onClick: () => void
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  title,
  description,
  difficulty,
  mode,
  completed,
  onClick,
}) => {
  const difficultyColors = {
    beginner: 'success',
    intermediate: 'warning',
    advanced: 'danger',
  } as const

  const modeLabel = mode === 'tdd' ? 'TDD 模式' : 'Skills 模式'

  return (
    <button
      onClick={onClick}
      className="block w-full text-left p-4 rounded-lg border border-gray-200 bg-white hover:border-primary hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-lg">{title}</h3>
        {completed && (
          <span className="text-success">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </span>
        )}
      </div>
      <p className="text-gray-600 text-sm mb-3">{description}</p>
      <div className="flex gap-2">
        <Badge variant={difficultyColors[difficulty]}>
          {difficulty === 'beginner' ? '初级' : difficulty === 'intermediate' ? '中级' : '高级'}
        </Badge>
        <Badge variant="info">{modeLabel}</Badge>
      </div>
    </button>
  )
}
