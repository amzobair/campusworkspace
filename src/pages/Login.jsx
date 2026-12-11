import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { sendEmailVerification, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react'
import { auth } from '@/lib/firebase'
import { canEnterWorkspace, friendlyAuthError, isInstitutionalEmail } from '@/lib/validation'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/LanguageContext'
import AuthShell from '@/components/AuthShell'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Login() {
  const { user, loading } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // Messages are stored as translation keys so they switch language too.
  const [errorKey, setErrorKey] = useState('')
  const [errorText, setErrorText] = useState('')
  const [infoKey, setInfoKey] = useState(location.state?.messageKey || '')
  const [success, setSuccess] = useState(false)
  const [needsVerification, setNeedsVerification] = useState(false)
  const [busy, setBusy] = useState(false)

  // Already signed in? Go straight to the workspace.
  if (!loading && canEnterWorkspace(user)) {
    return <Navigate to={location.state?.from || '/dashboard'} replace />
  }

  const showError = (key, err) => {
    setErrorKey(key)
    setErrorText(err ? friendlyAuthError(err, t) : '')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    showError('')
    setInfoKey('')
    setSuccess(false)
    setNeedsVerification(false)

    if (!isInstitutionalEmail(email)) {
      showError('auth.domainLogin')
      return
    }

    setBusy(true)
    try {
      const { user: signedInUser } = await signInWithEmailAndPassword(auth, email.trim(), password)
      if (!signedInUser.emailVerified) {
        await signOut(auth)
        setNeedsVerification(true)
        showError('auth.notVerified')
        return
      }
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      showError('', err)
    } finally {
      setBusy(false)
    }
  }

  const resendVerification = async () => {
    setBusy(true)
    try {
      const { user: u } = await signInWithEmailAndPassword(auth, email.trim(), password)
      await sendEmailVerification(u)
      await signOut(auth)
      showError('')
      setNeedsVerification(false)
      setInfoKey('auth.resent')
      setSuccess(true)
    } catch (err) {
      showError('', err)
    } finally {
      setBusy(false)
    }
  }

  const errorMessage = errorKey ? t(errorKey) : errorText

  return (
    <AuthShell>
      <h1 className="text-2xl font-bold sm:text-3xl">{t('auth.loginTitle')}</h1>
      <p className="mt-1 mb-6 text-muted-foreground">{t('auth.loginSubtitle')}</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {infoKey && (
          <Alert variant={success ? 'success' : 'default'}>
            {success ? <CheckCircle2 /> : <Info />}
            <AlertDescription>{t(infoKey)}</AlertDescription>
          </Alert>
        )}
        {errorMessage && (
          <Alert variant="destructive">
            <AlertCircle />
            <AlertDescription>
              {errorMessage}
              {needsVerification && (
                <Button type="button" variant="link" className="h-auto p-0 whitespace-normal" onClick={resendVerification} disabled={busy}>
                  {t('auth.resend')}
                </Button>
              )}
            </AlertDescription>
          </Alert>
        )}
        <div className="grid gap-2">
          <Label htmlFor="email">{t('auth.email')}</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">{t('auth.password')}</Label>
          <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button type="submit" size="lg" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {busy ? t('auth.wait') : t('auth.loginButton')}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('auth.newHere')}{' '}
        <Link to="/register" className="font-semibold text-primary hover:underline">
          {t('auth.createAccount')}
        </Link>
      </p>
    </AuthShell>
  )
}
