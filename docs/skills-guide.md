# Skills 开发模式指南

## 什么是 Skills？

**Skills**（基于技能的开发）是一种相对较新的开发方法论，强调**以需求为驱动，快速实现到功能交付**。

与 TDD 的"测试优先"不同，Skills 采用"需求优先"的方式：

1. 定义明确的**技能目标**（Skill Goal）
2. 设计用户体验和功能
3. 快速原型化和实现
4. 编写测试进行验证
5. 迭代改进

## 🎯 Skills 的核心要素

### 1. Skill Goal（技能目标）

明确定义要实现什么技能或功能。

```
示例技能目标：
- "用户能够创建待办任务并标记为完成"
- "应用能够计算两个数字并显示结果"
- "用户能够搜索产品列表"
```

### 2. User Story（用户故事）

从用户角度描述需求。

```
格式：作为 <角色> ，我想要 <功能> ，所以 <收益>

示例：
作为一个任务管理者，
我想要快速创建待办任务，
所以我能记录我需要完成的工作。

作为一个学生，
我想要一个简单的计算器，
所以我能快速进行数学计算。
```

### 3. Acceptance Criteria（验收标准）

定义功能何时被认为是"完成"的。

```
计算器示例：
- ✓ 用户能输入两个数字
- ✓ 用户能选择操作（+、-、×、÷）
- ✓ 按下"计算"后显示结果
- ✓ 能清除输入并重新开始
- ✓ 处理除以零的错误
```

## 📋 Skills 开发工作流

### 步骤 1：定义 Skill Goal

```markdown
计算器应用
==========

Skill Goal:
- 用户能执行基本算术运算（加、减、乘、除）

User Story:
- 作为一个学生，我想用计算器进行快速计算

Acceptance Criteria:
- 显示输入和结果的数字显示屏
- 有数字按钮 0-9
- 有操作按钮 +、-、×、÷
- 有等号和清除按钮
- 正确显示计算结果
```

### 步骤 2：设计用户界面

```typescript
// 设计 UI 组件结构
interface CalculatorLayout {
  display: string        // 显示屏
  buttons: string[]      // 按钮
  operations: string[]   // 操作
}

// 使用 Copilot：
// "设计一个计算器的 React 组件，
//  包括数字输入、操作按钮和显示屏"
```

### 步骤 3：快速原型化

使用 Copilot 快速生成初始实现：

```
Copilot 提示：
"创建一个 React 计算器组件，
 有一个显示屏 (input)，
 数字按钮 0-9，
 操作按钮 +、-、*、/，
 和一个等号按钮。
 使用 useState 管理状态。"
```

### 步骤 4：实现核心功能

实现计算逻辑和用户交互。

```typescript
export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0')
  const [previous, setPrevious] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)

  const handleNumber = (num: string) => {
    setDisplay(display === '0' ? num : display + num)
  }

  const handleOperation = (op: string) => {
    setPrevious(Number(display))
    setOperation(op)
    setDisplay('0')
  }

  const handleEquals = () => {
    if (previous !== null && operation) {
      const result = calculate(previous, Number(display), operation)
      setDisplay(String(result))
      setPrevious(null)
      setOperation(null)
    }
  }

  return (
    <div className="calculator">
      <input type="text" value={display} readOnly />
      {/* 按钮... */}
    </div>
  )
}
```

### 步骤 5：编写测试

现在为功能编写测试（与 TDD 不同，测试在实现之后）。

```typescript
describe('Calculator', () => {
  it('should display number when clicked', () => {
    render(<Calculator />)
    const button1 = screen.getByText('1')
    fireEvent.click(button1)
    expect(screen.getByDisplayValue('1')).toBeInTheDocument()
  })

  it('should calculate sum correctly', () => {
    render(<Calculator />)
    fireEvent.click(screen.getByText('5'))
    fireEvent.click(screen.getByText('+'))
    fireEvent.click(screen.getByText('3'))
    fireEvent.click(screen.getByText('='))
    expect(screen.getByDisplayValue('8')).toBeInTheDocument()
  })
})
```

### 步骤 6：改进和优化

- 改进 UI/UX
- 优化性能
- 处理边界情况
- 重构代码
- 扩展功能

## 🤖 使用 GitHub Copilot 进行 Skills 开发

### 1. 快速生成 UI

```
"创建一个 React 表单组件，
 包括标题、输入字段、提交和重置按钮。
 使用 Tailwind CSS 样式。"

Copilot 快速生成一个漂亮的表单UI
```

### 2. 实现交互逻辑

```
"添加 onChange 处理，
 验证输入字段不为空，
 点击提交时显示成功消息"

Copilot 快速补充事件处理代码
```

### 3. 处理边界情况

```
"如果用户输入无效数据，
 显示错误消息。
 如果提交成功，清除表单"

Copilot 添加错误处理和表单重置
```

## 🔄 Skills vs TDD 对比

