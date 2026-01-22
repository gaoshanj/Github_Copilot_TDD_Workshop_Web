import React, { useState } from 'react'
import { useAppStore } from './store/appStore'
import { ExerciseCard } from './components/ExerciseCard'
import { StringReversalExercise } from './exercises/string-reversal/StringReversalExercise'

type Page = 'home' | 'exercise'

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const { currentExerciseId, setCurrentExerciseId, exercises } = useAppStore()

  const handleExerciseClick = (id: string) => {
    setCurrentExerciseId(id)
    setPage('exercise')
  }

  const handleBackToHome = () => {
    setPage('home')
    setCurrentExerciseId(null)
  }

  if (page === 'exercise' && currentExerciseId === 'string-reversal') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={handleBackToHome}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              返回
            </button>
            <h1 className="text-xl font-semibold">GitHub Copilot TDD 和 Skills 实践平台</h1>
            <div className="w-16"></div>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">
          <StringReversalExercise />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50">
      {/* 导航栏 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-primary">TDD</div>
            <h1 className="text-xl font-semibold text-gray-900">Copilot 开发实践平台</h1>
          </div>
          <nav className="flex gap-6">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
              功能
            </a>
            <a href="#exercises" className="text-gray-600 hover:text-gray-900 transition-colors">
              关卡
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">
              GitHub
            </a>
          </nav>
        </div>
      </header>

      {/* Hero 部分 */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            学习使用 GitHub Copilot 进行 TDD 和 Skills 开发
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            通过交互式练习，理解测试驱动开发（TDD）和基于技能的开发方式（Skills），学会如何高效地使用 AI 编程助手。
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('exercises')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            开始学习
          </button>
        </div>
      </section>

      {/* 功能介绍 */}
      <section id="features" className="bg-white border-t border-b border-gray-200 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">核心功能</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* TDD vs Skills */}
            <div className="p-6 rounded-lg bg-gray-50 border border-gray-200">
              <h3 className="text-xl font-semibold mb-3">📚 TDD 与 Skills 对比</h3>
              <p className="text-gray-600 text-sm mb-4">
                理解两种开发方式的区别和各自优势，选择适合的方法解决问题。
              </p>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>✓ TDD：先测试后实现</li>
                <li>✓ Skills：自上而下的设计</li>
              </ul>
            </div>

            {/* Copilot 提示 */}
            <div className="p-6 rounded-lg bg-gray-50 border border-gray-200">
              <h3 className="text-xl font-semibold mb-3">💡 Copilot 提示技巧</h3>
              <p className="text-gray-600 text-sm mb-4">
                学习编写高效的提示词，让 Copilot 更准确地生成符合要求的代码。
              </p>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>✓ 清晰的需求描述</li>
                <li>✓ 代码风格示例</li>
              </ul>
            </div>

            {/* 实时测试 */}
            <div className="p-6 rounded-lg bg-gray-50 border border-gray-200">
              <h3 className="text-xl font-semibold mb-3">✅ 实时测试验证</h3>
              <p className="text-gray-600 text-sm mb-4">
                实时运行测试用例，即时反馈代码是否满足需求。
              </p>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>✓ 可视化测试结果</li>
                <li>✓ 详细的错误信息</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 练习关卡 */}
      <section id="exercises" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">练习关卡</h2>
        <p className="text-gray-600 mb-8">
          从初级练习开始，逐步掌握 TDD 和 Skills 开发的精髓，一步步提升你的开发能力。
        </p>

        <div className="space-y-4">
          {exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              {...exercise}
              onClick={() => handleExerciseClick(exercise.id)}
            />
          ))}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-700">
            <strong>提示：</strong>
            更多练习关卡正在开发中。你也可以参与到我们的开源项目中，为该平台贡献新的练习关卡。
          </p>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>
            © 2024 GitHub Copilot TDD 和 Skills 实践平台 | 
            <a href="#" className="text-primary hover:underline ml-2">
              查看文档
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
