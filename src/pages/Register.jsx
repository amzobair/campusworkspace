import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createUserWithEmailAndPassword, sendEmailVerification, signOut } from 'firebase/auth'
import { AlertCircle, Loader2, MailCheck } from 'lucide-react'
import { auth } from '@/lib/firebase'
import { friendlyAuthError, isInstitutionalEmail } from '@/lib/validation'
import { useLanguage } from '@/i18n/LanguageContext'
import AuthShell from '@/components/AuthShell'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Register() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errorKey, setErrorKey] = useState('')
  const [errorText, setErrorText] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [busy, setBusy] = useState(false)

  const showError = (key, err) => {
    setErrorKey(key)
    setErrorText(err ? friendlyAuthError(err, t) : '')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    showError('')

    if (!isInstitutionalEmail(email)) return showError('auth.domainRegister')
    if (password.length < 6) return showError('auth.passwordShort')
    if (password !== confirm) return showError('auth.passwordMismatch')

    setBusy(true)
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password)
      await sendEmailVerification(user)
      // Sign out until the email is verified.
      await signOut(auth)
      setSentTo(user.email)
      setEmail('')
      setPassword('')
      setConfirm('')
    } catch (err) {
      showError('', err)
    } finally {
      setBusy(false)
    }
  }

  if (sentTo) {
    return (
      <Card className="animate-pop-in mx-auto max-w-md text-center">
        <CardContent className="flex flex-col items-center gap-3">
          <span className="grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
            <MailCheck className="size-8" />
          </span>
          <h1 className="text-2xl font-bold">{t('auth.checkInbox')}</h1>
          <p className="text-muted-foreground">{t('auth.sentTo', { email: sentTo })}</p>
          <Button asChild className="mt-2">
            <Link to="/login">{t('auth.goToSignIn')}</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  const errorMessage = errorKey ? t(errorKey) : errorText

  return (
    <AuthShell>
      <h1 className="text-2xl font-bold sm:text-3xl">{t('auth.registerTitle')}</h1>
      <p className="mt-1 mb-6 text-muted-foreground">{t('auth.registerSubtitle')}</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {errorMessage && (
          <Alert variant="destructive">
            <AlertCircle />
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}
        <div className="grid gap-2">
          <Label htmlFor="email">{t('auth.email')}</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">{t('auth.password')}</Label>
          <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="confirm">{t('auth.confirm')}</Label>
          <Input id="confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        </div>
        <Button type="submit" size="lg" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {busy ? t('auth.creating') : t('auth.registerButton')}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('auth.already')}{' '}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          {t('auth.signInLink')}
        </Link>
      </p>
    </AuthShell>
  )
}
