import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useLanguage } from '@/i18n/LanguageContext'

// Two-column frame for the login and register pages.
// On mobile only the form is shown; on large screens a colourful side panel appears.
export default function AuthShell({ children }) {
  const { t } = useLanguage()
  return (
    <Card className="mx-auto grid max-w-4xl overflow-hidden p-0 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand p-10 text-white lg:flex lg:flex-col lg:justify-end">
        <div className="animate-float absolute -top-10 -right-10 size-48 rounded-full bg-white/15" />
        <div className="animate-float absolute top-24 left-8 size-20 rounded-3xl bg-white/10" style={{ animationDelay: '-3s' }} />
        <ShieldCheck className="mb-4 size-10" />
        <h2 className="text-2xl font-bold">{t('auth.sideTitle')}</h2>
        <p className="mt-2 text-white/85">{t('auth.sideText')}</p>
        <p className="mt-6 flex items-center gap-2 text-sm text-white/80">
          <LockKeyhole className="size-4" /> @ac.bd
        </p>
      </div>
      <div className="p-6 sm:p-10">{children}</div>
    </Card>
  )
}
