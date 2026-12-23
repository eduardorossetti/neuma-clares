import { Pressable, StyleSheet, View } from 'react-native'

import { useRouter } from 'expo-router'

import { describePart } from '@/catalog/labels'
import { SPACING } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import { Text } from './Text'

import type { Piece } from '@/catalog/schema'

export function PieceRow({ piece }: { piece: Piece }) {
  const { colors } = useTheme()
  const router = useRouter()
  const details = [describePart(piece), piece.titleLa, piece.status === 'a-conferir' && 'a conferir']

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/piece/[id]', params: { id: piece.id } })}
      style={({ pressed }) => [styles.row, { borderColor: colors.border }, pressed && { backgroundColor: colors.card }]}
    >
      <View style={styles.texts}>
        <Text variant="title">{piece.title}</Text>
        <Text variant="caption" color="muted">
          {details.filter(Boolean).join(', ')}
        </Text>
      </View>
      {piece.mode && (
        <Text variant="caption" color="muted">
          Modo {piece.mode}
        </Text>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    minHeight: 72,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  texts: { flex: 1 },
})
