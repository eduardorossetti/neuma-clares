import { Pressable, StyleSheet, View } from 'react-native'

import { SPACING } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import { Text } from './Text'

interface SegmentedControlProps<Value extends string> {
  label: string
  options: { value: Value; label: string }[]
  selected: Value
  onSelect: (value: Value) => void
}

export function SegmentedControl<Value extends string>(props: SegmentedControlProps<Value>) {
  const { label, options, selected, onSelect } = props
  const { colors } = useTheme()

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      style={[styles.group, { borderColor: colors.border }]}
    >
      {options.map((option) => {
        const isSelected = option.value === selected

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            onPress={() => onSelect(option.value)}
            style={[styles.option, isSelected && { backgroundColor: colors.primary }]}
          >
            <Text variant="label" color={isSelected ? 'onPrimary' : 'primary'}>
              {option.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  group: { flexDirection: 'row', alignSelf: 'flex-start', borderWidth: 1, borderRadius: 8, overflow: 'hidden' },
  option: { justifyContent: 'center', minHeight: 46, paddingHorizontal: SPACING.md },
})
