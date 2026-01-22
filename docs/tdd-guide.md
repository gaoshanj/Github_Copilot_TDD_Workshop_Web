# TDD（测试驱动开发）完全指南

## 什么是 TDD？

测试驱动开发（Test-Driven Development, TDD）是一种软件开发方法论，强调**先编写测试，再实现代码**。

它遵循一个简单但强大的循环：

## 🔄 TDD 的三个阶段

### 1️⃣ Red（红色）- 编写失败的测试

首先，编写一个描述期望行为的测试用例。这个测试会失败，因为相应的代码还不存在。

```typescript
// 例：字符串反转
test('reverseString("hello") 应该返回 "olleh"', () => {
  expect(reverseString('hello')).toBe('olleh')
})
```

此时运行测试，会看到失败信息：
```
× reverseString is not defined
```

**为什么这样做？**
- 确保测试确实有效（能失败）
- 清晰地定义需求
- 避免写出不必要的代码

### 2️⃣ Green（绿色）- 快速实现代码

编写最少的代码使测试通过。不要过度设计，只需满足当前测试。

```typescript
// 最简单的实现
function reverseString(str: string): string {
  return str.split('').reverse().join('')
}
```

现在测试通过了：
```
✓ reverseString("hello") 应该返回 "olleh"
```

**为什么这样做？**
- 避免过度工程
- 快速获得反馈
- 保持代码简单

### 3️⃣ Refactor（重构）- 改进代码质量

现在代码能工作了，但我们可以改进它：
- 提高可读性
- 消除重复
- 优化性能
- 改进设计

```typescript
// 重构后的实现（如果需要）
function reverseString(str: string): string {
  // 处理空字符串
  if (!str) return ''
  
  // 使用现代方法
  return [...str].reverse().join('')
}
```

每次重构后，仍然要**运行测试确保功能没有破坏**。

## 📋 完整的 TDD 工作流

### 步骤 1：编写一个测试用例

```typescript
describe('Calculator', () => {
  it('应该返回两个数字的和', () => {
    expect(add(2, 3)).toBe(5)
  })
})
```

### 步骤 2：运行测试（失败）

```bash
npm run test
```

输出：
```
× add is not defined
```

### 步骤 3：实现最小代码

```typescript
function add(a: number, b: number): number {
  return a + b
}
```

### 步骤 4：运行测试（通过）

```bash
npm run test
```

输出：
```
✓ 应该返回两个数字的和
```

### 步骤 5：重构（如需要）

```typescript
// 改进：添加类型安全和文档
/**
 * 计算两个数字的和
 * @param a 第一个数字
 * @param b 第二个数字
 * @returns 两个数字的和
 */
function add(a: number, b: number): number {
  return a + b
}
```

### 步骤 6：重复！

对下一个需求重复以上过程。

## 🎯 TDD 的核心原则

### 1. 一次一个测试

不要一次性写出所有测试。按照**优先级**逐个添加：

```typescript
// ✅ 好
it('应该反转 "hello"', () => {
  expect(reverseString('hello')).toBe('olleh')
})

// 稍后添加...
it('应该处理空字符串', () => {
  expect(reverseString('')).toBe('')
})

// ❌ 不好：一次性写太多
it('应该处理各种边界情况', () => {
  // ...很多测试...
})
```

### 2. 测试应该很小和独立

每个测试应该只测试一个行为：

```typescript
// ✅ 好：每个测试只测试一件事
it('should return reversed string', () => {
  expect(reverseString('abc')).toBe('cba')
})

it('should handle empty string', () => {
  expect(reverseString('')).toBe('')
})

// ❌ 不好：一个测试测试多个事情
it('should reverse and handle edge cases', () => {
  expect(reverseString('abc')).toBe('cba')
  expect(reverseString('')).toBe('')
})
```

### 3. 不要跳过失败的测试

每个红色测试都有意义。它告诉你需要实现什么。

### 4. 编写充足但必要的测试

- 太少的测试 → 代码缺乏信心
- 太多的测试 → 维护成本高

```typescript
// ✅ 适当的测试覆盖
describe('isPalindrome', () => {
  it('should return true for palindromes', () => {
    expect(isPalindrome('racecar')).toBe(true)
  })

  it('should return false for non-palindromes', () => {
    expect(isPalindrome('hello')).toBe(false)
  })

  it('should ignore case', () => {
    expect(isPalindrome('Racecar')).toBe(true)
  })
})
```

## 🤖 使用 GitHub Copilot 进行 TDD

Copilot 可以显著加速 TDD 工作流：

### 1. Copilot 生成测试代码

```
提示词：
"生成一个测试用例，验证 add 函数可以计算两个正整数的和，
 使用 Vitest 框架和 expect 语法"

Copilot 会生成：
it('should add two positive numbers', () => {
  expect(add(5, 3)).toBe(8)
})
```

### 2. Copilot 根据测试生成实现

```
提示词：
"查看上面的测试用例，用 TypeScript 实现 add 函数"

Copilot 会生成：
function add(a: number, b: number): number {
  return a + b
}
```

### 3. Copilot 添加边界情况测试

