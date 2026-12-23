import { useRouter } from 'expo-router'

import { formatLongDate } from '@/calendar/date'
import { useToday } from '@/calendar/useToday'
import { EmptyState } from '@/components/EmptyState'
import { Screen } from '@/components/Screen'
import { Text } from '@/components/Text'

export default function TodayScreen() {
  const router = useRouter()
  const today = useToday()

  return (
    <Screen>
      <Text variant="display">{formatLongDate(today)}</Text>
      <EmptyState
        message="Nenhuma partitura catalogada para hoje."
        action={{ label: 'Abrir a Biblioteca', onPress: () => router.navigate('/library') }}
      />
    </Screen>
  )
}
