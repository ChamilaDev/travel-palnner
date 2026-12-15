import * as React from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, PenTool, Plus, RotateCw, Users } from 'lucide-react'
import { Postmark } from '@/components/brand/Postmark'
import { Stamp } from '@/components/brand/Stamp'
import { AppNav } from '@/components/layout/AppNav'
import { Button } from '@/components/ui/button'
import { Kicker } from '@/components/ui/kicker'
import { PhotoFrame } from '@/components/ui/photo-frame'
import { Segmented } from '@/components/ui/segmented'
import { Tag } from '@/components/ui/tag'
import { DAYS, MY_TRIPS, TRAVEL_STATS, TRIP } from '@/data/trip'
import { EACH } from '@/lib/budget'
import { ease, flip, rise } from '@/lib/motion'
import { cn, daysUntil, formatEUR } from '@/lib/utils'
import { openVoteCount, useGroup } from '@/store/group'
import { bookedCount, useMoney } from '@/store/money'

type Filter = 'all' | 'draft' | 'past'
const FILTERS = [
  { value: 'all', label: 'All trips' },
  { value: 'draft', label: 'Drafts' },
  { value: 'past', label: 'Been there' },
] as const

/** Resting tilt and placeholder tone (data colours) per card, from the reference. */
const LOOK: Record<string, { r: number; tone: string }> = {
  kyoto: { r: -1, tone: '#e2c4b5' },
  iceland: { r: 1.2, tone: '#c7d3d8' },
  'hill-country': { r: 1, tone: '#cbd9c2' },
  istanbul: { r: -1.4, tone: '#d9d0bf' },
  vietnam: { r: 0.6, tone: '#e3d6b8' },
}

const OTHER_TRIPS = MY_TRIPS.filter((t) => t.status !== 'upcoming')
const STOPS = DAYS.reduce((n, d) => n + d.stops.length, 0)
const LEAVING = (() => {
  const [y, m, d] = TRIP.start.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const part = (o: Intl.DateTimeFormatOptions) => date.toLocaleDateString('en-GB', o)
  // "Sun 14 Mar 2027" (en-GB would put a comma after the weekday)
  return `${part({ weekday: 'short' })} ${d} ${part({ month: 'short' })} ${y}`
})()

/** Days to go, kept fresh if the page stays open past midnight. */
function useDaysToGo(iso: string) {
  const [days, setDays] = React.useState(() => daysUntil(iso))
  React.useEffect(() => {
    const t = window.setInterval(() => setDays(daysUntil(iso)), 60_000)
    return () => window.clearInterval(t)
  }, [iso])
  return days
}

function FlipPostcard({ booked }: { booked: string }) {
  const [flipped, setFlipped] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-3.5">
      <div className="w-full [perspective:1600px]">
        <button
          type="button"
          aria-pressed={flipped}
          aria-label={flipped ? 'Postcard from Portugal, back. Turn it to the front' : 'Postcard from Portugal. Turn it over'}
          aria-describedby="postcard-back"
          onClick={() => setFlipped((f) => !f)}
          className="group relative block aspect-[3/2] w-full cursor-pointer rounded-[6px] outline-none focus-visible:ring-[3px] focus-visible:ring-blue/40 focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        >
          <motion.span className="absolute inset-0 block [transform-style:preserve-3d]" initial={false} {...flip(flipped)}>
            {/* front */}
            <span className="absolute inset-0 block [backface-visibility:hidden]">
              <Stamp pad={12} className="h-full drop-shadow-[0_24px_30px_rgb(19_33_44/0.2)]">
                <PhotoFrame
                  src="/images/trips/lisbon-rooftops.jpg"
                  alt=""
                  tone="#d8c9a7"
                  priority
                  sizes="(max-width: 1024px) 92vw, 720px"
                  className="h-full"
                >
                  <span className="absolute top-[4%] left-[4%] font-serif text-[clamp(34px,6vw,64px)] leading-none text-surface italic [text-shadow:0_2px_14px_rgb(19_33_44/0.35)]">
                    Greetings from
                    <br />
                    Portugal
                  </span>
                </PhotoFrame>
              </Stamp>
            </span>
            {/* back */}
            <span className="absolute inset-0 grid [transform:rotateY(180deg)] grid-cols-[1.2fr_1fr] gap-4 rounded-[4px] bg-surface p-4 text-left shadow-[0_24px_30px_rgb(19_33_44/0.2)] [backface-visibility:hidden] sm:gap-6 sm:p-7">
              <span id="postcard-back" className="flex flex-col gap-2.5 border-r-[1.5px] border-line-2 pr-4 sm:pr-[22px]">
                <span className="font-mono text-[11px] tracking-[0.06em] text-ink-3 uppercase">Portugal, slowly · 14–19 Mar</span>
                <span className="font-serif text-[clamp(14px,2vw,24px)] leading-[1.35] italic">
                  Lisbon for three nights, palaces in Sintra, then the train north to Porto. Four of us, six days, no early alarms.
                </span>
                <span className="mt-auto text-[12px] text-ink-2 sm:text-[13.5px]">
                  {STOPS} stops · {formatEUR(EACH)} each · {booked} booked
                </span>
              </span>
              <span aria-hidden className="relative flex flex-col gap-[18px]">
                <Stamp flat pad={6} paperClassName="bg-orange!" className="h-[70px] w-[58px] self-end sm:h-[92px] sm:w-[76px]">
                  <span className="block h-full w-full rounded-[2px] bg-orange-soft" />
                </Stamp>
                <Postmark
                  top="Colombo"
                  middle="15 XII 26"
                  bottom=""
                  tone="blue"
                  rotate={-10}
                  size={96}
                  animate="none"
                  className="absolute top-[30px] right-[50px] max-sm:scale-75"
                />
                <span className="mt-[30px] h-[1.5px] bg-line-2" />
                <span className="h-[1.5px] bg-line-2" />
                <span className="h-[1.5px] bg-line-2" />
              </span>
            </span>
          </motion.span>
        </button>
      </div>
      <p className="flex items-center gap-1.5 text-xs text-ink-3">
        <RotateCw className="size-3.5" strokeWidth={1.6} aria-hidden />
        Tap the postcard to turn it over
      </p>
    </div>
  )
}

