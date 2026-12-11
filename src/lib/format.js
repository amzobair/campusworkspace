// Format a Firestore Timestamp for display in the chosen language.
export function formatDate(timestamp, lang = 'en', options = { dateStyle: 'medium', timeStyle: 'short' }) {
  if (!timestamp?.toDate) return null
  return timestamp.toDate().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB', options)
}
