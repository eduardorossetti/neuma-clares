import { useEffect, useMemo, useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import WebView, { type WebViewMessageEvent } from 'react-native-webview'

import { EmptyState } from '@/components/EmptyState'
import { useSettings } from '@/settings/SettingsProvider'
import { SPACING } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

import { READER_PAGE } from './page.generated'
import { buildReaderPayload } from './payload'

import type { Piece } from '@/catalog/schema'

const DRAWING_TIMEOUT = 10_000

type PageMessage = { type: 'ready' | 'rendered' | 'error'; message?: string }

export function ChantView({ piece }: { piece: Piece }) {
  const { settings } = useSettings()
  const { colors } = useTheme()
  const webView = useRef<WebView>(null)
  const [attempt, setAttempt] = useState(0)
  const [isPageReady, setIsPageReady] = useState(false)
  const [status, setStatus] = useState<'drawing' | 'drawn' | 'failed'>('drawing')
  const payload = useMemo(() => buildReaderPayload(piece, settings, colors), [piece, settings, colors])

  useEffect(() => {
    if (isPageReady) {
      webView.current?.injectJavaScript(`window.renderChant(${JSON.stringify(payload)}); true;`)
    }
  }, [isPageReady, payload])

  useEffect(() => {
    if (status !== 'drawing') {
      return
    }

    const timeout = setTimeout(() => setStatus('failed'), DRAWING_TIMEOUT)

    return () => clearTimeout(timeout)
  }, [status])

  function restart() {
    setIsPageReady(false)
    setStatus('drawing')
    setAttempt((current) => current + 1)
  }

  function handleMessage({ nativeEvent }: WebViewMessageEvent) {
    const { type, message }: PageMessage = JSON.parse(nativeEvent.data)

    if (type === 'ready') {
      setIsPageReady(true)
      return
    }

    if (type === 'error') {
      console.warn(`The chant "${piece.id}" was not drawn: ${message}`)
    }

    setStatus(type === 'rendered' ? 'drawn' : 'failed')
  }

  // * Android can close the page's process when memory runs low. A chant that was on screen comes back by itself.
  function handlePageClosed() {
    if (status === 'drawn') {
      restart()
      return
    }

    setStatus('failed')
  }

  if (status === 'failed') {
    return (
      <View style={styles.failure}>
        <EmptyState
          message="A partitura não pôde ser desenhada. As outras partituras continuam disponíveis."
          action={{ label: 'Tentar de novo', onPress: restart }}
        />
      </View>
    )
  }

  return (
    <WebView
      key={attempt}
      ref={webView}
      source={{ html: READER_PAGE }}
      originWhitelist={['about:blank']}
      onMessage={handleMessage}
      onError={() => setStatus('failed')}
      onRenderProcessGone={handlePageClosed}
      onContentProcessDidTerminate={handlePageClosed}
      // ! Keep at 100: the page measures the lyrics to place the notes, and Android's font size setting would
      // ! enlarge only the lyrics. The reader has its own size buttons.
      textZoom={100}
      overScrollMode="never"
      setSupportMultipleWindows={false}
      style={{ backgroundColor: colors.background }}
      containerStyle={{ backgroundColor: colors.background }}
    />
  )
}

const styles = StyleSheet.create({
  failure: { flex: 1, padding: SPACING.lg },
})
