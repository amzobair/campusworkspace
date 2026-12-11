import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, CalendarClock, NotebookPen } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/LanguageContext'
import { useNotes } from '@/hooks/useNotes'
import { accentFor } from '@/lib/colors'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import PageHeading from '@/components/PageHeading'
import SummaryCard from '@/components/SummaryCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Dashboard() {
  const { user } = useAuth()
  const { t, lang } = useLanguage()
  const { notes, loading } = useNotes(user.uid)
  const name = user.email.split('@')[0]
  const recent = notes.slice(0, 3)
  const count = lang === 'bn' ? notes.length.toLocaleString('bn-BD') : notes.length

  return (
    <div>
      <PageHeading title={t('dashboard.welcome', { name })} subtitle={t('dashboard.subtitle')}>
        <Button asChild>
          <Link to="/notes">
            {t('dashboard.openNotes')} <ArrowRight />
          </Link>
        </Button>
      </PageHeading>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard icon={NotebookPen} color={0} delay={0} label={t('dashboard.total')} value={loading ? '…' : count} hint={t('dashboard.totalHint')} />
        <SummaryCard
          icon={CalendarClock}
          color={1}
          delay={100}
          label={t('dashboard.last')}
          value={loading ? '…' : notes[0] ? formatDate(notes[0].createdAt, lang, { day: 'numeric', month: 'short' }) ?? t('notes.justNow') : '—'}
          hint={notes[0] ? notes[0].title : t('dashboard.noNotesYet')}
        />
        <SummaryCard icon={BadgeCheck} color={4} delay={200} label={t('dashboard.status')} value={t('dashboard.verified')} hint={user.email} />
      </div>

      <Card className="animate-fade-up mt-8" style={{ '--delay': '300ms' }}>
        <CardHeader>
          <CardTitle className="text-lg">{t('dashboard.recent')}</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="text-muted-foreground">{t('dashboard.loading')}</p>}
          {!loading && recent.length === 0 && (
            <p className="text-muted-foreground">
              {t('dashboard.empty')}{' '}
              <Link to="/notes" className="font-semibold text-primary hover:underline">
                {t('dashboard.writeFirst')}
              </Link>
            </p>
          )}
          <ul className="flex flex-col gap-2">
            {recent.map((note) => (
              <li key={note.id}>
                <Link to="/notes" className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted">
                  <span className={cn('size-2.5 shrink-0 rounded-full bg-gradient-to-r', accentFor(note.id).bar)} />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{note.title}</span>
                    <span className="block truncate text-sm text-muted-foreground">{note.content}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
