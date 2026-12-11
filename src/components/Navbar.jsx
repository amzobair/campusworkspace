import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/LanguageContext'
import { canEnterWorkspace } from '@/lib/validation'
import { cn } from '@/lib/utils'
import LanguageToggle from './LanguageToggle'
import Logo from './Logo'

// Active page gets a coloured pill (navigation feedback).
const linkClass = ({ isActive }) =>
  cn(
    'rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
    isActive
      ? 'bg-accent text-accent-foreground shadow-inner'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
  )

export default function Navbar() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const signedIn = canEnterWorkspace(user)

  const handleSignOut = async () => {
    await logout()
    setMenuOpen(false)
    navigate('/login', { replace: true, state: { messageKey: 'auth.signedOut' } })
  }

  const links = signedIn
    ? [
        { to: '/dashboard', label: t('nav.dashboard') },
        { to: '/notes', label: t('nav.notes') },
      ]
    : [
        { to: '/', label: t('nav.home'), end: true },
        { to: '/login', label: t('nav.signIn') },
        { to: '/register', label: t('nav.register') },
      ]

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" className="min-w-0 truncate">
          <Logo label={t('appName')} />
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          {signedIn && (
            <span className="ml-2 max-w-48 truncate rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground" title={user.email}>
              {user.email}
            </span>
          )}
          <LanguageToggle className="ml-2" />
          {signedIn && (
            <Button variant="outline" size="sm" className="ml-1" onClick={handleSignOut}>
              <LogOut /> {t('nav.signOut')}
            </Button>
          )}
        </div>

        {/* Mobile: language + menu button */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageToggle />
          <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} aria-label={t('nav.menu')} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {menuOpen && (
        <div className="animate-slide-down border-t bg-white/95 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setMenuOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            {signedIn && (
              <>
                <p className="truncate px-3 pt-2 text-sm text-muted-foreground">{user.email}</p>
                <Button variant="outline" className="mt-2" onClick={handleSignOut}>
                  <LogOut /> {t('nav.signOut')}
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
