export interface ThemeColors {
  background: string
  card: string
  border: string
  text: string
  muted: string
  primary: string
  onPrimary: string
  rubric: string
}

// * Red keeps its meaning from liturgical books:
// * it marks what is read and not sung, never a button.
export const THEMES = {
  light: {
    background: '#f9f2e6',
    card: '#fdf8ef',
    border: '#ded4c5',
    text: '#110907',
    muted: '#6f5a50',
    primary: '#6b493d',
    onPrimary: '#fdf8ef',
    rubric: '#ac312c',
  },
  dark: {
    background: '#211511',
    card: '#2d1f1a',
    border: '#4a372f',
    text: '#fdf9f6',
    muted: '#c3aa9f',
    primary: '#d8b9ab',
    onPrimary: '#211511',
    rubric: '#f0938c',
  },
} satisfies Record<'light' | 'dark', ThemeColors>

export const FONTS = {
  serif: 'EBGaramond_500Medium',
  serifItalic: 'EBGaramond_400Regular_Italic',
  sans: 'WorkSans_400Regular',
  sansMedium: 'WorkSans_500Medium',
} as const

export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 } as const

// * From this width on, the tabs move to the side and two languages fit next to each other.
export const WIDE_LAYOUT = 900
