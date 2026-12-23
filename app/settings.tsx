import { StyleSheet, View } from 'react-native'

import Constants from 'expo-constants'
import * as Updates from 'expo-updates'

import { formatLongDate } from '@/calendar/date'
import { listPieces } from '@/catalog'
import { describeSource } from '@/catalog/labels'
import { Screen } from '@/components/Screen'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Text } from '@/components/Text'
import { useSettings } from '@/settings/SettingsProvider'
import { SPACING } from '@/theme/tokens'

import type { ThemeMode } from '@/settings/settings'

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' },
  { value: 'system', label: 'Igual ao tablet' },
]

export default function SettingsScreen() {
  const { settings, updateSettings } = useSettings()

  return (
    <Screen>
      <View style={styles.section}>
        <Text variant="title">Tema</Text>
        <SegmentedControl
          label="Tema"
          options={THEME_OPTIONS}
          selected={settings.themeMode}
          onSelect={(themeMode) => updateSettings({ themeMode })}
        />
      </View>
      <View style={styles.section}>
        <Text variant="title">Sobre</Text>
        <Text>
          Neuma Clares, versão {Constants.expoConfig?.version}. Partituras para a Missa e a Liturgia das Horas.
        </Text>
        {Updates.createdAt && <Text>Última atualização: {formatLongDate(Updates.createdAt)}.</Text>}
        <Text>As partituras são desenhadas com o exsurge, um programa livre (licença MIT).</Text>
      </View>
      <View style={styles.section}>
        <Text variant="title">Fontes das partituras</Text>
        {listPieces().map((piece) => (
          <View key={piece.id}>
            <Text variant="label">{piece.title}</Text>
            <Text variant="caption" color="muted">
              {describeSource(piece.source)}
            </Text>
          </View>
        ))}
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  section: { gap: SPACING.sm, maxWidth: 640, marginBottom: SPACING.lg },
})
