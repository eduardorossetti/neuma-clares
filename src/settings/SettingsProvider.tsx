import { createContext, type ReactNode, use, useCallback, useEffect, useMemo, useState } from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage'

import { parseSettings, type Settings } from './settings'

const STORAGE_KEY = 'neuma-clares:settings'

interface SettingsContextValue {
  settings: Settings
  updateSettings: (patch: Partial<Settings>) => void
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

function save(settings: Settings) {
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings)).catch(() => {
    // * The choice still holds until the app closes, so there is nothing useful to tell the reader.
  })
}

// * Renders nothing until the saved settings are read, so the app never flashes in the wrong theme.
export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null)

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .catch(() => null)
      .then((raw) => setSettings(parseSettings(raw)))
  }, [])

  const updateSettings = useCallback(
    (patch: Partial<Settings>) => {
      if (settings === null) {
        return
      }

      const next = { ...settings, ...patch }

      setSettings(next)
      save(next)
    },
    [settings],
  )

  const value = useMemo(() => settings && { settings, updateSettings }, [settings, updateSettings])

  if (value === null) {
    return null
  }

  return <SettingsContext value={value}>{children}</SettingsContext>
}

export function useSettings(): SettingsContextValue {
  const value = use(SettingsContext)

  if (value === null) {
    throw new Error('useSettings needs a SettingsProvider above it')
  }

  return value
}
