# GitHub Copilot TDD 和 Skills 开发实践平台

一个交互式的在线学习平台，帮助开发者理解和掌握**测试驱动开发（TDD）**和**基于技能的开发（Skills）**两种开发方式，并学会如何高效地使用 **GitHub Copilot** 进行协作编程。

## 🎯 项目目的

- **教学**：通过实际练习帮助开发者深入理解 TDD 和 Skills 开发流程
- **实践**：提供多个循序渐进的练习关卡，从初级到高级
- **融合**：展示如何在现代工作流中结合 TDD/Skills 与 AI 编程助手（Copilot）
- **开源**：鼓励社区参与，共同完善教学内容

## 🚀 快速开始

### 系统要求

- Node.js >= 16.x
- npm >= 8.x 或 yarn >= 3.x

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 本地开发

```bash
npm run dev
```

项目将在 `http://localhost:5173` 启动。

### 运行测试

```bash
# 运行所有测试
npm run test

# 观察模式（自动重新运行）
npm test -- --watch

# 生成覆盖率报告
npm run test:coverage

# 打开测试 UI
npm run test:ui
```

### 构建生产版本

```bash
npm run build
```

生成的文件在 `dist/` 目录中。

### 预览生产版本

```bash
npm run preview
```

## 📚 学习路径

### 第 1 阶段：基础概念（初级）

1. **字符串反转** (`string-reversal`)
   - 学习基本的 TDD 流程
   - 理解如何编写测试用例
   - 了解 Copilot 基础提示技巧

2. **计算器** (`calculator`)
   - 实践 Skills 开发方式
   - 组件化思维
   - 测试用户交互

### 第 2 阶段：进阶实践（中级）

3. **待办事项列表** (`todo-list`)
   - 综合运用 TDD 和 Skills
   - 状态管理实践
   - 复杂的用户交互

### 第 3 阶段：高级挑战（高级）

- 更复杂的需求
- 性能优化
- 安全性考虑

## 🏗 项目结构

```
.
├── src/
│   ├── components/          # 可复用的 UI 组件
│   │   ├── Badge.tsx        # 徽章组件
│   │   ├── CodeEditor.tsx   # 代码编辑器
│   │   ├── CopilotTip.tsx   # Copilot 提示组件
│   │   ├── ExerciseCard.tsx # 练习卡片
│   │   └── TestRunner.tsx   # 测试运行器
│   ├── exercises/           # 所有练习
│   │   └── string-reversal/ # 字符串反转练习
│   │       ├── solution.ts
│   │       ├── solution.test.ts
│   │       └── StringReversalExercise.tsx
│   ├── store/              # 全局状态管理
│   │   └── appStore.ts
│   ├── tests/              # 测试配置和工具
│   │   └── setup.ts
│   ├── App.tsx             # 主应用组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── docs/                   # 文档
│   ├── getting-started.md
│   ├── tdd-guide.md
│   ├── skills-guide.md
│   ├── copilot-prompts-cheatsheet.md
│   └── exercise-solutions.md
├── index.html              # HTML 模板
├── package.json            # 项目配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
└── vitest.config.ts        # Vitest 配置
```

## 🛠 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | ^18.2.0 | UI 框架 |
| TypeScript | ^5.3.3 | 类型安全 |
| Vite | ^5.1.0 | 构建工具 |
| Vitest | ^1.1.0 | 单元测试 |
| React Testing Library | ^14.1.2 | 组件测试 |
| Tailwind CSS | ^3.4.1 | 样式框架 |
| Zustand | ^4.4.7 | 状态管理 |
| React Markdown | ^9.0.1 | Markdown 渲染 |

## 📖 核心概念

### 什么是 TDD（测试驱动开发）？

TDD 是一种开发方法论，其核心流程为：

1. **Red**：编写一个会失败的测试用例
2. **Green**：编写最少的代码使测试通过
3. **Refactor**：改进代码质量，保证测试仍通过

**优势**：
- 更高的代码质量和可维护性
- 更少的 Bug
- 作为活的文档帮助开发者理解代码

### 什么是 Skills 开发？

Skills 是一种自上而下的开发方法，强调：

1. 明确的需求和目标
2. 快速原型设计
3. 逐步完善功能
4. 测试与实现并行进行

**优势**：
- 更快的反馈循环
- 更好的用户体验设计
- 适合敏捷开发

### 如何结合 Copilot？

- **TDD**：让 Copilot 根据测试用例生成实现代码
- **Skills**：让 Copilot 根据需求描述生成原型
- **Best Practice**：使用清晰的提示词，结合代码上下文获得更好的结果

## 🤖 Copilot 最佳实践

请查看 [Copilot 提示词速查表](./docs/copilot-prompts-cheatsheet.md)

核心原则：
1. **明确清晰**：用自然语言清楚地描述需要做什么
2. **上下文充分**：提供相关的代码示例或需求背景
3. **逐步引导**：对复杂任务分步给出提示
4. **验证结果**：始终检查生成的代码是否符合预期

## 🤝 贡献指南

我们欢迎任何形式的贡献！

### 如何贡献新的练习关卡

1. Fork 本仓库
2. 在 `src/exercises/` 中创建新目录
3. 创建以下文件：
   - `solution.ts` - 参考实现
   - `solution.test.ts` - 测试用例
   - `[ExerciseName]Exercise.tsx` - 练习组件
4. 更新 `src/store/appStore.ts` 添加新关卡
5. 更新 `src/App.tsx` 的路由
6. 提交 Pull Request

### 贡献其他改进

- 改进文档
- 优化界面/UX
- 添加新功能
- 修复 Bug
- 改进教学内容

详见 [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📝 文档

- [快速开始](./docs/getting-started.md) - 详细安装和运行指南
- [TDD 指南](./docs/tdd-guide.md) - 深入理解 TDD 最佳实践
- [Skills 指南](./docs/skills-guide.md) - Skills 开发方法论
- [Copilot 提示词速查表](./docs/copilot-prompts-cheatsheet.md) - 常用提示词模板
- [练习参考答案](./docs/exercise-solutions.md) - 各关卡详细解答

## 🎓 学习建议

1. **不要跳过测试** - 测试是理解需求的最好方式
2. **多尝试 Copilot** - 使用不同的提示词，学习什么样的描述最有效
3. **对比不同方式** - 在同一个练习中尝试 TDD 和 Skills，感受区别
4. **审视生成的代码** - 理解 Copilot 为什么这样写，而不是直接使用
5. **参与讨论** - 在 Issues 和 Discussions 中分享你的学习心得

## 💡 常见问题

**Q: 我可以离线使用这个平台吗？**
A: 是的！本平台是完全离线的，无需任何外部 API。安装依赖后可以完全离线使用。

**Q: 这个平台支持部署到 GitHub Pages 吗？**
A: 是的！运行 `npm run build` 后，将 `dist/` 目录推送到 `gh-pages` 分支即可。

**Q: 我可以自己添加新的练习吗？**
A: 完全可以！按照项目结构，创建新的练习目录并提交 PR。

**Q: Copilot 生成的代码和参考答案不同，是否有问题？**
A: 不一定！只要通过所有测试，就是正确的。代码有多种实现方式，Copilot 可能会给出创意的解决方案。

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE)

## 🙏 致谢

感谢所有贡献者和反馈者，正是你们让这个项目变得更好！

---

**开始学习吧！** → [打开平台](./index.html)
