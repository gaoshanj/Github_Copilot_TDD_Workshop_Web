# 练习参考答案和详解

本文档提供各个练习关卡的详细解答、实现思路和优化建议。

## 1. 字符串反转（String Reversal）

### 难度：初级 🟢
### 模式：TDD
### 预计时间：30-45 分钟

### 需求分析

**用户故事：**
- 作为一个开发者，我想要反转字符串，以便测试字符串操作
- 作为一个开发者，我想要获取字符串长度
- 作为一个开发者，我想要检查字符串是否为回文

**验收标准：**
- ✓ 函数能够反转普通字符串
- ✓ 函数能够处理空字符串
- ✓ 函数能够处理特殊字符
- ✓ 字符串长度函数返回正确的长度
- ✓ 回文检查忽略大小写和特殊字符

### TDD 过程详解

#### Phase 1: Red （编写失败的测试）

```typescript
// 第一个测试 - 最简单的情况
describe('reverseString', () => {
  it('应该反转简单字符串', () => {
    expect(reverseString('hello')).toBe('olleh')
  })
})
```

**运行结果：** ❌ FAIL
```
ReferenceError: reverseString is not defined
```

#### Phase 2: Green （快速实现）

```typescript
// 最小化的实现
export function reverseString(str: string): string {
  return str.split('').reverse().join('')
}
```

**运行结果：** ✅ PASS

#### Phase 3: Refactor （重构）

虽然实现已经很好，但我们可以考虑其他方式：

```typescript
// 方式 1：使用 spread 操作符（现代方式）
export function reverseString(str: string): string {
  return [...str].reverse().join('')
}

// 方式 2：使用 for 循环（性能考虑）
export function reverseString(str: string): string {
  let result = ''
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i]
  }
  return result
}

// 方式 3：使用递归（函数式）
export function reverseString(str: string): string {
  return str.length <= 1 ? str : reverseString(str.slice(1)) + str[0]
}
```

**选择方式 1** 是最好的平衡：
- 现代 JavaScript 语法
- 可读性强
- 性能足够好（对于大多数场景）

#### 完整的 TDD 过程

```typescript
// 步骤 1: 写第一个测试
describe('reverseString', () => {
  it('应该反转 "hello"', () => {
    expect(reverseString('hello')).toBe('olleh')
  })
})
// 运行 → ❌ FAIL

// 步骤 2: 实现使其通过
export function reverseString(str: string): string {
  return [...str].reverse().join('')
}
// 运行 → ✅ PASS

// 步骤 3: 添加更多测试（测试边界情况）
describe('reverseString', () => {
  it('应该反转 "hello"', () => {
    expect(reverseString('hello')).toBe('olleh')
  })

  it('应该处理空字符串', () => {
    expect(reverseString('')).toBe('')
  })

  it('应该处理单个字符', () => {
    expect(reverseString('a')).toBe('a')
  })
})
// 运行 → ✅ PASS（所有测试）

// 步骤 4: 重构（如需要）
// 添加文档、类型定义、验证等
/**
 * 反转字符串中的字符
 * @param str - 要反转的字符串
 * @returns 反转后的字符串
 * @example
 * reverseString('hello') // 'olleh'
 * reverseString('') // ''
 */
export function reverseString(str: string): string {
  if (typeof str !== 'string') {
    throw new TypeError('Input must be a string')
  }
  return [...str].reverse().join('')
}

// 步骤 5: 添加新功能测试（重复 1-4）
describe('getStringLength', () => {
  it('应该返回字符串长度', () => {
    expect(getStringLength('hello')).toBe(5)
  })
})
// 继续 TDD 循环...
```

### 参考实现

```typescript
/**
 * 反转字符串
 */
export function reverseString(str: string): string {
  return [...str].reverse().join('')
}

/**
 * 获取字符串长度
 */
export function getStringLength(str: string): number {
  return str.length
}

/**
 * 检查是否为回文（忽略空格和特殊字符）
 */
export function isPalindrome(str: string): boolean {
  // 移除非字母数字字符并转为小写
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  // 对比原字符串和反转后的字符串
  return cleaned === reverseString(cleaned)
}
```

### 完整测试套件

