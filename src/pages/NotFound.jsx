import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <Compass className="animate-float size-14 text-primary/70" />
      <p className="text-brand mt-4 text-7xl font-extrabold">404</p>
      <h1 className="mt-2 text-2xl font-semibold">{t('notFound.title')}</h1>
      <p className="mt-2 text-muted-foreground">{t('notFound.text')}</p>
      <Button asChild className="mt-6">
        <Link to="/">{t('notFound.back')}</Link>
      </Button>
    </div>
  )
}
