import catalog from './catalog.generated.json'

import type { Piece } from './schema'

// * Validated by scripts/build-catalog.ts, so the app does not check it again.
const PIECES = catalog as Piece[]

export function listPieces(): Piece[] {
  return PIECES
}

export function findPiece(id: string): Piece | undefined {
  return PIECES.find((piece) => piece.id === id)
}
