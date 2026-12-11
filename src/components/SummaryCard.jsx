import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { accents } from '@/lib/colors'
import { cn } from '@/lib/utils'

// Props: icon, label, value, hint, color (0-4), delay (ms, for the entrance animation)
export default function SummaryCard({ icon: Icon, label, value, hint, color = 0, delay = 0 }) {
  const accent = accents[color % accents.length]
  return (
    <Card
      className="animate-fade-up relative gap-3 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ '--delay': `${delay}ms` }}
    >
      <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', accent.bar)} />
      <CardHeader className="flex flex-row items-center justify-between">
        <CardDescription className="font-medium">{label}</CardDescription>
        {Icon && (
          <span className={cn('grid size-10 place-items-center rounded-xl', accent.soft)}>
            <Icon className="size-5" />
          </span>
        )}
      </CardHeader>
      <CardContent className="min-w-0">
        <CardTitle className="truncate text-3xl">{value}</CardTitle>
        {hint && <p className="mt-2 truncate text-sm text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  )
}
