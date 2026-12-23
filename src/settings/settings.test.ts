import { describe, expect, it } from 'vitest'

import { DEFAULT_SETTINGS, parseSettings, stepTextScale } from './settings'

describe('parseSettings', () => {
  it.each([
    ['nothing saved', null],
    ['broken JSON', '{"themeMode":'],
    ['a list', '[]'],
    ['a null value', 'null'],
  ])('gives the defaults for %s', (_name, raw) => {
    expect(parseSettings(raw)).toEqual(DEFAULT_SETTINGS)
  })

  it('reads what was saved', () => {
    const saved = { themeMode: 'dark', language: 'both', showChords: false, textScale: 1.45 }

    expect(parseSettings(JSON.stringify(saved))).toEqual(saved)
  })

  it('keeps the good fields when one is bad', () => {
    const raw = JSON.stringify({ themeMode: 'sepia', language: 'la', showChords: false })

    expect(parseSettings(raw)).toEqual({ ...DEFAULT_SETTINGS, language: 'la', showChords: false })
  })

  it('drops a text size the app does not offer', () => {
    expect(parseSettings('{"textScale":9}').textScale).toBe(1)
  })
})

describe('stepTextScale', () => {
  it('moves one size at a time and stops at the ends', () => {
    expect(stepTextScale(1, 1)).toBe(1.2)
    expect(stepTextScale(1, -1)).toBe(0.85)
    expect(stepTextScale(1.75, 1)).toBe(1.75)
    expect(stepTextScale(0.85, -1)).toBe(0.85)
  })
})
