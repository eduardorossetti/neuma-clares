import { describe, expect, it } from 'vitest'

import { formatLongDate } from './date'

describe('formatLongDate', () => {
  it('writes the date in Portuguese, starting with a capital', () => {
    expect(formatLongDate(new Date(2026, 11, 23))).toBe('Quarta-feira, 23 de dezembro de 2026')
    expect(formatLongDate(new Date(2027, 1, 10, 23, 59))).toBe('Quarta-feira, 10 de fevereiro de 2027')
  })
})
