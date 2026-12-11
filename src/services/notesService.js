// All Firestore code for the single "notes" collection lives here.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'

const notesRef = collection(db, 'notes')

// Listen to the current user's notes in real time.
// Sorting is done in the browser so no composite index is needed.
export function subscribeToNotes(userId, onChange, onError) {
  const q = query(notesRef, where('userId', '==', userId))
  return onSnapshot(
    q,
    (snapshot) => {
      const notes = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      notes.sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()))
      onChange(notes)
    },
    onError
  )
}

export function createNote(userId, { title, content }) {
  return addDoc(notesRef, {
    title: title.trim(),
    content: content.trim(),
    userId,
    createdAt: serverTimestamp(),
  })
}

export function updateNote(noteId, { title, content }) {
  return updateDoc(doc(db, 'notes', noteId), {
    title: title.trim(),
    content: content.trim(),
  })
}

export function deleteNote(noteId) {
  return deleteDoc(doc(db, 'notes', noteId))
}
