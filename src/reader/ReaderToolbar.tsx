import { StyleSheet, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { useRouter } from 'expo-router'

import { describePart, SEASON_LABELS } from '@/catalog/labels'
import { IconButton } from '@/components/IconButton'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Text } from '@/components/Text'
import { useSettings } from '@/settings/SettingsProvider'
import { type LanguageMode, stepTextScale } from '@/settings/settings'
import { SPACING, WIDE_LAYOUT } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import type { Piece } from '@/catalog/schema'

const LANGUAGE_OPTIONS: { value: LanguageMode; label: string }[] = [
  { value: 'pt', label: 'Português' },
  { value: 'la', label: 'Latim' },
  { value: 'both', label: 'Os dois' },
]

export function ReaderToolbar({ piece }: { piece: Piece }) {
  const { settings, updateSettings } = useSettings()
  const { colors } = useTheme()
  const { width } = useWindowDimensions()
  const insets = useSafeAreaInsets()
  const router = useRouter()

  const { textScale, showChords, language } = settings
  const hasTwoLanguages = piece.antiphon.pt !== undefined && piece.antiphon.la !== undefined
  const isUnchecked = piece.status === 'a-conferir'
  const smaller = stepTextScale(textScale, -1)
  const larger = stepTextScale(textScale, 1)

  function goBack() {
    if (router.canGoBack()) {
      router.back()
      return
    }

    router.replace('/')
  }

  return (
    <View
      style={[
        styles.toolbar,
        width >= WIDE_LAYOUT && styles.wideToolbar,
        {
          paddingTop: insets.top + SPACING.sm,
          paddingLeft: insets.left + SPACING.sm,
          paddingRight: insets.right + SPACING.md,
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.heading}>
        <IconButton icon="arrow-back" label="Voltar" onPress={goBack} />
        <View style={styles.titles}>
          <Text variant="title" numberOfLines={1}>
            {piece.title}
          </Text>
          <Text variant="caption" color="muted" numberOfLines={1}>
            {describePart(piece)}, {SEASON_LABELS[piece.season]}
            {isUnchecked && (
              <Text variant="caption" color="rubric">
                . Notas e acordes a conferir
              </Text>
            )}
          </Text>
        </View>
      </View>
      <View style={styles.controls}>
        {hasTwoLanguages && (
          <SegmentedControl
            label="Língua"
            options={LANGUAGE_OPTIONS}
            selected={language}
            onSelect={(value) => updateSettings({ language: value })}
          />
        )}
        <SegmentedControl
          label="Acordes"
          options={[
            { value: 'on', label: 'Com acordes' },
            { value: 'off', label: 'Sem' },
          ]}
          selected={showChords ? 'on' : 'off'}
          onSelect={(value) => updateSettings({ showChords: value === 'on' })}
        />
        <View style={styles.sizes}>
          <IconButton
            icon="text-decrease"
            label="Diminuir a partitura"
            isDisabled={smaller === textScale}
            onPress={() => updateSettings({ textScale: smaller })}
          />
          <IconButton
            icon="text-increase"
            label="Aumentar a partitura"
            isDisabled={larger === textScale}
            onPress={() => updateSettings({ textScale: larger })}
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  toolbar: { gap: SPACING.sm, paddingBottom: SPACING.sm, borderBottomWidth: 1 },
  wideToolbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { flexDirection: 'row', alignItems: 'center', flexShrink: 1, gap: SPACING.xs },
  titles: { flexShrink: 1 },
  controls: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: SPACING.sm, paddingLeft: SPACING.sm },
  sizes: { flexDirection: 'row' },
})
