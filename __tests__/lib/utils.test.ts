import { cn } from '@/lib/utils'

describe('cn utility function', () => {
  it('should combine class names correctly', () => {
    const result = cn('text-red-500', 'bg-blue-200')
    expect(result).toBe('text-red-500 bg-blue-200')
  })

  it('should handle conditional classes', () => {
    const isActive = true
    const result = cn('base-class', isActive && 'active-class')
    expect(result).toBe('base-class active-class')
  })

  it('should handle falsy conditional classes', () => {
    const isActive = false
    const result = cn('base-class', isActive && 'active-class')
    expect(result).toBe('base-class')
  })

  it('should merge conflicting Tailwind classes', () => {
    const result = cn('px-2 py-1', 'px-4')
    expect(result).toBe('py-1 px-4')
  })

  it('should handle arrays of classes', () => {
    const result = cn(['text-red-500', 'bg-blue-200'], 'font-bold')
    expect(result).toBe('text-red-500 bg-blue-200 font-bold')
  })

  it('should handle objects with conditional classes', () => {
    const result = cn({
      'text-red-500': true,
      'bg-blue-200': false,
      'font-bold': true
    })
    expect(result).toBe('text-red-500 font-bold')
  })

  it('should handle empty inputs', () => {
    const result = cn()
    expect(result).toBe('')
  })

  it('should handle undefined and null inputs', () => {
    const result = cn('text-red-500', undefined, null, 'bg-blue-200')
    expect(result).toBe('text-red-500 bg-blue-200')
  })
})