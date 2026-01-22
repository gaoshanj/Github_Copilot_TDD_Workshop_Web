# Copilot 提示词速查表

这份速查表包含在 TDD 和 Skills 开发中使用 GitHub Copilot 的有效提示词模板和最佳实践。

## 📋 提示词编写基本原则

### 1. 清晰明确

❌ **不好**
```
写一个函数
```

✅ **好**
```
写一个 TypeScript 函数，接收一个字符串参数，返回该字符串反转后的结果
```

### 2. 提供上下文

❌ **不好**
```
计算总数
```

✅ **好**
```
创建一个函数，接收一个商品数组（每个商品有 price 和 quantity 属性），
返回所有商品的总价格（price × quantity）
```

### 3. 指定技术栈

❌ **不好**
```
创建一个组件
```

✅ **好**
```
使用 React 和 TypeScript 创建一个 Button 组件，
支持 disabled 状态和 onClick 事件处理，
使用 Tailwind CSS 进行样式设计
```

## 🧪 TDD 相关提示词

### 生成测试用例

#### 基础测试

```
提示词：
为 reverseString 函数编写 Vitest 测试用例。
测试应该包括：
- 正常情况（反转普通字符串）
- 边界情况（空字符串、单字符）
- 特殊字符处理

生成的代码示例：
describe('reverseString', () => {
  it('should reverse a string', () => {
    expect(reverseString('hello')).toBe('olleh')
  })
  
  it('should handle empty string', () => {
    expect(reverseString('')).toBe('')
  })
  
  it('should handle special characters', () => {
    expect(reverseString('a@b#c')).toBe('c#b@a')
  })
})
```

#### 参数化测试

```
提示词：
使用 it.each 编写参数化测试，
测试 add 函数处理正数、负数和零的情况

// 生成的代码
it.each([
  [1, 2, 3],
  [0, 0, 0],
  [-1, 1, 0],
  [10, 20, 30]
])('should add %i + %i to equal %i', (a, b, expected) => {
  expect(add(a, b)).toBe(expected)
})
```

#### React 组件测试

```
提示词：
使用 React Testing Library 和 Vitest，
为 Button 组件编写测试用例，测试：
- 按钮是否正确渲染
- 点击时是否触发 onClick 回调
- disabled 状态是否工作

生成的代码示例：
describe('Button', () => {
  it('should render button text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('should call onClick when clicked', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByText('Click'))
    expect(onClick).toHaveBeenCalled()
  })

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled>Click</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
```

### 根据测试生成实现

#### 基础函数

```
提示词：
根据以下测试用例，用 TypeScript 实现 isPalindrome 函数：

```typescript
it('should return true for palindromes', () => {
  expect(isPalindrome('racecar')).toBe(true)
  expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true)
})

it('should return false for non-palindromes', () => {
  expect(isPalindrome('hello')).toBe(false)
})
```

生成的实现：
export function isPalindrome(str: string): boolean {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === cleaned.split('').reverse().join('')
}
```

#### React 组件

```
提示词：
根据以下测试用例，用 React 实现 Input 组件：

```typescript
it('should update value on change', () => {
  const onChange = vi.fn()
  render(<Input value="" onChange={onChange} />)
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } })
  expect(onChange).toHaveBeenCalledWith('test')
})

it('should display placeholder text', () => {
  render(<Input placeholder="Enter text" />)
  expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument()
})
```

生成的实现：
export const Input: React.FC<{
  value: string
  onChange: (value: string) => void
  placeholder?: string
}> = ({ value, onChange, placeholder }) => {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}
```

## 🎨 Skills 开发相关提示词

### UI 组件生成

#### 表单组件

```
提示词：
创建一个 React 登录表单组件，使用 TypeScript：
- 包含邮箱和密码输入框
- 有"登录"按钮
- 表单验证（邮箱和密码不为空）
- 错误消息显示
- 使用 Tailwind CSS 美化样式

生成的代码会包括：
- 状态管理（email, password, errors）
- 验证逻辑
- 提交处理
- 美观的样式
```

#### 列表组件

```
提示词：
创建一个 React 列表组件，显示待办任务：
- 接收 tasks 数组作为 props（每个任务有 id、title、completed）
- 每个任务项显示标题和完成状态复选框
- 支持删除按钮
- 使用 Tailwind CSS 添加样式

组件应该：
- 接收 onToggle 和 onDelete 回调
- 当没有任务时显示"没有任务"消息
```

#### 模态框组件

```
提示词：
创建一个可复用的 React 模态框（Modal）组件：
- 支持标题、内容和动作按钮
- 有关闭按钮
- 支持 onClose 回调
- 使用 Tailwind CSS 和半透明背景
- 点击背景时关闭

props 接口应该包括：
- isOpen: boolean
- title: string
- children: ReactNode
- onClose: () => void
- actions?: { label: string, onClick: () => void }[]
```

### 业务逻辑生成

#### 数据处理

```
提示词：
创建一个 TypeScript 工具函数，处理电商订单数据：
- 输入：订单商品数组（包含 productId, name, price, quantity）
- 输出：包含小计、税费（10%）、配送费（免费50以上）、总价的对象
- 需要验证：价格和数量必须为正数

返回格式：
{
  subtotal: number
  tax: number
  shipping: number
  total: number
}

并包含错误处理
```

