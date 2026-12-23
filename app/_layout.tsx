import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { EBGaramond_400Regular_Italic } from '@expo-google-fonts/eb-garamond/400Regular_Italic'
import { EBGaramond_500Medium } from '@expo-google-fonts/eb-garamond/500Medium'
import { WorkSans_400Regular } from '@expo-google-fonts/work-sans/400Regular'
import { WorkSans_500Medium } from '@expo-google-fonts/work-sans/500Medium'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import * as SystemUI from 'expo-system-ui'

import { SettingsProvider } from '@/settings/SettingsProvider'
import { FONTS } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

SplashScreen.preventAutoHideAsync()

function Navigation() {
  const { colors, isDark } = useTheme()

  useEffect(() => {
    SplashScreen.hideAsync()
  }, [])

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background)
  }, [colors.background])

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: FONTS.serif, fontSize: 24 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="piece/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ title: 'Ajustes' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Página não encontrada' }} />
      </Stack>
    </>
  )
}

export default function RootLayout() {
  const [hasFonts, fontError] = useFonts({
    EBGaramond_400Regular_Italic,
    EBGaramond_500Medium,
    WorkSans_400Regular,
    WorkSans_500Medium,
  })

  if (!hasFonts && !fontError) {
    return null
  }

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <Navigation />
      </SettingsProvider>
    </SafeAreaProvider>
  )
}
