import { describe, expect, it } from 'vitest'

import { describeSource } from './labels'

describe('describeSource', () => {
  it.each([
    [[], 'Livro.'],
    [['Ana'], 'Livro. Versão de Ana.'],
    [['Ana', 'Bia'], 'Livro. Versão de Ana e Bia.'],
    [['Ana', 'Bia', 'Clara'], 'Livro. Versão de Ana, Bia e Clara.'],
  ])('credits %j', (adaptedBy, credit) => {
    expect(describeSource({ book: 'Livro', adaptedBy })).toBe(credit)
  })
})
