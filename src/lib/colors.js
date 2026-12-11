// Colour sets used for summary cards and note cards.
export const accents = [
  { bar: 'from-violet-500 to-indigo-500', soft: 'bg-violet-100 text-violet-700' },
  { bar: 'from-teal-400 to-cyan-500', soft: 'bg-teal-100 text-teal-700' },
  { bar: 'from-amber-400 to-orange-500', soft: 'bg-amber-100 text-amber-700' },
  { bar: 'from-pink-500 to-rose-500', soft: 'bg-pink-100 text-pink-700' },
  { bar: 'from-emerald-400 to-green-500', soft: 'bg-emerald-100 text-emerald-700' },
]

// Pick a stable colour for a note from its id.
export function accentFor(id = '') {
  let hash = 0
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  return accents[hash % accents.length]
}
