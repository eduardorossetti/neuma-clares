import { Pressable, StyleSheet } from 'react-native'

import MaterialIcons from '@expo/vector-icons/MaterialIcons'

import { useTheme } from '@/theme/useTheme'

import type { ComponentProps } from 'react'

interface IconButtonProps {
  icon: ComponentProps<typeof MaterialIcons>['name']
  label: string
  isDisabled?: boolean
  onPress: () => void
}

export function IconButton({ icon, label, isDisabled = false, onPress }: IconButtonProps) {
  const { colors } = useTheme()

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { backgroundColor: colors.border }]}
    >
      <MaterialIcons name={icon} size={26} color={colors.primary} style={isDisabled && styles.disabled} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: 24 },
  disabled: { opacity: 0.35 },
})
