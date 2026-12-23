import { describe, expect, it } from 'vitest'

import { groupPieces } from './groups'
import { type Piece, PieceSchema } from './schema'

function makePiece(id: string, patch: Partial<Piece>): Piece {
  return PieceSchema.parse({
    id,
    title: id,
    celebration: 'missa',
    part: 'entrada',
    season: 'quaresma',
    days: ['ash_wednesday'],
    source: { book: 'Livro' },
    status: 'conferida',
    antiphon: { pt: '(c4) A(g) (::)' },
    ...patch,
  })
}

describe('groupPieces', () => {
  it('follows the liturgical year, then the hours of the day, then the order of the celebration', () => {
    const groups = groupPieces([
      makePiece('comunhao', { part: 'comunhao' }),
      makePiece('laudes', { celebration: 'laudes', part: 'antifona' }),
      makePiece('entrada-2', { partNumber: 2 }),
      makePiece('entrada-1', { partNumber: 1 }),
      makePiece('advento', { season: 'advento' }),
    ])

    expect(groups.map(({ title, data }) => [title, data.map(({ id }) => id)])).toEqual([
      ['Advento, Missa', ['advento']],
      ['Quaresma, Missa', ['entrada-1', 'entrada-2', 'comunhao']],
      ['Quaresma, Laudes', ['laudes']],
    ])
  })

  it('gives no groups for no pieces', () => {
    expect(groupPieces([])).toEqual([])
  })
})
