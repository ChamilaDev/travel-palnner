import { Fragment } from 'react'
import { TRIP_IDEAS } from '@/data/trip'

/** In the reference order: Kyoto, Hill country, Istanbul, Iceland, Portugal, Hanoi. */
const ORDER = ['kyoto', 'hill-country', 'istanbul', 'iceland', 'portugal', 'vietnam']
const NAMES = ORDER.map((id) => TRIP_IDEAS.find((t) => t.id === id)?.name).filter(Boolean) as string[]

/** A tiny sun-yellow postmark ring between names. */
function Ring() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-sun" aria-hidden>
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="3" fill="currentColor" />
    </svg>
  )
}

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="inline-flex shrink-0 animate-marquee items-center gap-9 pr-9 font-serif text-[26px] italic group-hover:[animation-play-state:paused]"
    >
      {NAMES.map((n) => (
        <Fragment key={n}>
          <span>{n}</span>
          <Ring />
        </Fragment>
      ))}
    </div>
  )
}

/** Ink band with destination names drifting left. */
export function Marquee() {
  return (
    <section aria-label="Places people are planning" className="group flex overflow-hidden bg-ink py-4 whitespace-nowrap text-bg">
      <Run />
      <Run hidden />
    </section>
  )
}
