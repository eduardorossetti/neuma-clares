const LONG_DATE = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatLongDate(date: Date): string {
  const text = LONG_DATE.format(date)

  return text.charAt(0).toUpperCase() + text.slice(1)
}
