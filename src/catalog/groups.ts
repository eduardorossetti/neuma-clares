import { CELEBRATION_LABELS, SEASON_LABELS } from './labels'
import { CELEBRATIONS, PARTS, type Piece, SEASONS } from './schema'

export interface PieceGroup {
  title: string
  data: Piece[]
}

function comparePieces(first: Piece, second: Piece): number {
  const byPart = PARTS.indexOf(first.part) - PARTS.indexOf(second.part)

  return byPart || (first.partNumber ?? 0) - (second.partNumber ?? 0)
}

export function groupPieces(pieces: Piece[]): PieceGroup[] {
  const groups = SEASONS.flatMap((season) =>
    CELEBRATIONS.map((celebration) => ({
      title: `${SEASON_LABELS[season]}, ${CELEBRATION_LABELS[celebration]}`,
      data: pieces.filter((piece) => piece.season === season && piece.celebration === celebration).sort(comparePieces),
    })),
  )

  return groups.filter(({ data }) => data.length > 0)
}
