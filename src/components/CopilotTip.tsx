import React from 'react'
import Markdown from 'react-markdown'

interface CopilotTipProps {
  title: string
  content: string
  example?: string
}

export const CopilotTip: React.FC<CopilotTipProps> = ({ title, content, example }) => {
  const [isExpanded, setIsExpanded] = React.useState(false)

  return (
    <div className="bg-blue-50 border-l-4 border-primary rounded-r-lg p-4 mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full hover:text-primary transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">💡</span>
          <h4 className="font-semibold text-left">{title}</h4>
        </div>
        <svg
          className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>

      {isExpanded && (
        <div className="mt-3 text-sm text-gray-700">
          <Markdown className="mb-2">{content}</Markdown>
          {example && (
            <div className="mt-2 bg-white rounded p-2 border border-blue-100">
              <p className="text-xs font-semibold mb-1">示例提示词:</p>
              <code className="text-xs">{example}</code>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