```typescript
import { describe, it, expect } from 'vitest'
import { reverseString, getStringLength, isPalindrome } from './solution'

describe('字符串操作', () => {
  describe('reverseString', () => {
    it('应该反转普通字符串', () => {
      expect(reverseString('hello')).toBe('olleh')
    })

    it('应该处理空字符串', () => {
      expect(reverseString('')).toBe('')
    })

    it('应该处理单个字符', () => {
      expect(reverseString('a')).toBe('a')
    })

    it('应该保留空格', () => {
      expect(reverseString('hello world')).toBe('dlrow olleh')
    })

    it('应该处理数字', () => {
      expect(reverseString('abc123')).toBe('321cba')
    })

    it('应该处理特殊字符', () => {
      expect(reverseString('a@b#c')).toBe('c#b@a')
    })

    it('应该处理 emoji', () => {
      expect(reverseString('👋🌍')).toBe('🌍👋')
    })
  })

  describe('getStringLength', () => {
    it('应该返回字符串长度', () => {
      expect(getStringLength('hello')).toBe(5)
    })

    it('应该返回空字符串长度为 0', () => {
      expect(getStringLength('')).toBe(0)
    })

    it('应该计算包含空格的长度', () => {
      expect(getStringLength('hello world')).toBe(11)
    })

    it('应该计算特殊字符长度', () => {
      expect(getStringLength('café')).toBe(4)
    })
  })

  describe('isPalindrome', () => {
    it('应该识别回文', () => {
      expect(isPalindrome('racecar')).toBe(true)
    })

    it('应该拒绝非回文', () => {
      expect(isPalindrome('hello')).toBe(false)
    })

    it('应该忽略大小写', () => {
      expect(isPalindrome('Racecar')).toBe(true)
    })

    it('应该忽略空格', () => {
      expect(isPalindrome('race car')).toBe(true)
    })

    it('应该忽略标点符号', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true)
    })

    it('应该识别单字符为回文', () => {
      expect(isPalindrome('a')).toBe(true)
    })

    it('应该处理空字符串', () => {
      expect(isPalindrome('')).toBe(true)
    })

    it('应该忽略数字', () => {
      expect(isPalindrome('12321')).toBe(true)
    })
  })
})
```

### 使用 Copilot 的最佳方式

#### 提示 1：生成测试用例

```
提示词：
"为以下需求生成完整的测试用例，
使用 Vitest 和 TypeScript：

需求：
- 反转字符串
- 处理空字符串
- 处理特殊字符和 emoji
- 获取字符串长度
- 检查回文

包含边界情况和各种输入类型"
```

#### 提示 2：根据测试生成实现

```
提示词：
"查看上面生成的测试用例，
实现 reverseString、getStringLength 和 isPalindrome 函数
确保所有测试都能通过。
使用 TypeScript，包含 JSDoc 注释"
```

### 常见错误和修复

#### ❌ 错误 1: 使用 for 循环时忘记处理逆向

```typescript
// ❌ 错误
export function reverseString(str: string): string {
  let result = ''
  for (let i = 0; i < str.length; i++) {
    result += str[i]  // 正向添加，没有反转！
  }
  return result
}

// ✅ 修复
export function reverseString(str: string): string {
  let result = ''
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i]  // 反向遍历
  }
  return result
}
```

#### ❌ 错误 2: isPalindrome 没有正确清理字符串

```typescript
// ❌ 错误
export function isPalindrome(str: string): boolean {
  // 没有移除特殊字符，所以 "A man, a plan, a canal: Panama" 会失败
  return str.toLowerCase() === reverseString(str.toLowerCase())
}

// ✅ 修复
export function isPalindrome(str: string): boolean {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === reverseString(cleaned)
}
```

#### ❌ 错误 3: 类型不匹配

```typescript
// ❌ 错误
export function reverseString(str): string {  // 缺少参数类型
  return [...str].reverse().join('')
}

// ✅ 修复
export function reverseString(str: string): string {
  return [...str].reverse().join('')
}
```

### 性能对比

```typescript
// 不同实现方式的性能对比
const testString = 'a'.repeat(10000)

// 方式 1: split/reverse/join （推荐）
// 时间: ~0.1ms
[...str].reverse().join('')

// 方式 2: for 循环
// 时间: ~0.2ms（字符串拼接较慢）
let result = ''
for (let i = str.length - 1; i >= 0; i--) {
  result += str[i]
}

// 方式 3: 递归
// 时间: ~5ms（函数调用开销）
function reverse(str: string): string {
  return str.length <= 1 ? str : reverse(str.slice(1)) + str[0]
}

// ✅ 推荐：方式 1 是最快和最可读的
```

### 学习要点总结

1. **TDD 的价值**：测试指导设计，确保代码质量
2. **边界情况**：总是考虑空、单个元素、特殊字符
3. **代码演进**：从简单实现开始，逐步改进
4. **Copilot 使用**：提供清晰的需求和示例，获得更好的代码
5. **性能考虑**：不同方式有不同权衡，选择合适的

---

## 2. 简单计算器（Calculator）

### 难度：初级 🟢
### 模式：Skills
### 预计时间：45-60 分钟

### 需求分析

**技能目标：**
用户能够使用计算器进行基本算术运算（加、减、乘、除）

**用户故事：**
作为一个学生，我想要使用计算器进行快速计算，所以我能够验证我的数学作业

