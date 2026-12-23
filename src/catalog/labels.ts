import type { Celebration, ChantLanguage, Part, Piece, Season } from './schema'

export const SEASON_LABELS: Record<Season, string> = {
  advento: 'Advento',
  natal: 'Natal',
  quaresma: 'Quaresma',
  'semana-santa': 'Semana Santa',
  pascoa: 'Páscoa',
  'tempo-comum': 'Tempo Comum',
}

export const CELEBRATION_LABELS: Record<Celebration, string> = {
  missa: 'Missa',
  leituras: 'Ofício das Leituras',
  laudes: 'Laudes',
  terca: 'Terça',
  sexta: 'Sexta',
  noa: 'Noa',
  vesperas: 'Vésperas',
  completas: 'Completas',
}

export const PART_LABELS: Record<Part, string> = {
  entrada: 'Entrada',
  kyrie: 'Kyrie',
  gloria: 'Glória',
  'salmo-responsorial': 'Salmo responsorial',
  trato: 'Trato',
  aleluia: 'Aleluia',
  sequencia: 'Sequência',
  ofertorio: 'Ofertório',
  sanctus: 'Sanctus',
  agnus: 'Agnus Dei',
  comunhao: 'Comunhão',
  hino: 'Hino',
  antifona: 'Antífona',
  salmo: 'Salmo',
  cantico: 'Cântico',
  responsorio: 'Responsório',
}

export const LANGUAGE_LABELS: Record<ChantLanguage, string> = { pt: 'Português', la: 'Latim' }

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export function describePart({ part, partNumber = 0 }: Piece): string {
  return `${PART_LABELS[part]} ${ROMAN[partNumber] ?? partNumber}`.trim()
}

// ! Not Intl.ListFormat: Hermes does not have it, and the app would crash on the device only.
function joinNames(names: string[]): string {
  const last = names.at(-1) ?? ''

  return names.length > 1 ? `${names.slice(0, -1).join(', ')} e ${last}` : last
}

export function describeSource({ book, page, adaptedBy, license }: Piece['source']): string {
  const place = page === undefined ? book : `${book}, p. ${page}`
  const authors = joinNames(adaptedBy)

  return [place, authors && `Versão de ${authors}`, license && `Licença ${license}`]
    .filter(Boolean)
    .map((sentence) => `${sentence}.`)
    .join(' ')
}
