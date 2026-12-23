import { useColorScheme } from 'react-native'

import { useSettings } from '@/settings/SettingsProvider'

import { THEMES, type ThemeColors } from './tokens'

interface Theme {
  colors: ThemeColors
  isDark: boolean
}

export function useTheme(): Theme {
  const { settings } = useSettings()
  const systemScheme = useColorScheme()
  const isDark = settings.themeMode === 'system' ? systemScheme === 'dark' : settings.themeMode === 'dark'

  return { colors: isDark ? THEMES.dark : THEMES.light, isDark }
}