**验收标准：**
- ✓ 显示数字输入和计算结果
- ✓ 支持加、减、乘、除四种操作
- ✓ 显示完整的计算过程
- ✓ 能够清除所有输入
- ✓ 正确处理运算优先级（不需要）
- ✓ 处理除以零的错误

### 实现方案

```typescript
// 状态管理 (使用 Zustand)
export const useCalculatorStore = create<CalculatorState>((set) => ({
  display: '0',
  previousValue: null,
  operation: null,
  waitingForNextValue: false,

  handleNumber: (num: string) => set((state) => {
    if (state.waitingForNextValue) {
      return {
        display: num,
        waitingForNextValue: false,
      }
    }
    return {
      display: state.display === '0' ? num : state.display + num,
    }
  }),

  handleOperation: (op: string) => set((state) => {
    const inputValue = parseFloat(state.display)

    if (state.previousValue === null) {
      return {
        previousValue: inputValue,
        operation: op,
        waitingForNextValue: true,
      }
    }

    const result = calculate(state.previousValue, inputValue, state.operation || '+')
    return {
      display: String(result),
      previousValue: result,
      operation: op,
      waitingForNextValue: true,
    }
  }),

  handleEquals: () => set((state) => {
    if (state.operation && state.previousValue !== null) {
      const result = calculate(state.previousValue, parseFloat(state.display), state.operation)
      return {
        display: String(result),
        previousValue: null,
        operation: null,
        waitingForNextValue: true,
      }
    }
    return state
  }),

  handleClear: () => ({
    display: '0',
    previousValue: null,
    operation: null,
    waitingForNextValue: false,
  }),
}))

// 计算函数
function calculate(a: number, b: number, operation: string): number {
  switch (operation) {
    case '+':
      return a + b
    case '-':
      return a - b
    case '×':
      return a * b
    case '÷':
      if (b === 0) {
        throw new Error('除以零')
      }
      return a / b
    default:
      return b
  }
}

// React 组件
export const Calculator: React.FC = () => {
  const store = useCalculatorStore()

  return (
    <div className="w-full max-w-xs mx-auto p-4 bg-gray-900 rounded-lg">
      <div className="mb-4 p-4 bg-black rounded text-right">
        <div className="text-white text-3xl font-mono overflow-hidden">
          {store.display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {/* 按钮布局 */}
        <button onClick={() => store.handleClear()} className="col-span-2 bg-red-600">
          清除
        </button>
        <button onClick={() => store.handleOperation('÷')} className="bg-orange-600">
          ÷
        </button>
        <button onClick={() => store.handleOperation('×')} className="bg-orange-600">
          ×
        </button>

        {/* 数字按钮 0-9 */}
        {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
          <button
            key={num}
            onClick={() => store.handleNumber(String(num))}
            className="bg-gray-700 hover:bg-gray-600"
          >
            {num}
          </button>
        ))}

        {/* 操作按钮 */}
        <button onClick={() => store.handleNumber('0')} className="col-span-2 bg-gray-700">
          0
        </button>
        <button onClick={() => store.handleNumber('.')} className="bg-gray-700">
          .
        </button>
        <button onClick={() => store.handleEquals()} className="bg-green-600">
          =
        </button>
        <button onClick={() => store.handleOperation('-')} className="bg-orange-600">
          −
        </button>
        <button onClick={() => store.handleOperation('+')} className="col-span-2 bg-orange-600">
          +
        </button>
      </div>
    </div>
  )
}
```

### 测试用例

```typescript
describe('Calculator', () => {
  it('应该正确相加两个数', () => {
    const store = useCalculatorStore()
    store.handleNumber('5')
    store.handleOperation('+')
    store.handleNumber('3')
    store.handleEquals()
    expect(store.display).toBe('8')
  })

  it('应该处理多个连续操作', () => {
    const store = useCalculatorStore()
    store.handleNumber('10')
    store.handleOperation('+')
    store.handleNumber('5')
    store.handleOperation('-')
    // 应该先计算 10 + 5 = 15
    store.handleNumber('3')
    store.handleEquals()
    // 15 - 3 = 12
    expect(store.display).toBe('12')
  })

  it('应该处理除以零的错误', () => {
    const store = useCalculatorStore()
    store.handleNumber('5')
    store.handleOperation('÷')
    store.handleNumber('0')
    expect(() => store.handleEquals()).toThrow('除以零')
  })

  it('清除应该重置所有状态', () => {
    const store = useCalculatorStore()
    store.handleNumber('5')
    store.handleOperation('+')
    store.handleClear()
    expect(store.display).toBe('0')
    expect(store.previousValue).toBeNull()
  })
})
```

---

## 3. 待办事项列表（Todo List）

### 难度：中级 🟡
### 模式：TDD + Skills 混合
### 预计时间：90-120 分钟

[详细实现代码将在完整版本中提供]

---

**继续学习和改进你的代码！** 🚀
