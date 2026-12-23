import { useRouter } from 'expo-router'

import { EmptyState } from '@/components/EmptyState'
import { Screen } from '@/components/Screen'

export default function NotFoundScreen() {
  const router = useRouter()

  return (
    <Screen>
      <EmptyState
        message="Este endereço não existe no aplicativo."
        action={{ label: 'Voltar para Hoje', onPress: () => router.replace('/') }}
      />
    </Screen>
  )
}
