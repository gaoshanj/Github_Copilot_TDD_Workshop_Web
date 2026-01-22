import React from 'react'

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
  language?: string
  readOnly?: boolean
  height?: string
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language = 'typescript',
  readOnly = false,
  height = '400px',
}) => {
  return (
    <div className="rounded-lg border border-gray-300 overflow-hidden bg-gray-900">
      <div className="bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 flex justify-between">
        <span>{language}</span>
        {value && (
          <button
            onClick={() => {
              navigator.clipboard.writeText(value)
            }}
            className="text-gray-400 hover:text-white transition-colors"
          >
            复制
          </button>
        )}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        className="w-full p-4 font-mono text-sm text-gray-100 bg-gray-900 border-0 focus:outline-none focus:ring-0 resize-none"
        style={{ height, fontFamily: 'Fira Code, monospace' }}
        spellCheck="false"
      />
    </div>
  )
}
