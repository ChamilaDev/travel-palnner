import { DAYS } from '@/data/trip'
import { cn } from '@/lib/utils'

/** Where each city sits on the little route map. */
const CITY = {
  Lisbon: { x: 60, y: 182 },
  Sintra: { x: 40, y: 172 },
  Porto: { x: 118, y: 36 },
} as const

/** The whole trip on one small schematic: Lisbon, the Sintra side trip, then north to Porto. */
export function RouteMini({ day, className }: { day: number; className?: string }) {
  const city = DAYS.find((d) => d.n === day)?.city as keyof typeof CITY | undefined
  const here = city ? CITY[city] : undefined
  return (
    <div className={cn('rounded-[18px] border border-line bg-surface p-3.5', className)}>
      <span className="mono-label text-ink-3">The route</span>
      <svg
        viewBox="0 0 200 220"
        className="mt-1.5 h-[200px] w-full font-sans"
        role="img"
        aria-label={`Route: Lisbon to Sintra and back, then north to Porto.${city ? ` Day ${day} is in ${city}.` : ''}`}
      >
        {/* coastline and a river */}
        <path d="M120 10 C 112 50, 100 70, 96 100 S 70 160, 66 210" fill="none" stroke="var(--line-2)" strokeWidth="2" />
        <path d="M150 20 C 160 60, 140 80, 150 120 S 130 190, 150 215" fill="none" stroke="var(--line)" strokeWidth="1" />
        <path
          d="M60 182 L40 172 M60 182 C 90 150, 100 90, 118 36"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
          className="animate-dash"
        />
        {here && <circle cx={here.x} cy={here.y} r="12" fill="var(--blue)" opacity=".15" className="animate-ping-soft [transform-box:fill-box] [transform-origin:center]" />}
        <circle cx="60" cy="182" r="6" fill="var(--ink)" />
        <circle cx="40" cy="172" r="5" fill="var(--orange)" />
        <circle cx="118" cy="36" r="6" fill="var(--ink)" />
        <text x="72" y="196" fontSize="12" fontWeight="700" fill="var(--ink)">
          Lisbon
        </text>
        <text x="8" y="160" fontSize="11" fill="var(--ink-3)">
          Sintra
        </text>
        <text x="128" y="40" fontSize="12" fontWeight="700" fill="var(--ink)">
          Porto
        </text>
      </svg>
    </div>
  )
}