```
提示词：
"添加测试用例检查 add 函数处理零和负数的情况"

Copilot 会生成：
it('should handle zero', () => {
  expect(add(0, 5)).toBe(5)
})

it('should handle negative numbers', () => {
  expect(add(-5, 3)).toBe(-2)
})
```

## 📊 TDD 的优势

### 代码质量

| 方面 | TDD | 非 TDD |
|------|-----|--------|
| Bug 数量 | 少 40-50% | 基准 |
| 可维护性 | 高 | 中等 |
| 代码覆盖率 | 通常 > 90% | 变化 |
| 文档质量 | 测试即文档 | 可能过时 |

### 开发效率

虽然初期可能慢一点，但长期来看：

```
时间 ───→
质量
  ↑
  │     ┌──────── TDD
  │    ╱
  │   ╱
  │  ╱
  │ ╱  ──────── 非 TDD
  └─────────────────
```

- TDD 初期投入时间较多
- 但维护阶段节省大量时间
- 整体项目生命周期中，TDD 通常更快

## ✅ TDD 最佳实践

### 1. 使用清晰的测试名称

```typescript
// ✅ 好
it('should return error message when email is invalid', () => {
  expect(validateEmail('invalid')).toThrow('Invalid email')
})

// ❌ 不好
it('test 1', () => {
  expect(validateEmail('invalid')).toThrow()
})
```

### 2. 遵循 Arrange-Act-Assert 模式

```typescript
it('should calculate total price with tax', () => {
  // Arrange（准备）
  const basePrice = 100
  const taxRate = 0.1
  
  // Act（执行）
  const total = calculateTotal(basePrice, taxRate)
  
  // Assert（断言）
  expect(total).toBe(110)
})
```

### 3. 测试行为，而非实现

```typescript
// ✅ 好：测试行为
it('should return user by id', () => {
  const user = getUserById(1)
  expect(user.id).toBe(1)
  expect(user.name).toBe('John')
})

// ❌ 不好：测试实现细节
it('should call database query', () => {
  expect(mockDB.query).toHaveBeenCalled()
})
```

### 4. 保持测试独立

```typescript
// ✅ 好：每个测试独立运行
describe('User Service', () => {
  it('should create user', () => {
    const user = createUser({ name: 'John' })
    expect(user.name).toBe('John')
  })

  it('should delete user', () => {
    createUser({ name: 'Jane' })
    deleteUser(1)
    expect(getUser(1)).toBeNull()
  })
})

// ❌ 不好：测试之间有依赖关系
describe('User Service', () => {
  let userId
  
  it('should create user', () => {
    const user = createUser({ name: 'John' })
    userId = user.id
  })

  it('should delete user', () => {
    deleteUser(userId)  // 依赖上一个测试！
  })
})
```

## 🚨 常见的 TDD 错误

### 1. 写测试但不运行

```typescript
// ❌ 错误：测试从未运行过
it.skip('should handle edge case', () => {
  expect(parse('invalid')).toThrow()
})
```

### 2. 编写无法失败的测试

```typescript
// ❌ 错误：即使代码有 bug 也通过
it('should parse JSON', () => {
  const result = parseJSON('{"key": "value"}')
  expect(result).toBeDefined()  // 太宽松
})

// ✅ 好
it('should parse JSON correctly', () => {
  const result = parseJSON('{"key": "value"}')
  expect(result).toEqual({ key: 'value' })
})
```

### 3. 过度测试

```typescript
// ❌ 太多重复测试
it('should add 1 + 1', () => expect(add(1, 1)).toBe(2))
it('should add 2 + 2', () => expect(add(2, 2)).toBe(4))
it('should add 3 + 3', () => expect(add(3, 3)).toBe(6))

// ✅ 好：使用参数化测试
it.each([
  [1, 1, 2],
  [2, 2, 4],
  [3, 3, 6],
])('should add %i + %i to equal %i', (a, b, expected) => {
  expect(add(a, b)).toBe(expected)
})
```

## 📚 进阶话题

### 测试驱动设计（TDD as a Design Tool）

TDD 不仅用于验证，还是设计工具：

```typescript
// 编写测试时，你实际上在设计 API
it('should fetch user by id', async () => {
  const user = await userService.getById(1)
  expect(user).toEqual({
    id: 1,
    name: 'John',
    email: 'john@example.com'
  })
})

// 这个测试告诉你：
// - userService 需要有 getById 方法
// - 它应该是异步的
// - 返回一个包含 id、name、email 的对象
```

### 模拟（Mocking）和测试隔离

```typescript
// 测试时隔离数据库调用
describe('UserService', () => {
  it('should fetch user from database', () => {
    const mockDB = {
      query: vi.fn().mockResolvedValue({ id: 1, name: 'John' })
    }
    
    const service = new UserService(mockDB)
    const user = await service.getById(1)
    
    expect(user.name).toBe('John')
    expect(mockDB.query).toHaveBeenCalled()
  })
})
```

## 🎓 学习资源

- [Vitest 官方文档](https://vitest.dev/)
- [Kent C. Dodds - TDD](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Uncle Bob - TDD 文章](https://blog.cleancoder.com/)

---

**记住：TDD 的目标不是编写完美的测试，而是通过测试来驱动更好的设计和实现。** ✨