function TripCard({ trip, i }: { trip: (typeof OTHER_TRIPS)[number]; i: number }) {
  const look = LOOK[trip.id] ?? { r: 0, tone: '#d9d0bf' }
  const draft = trip.status === 'draft'
  const body = (
    <Stamp className="h-full">
      <div className="relative flex h-full flex-col">
        <PhotoFrame src={trip.image} alt="" ratio="4/5" tone={look.tone} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px" />
        <div className="flex flex-col gap-0.5 px-1 pt-2.5 pb-1">
          <h3 className="font-serif text-[23px] leading-[1.1]">{trip.name}</h3>
          <span className="text-xs text-ink-3">{trip.meta}</span>
        </div>
        {draft && <Tag tone="sun" className="absolute top-[9px] left-[9px]">Draft</Tag>}
        {'stamp' in trip && trip.stamp && (
          <Postmark
            top="Visited"
            middle={trip.stamp}
            bottom=""
            tone="white"
            rotate={-12}
            size={84}
            opacity={0.9}
            animate="none"
            className="absolute top-[5px] right-[1px]"
            label={`Visited ${trip.stamp}`}
          />
        )}
      </div>
    </Stamp>
  )
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40, rotate: look.r, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotate: look.r, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
      transition={{ duration: 0.6, ease, delay: i * 0.08 }}
      className="transition-transform duration-300 hover:-translate-y-1"
    >
      {draft ? (
        <Link to="/drafting" aria-label={`${trip.name}, draft. Keep drafting`} className="block h-full rounded-[6px]">
          {body}
        </Link>
      ) : (
        <article className="h-full">{body}</article>
      )}
    </motion.li>
  )
}

