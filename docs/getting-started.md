# 快速开始指南

本指南将帮助你在本地环境中快速安装和运行 GitHub Copilot TDD 和 Skills 实践平台。

## 前置要求

在开始之前，请确保你的计算机上已安装：

- **Node.js** 16.x 或更高版本 ([下载](https://nodejs.org/))
- **npm** 8.x 或 **yarn** 3.x（通常随 Node.js 安装）
- **Git**（可选，用于版本控制）

### 检查安装

```bash
node --version  # 应显示 v16.x 或更高
npm --version   # 应显示 8.x 或更高
```

## 安装步骤

### 1. 获取项目代码

**方式 A：从 GitHub 克隆**
```bash
git clone https://github.com/yourusername/github-copilot-tdd-skills-workshop.git
cd github-copilot-tdd-skills-workshop
```

**方式 B：下载 ZIP 文件**
- 访问 GitHub 仓库页面
- 点击 "Code" → "Download ZIP"
- 解压到本地目录

### 2. 安装依赖

```bash
npm install
# 或使用 yarn
yarn install
```

这将安装所有项目依赖，包括 React、Vite、Vitest 等。安装通常需要 2-5 分钟。

### 3. 启动开发服务器

```bash
npm run dev
```

你应该看到类似的输出：

```
VITE v5.1.0  ready in 234 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

在浏览器中打开 http://localhost:5173/ 即可看到应用。

## 常用命令

### 开发

```bash
# 启动开发服务器（带热更新）
npm run dev
```

### 测试

```bash
# 运行所有测试
npm run test

# 观察模式（文件变化时自动重新运行）
npm run test -- --watch

# 生成覆盖率报告
npm run test:coverage

# 打开测试 UI（可视化测试结果）
npm run test:ui
```

### 构建与部署

```bash
# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 类型检查
npm run type-check
```

### 代码质量

```bash
# 代码格式化和修复（ESLint）
npm run lint
```

## 项目结构导览

```
src/
├── components/              # 可复用组件
│   ├── Badge.tsx           # 标签组件（难度/模式标记）
│   ├── CodeEditor.tsx      # 代码编辑器
│   ├── CopilotTip.tsx      # Copilot 提示卡片
│   ├── ExerciseCard.tsx    # 练习列表卡片
│   └── TestRunner.tsx      # 测试结果显示
├── exercises/               # 练习关卡
│   └── string-reversal/    # 第一个 TDD 练习
│       ├── solution.ts     # 参考实现
│       ├── solution.test.ts# 测试用例
│       └── StringReversalExercise.tsx  # 练习界面
├── store/                   # 全局状态（使用 Zustand）
│   └── appStore.ts
├── tests/                   # 测试配置
│   └── setup.ts
├── App.tsx                 # 主应用组件
├── main.tsx                # 入口点
└── index.css               # 全局样式
```

## 首次使用建议

### 1. 浏览主页

运行 `npm run dev` 后，首先查看主页，了解：
- 项目目的和功能
- TDD 和 Skills 的基本对比
- 可用的练习关卡

### 2. 进入第一个练习（字符串反转）

点击"字符串反转"卡片，你将看到：
- **用户故事**：明确的需求描述
- **Copilot 提示**：如何使用 Copilot 完成练习
- **测试运行器**：显示测试是否通过
- **参考实现**：可选的答案参考

### 3. 理解 TDD 流程

在字符串反转练习中：
1. 查看测试用例，理解期望的行为
2. 尝试使用 Copilot 生成实现代码
3. 运行测试，看是否通过
4. 与参考实现对比

### 4. 学习 Copilot 提示技巧

在 💡 Copilot 提示卡片中，你会看到：
- 有效的提示词示例
- 为什么这样写提示词效果更好
- 如何根据不同场景调整提示

## 部署到 GitHub Pages

如果你想将本项目部署到 GitHub Pages：

### 1. 构建项目

```bash
npm run build
```

这会生成 `dist/` 目录。

### 2. 配置 GitHub（可选）

编辑 `vite.config.ts`，添加：

```typescript
export default defineConfig({
  base: '/your-repo-name/',  // 将 your-repo-name 替换为你的仓库名
  // ... 其他配置
})
```

### 3. 部署

```bash
# 安装 gh-pages（如未安装）
npm install --save-dev gh-pages

# 添加 deploy 脚本到 package.json 的 scripts：
# "deploy": "npm run build && npx gh-pages -d dist"

# 执行部署
npm run deploy
```

项目将在 `https://yourusername.github.io/your-repo-name/` 上线。

## 离线使用

这个平台完全离线，不需要任何网络连接即可使用。安装依赖后：

```bash
npm run dev  # 本地开发
npm run build  # 构建离线版本
```

## 故障排除

### npm install 失败

```bash
# 清除 npm 缓存
npm cache clean --force

# 重新安装
npm install
```

### 端口 5173 已被占用

```bash
# 修改配置或使用其他端口
npm run dev -- --port 3000
```

### 测试失败

```bash
# 更新依赖
npm update

# 重新运行测试
npm run test
```

### 构建报错

```bash
# 检查 TypeScript 类型错误
npm run type-check

# 清除构建缓存
rm -rf dist node_modules
npm install
npm run build
```

## 获取帮助

- 📖 查看 [README.md](../README.md)
- 💡 查看 [TDD 指南](./tdd-guide.md)
- 🤖 查看 [Copilot 提示词速查表](./copilot-prompts-cheatsheet.md)
- 🐛 在 GitHub Issues 中报告问题
- 💬 在 Discussions 中讨论想法

## 下一步

✅ 安装完成后，建议：

1. 阅读 [TDD 指南](./tdd-guide.md) - 深入理解 TDD 的核心概念
2. 完成第一个练习 - 字符串反转
3. 尝试 [Copilot 提示词](./copilot-prompts-cheatsheet.md) 中的示例
4. 参与贡献 - 添加新的练习或改进文档

Happy Learning! 🚀
