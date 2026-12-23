import { StyleSheet, View } from 'react-native'

import { SPACING } from '@/theme/tokens'

import { Button } from './Button'
import { Text } from './Text'

interface EmptyStateProps {
  message: string
  action: { label: string; onPress: () => void }
}

export function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text>{message}</Text>
      <Button label={action.label} onPress={action.onPress} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: SPACING.md, maxWidth: 560 },
})
