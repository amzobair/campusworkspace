import { Languages } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/LanguageContext'

// Switches the whole interface between English and Bangla.
export default function LanguageToggle({ className }) {
  const { t, toggleLang } = useLanguage()
  return (
    <Button variant="outline" size="sm" onClick={toggleLang} className={className} aria-label="Change language">
      <Languages /> {t('nav.language')}
    </Button>
  )
}
