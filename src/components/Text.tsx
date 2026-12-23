import { Text as NativeText, type TextProps as NativeTextProps, StyleSheet } from 'react-native'

import { FONTS, type ThemeColors } from '@/theme/tokens'
import { useTheme } from '@/theme/useTheme'

type TextVariant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'caption'

interface TextProps extends NativeTextProps {
  variant?: TextVariant
  color?: keyof ThemeColors
}

export function Text({ variant = 'body', color = 'text', style, ...props }: TextProps) {
  const { colors } = useTheme()

  return <NativeText {...props} style={[styles[variant], { color: colors[color] }, style]} />
}

const styles = StyleSheet.create({
  display: { fontFamily: FONTS.serif, fontSize: 36, lineHeight: 44 },
  title: { fontFamily: FONTS.serif, fontSize: 24, lineHeight: 30 },
  heading: { fontFamily: FONTS.serifItalic, fontSize: 20, lineHeight: 26 },
  body: { fontFamily: FONTS.sans, fontSize: 17, lineHeight: 26 },
  label: { fontFamily: FONTS.sansMedium, fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: FONTS.sans, fontSize: 15, lineHeight: 21 },
})
