import { useState } from 'react'
import { CheckCircle2, NotebookPen, Plus, Search } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/LanguageContext'
import { useNotes } from '@/hooks/useNotes'
import { createNote, deleteNote, updateNote } from '@/services/notesService'
import PageHeading from '@/components/PageHeading'
import NoteForm from '@/components/NoteForm'
import NoteItem from '@/components/NoteItem'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function Notes() {
  const { user } = useAuth()
  const { t, lang } = useLanguage()
  const { notes, loading, error } = useNotes(user.uid)
  const [search, setSearch] = useState('')
  const [messageKey, setMessageKey] = useState('')

  const showMessage = (key) => {
    setMessageKey(key)
    setTimeout(() => setMessageKey(''), 3000)
  }

  const handleAdd = async (data) => {
    await createNote(user.uid, data)
    showMessage('notes.added')
  }
  const handleUpdate = async (id, data) => {
    await updateNote(id, data)
    showMessage('notes.updated')
  }
  const handleDelete = async (id) => {
    await deleteNote(id)
    showMessage('notes.deleted')
  }

  const term = search.toLowerCase()
  const filtered = notes.filter((n) => n.title.toLowerCase().includes(term) || n.content.toLowerCase().includes(term))
  const count = lang === 'bn' ? notes.length.toLocaleString('bn-BD') : notes.length

  return (
    <div>
      <PageHeading title={t('notes.title')} subtitle={t('notes.count', { count })} />

      {/* Toast-style feedback, fixed so it is visible on mobile too */}
      {messageKey && (
        <div className="fixed inset-x-4 bottom-4 z-50 sm:left-auto sm:w-80">
          <Alert variant="success" className="shadow-lg">
            <CheckCircle2 />
            <AlertDescription>{t(messageKey)}</AlertDescription>
          </Alert>
        </div>
      )}
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>
            {t('notes.loadError')} {error}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="grid size-8 place-items-center rounded-lg bg-brand text-white">
                <Plus className="size-4" />
              </span>
              {t('notes.add')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <NoteForm submitLabel={t('notes.addButton')} onSubmit={handleAdd} />
          </CardContent>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder={t('notes.search')} value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          {loading && <p className="text-muted-foreground">{t('notes.loading')}</p>}
          {!loading && filtered.length === 0 && (
            <div className="animate-pop-in flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-primary/20 bg-white/60 p-10 text-center text-muted-foreground">
              <NotebookPen className="animate-float size-10 text-primary/60" />
              {notes.length === 0 ? t('notes.emptyAll') : t('notes.emptySearch')}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((note, i) => (
              <NoteItem key={note.id} note={note} index={i} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
