import * as React from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/layout/Reveal'
import { Chip } from '@/components/ui/chip'
import { Kicker } from '@/components/ui/kicker'
import { PhotoFrame } from '@/components/ui/photo-frame'
import { TRIP_IDEAS } from '@/data/trip'
import { ease } from '@/lib/motion'
import { formatEUR } from '@/lib/utils'
import { BRIEF_OPTIONS, useBrief } from '@/store/brief'

const FILTERS = ['All', 'Europe', 'Asia', 'Under €1,000'] as const
type Filter = (typeof FILTERS)[number]

/** Each card rests at its own small tilt (reference order). */
const TILT: Record<string, number> = {
  portugal: -1,
  'hill-country': 1,
  kyoto: -0.5,
  istanbul: 0.8,
  iceland: -1.2,
  vietnam: 0.6,
}

/** Ideas that match a destination in the brief sentence set it when used. */
const BRIEF_WHERE: Record<string, (typeof BRIEF_OPTIONS.where)[number]> = {
  portugal: 'Portugal',
  kyoto: 'Japan',
  'hill-country': 'Sri Lanka',
  istanbul: 'Istanbul',
}

const matches = (f: Filter, idea: (typeof TRIP_IDEAS)[number]) =>
  f === 'All' || (f === 'Under €1,000' ? idea.from < 1000 : idea.region === f)

export function TripIdeas() {
  const [filter, setFilter] = React.useState<Filter>('All')
  const setBrief = useBrief((s) => s.set)
  const ideas = TRIP_IDEAS.filter((i) => matches(filter, i))

  const use = (id: string) => {
    const where = BRIEF_WHERE[id]
    if (where) setBrief('where', BRIEF_OPTIONS.where.indexOf(where))
  }

  return (
    <Reveal id="ideas" aria-labelledby="ideas-h" className="mx-auto max-w-[1320px] scroll-mt-6 px-5 pt-[88px] md:px-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Kicker>Start from someone else’s trip</Kicker>
          <h2 id="ideas-h" className="text-d2">
            Trip ideas
          </h2>
        </div>
        <div role="group" aria-label="Filter trip ideas" className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <Chip key={f} selected={f === filter} onClick={() => setFilter(f)}>
              {f}
            </Chip>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {ideas.length} trip ideas shown
      </p>
      <motion.ul layout className="grid gap-x-[22px] gap-y-[26px] sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {ideas.map((idea, i) => {
            const tilt = TILT[idea.id] ?? 0
            return (
              <motion.li
                key={idea.id}
                layout
                initial={{ opacity: 0, y: 40, rotate: tilt, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotate: tilt, scale: 1, transition: { duration: 0.6, ease, delay: i * 0.06 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                whileHover={{ y: -4, rotate: tilt - 0.4, transition: { duration: 0.35, ease } }}
                transition={{ layout: { duration: 0.5, ease } }}
              >
                <Link
                  to="/drafting"
                  onClick={() => use(idea.id)}
                  className="group flex flex-col gap-3 rounded-md border border-line bg-surface p-3 transition-shadow duration-300 hover:shadow-pop"
                >
                  <PhotoFrame
                    src={idea.image}
                    alt=""
                    ratio="3/2"
                    className="rounded-[2px]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    imgClassName="transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]"
                  />
                  <div className="flex items-start justify-between gap-3 px-1 pt-0.5">
                    <div className="flex flex-col">
                      <h3 className="font-serif text-[26px] leading-[1.1] font-normal">{idea.name}</h3>
                      <span className="text-xs text-ink-3">{idea.meta}</span>
                    </div>
                    <span className="flex shrink-0 flex-col items-end">
                      <span className="mono-label text-ink-3">From</span>
                      <b>{formatEUR(idea.from)} pp</b>
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 px-1 pb-1 text-[13.5px] font-semibold">
                    Use this trip
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />
                  </span>
                </Link>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>
    </Reveal>
  )
}
