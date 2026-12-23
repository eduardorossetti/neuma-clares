import { describe, expect, it } from 'vitest'

import { PieceSchema } from '@/catalog/schema'
import { DEFAULT_SETTINGS } from '@/settings/settings'
import { THEMES } from '@/theme/tokens'

import { buildReaderPayload, stripChords } from './payload'

const PT = '(c4) <alt>A</alt>Che(g)<alt>Bm</alt>ga(gh)ram(h>) (::)'
const LA = '(c4) Ad(g)ve(g)né(h)runt(h>) (::)'

function makePiece(antiphon: { pt?: string; la?: string }) {
  return PieceSchema.parse({
    id: 'peca',
    title: 'Peça',
    celebration: 'missa',
    part: 'entrada',
    season: 'quaresma',
    days: ['ash_wednesday'],
    mode: '8 G',
    source: { book: 'Livro', page: 3, adaptedBy: ['Fulano', 'Beltrano'], license: 'CC BY-SA 4.0' },
    status: 'a-conferir',
    antiphon,
  })
}

describe('stripChords', () => {
  it('removes every chord and nothing else', () => {
    expect(stripChords(PT)).toBe('(c4) Che(g)ga(gh)ram(h>) (::)')
  })
})

describe('buildReaderPayload', () => {
  const piece = makePiece({ pt: PT, la: LA })

  it('sends one language, with no heading', () => {
    const { columns } = buildReaderPayload(piece, DEFAULT_SETTINGS, THEMES.light)

    expect(columns).toEqual([{ language: 'pt', gabc: PT }])
  })

  it('sends Portuguese and then Latin, with headings, for both', () => {
    const { columns } = buildReaderPayload(piece, { ...DEFAULT_SETTINGS, language: 'both' }, THEMES.light)

    expect(columns).toEqual([
      { language: 'pt', heading: 'Português', gabc: PT },
      { language: 'la', heading: 'Latim', gabc: LA },
    ])
  })

  it('falls back to the language the piece has', () => {
    const { columns } = buildReaderPayload(makePiece({ la: LA }), DEFAULT_SETTINGS, THEMES.light)

    expect(columns).toEqual([{ language: 'la', gabc: LA }])
  })

  it('leaves the chords out when they are off', () => {
    const { columns } = buildReaderPayload(piece, { ...DEFAULT_SETTINGS, showChords: false }, THEMES.light)

    expect(columns[0]?.gabc).not.toContain('<alt>')
  })

  it('credits the source', () => {
    expect(buildReaderPayload(piece, DEFAULT_SETTINGS, THEMES.light).credit).toBe(
      'Livro, p. 3. Versão de Fulano e Beltrano. Licença CC BY-SA 4.0.',
    )
  })
})
