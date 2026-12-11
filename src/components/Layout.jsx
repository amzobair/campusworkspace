import { Outlet, useLocation } from 'react-router-dom'
import { useLanguage } from '@/i18n/LanguageContext'
import Navbar from './Navbar'

// Shared layout: navigation on top, page content below, footer at bottom.
export default function Layout() {
  const { t } = useLanguage()
  const location = useLocation()

  return (
    <div className="page-bg flex min-h-dvh flex-col">
      <Navbar />
      {/* key makes each page fade in when the route changes */}
      <main key={location.pathname} className="animate-fade-up mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
        <Outlet />
      </main>
      <footer className="border-t border-white/60 bg-white/50 px-4 py-6 text-center text-sm text-muted-foreground">
        {t('footer')}
      </footer>
    </div>
  )
}
