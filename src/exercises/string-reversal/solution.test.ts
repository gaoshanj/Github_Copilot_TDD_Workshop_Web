import { describe, it, expect } from 'vitest'
import { reverseString, getStringLength, isPalindrome } from './solution'

describe('字符串反转练习', () => {
  describe('reverseString 函数', () => {
    it('应该反转简单字符串', () => {
      expect(reverseString('hello')).toBe('olleh')
    })

    it('应该反转包含空格的字符串', () => {
      expect(reverseString('hello world')).toBe('dlrow olleh')
    })

    it('应该处理空字符串', () => {
      expect(reverseString('')).toBe('')
    })

    it('应该反转单个字符', () => {
      expect(reverseString('a')).toBe('a')
    })

    it('应该反转包含数字的字符串', () => {
      expect(reverseString('abc123')).toBe('321cba')
    })

    it('应该反转包含特殊字符的字符串', () => {
      expect(reverseString('a@b#c')).toBe('c#b@a')
    })
  })

  describe('getStringLength 函数', () => {
    it('应该返回字符串长度', () => {
      expect(getStringLength('hello')).toBe(5)
    })

    it('应该返回空字符串长度为0', () => {
      expect(getStringLength('')).toBe(0)
    })

    it('应该计算包含空格的字符串长度', () => {
      expect(getStringLength('hello world')).toBe(11)
    })
  })

  describe('isPalindrome 函数', () => {
    it('应该识别回文字符串', () => {
      expect(isPalindrome('racecar')).toBe(true)
    })

    it('应该识别非回文字符串', () => {
      expect(isPalindrome('hello')).toBe(false)
    })

    it('应该忽略大小写', () => {
      expect(isPalindrome('Racecar')).toBe(true)
    })

    it('应该忽略空格和特殊字符', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true)
    })

    it('应该识别单个字符为回文', () => {
      expect(isPalindrome('a')).toBe(true)
    })
  })
})
