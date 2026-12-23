import { useWindowDimensions } from 'react-native'

import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { Tabs, useRouter } from 'expo-router'

import { IconButton } from '@/components/IconButton'
import { FONTS, SPACING, WIDE_LAYOUT } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

export default function TabsLayout() {
  const { colors } = useTheme()
  const { width } = useWindowDimensions()
  const router = useRouter()
  const isWide = width >= WIDE_LAYOUT

  return (
    <Tabs
      screenOptions={{
        tabBarPosition: isWide ? 'left' : 'bottom',
        tabBarVariant: isWide ? 'material' : 'uikit',
        tabBarLabelPosition: 'below-icon',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderColor: colors.border },
        tabBarLabelStyle: { fontFamily: FONTS.sansMedium, fontSize: 14 },
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: { fontFamily: FONTS.serif, fontSize: 28, color: colors.text },
        headerTitleAlign: 'left',
        headerTitleContainerStyle: { marginStart: SPACING.lg },
        headerRightContainerStyle: { paddingEnd: SPACING.sm },
        headerShadowVisible: false,
        headerRight: () => <IconButton icon="settings" label="Ajustes" onPress={() => router.push('/settings')} />,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Hoje',
          tabBarIcon: ({ focused, size }) => (
            <MaterialIcons name="today" color={focused ? colors.primary : colors.muted} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Biblioteca',
          tabBarIcon: ({ focused, size }) => (
            <MaterialIcons name="library-music" color={focused ? colors.primary : colors.muted} size={size} />
          ),
        }}
      />
    </Tabs>
  )
}
