import { useState } from 'react'
import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useLanguage } from '@/i18n/LanguageContext'
import { accentFor } from '@/lib/colors'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import NoteForm from './NoteForm'

// One note card with Edit and Delete actions.
// Props: note, index (for animation delay), onUpdate(id, data), onDelete(id)
export default function NoteItem({ note, index = 0, onUpdate, onDelete }) {
  const { t, lang } = useLanguage()
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const accent = accentFor(note.id)

  return (
    <Card
      className="animate-fade-up group relative gap-4 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ '--delay': `${Math.min(index, 8) * 60}ms` }}
    >
      <div className={cn('absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b', accent.bar)} />
      <CardHeader className="pl-7">
        <CardTitle className="text-lg leading-snug break-words">{note.title}</CardTitle>
        <CardDescription className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          {formatDate(note.createdAt, lang) ?? t('notes.justNow')}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pl-7">
        <p className="text-sm leading-relaxed break-words whitespace-pre-wrap text-foreground/80">{note.content}</p>
      </CardContent>
      <CardFooter className="gap-2 pl-7">
        <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
          <Pencil /> {t('notes.edit')}
        </Button>
        <Button variant="ghost" size="sm" className="text-destructive hover:bg-red-50 hover:text-destructive" onClick={() => setDeleteOpen(true)}>
          <Trash2 /> {t('notes.delete')}
        </Button>
      </CardFooter>

      {/* Edit dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('notes.editTitle')}</DialogTitle>
            <DialogDescription>{t('notes.editText')}</DialogDescription>
          </DialogHeader>
          <NoteForm
            initialNote={note}
            submitLabel={t('notes.saveChanges')}
            onSubmit={async (data) => {
              await onUpdate(note.id, data)
              setEditOpen(false)
            }}
            onCancel={() => setEditOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete confirmation dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('notes.deleteTitle')}</DialogTitle>
            <DialogDescription>{t('notes.deleteText', { title: note.title })}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{t('notes.cancel')}</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={async () => {
                await onDelete(note.id)
                setDeleteOpen(false)
              }}
            >
              <Trash2 /> {t('notes.delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
