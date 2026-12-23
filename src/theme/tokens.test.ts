import { describe, expect, it } from 'vitest'

import { THEMES } from './tokens'

function luminance(hex: string): number {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255

    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function contrast(first: string, second: string): number {
  const [dark = 0, light = 0] = [luminance(first), luminance(second)].sort((a, b) => a - b)

  return (light + 0.05) / (dark + 0.05)
}

describe.each(Object.entries(THEMES))('%s theme', (_name, colors) => {
  it.each(['text', 'muted', 'primary', 'rubric'] as const)('%s is readable on every surface', (name) => {
    expect(contrast(colors[name], colors.background)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(colors[name], colors.card)).toBeGreaterThanOrEqual(4.5)
  })

  it('has readable text on the primary color', () => {
    expect(contrast(colors.onPrimary, colors.primary)).toBeGreaterThanOrEqual(4.5)
  })
})
