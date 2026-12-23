import { Pressable, StyleSheet } from 'react-native'

import { SPACING } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import { Text } from './Text'

interface ButtonProps {
  label: string
  onPress: () => void
}

export function Button({ label, onPress }: ButtonProps) {
  const { colors } = useTheme()

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }]}
    >
      <Text variant="label" color="onPrimary">
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
  },
})
