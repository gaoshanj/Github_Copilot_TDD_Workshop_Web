import React from 'react'

interface TestResult {
  name: string
  passed: boolean
  error?: string
}

interface TestRunnerProps {
  testResults: TestResult[]
  isRunning?: boolean
}

export const TestRunner: React.FC<TestRunnerProps> = ({ testResults, isRunning = false }) => {
  const passedCount = testResults.filter((t) => t.passed).length
  const totalCount = testResults.length

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">测试运行器</h3>
        <div className="text-sm">
          <span className={passedCount === totalCount ? 'text-success' : 'text-danger'}>
            {passedCount}/{totalCount} 通过
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {testResults.map((result, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-3 rounded bg-gray-50 border border-gray-100"
          >
            <div className="mt-1">
              {result.passed ? (
                <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-danger" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{result.name}</p>
              {result.error && <p className="text-danger text-xs mt-1">{result.error}</p>}
            </div>
          </div>
        ))}
      </div>

      {isRunning && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          运行中...
        </div>
      )}
    </div>
  )
}
