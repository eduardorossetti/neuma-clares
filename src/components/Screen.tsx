import { ScrollView, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { SPACING } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import type { ReactNode } from 'react'

export function Screen({ children }: { children: ReactNode }) {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingLeft: SPACING.lg + insets.left, paddingRight: SPACING.lg + insets.right },
      ]}
    >
      {children}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingTop: SPACING.lg, paddingBottom: SPACING.xl, gap: SPACING.md },
})
