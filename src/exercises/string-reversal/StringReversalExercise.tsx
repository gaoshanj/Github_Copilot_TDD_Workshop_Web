import React, { useState, useEffect } from 'react'
import { TestRunner } from '../../components/TestRunner'
import { CodeEditor } from '../../components/CodeEditor'
import { CopilotTip } from '../../components/CopilotTip'
import { Badge } from '../../components/Badge'
import * as StringReversalSolution from './solution'

interface TestResult {
  name: string
  passed: boolean
  error?: string
}

const testCases = [
  {
    name: 'reverseString("hello") 应该返回 "olleh"',
    fn: () => StringReversalSolution.reverseString('hello') === 'olleh',
  },
  {
    name: 'reverseString("") 应该返回 ""',
    fn: () => StringReversalSolution.reverseString('') === '',
  },
  {
    name: 'getStringLength("hello") 应该返回 5',
    fn: () => StringReversalSolution.getStringLength('hello') === 5,
  },
  {
    name: 'isPalindrome("racecar") 应该返回 true',
    fn: () => StringReversalSolution.isPalindrome('racecar') === true,
  },
  {
    name: 'isPalindrome("hello") 应该返回 false',
    fn: () => StringReversalSolution.isPalindrome('hello') === false,
  },
]

export const StringReversalExercise: React.FC = () => {
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [showSolution, setShowSolution] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  const runTests = () => {
    setIsRunning(true)
    setTimeout(() => {
      const results = testCases.map((test) => {
        try {
          const passed = test.fn()
          return {
            name: test.name,
            passed,
          }
        } catch (error) {
          return {
            name: test.name,
            passed: false,
            error: error instanceof Error ? error.message : String(error),
          }
        }
      })
      setTestResults(results)
      setIsRunning(false)
    }, 500)
  }

  useEffect(() => {
    runTests()
  }, [])

  const solutionCode = `export function reverseString(str: string): string {
  return str.split('').reverse().join('')
}

export function getStringLength(str: string): number {
  return str.length
}

export function isPalindrome(str: string): boolean {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === reverseString(cleaned)
}`

  return (
    <div className="space-y-6">
      {/* 标题和说明 */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold">字符串反转</h1>
          <Badge variant="success">初级</Badge>
          <Badge variant="info">TDD 模式</Badge>
        </div>
        <p className="text-gray-600 mb-4">
          这是一个入门级的 TDD 练习。你将学习如何先编写测试用例，然后实现代码以满足这些测试。
        </p>
      </div>

      {/* 用户故事 */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-3">📖 用户故事</h2>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✅ 作为一名开发者，我想要一个函数，接收字符串并返回反转后的字符串</li>
          <li>✅ 作为一名开发者，我想要一个函数，获取字符串的长度</li>
          <li>✅ 作为一名开发者，我想要一个函数，检查字符串是否为回文</li>
        </ul>
      </div>

      {/* Copilot 提示 */}
      <CopilotTip
        title="如何使用 Copilot 完成这个练习"
        content="打开 `src/exercises/string-reversal/solution.ts` 文件，清空所有实现代码（保留函数签名），然后在编辑器中输入以下提示词。Copilot 会自动完成实现。"
        example="实现 reverseString 函数，使用 JavaScript 的 split、reverse 和 join 方法"
      />

      {/* 测试运行器 */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold">🧪 测试结果</h2>
          <button
            onClick={runTests}
            disabled={isRunning}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-all"
          >
            {isRunning ? '运行中...' : '重新运行测试'}
          </button>
        </div>
        <TestRunner testResults={testResults} isRunning={isRunning} />
      </div>

      {/* 代码编辑区域 */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold">📝 实现代码</h2>
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            {showSolution ? '隐藏' : '显示'}参考实现
          </button>
        </div>
        {showSolution && (
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 mb-3">
              ⚠️ 这是参考实现。建议你先尝试使用 Copilot 自己完成，然后再对比查看。
            </p>
            <CodeEditor
              value={solutionCode}
              onChange={() => {}}
              readOnly={true}
              language="typescript"
              height="300px"
            />
          </div>
        )}
      </div>

      {/* 学习建议 */}
      <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
        <h3 className="font-semibold mb-2">💡 TDD 最佳实践</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
          <li>先写测试用例，定义你想要的行为</li>
          <li>运行测试，看着它们失败（Red）</li>
          <li>编写最少的代码使测试通过（Green）</li>
          <li>重构代码，提高质量和可读性（Refactor）</li>
          <li>重复以上步骤处理下一个需求</li>
        </ol>
      </div>
    </div>
  )
}
