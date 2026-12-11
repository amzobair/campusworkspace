import { useEffect, useState } from 'react'
import { subscribeToNotes } from '@/services/notesService'

// Custom hook: gives the signed-in user's notes, kept live from Firestore.
export function useNotes(userId) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!userId) return
    const unsubscribe = subscribeToNotes(
      userId,
      (list) => {
        setNotes(list)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [userId])

  return { notes, loading, error }
}
