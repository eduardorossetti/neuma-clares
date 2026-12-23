import { describeSource, LANGUAGE_LABELS } from '@/catalog/labels'

import type { ChantLanguage, Piece } from '@/catalog/schema'
import type { LanguageMode, Settings } from '@/settings/settings'
import type { ThemeColors } from '@/theme/tokens'

interface ChantColumn {
  language: ChantLanguage
  heading?: string
  gabc: string
}

export interface ReaderPayload {
  columns: ChantColumn[]
  mode?: string
  credit: string
  textScale: number
  colors: ThemeColors
}

const LANGUAGES: ChantLanguage[] = ['pt', 'la']

export function stripChords(gabc: string): string {
  return gabc.replace(/<alt>.*?<\/alt>/gs, '')
}

function pickColumns({ antiphon }: Piece, mode: LanguageMode): ChantColumn[] {
  const available = LANGUAGES.flatMap((language) => {
    const gabc = antiphon[language]

    return gabc === undefined ? [] : [{ language, gabc }]
  })

  if (mode === 'both' && available.length > 1) {
    return available.map((column) => ({ ...column, heading: LANGUAGE_LABELS[column.language] }))
  }

  return available
    .filter(({ language }) => language === mode)
    .concat(available)
    .slice(0, 1)
}

export function buildReaderPayload(piece: Piece, settings: Settings, colors: ThemeColors): ReaderPayload {
  const columns = pickColumns(piece, settings.language)

  return {
    columns: settings.showChords ? columns : columns.map((column) => ({ ...column, gabc: stripChords(column.gabc) })),
    mode: piece.mode,
    credit: describeSource(piece.source),
    textScale: settings.textScale,
    colors,
  }
}
