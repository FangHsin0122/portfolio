import { test, expect } from 'vitest'
import { beyondUrl } from './links'

test('Beyond page link ends with beyond.html', () => {
  expect(beyondUrl.endsWith('beyond.html')).toBe(true)
})