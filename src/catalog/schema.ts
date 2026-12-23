import { z } from 'zod'

export const CELEBRATIONS = ['missa', 'leituras', 'laudes', 'terca', 'sexta', 'noa', 'vesperas', 'completas'] as const

export const SEASONS = ['advento', 'natal', 'quaresma', 'semana-santa', 'pascoa', 'tempo-comum'] as const

export const PARTS = [
  'entrada',
  'kyrie',
  'gloria',
  'salmo-responsorial',
  'trato',
  'aleluia',
  'sequencia',
  'ofertorio',
  'sanctus',
  'agnus',
  'comunhao',
  'hino',
  'antifona',
  'salmo',
  'cantico',
  'responsorio',
] as const

const RequiredText = z.string().trim().min(1)

const SourceSchema = z.strictObject({
  book: RequiredText,
  page: z.int().positive().optional(),
  url: z.url().optional(),
  adaptedBy: z.array(RequiredText).default([]),
  license: RequiredText.optional(),
})

// * What a person writes in piece.json.
export const PieceFileSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: RequiredText,
  titleLa: RequiredText.optional(),
  celebration: z.enum(CELEBRATIONS),
  part: z.enum(PARTS),
  partNumber: z.int().positive().optional(),
  season: z.enum(SEASONS),
  days: z.array(RequiredText).min(1),
  alsoFor: RequiredText.optional(),
  mode: RequiredText.optional(),
  source: SourceSchema,
  status: z.enum(['a-conferir', 'conferida']),
  notes: RequiredText.optional(),
})

// * What the app reads: the file plus its notation.
export const PieceSchema = PieceFileSchema.extend({
  antiphon: z
    .strictObject({ pt: RequiredText.optional(), la: RequiredText.optional() })
    .refine(({ pt, la }) => pt !== undefined || la !== undefined, 'The piece has no antiphon in any language'),
})

export type Celebration = (typeof CELEBRATIONS)[number]
export type Season = (typeof SEASONS)[number]
export type Part = (typeof PARTS)[number]
export type Piece = z.infer<typeof PieceSchema>
export type ChantLanguage = 'pt' | 'la'
