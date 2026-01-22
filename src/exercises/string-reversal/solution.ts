/**
 * 字符串反转函数
 * 接收一个字符串，返回反转后的字符串
 */
export function reverseString(str: string): string {
  return str.split('').reverse().join('')
}

/**
 * 获取字符串的长度
 */
export function getStringLength(str: string): number {
  return str.length
}

/**
 * 检查字符串是否为回文
 */
export function isPalindrome(str: string): boolean {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === reverseString(cleaned)
}