| 方面 | Skills（技能驱动） | TDD（测试驱动） |
|------|------------------|-----------------|
| **开始方式** | 需求、设计、实现 | 测试、实现、重构 |
| **测试时机** | 实现后 | 实现前 |
| **反馈循环** | 快速看到功能 | 逐个功能确认 |
| **适用场景** | UI、原型、快速迭代 | 业务逻辑、库、关键路径 |
| **文档** | 需求和设计 | 测试即文档 |
| **学习曲线** | 较平缓 | 需要改变思维 |

## 🎨 Skills 开发的步骤细节

### Step 1: 理解需求

```markdown
待办事项应用
===========

用户可以：
□ 添加新的待办事项
□ 查看所有待办事项列表
□ 标记任务为完成/未完成
□ 删除任务
□ 筛选已完成/未完成的任务
□ 显示统计信息（总数、已完成数）
```

### Step 2: 设计架构

```typescript
// 定义数据结构
interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: Date
}

// 定义状态
interface TodoState {
  tasks: Task[]
  filter: 'all' | 'completed' | 'active'
}

// 定义操作
interface TodoActions {
  addTask(title: string): void
  toggleTask(id: string): void
  deleteTask(id: string): void
  setFilter(filter: string): void
}
```

### Step 3: 分解成组件

```typescript
// 主容器
<TodoApp />
  ├── <TaskInput />        // 输入新任务
  ├── <FilterButtons />    // 筛选按钮
  ├── <TaskStats />        // 统计信息
  └── <TaskList />         // 任务列表
      ├── <TaskItem />     // 单个任务
      └── <TaskItem />
```

### Step 4: 实现每个部分

使用 Copilot 加速每个组件的实现：

```
"创建 TaskInput 组件，
 有一个输入框和添加按钮，
 按 Enter 或点击按钮都能提交，
 清空输入框"

"创建 TaskItem 组件，
 显示任务内容、完成状态复选框和删除按钮，
 支持点击切换完成状态"
```

### Step 5: 整合和测试

```typescript
// 集成所有组件
// 编写集成测试
// 处理状态管理
// 完整的用户流程测试
```

## ✅ Skills 开发最佳实践

### 1. 从用户视角设计

总是问自己："用户想要什么？"

```typescript
// ✅ 好：从用户需求出发
// 用户想要快速创建任务
const handleQuickAdd = () => {
  if (input.trim()) {
    addTask(input)
    setInput('')
  }
}

// ❌ 不好：过度设计
// 支持各种复杂配置但用户不需要
```

### 2. 快速反馈循环

定期检查进度，获取反馈。

```markdown
Day 1: 基础 UI 和数据结构
Day 2: 核心功能（CRUD）
Day 3: 过滤和排序
Day 4: 改进 UX 和样式
Day 5: 测试和优化
```

### 3. 优先考虑用户体验

```typescript
// ✅ 好：清晰的反馈
{error && <div className="error">{error}</div>}
{success && <div className="success">任务已添加！</div>}

// ❌ 不好：没有反馈
// 用户不知道是否成功了
addTask(input)
```

### 4. 测试关键路径

虽然不是"测试先行"，但要测试重要功能。

```typescript
// 测试核心用户流程
it('应该允许用户完整使用应用', () => {
  // 1. 添加任务
  // 2. 查看任务
  // 3. 标记为完成
  // 4. 验证统计更新
})
```

### 5. 渐进式改进

```markdown
第一版（MVP）：
- 添加和显示任务
- 标记为完成
- 删除任务

第二版：
- 编辑现有任务
- 分类标签
- 优先级排序

第三版：
- 持久化存储
- 云同步
- 分享任务
```

## 🚀 何时使用 Skills

**最适合 Skills 的场景：**

✅ UI 和交互设计
✅ 快速原型设计
✅ 用户界面应用
✅ 快速迭代循环
✅ 明确的功能需求

## 🔬 何时使用 TDD

**最适合 TDD 的场景：**

✅ 算法和业务逻辑
✅ 库和框架
✅ 关键系统功能
✅ 长期维护的代码
✅ 高风险操作

## 🤝 结合两者的最佳方案

**最优策略：混合使用**

```
1. UI 部分 → 使用 Skills（快速设计和实现）
2. 业务逻辑 → 使用 TDD（确保正确性）
3. 集成 → 混合测试（验证整体功能）
```

**示例：待办事项应用**

```
Skills：设计和实现 UI 组件
├── 输入框
├── 列表显示
└── 按钮和交互

TDD：实现业务逻辑
├── 任务数据结构
├── CRUD 操作
└── 过滤算法

集成测试：验证完整流程
└── 用户从创建到完成任务的整个流程
```

## 📚 学习资源

- [Rails Skills Documentation](https://guides.rubyonrails.org/)
- [Lean UX - Jeff Gothelf](https://www.oreilly.com/library/view/lean-ux-2nd/9781491953601/)
- [Design Thinking](https://www.interaction-design.org/literature/article/design-thinking-process)

---

**关键要点：Skills 是快速从想法到功能的方式，结合 TDD 和 Copilot，你可以快速构建高质量的应用。** 🚀
