import { Link } from 'react-router-dom'
import { ArrowRight, LockKeyhole, NotebookPen, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/LanguageContext'
import { accents } from '@/lib/colors'
import { canEnterWorkspace } from '@/lib/validation'
import { cn } from '@/lib/utils'

const featureIcons = [ShieldCheck, NotebookPen, LockKeyhole]

export default function Home() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const signedIn = canEnterWorkspace(user)
  const features = t('home.features')
  const steps = t('home.steps')

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      {/* Hero */}
      <section className="relative mx-auto max-w-3xl pt-4 text-center sm:pt-10">
        <div className="animate-float pointer-events-none absolute top-32 -left-24 hidden size-16 rounded-2xl bg-violet-300/40 lg:block" />
        <div className="animate-float pointer-events-none absolute top-8 -right-24 hidden size-12 rounded-full bg-teal-300/50 lg:block" style={{ animationDelay: '-2s' }} />

        <span className="animate-fade-up inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">
          <Sparkles className="size-4" /> {t('home.badge')}
        </span>
        <h1 className="animate-fade-up mt-5 text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl" style={{ '--delay': '80ms' }}>
          {t('home.title1')} <span className="text-brand">{t('home.title2')}</span>
        </h1>
        <p className="animate-fade-up mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg" style={{ '--delay': '160ms' }}>
          {t('home.subtitle')}
        </p>
        <div className="animate-fade-up mt-8 flex flex-col justify-center gap-3 sm:flex-row" style={{ '--delay': '240ms' }}>
          {signedIn ? (
            <Button asChild size="lg">
              <Link to="/dashboard">
                {t('home.ctaDashboard')} <ArrowRight />
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link to="/register">
                  {t('home.ctaRegister')} <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">{t('home.ctaSignIn')}</Link>
              </Button>
            </>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-4 md:grid-cols-3">
        {features.map((f, i) => {
          const Icon = featureIcons[i]
          return (
            <Card
              key={f.title}
              className="animate-fade-up transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ '--delay': `${300 + i * 100}ms` }}
            >
              <CardHeader>
                <span className={cn('mb-3 grid size-12 place-items-center rounded-2xl', accents[i].soft)}>
                  <Icon className="size-6" />
                </span>
                <CardTitle className="text-lg">{f.title}</CardTitle>
                <CardDescription className="leading-relaxed">{f.text}</CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </section>

      {/* Steps */}
      <section className="animate-fade-up rounded-3xl bg-brand p-6 text-white shadow-xl shadow-primary/20 sm:p-10" style={{ '--delay': '600ms' }}>
        <h2 className="text-xl font-bold sm:text-2xl">{t('home.stepsTitle')}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3 rounded-2xl bg-white/15 p-4 backdrop-blur">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-bold text-primary">{i + 1}</span>
              <span className="text-sm font-medium sm:text-base">{s}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