export default function Trips() {
  const [filter, setFilter] = React.useState<Filter>('all')
  const booked = useMoney((s) => s.booked)
  const customPolls = useGroup((s) => s.customPolls)
  const myVotes = useGroup((s) => s.myVotes)
  const days = useDaysToGo(TRIP.start)
  const { done, total } = bookedCount(booked)
  const votes = openVoteCount(customPolls, myVotes)
  const list = OTHER_TRIPS.filter((t) => filter === 'all' || t.status === filter)

  return (
    <div className="flex min-h-svh flex-col">
      <AppNav />
      <main className="mx-auto w-full max-w-[1360px] px-5 pt-8 pb-[72px] md:px-10">
        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-end justify-between gap-3.5"
        >
          <div className="flex flex-col gap-1">
            <Kicker>Your trips</Kicker>
            <h1 className="text-d2">
              Hello, Isuru. <span className="text-ink-3 italic">Where next?</span>
            </h1>
          </div>
          <Button asChild>
            <Link to="/#plan">
              <PenTool aria-hidden />
              Draft a new trip
            </Link>
          </Button>
        </motion.div>

        <motion.section
          aria-labelledby="next-h"
          variants={rise}
          initial="hidden"
          animate="show"
          custom={0.1}
          className="mt-[30px] grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
        >
          <FlipPostcard booked={`${done} of ${total}`} />
          <div className="flex flex-col gap-[18px]">
            <Tag tone="orange" className="self-start">
              Next trip
            </Tag>
            <h2 id="next-h" className="font-serif text-[40px] leading-none md:text-[52px]">
              {TRIP.name}
            </h2>
            <p className="flex items-end gap-3.5">
              <span className="font-serif text-[88px] leading-[0.8] text-blue md:text-[110px]">{days}</span>
              <span className="flex flex-col pb-1.5">
                <b>{days === 1 ? 'day' : 'days'} to go</b>
                <span className="text-[13.5px] text-ink-3">Leaving {LEAVING}</span>
              </span>
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-[13.5px]">
                <span className="text-ink-2" id="ready-l">
                  Ready to go
                </span>
                <b>
                  {done} of {total} booked
                </b>
              </div>
              <div
                role="progressbar"
                aria-labelledby="ready-l"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={done}
                aria-valuetext={`${done} of ${total} booked`}
                className="h-2 overflow-hidden rounded-full bg-sunken"
              >
                <motion.span
                  className="block h-full origin-left rounded-full bg-blue"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: done / total }}
                  transition={{ duration: 1, ease, delay: 0.4 }}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link to={`/trip/${TRIP.id}`}>
                  Open the plan
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to={`/trip/${TRIP.id}/together`}>
                  <Users aria-hidden />
                  {votes ? `${votes} open ${votes === 1 ? 'vote' : 'votes'}` : 'All voted'}
                </Link>
              </Button>
            </div>
          </div>
        </motion.section>

        <section aria-labelledby="others-h" className="mt-14">
          <h2 id="others-h" className="sr-only">
            Other trips
          </h2>
          <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
            <Segmented<Filter> aria-label="Show trips" options={FILTERS} value={filter} onValueChange={setFilter} />
            <span className="text-[13.5px] text-ink-3" aria-live="polite">
              {list.length} {list.length === 1 ? 'trip' : 'trips'}
            </span>
          </div>
          <ul className="grid gap-x-5 gap-y-[26px] sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={true}>
              {list.map((t, i) => (
                <TripCard key={`${filter}-${t.id}`} trip={t} i={i} />
              ))}
              <motion.li key="new" layout transition={{ duration: 0.5, ease }}>
                <Link
                  to="/#plan"
                  className={cn(
                    'flex h-full min-h-[340px] flex-col items-center justify-center gap-2.5 rounded-[6px] border-2 border-dashed border-line-2 text-ink-2',
                    'transition-[transform,border-color,color] duration-300 hover:-translate-y-1 hover:border-ink hover:text-ink',
                  )}
                >
                  <span className="grid size-[54px] place-items-center rounded-full border border-line bg-surface">
                    <Plus className="size-6" strokeWidth={1.6} aria-hidden />
                  </span>
                  <b className="font-serif text-2xl font-normal">Start a new trip</b>
                  <span className="text-xs text-ink-3">One sentence is enough</span>
                </Link>
              </motion.li>
            </AnimatePresence>
          </ul>
        </section>

        <section
          aria-label="Your travel so far"
          className="mt-14 grid grid-cols-2 border-t-[1.5px] border-ink md:grid-cols-4"
        >
          {[
            [TRAVEL_STATS.countries, 'countries'],
            [TRAVEL_STATS.trips, 'trips planned here'],
            [TRAVEL_STATS.nights, 'nights away'],
            [TRAVEL_STATS.trainKm, 'km by train'],
          ].map(([n, label], i) => (
            <div
              key={label}
              className={cn(
                'flex flex-col pt-[22px] md:px-[22px]',
                i % 2 === 1 && 'border-l border-line pl-[22px]',
                i === 2 && 'md:border-l md:border-line',
                i === 0 && 'md:pl-0',
                i === 3 && 'md:pr-0',
                i > 1 && 'max-md:pt-6',
              )}
            >
              <span className="font-serif text-[44px] leading-none md:text-[56px]">{Number(n).toLocaleString('en-US')}</span>
              <span className="text-[13.5px] text-ink-2">{label}</span>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
