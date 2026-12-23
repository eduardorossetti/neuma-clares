import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { useKeepAwake } from 'expo-keep-awake'
import { useLocalSearchParams, useRouter } from 'expo-router'

import { findPiece } from '@/catalog'
import { EmptyState } from '@/components/EmptyState'
import { ChantView } from '@/reader/ChantView'
import { ReaderToolbar } from '@/reader/ReaderToolbar'
import { SPACING } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import type { Piece } from '@/catalog/schema'

function Reader({ piece }: { piece: Piece }) {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()

  useKeepAwake()

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
      <ReaderToolbar piece={piece} />
      <ChantView piece={piece} />
    </View>
  )
}

export default function PieceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const piece = findPiece(id)

  if (piece === undefined) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top + SPACING.xl }]}>
        <EmptyState
          message="Esta partitura não está no catálogo."
          action={{ label: 'Abrir a Biblioteca', onPress: () => router.replace('/library') }}
        />
      </View>
    )
  }

  return <Reader piece={piece} />
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  notFound: { flex: 1, padding: SPACING.lg },
})
