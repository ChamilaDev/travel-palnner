import { motion } from 'motion/react'
import { CalendarDays, PenTool } from 'lucide-react'
import { Postmark, type PostmarkTone } from '@/components/brand/Postmark'
import { Tag } from '@/components/ui/tag'
import { DAYS, TRIP } from '@/data/trip'
import { ease } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Postmark colour per finished day (reference order). */
const STAMP_TONE: PostmarkTone[] = ['orange', 'blue', 'green', 'ink', 'orange', 'blue']

const shimmer =
  'h-3 animate-shimmer rounded-md bg-[linear-gradient(90deg,var(--sunken)_0%,var(--hover)_50%,var(--sunken)_100%)] bg-[length:200%_100%]'

/** Nib bobbing while a day is written. */
function Nib() {
  return (
    <motion.span
      aria-hidden
      className="inline-flex text-blue"
      animate={{ y: [0, -6, 0], rotate: [0, -6, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <PenTool className="size-4" strokeWidth={1.6} />
    </motion.span>
  )
}

interface DraftSheetProps {
  /** Days finished so far (0–6). The day at index `step` is being written. */
  step: number
}

/** Lined paper on which the first draft is written one day at a time. */
export function DraftSheet({ step }: DraftSheetProps) {
  const ready = step >= DAYS.length
  return (
    <div
      className="relative rounded-md border border-line bg-surface px-5 pt-7 pb-6 shadow-pop sm:px-10 sm:pt-[34px] sm:pb-[30px]"
      style={{
        backgroundImage: 'linear-gradient(transparent 0 61px, color-mix(in srgb, var(--blue) 7%, transparent) 61px 62px)',
        backgroundSize: '100% 62px',
        backgroundPosition: '0 92px',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col">
          <span className="mono-label text-ink-3">First draft · {ready ? 'ready' : 'writing'}</span>
          <h1 className="text-h1">{TRIP.name}</h1>
        </div>
        <span className="flex items-center gap-1.5 text-[13.5px] text-ink-2">
          <CalendarDays className="size-4" strokeWidth={1.6} aria-hidden />
          {TRIP.dates}
        </span>
      </div>

      <ol className="mt-5 flex flex-col" aria-label="Days">
        {DAYS.map((d, i) => {
          const done = step > i
          const writing = step === i
          return (
            <li
              key={d.n}
              aria-busy={writing || undefined}
              className="relative flex min-h-[108px] items-start gap-4 border-t border-dashed border-line-2 py-3.5 sm:gap-[22px]"
            >
              <span
                className={cn(
                  'w-[38px] shrink-0 font-serif text-[42px] leading-[.9] transition-colors duration-500 sm:w-[54px] sm:text-[54px]',
                  done ? 'text-ink' : 'text-ink-4',
                )}
              >
                {d.n}
                <span className="sr-only">. </span>
              </span>

              {done && (
                <motion.div
                  className="flex min-w-0 grow flex-col gap-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <h2 className="text-h2">{d.title}</h2>
                    <Tag>{d.city}</Tag>
                    <span className="text-xs text-ink-3">{d.date}</span>
                  </div>
                  <ul className="flex flex-wrap gap-1.5" aria-label={`Stops on day ${d.n}`}>
                    {d.stops.map((s, j) => (
                      <motion.li
                        key={s.id}
                        className="inline-flex h-7 items-center gap-1.5 rounded-full bg-bg px-2.5 text-xs font-[550] text-ink-2"
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.35, ease, delay: 0.15 + j * 0.06 }}
                      >
                        <span className="font-mono text-[10px] text-ink-3">{s.time}</span>
                        {s.name}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {writing && (
                <div className="flex grow flex-col gap-2.5 pt-1.5">
                  <span className="flex items-center gap-2 text-[13.5px] text-ink-2">
                    <Nib />
                    Drafting {d.city}…
                  </span>
                  <span aria-hidden className={cn(shimmer, 'w-3/5')} />
                  <span aria-hidden className={cn(shimmer, 'w-[82%] [animation-delay:.2s]')} />
                </div>
              )}

              {!done && !writing && (
                <div aria-hidden className="flex grow flex-col gap-2.5 pt-2.5 opacity-45">
                  <span className="h-2.5 w-2/5 rounded-[5px] bg-sunken" />
                  <span className="h-2.5 w-2/3 rounded-[5px] bg-sunken" />
                  <span className="sr-only">Waiting</span>
                </div>
              )}

              {done && (
                <Postmark
                  className="hidden shrink-0 md:block"
                  size={92}
                  tone={STAMP_TONE[i % STAMP_TONE.length]}
                  top={d.city}
                  middle={d.date.slice(4)}
                  bottom=""
                />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
