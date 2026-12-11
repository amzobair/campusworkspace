import { Loader2 } from 'lucide-react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/LanguageContext'
import { canEnterWorkspace } from '@/lib/validation'

// Only signed-in, email-verified @ac.bd users can see the child routes.
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const { t } = useLanguage()
  const location = useLocation()

  if (loading) {
    return (
      <p className="flex items-center justify-center gap-2 py-20 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" /> {t('auth.checking')}
      </p>
    )
  }

  if (!canEnterWorkspace(user)) {
    return <Navigate to="/login" replace state={{ from: location.pathname, messageKey: 'auth.pleaseSignIn' }} />
  }

  return <Outlet />
}
