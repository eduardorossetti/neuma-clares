import { z } from 'zod'

export const TEXT_SCALES = [0.85, 1, 1.2, 1.45, 1.75] as const

const SettingsSchema = z.object({
  themeMode: z.enum(['light', 'dark', 'system']).catch('light'),
  language: z.enum(['pt', 'la', 'both']).catch('pt'),
  showChords: z.boolean().catch(true),
  textScale: z.literal(TEXT_SCALES).catch(1),
})

export type Settings = z.infer<typeof SettingsSchema>
export type ThemeMode = Settings['themeMode']
export type LanguageMode = Settings['language']
export type TextScale = Settings['textScale']

export const DEFAULT_SETTINGS: Settings = SettingsSchema.parse({})

export function parseSettings(raw: string | null): Settings {
  if (raw === null) {
    return DEFAULT_SETTINGS
  }

  try {
    return SettingsSchema.catch(DEFAULT_SETTINGS).parse(JSON.parse(raw))
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function stepTextScale(current: TextScale, step: 1 | -1): TextScale {
  return TEXT_SCALES[TEXT_SCALES.indexOf(current) + step] ?? current
}
