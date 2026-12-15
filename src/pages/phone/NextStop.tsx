import * as React from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, Footprints, RotateCcw, Ticket } from 'lucide-react'
import { PhoneShell } from '@/components/layout/PhoneShell'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { PEOPLE } from '@/data/trip'
import { cn } from '@/lib/utils'

/** The walk from the bus stop up to Pena Palace (schematic, 390×380). */
const ROUTE = 'M70 300 C 110 260, 120 220, 160 200 S 240 150, 270 110 S 300 70, 320 60'

const STEPS = [
  { text: 'Leave the bus at Pena stop', dist: '0 m', minsLeft: 25, at: 0 },
  { text: 'Up the cobbled path past the gate', dist: '450 m', minsLeft: 18, at: 32 },
  { text: 'Left at the fork, follow the palace signs', dist: '700 m', minsLeft: 9, at: 82 },
  { text: 'Entrance on your right, show the QR', dist: '250 m', minsLeft: 3, at: 100 },
] as const

/** Demo: the walk advances one step every few seconds. */
const STEP_MS = 4000

const MEI = PEOPLE.find((p) => p.id === 'mei') ?? PEOPLE[0]

function RouteMap({ progress }: { progress: number }) {
  return (
    <svg
      viewBox="0 0 390 380"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Walking route from the bus 434 stop up to Pena Palace, 1.4 km uphill"
      className="absolute inset-0 size-full"
    >
      <rect width="390" height="380" fill="var(--map-land)" />
      <path d="M0 300 C 80 280, 140 330, 390 290 L390 380 L0 380z" fill="var(--map-park)" />
      <path d="M220 0 C 260 80, 330 120, 390 140 L390 0z" fill="var(--map-park)" />
      <g fill="none" stroke="var(--map-road)" strokeWidth={9} strokeLinecap="round">
        <path d="M-10 250 C 80 230, 160 260, 400 200" />
        <path d="M120 -10 C 140 100, 100 200, 140 400" />
      </g>
      <path
        d={ROUTE}
        fill="none"
        stroke="var(--blue)"
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="10 8"
        className="animate-dash"
      />
      {/* destination ping */}
      <circle cx={320} cy={60} r={24} fill="var(--orange)" opacity={0.25} className="origin-[320px_60px] animate-ping-soft" />
      <circle cx={320} cy={60} r={11} fill="var(--orange)" stroke="var(--surface)" strokeWidth={3} />
      {/* you: a dot that travels along the route (CSS offset-path) */}
      <g
        style={{
          offsetPath: `path('${ROUTE}')`,
          offsetRotate: '0deg',
          offsetDistance: `${progress}%`,
          transition: 'offset-distance 3.2s cubic-bezier(.45,0,.25,1)',
        }}
      >
        <circle r={13} fill="var(--blue)" opacity={0.2} />
        <circle r={7} fill="var(--blue)" stroke="white" strokeWidth={2.5} />
      </g>
      <text x={300} y={64} textAnchor="end" fontSize={12} fontWeight={700} fill="var(--ink)" className="font-sans">
        Pena Palace
      </text>
      <text x={28} y={326} fontSize={11} fill="var(--ink-2)" className="font-sans">
        Bus 434 stop
      </text>
    </svg>
  )
}

export default function NextStop() {
  const [step, setStep] = React.useState(0)
  const last = STEPS.length - 1

  React.useEffect(() => {
    if (step >= last) return
    const t = window.setTimeout(() => setStep((s) => Math.min(last, s + 1)), STEP_MS)
    return () => window.clearTimeout(t)
  }, [step, last])

  const cur = STEPS[step]

  return (
    <PhoneShell label="Next stop" bleed className="flex flex-col">
      <div className="relative h-[380px] shrink-0 overflow-hidden">
        <RouteMap progress={cur.at} />
        <div className="absolute inset-x-4 top-[18px] flex items-center gap-2">
          <Link
            to="/m/today"
            aria-label="Back to today"
            className="grid size-10 place-items-center rounded-full bg-surface shadow-pop transition-transform active:scale-95"
          >
            <ChevronLeft className="size-[18px]" strokeWidth={1.6} aria-hidden />
          </Link>
          <span className="grow" />
          <span
            className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-surface px-3 text-xs font-semibold shadow-pop"
            aria-live="polite"
          >
            <Footprints className="size-3.5" strokeWidth={1.6} aria-hidden />
            {step === last ? 'Almost there' : `${cur.minsLeft} min`} · 1.4 km uphill
          </span>
        </div>
      </div>

      <section
        aria-labelledby="stop-h"
        className="relative -mt-6 flex flex-1 flex-col gap-3 rounded-t-[24px] bg-surface px-5 pt-2.5 pb-5 shadow-[0_-10px_30px_rgb(19_33_44/0.1)]"
      >
        <span aria-hidden className="h-[5px] w-10 self-center rounded-full bg-line-2" />
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <Tag tone="orange" className="self-start">
              Stop 2 of 5
            </Tag>
            <h1 id="stop-h" className="mt-1.5 font-serif text-[34px] leading-[1.05]">
              Pena Palace
            </h1>
            <span className="text-xs text-ink-3">Timed entry 10:00 · open till 18:30</span>
          </div>
          <Button asChild size="sm">
            <Link to="/m/tickets">
              <Ticket aria-hidden />
              Ticket
            </Link>
          </Button>
        </div>

        <ol aria-label="Directions" className="flex flex-col">
          {STEPS.map((s, i) => {
            const done = i < step
            const now = i === step
            return (
              <li
                key={s.text}
                aria-current={now ? 'step' : undefined}
                className="flex items-center gap-3 border-b border-dashed border-line-2 py-2"
              >
                <span
                  aria-hidden
                  className={cn(
                    'grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors duration-500',
                    now ? 'bg-blue text-white' : done ? 'bg-green text-white' : 'bg-sunken text-ink-2',
                  )}
                >
                  {i + 1}
                </span>
                <span className={cn('grow text-[13.5px] transition-[font-weight]', now ? 'font-bold' : 'font-medium', done && 'text-ink-3')}>
                  {s.text}
                  {done && <span className="sr-only"> (done)</span>}
                </span>
                <span className="text-xs text-ink-3">{s.dist}</span>
              </li>
            )
          })}
        </ol>
        {step === last && (
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-ink-3 hover:text-ink"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.6} aria-hidden />
            Replay the walk
          </button>
        )}

        <div className="flex items-center gap-2.5 rounded-[14px] bg-bg px-3 py-2.5">
          <Avatar person={MEI} size={28} />
          <span className="text-xs text-ink-2">“Park trail after? The palace gets busy by noon.”</span>
        </div>
      </section>
    </PhoneShell>
  )
}
