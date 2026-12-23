import { SectionList, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { listPieces } from '@/catalog'
import { groupPieces } from '@/catalog/groups'
import { PieceRow } from '@/components/PieceRow'
import { Text } from '@/components/Text'
import { SPACING } from '@/theme/tokens'

const GROUPS = groupPieces(listPieces())

export default function LibraryScreen() {
  const insets = useSafeAreaInsets()

  return (
    <SectionList
      sections={GROUPS}
      keyExtractor={({ id }) => id}
      renderItem={({ item }) => <PieceRow piece={item} />}
      renderSectionHeader={({ section }) => (
        <Text variant="heading" color="rubric" style={styles.header}>
          {section.title}
        </Text>
      )}
      stickySectionHeadersEnabled={false}
      contentContainerStyle={[styles.content, { paddingRight: SPACING.lg + insets.right }]}
    />
  )
}

const styles = StyleSheet.create({
  content: { paddingLeft: SPACING.lg, paddingBottom: SPACING.xl },
  header: { paddingTop: SPACING.lg, paddingBottom: SPACING.xs },
})
