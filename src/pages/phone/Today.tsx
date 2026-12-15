import * as React from 'react'
import { Link } from 'react-router-dom'
import { Check, Footprints, Ticket, WifiOff } from 'lucide-react'
import { WavyLines } from '@/components/brand/WavyLines'
import { PhoneShell } from '@/components/layout/PhoneShell'
import { Tag } from '@/components/ui/tag'
import { DAYS } from '@/data/trip'
import { KIND_ICON } from '@/lib/kinds'
import { cn } from '@/lib/utils'
import { useDayStops } from '@/store/plan'
import { useTripDay } from '@/store/trip-day'

const DAY = DAYS[2]
/** Demo clock: the screen opens 18 minutes before you should leave for the 08:40 train. */
const LEAVE_IN_SECONDS = 18 * 60

/** Seconds left until you should leave, ticking once a second. */
function useLeaveIn(total: number) {
  const [left, setLeft] = React.useState(total)
  React.useEffect(() => {
    const t = window.setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => window.clearInterval(t)
  }, [])
  return left
}

export default function Today() {
  const stops = useDayStops(DAY.n)
  const checked = useTripDay((s) => s.checked)
  const toggle = useTripDay((s) => s.toggleCheck)
  const left = useLeaveIn(LEAVE_IN_SECONDS)
  const mins = Math.ceil(left / 60)
  const next = stops.find((s) => !checked.includes(s.id)) ?? stops[0]

  return (
    <PhoneShell label="Today" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11.5px] tracking-[0.06em] text-ink-3 uppercase">
          {DAY.date} · Day {DAY.n} of {DAYS.length}
        </span>
        <Tag tone="green">
          <WifiOff aria-hidden />
          Offline ready
        </Tag>
      </div>
      <div className="flex items-end justify-between">
        <h1 className="font-serif text-[56px] leading-[0.9]">{DAY.city}</h1>
        <span className="flex flex-col items-end">
          <b>{DAY.weather}</b>
          <span className="text-xs text-ink-3">Cloudy, dry till 4</span>
        </span>
      </div>

      <section aria-labelledby="next-h" className="relative overflow-hidden rounded-[22px] bg-ink p-[18px] text-white">
        <WavyLines className="pointer-events-none absolute -top-1 -right-8 w-[300px] text-white opacity-[0.18]" />
        <span className="font-mono text-[11.5px] tracking-[0.06em] text-white/60 uppercase">Next up · 08:40</span>
        <h2 id="next-h" className="relative mt-1 text-[21px] font-bold">
          Train Rossio → Sintra
        </h2>
        <p className="text-[13.5px] text-white/75">Platform 3 · 9 min walk from Casa do Largo</p>
        <div className="mt-3.5 flex items-end gap-3">
          <span className="font-serif text-[54px] leading-[0.85] text-sun" aria-hidden>
            {mins}
          </span>
          <span className="flex flex-col pb-1">
            <b className="text-[13.5px]">{left > 0 ? 'min until you should leave' : 'Time to go'}</b>
            <span className="text-xs text-white/60">
              {left > 0 ? 'Leave 08:22, on the platform at 08:31' : 'Head for Rossio now, platform 3'}
            </span>
          </span>
          {/* announce once a minute, not every second */}
          <span className="sr-only" aria-live="polite">
            {left > 0 ? `${mins} minutes until you should leave` : 'Time to leave'}
          </span>
        </div>
        <div className="mt-3.5 flex gap-2">
          <Link
            to="/m/stop"
            className="inline-flex h-9 grow items-center justify-center gap-1.5 rounded-full bg-white text-[13.5px] font-semibold text-ink transition-transform active:scale-[.97]"
          >
            <Footprints className="size-3.5" strokeWidth={1.6} aria-hidden />
            Walk there
          </Link>
          <Link
            to="/m/tickets"
            className="inline-flex h-9 grow items-center justify-center gap-1.5 rounded-full border-[1.5px] border-white/35 text-[13.5px] font-semibold text-white transition-colors hover:border-white active:scale-[.97]"
          >
            <Ticket className="size-3.5" strokeWidth={1.6} aria-hidden />
            Ticket
          </Link>
        </div>
      </section>

      <section aria-labelledby="day-h" className="flex flex-col">
        <h2 id="day-h" className="mb-1.5 font-mono text-[11.5px] tracking-[0.06em] text-ink-3 uppercase">
          Today · {checked.filter((id) => stops.some((s) => s.id === id)).length} of {stops.length} done
        </h2>
        <ul>
          {stops.map((s) => {
            const done = checked.includes(s.id)
            const Icon = KIND_ICON[s.kind]
            const isNext = s.id === next?.id
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={done}
                  aria-label={`${s.time} ${s.name}. ${done ? 'Done' : 'Not done yet'}`}
                  onClick={() => toggle(s.id)}
                  className={cn(
                    'flex w-full items-center gap-3 border-b border-dashed border-line-2 py-[9px] text-left transition-opacity duration-300',
                    done && 'opacity-50',
                  )}
                >
                  <span className="w-10 font-mono text-xs text-ink-2">{s.time}</span>
                  <span
                    aria-hidden
                    className={cn(
                      'grid size-[30px] shrink-0 place-items-center rounded-full',
                      isNext && !done ? 'bg-blue text-white' : 'bg-sunken text-ink-2',
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.6} />
                  </span>
                  <span className="flex min-w-0 grow flex-col">
                    <b className={cn('text-[13.5px] font-semibold', done && 'line-through')}>{s.name}</b>
                    <span className="truncate text-xs text-ink-3">{s.note}</span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      'grid size-[22px] shrink-0 place-items-center rounded-full border-[1.5px] text-white transition-colors duration-200',
                      done ? 'border-green bg-green' : 'border-line-2 bg-transparent',
                    )}
                  >
                    <Check className={cn('size-3 transition-transform duration-200', done ? 'scale-100' : 'scale-0')} strokeWidth={2.4} />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </PhoneShell>
  )
}