#### API 调用

```
提示词：
创建一个 TypeScript 函数，调用天气 API：
- 接收城市名称
- 返回天气数据对象（温度、描述、图标等）
- 需要错误处理和类型定义
- 使用 async/await

// 可以模拟 API 调用，不需要真实的 API key
// 使用本地数据进行演示
```

#### 状态管理

```
提示词：
使用 Zustand 创建一个待办事项的 store：
- 状态：tasks 数组、filter 选项
- 操作：addTask, deleteTask, toggleTask, setFilter
- 计算属性：filteredTasks（根据 filter 返回任务）
- 持久化到 localStorage

定义 TypeScript 接口：
- Task: { id, title, completed, createdAt }
- TodoStore: 包含所有状态和方法
```

## 🔧 通用提示词模板

### 组件从无到有

```
模板：
创建一个 React [组件名] 组件，用于 [功能描述]

功能需求：
- [需求1]
- [需求2]
- [需求3]

Props 接口：
- [prop1]: [类型]
- [prop2]: [类型]

样式：使用 [Tailwind CSS 或其他]

使用示例：
<[ComponentName] prop1={value1} prop2={value2} />

示例填写：
创建一个 React Alert 组件，用于显示提示消息

功能需求：
- 支持不同的警告级别（info, warning, error, success）
- 可关闭（显示关闭按钮）
- 支持自动在 3 秒后关闭

Props 接口：
- type: 'info' | 'warning' | 'error' | 'success'
- message: string
- onClose?: () => void
- autoClose?: boolean

样式：使用 Tailwind CSS

使用示例：
<Alert type="success" message="操作成功！" autoClose={true} />
```

### 添加功能到现有代码

```
模板：
在下面的 [组件/函数] 基础上，添加 [功能描述]

当前代码：
[粘贴现有代码]

需要添加：
- [功能1]
- [功能2]

示例填写：
在下面的 Button 组件基础上，添加加载状态支持

当前代码：
export const Button = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>
}

需要添加：
- loading 状态（显示加载中文本）
- disabled 状态（加载时禁用按钮）
- 显示 loading spinner
```

### 重构和优化

```
模板：
重构以下 [类型] 代码以改进 [方面]

当前代码：
[粘贴现有代码]

改进目标：
- [目标1]
- [目标2]

请提供改进后的版本

示例填写：
重构以下函数以提高可读性和性能

当前代码：
function processData(arr) {
  let result = []
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      result.push(arr[i] * 2)
    }
  }
  return result
}

改进目标：
- 使用现代 JavaScript（map, filter 等）
- 添加 TypeScript 类型
- 添加 JSDoc 注释
```

### 修复 Bug

```
模板：
修复以下代码的 bug。
问题：[问题描述]

代码：
[粘贴有 bug 的代码]

预期行为：
[预期应该做什么]

当前行为：
[实际的错误现象]

示例填写：
修复以下 React 组件的 bug
问题：组件在初始化时不显示任何内容

代码：
const Counter = () => {
  const [count, setCount] = useState()
  return <div>{count} <button onClick={() => setCount(count + 1)}>+</button></div>
}

预期行为：
初始显示 0，点击按钮增加计数

当前行为：
初始什么都不显示，点击按钮显示 NaN
```

## 💡 高级技巧

### 1. 链式提示

先生成接口和类型：

```
提示词 1：
为一个待办应用定义 TypeScript 类型和接口
```

然后生成实现：

```
提示词 2：
使用以下类型定义，创建待办应用的 Zustand store：
[粘贴之前生成的类型]
```

### 2. 示例驱动

通过例子指导 Copilot：

```
提示词：
我有一个这样的数据结构：
[
  { id: 1, name: 'Task 1', completed: false },
  { id: 2, name: 'Task 2', completed: true }
]

请创建一个函数，返回统计结果：
{
  total: 2,
  completed: 1,
  active: 1
}

使用 TypeScript，包含完整的类型定义
```

### 3. 分步骤完成复杂任务

```
步骤 1：定义数据结构
提示词：为用户管理系统定义 User 接口

步骤 2：创建 CRUD 操作
提示词：实现 UserService 类，支持创建、读取、更新、删除用户

步骤 3：创建 UI
提示词：创建 UserList 组件显示用户列表和操作按钮

步骤 4：添加验证
提示词：为用户创建添加输入验证
```

## 🎯 Prompt 优化检查清单

在提交提示词前，检查：

- [ ] 是否清晰地描述了需要做什么？
- [ ] 是否提供了足够的上下文和约束？
- [ ] 是否指定了编程语言和框架？
- [ ] 是否给出了期望的输出格式或示例？
- [ ] 是否涉及复杂任务，我是否分步骤描述？
- [ ] 是否有具体的代码要求或限制？

## 📚 更多资源

- [GitHub Copilot 官方文档](https://docs.github.com/copilot)
- [Prompt Engineering 最佳实践](https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-openai-api)
- [GitHub Copilot 论坛](https://github.com/github-copilot/discussion)

---

**记住：好的提示词应该像与聪明人交谈一样自然，但要足够具体以获得准确的结果。** 🎯
