import { useEffect, useState } from 'react'
import { AppState } from 'react-native'

// * A tablet can stay open for days, so the date is read again each time the app comes back to the screen.
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date())

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        setToday(new Date())
      }
    })

    return () => subscription.remove()
  }, [])

  return today
}
