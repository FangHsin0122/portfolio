import { test, expect } from 'vitest'
import { beyondUrl, underControlUrl } from './links'
import game from '../public/under-control.html?raw'

test('Beyond page link ends with beyond.html', () => {
  expect(beyondUrl.endsWith('beyond.html')).toBe(true)
})

test('Prototype game link ends with under-control.html', () => {
  expect(underControlUrl.endsWith('under-control.html')).toBe(true)
})

test('Prototype game links back to Featured Projects on Home', () => {
  expect(game).toContain('href="./#projects"')
})
