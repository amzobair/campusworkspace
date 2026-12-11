import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useLanguage } from '@/i18n/LanguageContext'

// Reusable form for both "add note" and "edit note".
// Props: initialNote (optional), submitLabel, onSubmit(note), onCancel (optional)
export default function NoteForm({ initialNote, submitLabel, onSubmit, onCancel }) {
  const { t } = useLanguage()
  const [title, setTitle] = useState(initialNote?.title ?? '')
  const [content, setContent] = useState(initialNote?.content ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const idSuffix = initialNote ? `-${initialNote.id}` : ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError(t('notes.required'))
      return
    }
    setError('')
    setSaving(true)
    try {
      await onSubmit({ title, content })
      if (!initialNote) {
        // clear the form after adding a new note
        setTitle('')
        setContent('')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label htmlFor={`title${idSuffix}`}>{t('notes.fieldTitle')}</Label>
        <Input id={`title${idSuffix}`} value={title} maxLength={120} placeholder={t('notes.titlePlaceholder')} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`content${idSuffix}`}>{t('notes.fieldContent')}</Label>
        <Textarea id={`content${idSuffix}`} value={content} maxLength={5000} rows={4} placeholder={t('notes.contentPlaceholder')} onChange={(e) => setContent(e.target.value)} />
      </div>
      {error && <p className="animate-slide-down text-sm text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={saving} className="flex-1 sm:flex-none">
          {saving ? t('notes.saving') : submitLabel || t('notes.save')}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1 sm:flex-none">
            {t('notes.cancel')}
          </Button>
        )}
      </div>
    </form>
  )
}
