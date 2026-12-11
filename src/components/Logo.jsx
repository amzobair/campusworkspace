import { GraduationCap } from 'lucide-react'

export default function Logo({ label }) {
  return (
    <span className="flex items-center gap-2 font-semibold">
      <span className="grid size-9 place-items-center rounded-xl bg-brand text-white shadow-md shadow-primary/30">
        <GraduationCap className="size-5" />
      </span>
      <span className="text-base sm:text-lg">{label}</span>
    </span>
  )
}
