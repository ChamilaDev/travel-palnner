import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Clock, PenTool, Pencil, Users, WifiOff } from 'lucide-react'
import { Postcard } from '@/components/brand/Postcard'
import { Postmark } from '@/components/brand/Postmark'
import { BriefSentence } from '@/components/plan/BriefSentence'
import { Button } from '@/components/ui/button'
import { Kicker } from '@/components/ui/kicker'
import { ease, rise } from '@/lib/motion'

/** The flight path on the 560×620 postcard table (Lisbon → Sintra → Porto). */
const FLIGHT = 'M70 520 C 120 380, 260 470, 300 330 S 470 160, 500 70'

/** Positions from the reference, as percentages of the 560×620 table so it scales with the column. */
const pct = (n: number, of: number) => `${(n / of) * 100}%`

function FlightPath() {
  const reduced = useReducedMotion()
  return (
    <svg viewBox="0 0 560 620" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
      <path
        d={FLIGHT}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="2"
        strokeDasharray="7 8"
        strokeLinecap="round"
        opacity=".6"
      />
      <motion.path
        d={FLIGHT}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, ease, delay: 0.9 }}
      />
      <motion.g
        style={{ offsetPath: `path('${FLIGHT}')`, offsetRotate: 'auto' }}
        initial={{ offsetDistance: reduced ? '100%' : '0%' }}
        animate={{ offsetDistance: '100%' }}
        transition={{ duration: 2.4, ease, delay: 0.9 }}
      >
        <path d="M-10 -5 L10 0 L-10 5 L-6 0z" fill="var(--blue)" />
      </motion.g>
    </svg>
  )
}

function PostcardTable() {
  const sizes = '(max-width: 1024px) 45vw, 270px'
  return (
    <div
      role="group"
      aria-label="Postcards from the sample trip"
      className="relative mx-auto aspect-[560/620] w-full max-w-[560px]"
    >
      <FlightPath />
      <Postcard
        image="/images/ideas/lisbon-tram.jpg"
        alt="A yellow tram climbing a steep Lisbon street"
        title="Lisbon"
        meta="Day 1–3"
        ratio="4/5"
        tilt={-6}
        deal={0.2}
        float
        priority
        className="absolute"
        width={pct(270, 560)}
        style={{ left: 0, top: pct(40, 620) }}
        sizes={sizes}
      />
      <Postcard
        image="/images/hero/porto-riverfront.jpg"
        alt="Porto’s riverfront with colourful houses and boats"
        title="Porto"
        meta="Day 4–6"
        ratio="1/1"
        tilt={5}
        deal={0.4}
        float
        priority
        className="absolute"
        width={pct(230, 560)}
        style={{ right: pct(10, 560), top: 0 }}
        sizes={sizes}
      />
      <Postcard
        image="/images/places/pena-palace.jpg"
        alt="Pena Palace on its hill above Sintra"
        title="Sintra"
        meta="Day 3"
        ratio="5/4"
        tilt={-2}
        deal={0.6}
        float
        priority
        className="absolute"
        width={pct(250, 560)}
        style={{ right: pct(70, 560), bottom: pct(30, 620) }}
        sizes={sizes}
      />
      <div className="absolute origin-top-left scale-[.72] sm:scale-100" style={{ left: pct(210, 560), top: pct(300, 620) }}>
        <Postmark top="Lisboa" middle="14 · III · 27" bottom="Postmark" delay={1.6} label="Postmarked Lisboa, 14 March 2027" />
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="plan" className="mx-auto max-w-[1320px] scroll-mt-4 px-5 pt-9 pb-10 md:px-10">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="flex flex-col gap-[26px]">
          <motion.div variants={rise} initial="hidden" animate="show" custom={0}>
            <Kicker dot>A travel planner that writes the first draft</Kicker>
          </motion.div>
          <motion.h1 variants={rise} initial="hidden" animate="show" custom={0.08} className="text-d1">
            Tell us the trip.
            <br />
            <em className="text-blue">We’ll draft the days.</em>
          </motion.h1>
          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="rounded-[22px] border border-line bg-surface px-5 py-5 shadow-pop sm:px-7 sm:py-[26px]"
          >
            <h2 className="sr-only">Your trip in one sentence</h2>
            <BriefSentence className="text-[24px] sm:text-[30px]" />
            <hr className="mt-[18px] mb-3.5 border-line" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-xs text-ink-3">
                <Pencil className="size-3.5" strokeWidth={1.6} aria-hidden />
                Tap any underlined word to change it
              </span>
              <Button asChild size="lg">
                <Link to="/drafting">
                  <PenTool className="size-[18px]" aria-hidden />
                  Draft my trip
                </Link>
              </Button>
            </div>
          </motion.div>
          <motion.ul
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.24}
            className="flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-ink-2"
          >
            {[
              { icon: Clock, text: 'Real opening hours and travel times' },
              { icon: Users, text: 'Plan with friends' },
              { icon: WifiOff, text: 'Works offline on the trip' },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-[7px]">
                <Icon className="size-4" strokeWidth={1.6} aria-hidden />
                {text}
              </li>
            ))}
          </motion.ul>
        </div>
        <PostcardTable />
      </div>
    </section>
  )
}
