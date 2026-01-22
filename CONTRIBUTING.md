# 贡献指南

感谢你对 GitHub Copilot TDD 和 Skills 实践平台的关注！我们欢迎各种形式的贡献。

## 🤝 如何贡献

### 报告 Bug

如果你发现了 bug，请提交一个 Issue：

1. 访问 [Issues 页面](https://github.com/yourusername/github-copilot-tdd-skills-workshop/issues)
2. 点击"New Issue"
3. 选择"Bug report"模板
4. 填写以下信息：
   - 清晰的 Bug 描述
   - 复现步骤
   - 预期行为
   - 实际行为
   - 环境信息（OS、浏览器、Node 版本等）

### 建议新功能

有想法改进项目？我们很乐意听到！

1. 访问 [Issues 页面](https://github.com/yourusername/github-copilot-tdd-skills-workshop/issues)
2. 点击"New Issue"
3. 选择"Feature request"模板
4. 描述：
   - 功能的用处和价值
   - 如何使用这个功能
   - 可能的替代方案

### 添加新的练习关卡

这是最直接的贡献方式！

#### 步骤 1：Fork 仓库

在 GitHub 上 Fork 本项目到你的账户。

#### 步骤 2：创建分支

```bash
git clone https://github.com/gaoshanj/github-copilot-tdd-skills-workshop.git
cd github-copilot-tdd-skills-workshop
git checkout -b feat/add-exercise-name
```

#### 步骤 3：创建新的练习

在 `src/exercises/` 目录中创建新文件夹：

```
src/exercises/
├── string-reversal/     # 现有练习
└── your-exercise/       # 新练习
    ├── solution.ts              # 参考实现
    ├── solution.test.ts         # 完整的测试用例
    └── YourExerciseComponent.tsx # React 组件
```

#### 步骤 4：实现练习

**solution.ts** - 参考实现：

```typescript
/**
 * 你的函数描述
 */
export function yourFunction(param: Type): ReturnType {
  // 实现代码
}
```

**solution.test.ts** - 完整测试：

```typescript
import { describe, it, expect } from 'vitest'
import { yourFunction } from './solution'

describe('你的练习', () => {
  it('测试用例 1', () => {
    expect(yourFunction(input)).toBe(expected)
  })

  it('测试用例 2', () => {
    expect(yourFunction(input)).toBe(expected)
  })
})
```

**YourExerciseComponent.tsx** - 练习界面：

```typescript
import React, { useState, useEffect } from 'react'
import { TestRunner } from '../../components/TestRunner'
import { CodeEditor } from '../../components/CodeEditor'
import { CopilotTip } from '../../components/CopilotTip'
import { Badge } from '../../components/Badge'

export const YourExerciseComponent: React.FC = () => {
  const [testResults, setTestResults] = useState([])
  const [showSolution, setShowSolution] = useState(false)

  // 实现组件逻辑

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold">你的练习名称</h1>
          <Badge variant="success">难度</Badge>
          <Badge variant="info">模式</Badge>
        </div>
        <p className="text-gray-600 mb-4">简要说明</p>
      </div>

      {/* 用户故事、Copilot 提示、测试运行器等 */}
    </div>
  )
}
```

#### 步骤 5：注册新练习

编辑 `src/store/appStore.ts`：

```typescript
exercises: [
  // ... 现有练习
  {
    id: 'your-exercise',
    title: '你的练习名称',
    description: '练习说明',
    difficulty: 'beginner' | 'intermediate' | 'advanced',
    mode: 'tdd' | 'skills',
    completed: false,
  },
],
```

编辑 `src/App.tsx` 添加路由：

```typescript
import { YourExerciseComponent } from './exercises/your-exercise/YourExerciseComponent'

// 在 App 函数中添加条件
if (page === 'exercise' && currentExerciseId === 'your-exercise') {
  return <YourExerciseComponent />
}
```

#### 步骤 6：测试你的练习

```bash
# 运行开发服务器
npm run dev

# 运行测试
npm run test

# 运行特定测试文件
npm run test -- your-exercise
```

#### 步骤 7：提交 Pull Request

```bash
git add .
git commit -m "feat: add your-exercise"
git push origin feat/add-exercise-name
```

在 GitHub 上创建 Pull Request，填写：
- 练习的描述
- 难度和模式
- 预期学习成果

### 改进文档

发现文档可以改进？

1. 编辑相应的 `.md` 文件
2. 确保遵循 Markdown 格式规范
3. 提交 Pull Request

### 改进代码质量

- 修复 bug
- 优化性能
- 改进类型定义
- 增强代码注释

## 📋 开发指南

### 设置开发环境

```bash
# 克隆仓库
git clone https://github.com/yourusername/github-copilot-tdd-skills-workshop.git
cd github-copilot-tdd-skills-workshop

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 代码风格

- 使用 TypeScript 编写代码
- 遵循 ESLint 规则
- 使用 Prettier 格式化
- 编写清晰的注释

```bash
# 格式化代码
npm run lint

# 检查类型
npm run type-check
```

### 提交信息格式

使用 Conventional Commits：

```
feat: 添加新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式
refactor: 代码重构
test: 添加或修改测试
chore: 其他改动
```

示例：
```
git commit -m "feat: add async/await exercise"
git commit -m "fix: correct test assertion in string-reversal"
git commit -m "docs: improve TDD guide with examples"
```

## 🎯 贡献优先级

### 高优先级 ⭐⭐⭐

- 添加新的初级练习关卡
- 修复文档中的错误
- 改进 UI/UX

### 中优先级 ⭐⭐

- 添加中级或高级练习
- 优化性能
- 增强代码测试覆盖

### 低优先级 ⭐

- 代码风格改进
- 小的文档调整

## 💬 讨论和问题

- 💡 如果你有想法但不确定如何实现，在 Discussions 中提问
- 🤔 遇到问题？在 Issues 中描述你的环境和步骤
- 💬 想讨论 TDD 或 Skills？在 Discussions 中开启话题

## 📖 资源

- [GitHub Flow 指南](https://guides.github.com/introduction/flow/)
- [如何写好 Pull Request](https://github.blog/2015-01-21-how-to-write-the-perfect-pull-request/)
- [Conventional Commits](https://www.conventionalcommits.org/)

## ✨ 贡献者

感谢所有贡献者！你们的努力使这个项目变得更好。

## 📝 许可证

通过提交 Pull Request，你同意你的贡献将在 MIT License 下发布。

---

**不确定从哪里开始？** 查看 [Good First Issues](https://github.com/yourusername/github-copilot-tdd-skills-workshop/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) 标签找到适合初学者的任务！

**谢谢你的贡献！** 🙏
