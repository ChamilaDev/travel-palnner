import * as React from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { CircleCheck, CloudRain, CloudSun, Euro, Footprints, Map as MapIcon, MapPin, Ticket, Undo2 } from 'lucide-react'
import { AppNav } from '@/components/layout/AppNav'
import { AddStopDialog } from '@/components/plan/AddStopDialog'
import { AskBar } from '@/components/plan/AskBar'
import { DayList, DayTabs } from '@/components/plan/DayList'
import { DayMap } from '@/components/plan/DayMap'
import { IdeasShelf } from '@/components/plan/IdeasShelf'
import { RouteMini } from '@/components/plan/RouteMini'
import { StopDrawer } from '@/components/plan/StopDrawer'
import { StopList } from '@/components/plan/StopList'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Kicker } from '@/components/ui/kicker'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { BOOKINGS, DAYS, PEOPLE, TRIP } from '@/data/trip'
import { rise } from '@/lib/motion'
import type { PlanStop } from '@/lib/plan-types'
import { formatEUR } from '@/lib/utils'
import { isBooked, useMoney } from '@/store/money'
import { useDayStops, usePlan } from '@/store/plan'
import NotFound from '@/pages/NotFound'

const mei = PEOPLE.find((p) => p.id === 'mei')!

/** "Tue 16 Mar" → "16 Mar", the form BOOKINGS use in `when`. */
const shortDate = (date: string) => date.slice(4)

function BeforeYouGo({ day }: { day: (typeof DAYS)[number] }) {
  const booked = useMoney((s) => s.booked)
  const today = BOOKINGS.filter((b) => b.when.startsWith(shortDate(day.date)) || b.when.includes(`& ${shortDate(day.date)}`))
  const toBook = today.filter((b) => !isBooked(b.id, booked))
  const ticketNote =
    toBook.length > 0
      ? `${toBook.map((b) => b.what.split(',')[0]).join(' and ')} ${toBook.length === 1 ? 'needs a ticket' : 'need tickets'}`
      : today.length > 0
        ? 'Today’s tickets are booked'
        : 'No tickets needed today'

  return (
    <section aria-labelledby="byg-h" className="rounded-[18px] border border-line bg-surface px-[18px] py-4">
      <h2 id="byg-h" className="text-h3">
        Before you go
      </h2>
      <ul className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
        <li className="flex items-center gap-2.5">
          <CircleCheck className="size-4 shrink-0 text-green" strokeWidth={1.6} aria-hidden />
          <span className="grow">All stops open on {day.date}</span>
        </li>
        <li className="flex items-center gap-2.5">
          <Ticket className="size-4 shrink-0 text-orange" strokeWidth={1.6} aria-hidden />
          <span className="grow">{ticketNote}</span>
          {toBook.length > 0 && (
            <Link to={`/trip/${TRIP.id}/budget`} className="text-xs font-bold underline underline-offset-2">
              Book
            </Link>
          )}
        </li>
        <li className="flex items-center gap-2.5">
          <CloudRain className="size-4 shrink-0 text-blue" strokeWidth={1.6} aria-hidden />
          <span className="grow">20% chance of showers after 4 pm</span>
        </li>
      </ul>
    </section>
  )
}

function FromTheGroup() {
  return (
    <section aria-labelledby="ftg-h" className="rounded-[18px] border border-line bg-surface px-[18px] py-4">
      <div className="flex items-center justify-between">
        <h2 id="ftg-h" className="text-h3">
          From the group
        </h2>
        <Link to={`/trip/${TRIP.id}/together`} className="text-xs text-ink-3 hover:text-ink hover:underline">
          See all
        </Link>
      </div>
      <div className="mt-3 flex items-start gap-2.5">
        <Avatar person={mei} size={30} decorative />
        <p className="flex flex-col text-[13.5px]">
          <span>
            <b>Mei</b> on Pena Palace
          </span>
          <span className="text-ink-2">Can we do the park trail after? The palace is busy by noon.</span>
        </p>
      </div>
    </section>
  )
}

function DayStats({ day, stops }: { day: (typeof DAYS)[number]; stops: PlanStop[] }) {
  const cost = stops.reduce((n, s) => n + s.groupCost, 0)
  const items = [
    { icon: MapPin, value: String(stops.length), label: stops.length === 1 ? 'stop' : 'stops' },
    { icon: Footprints, value: day.walking, label: 'on foot' },
    { icon: Euro, value: formatEUR(cost), label: 'for the group' },
    { icon: CloudSun, value: day.weather, label: ', dry until 4 pm' },
  ]
  return (
    <ul className="flex flex-wrap gap-x-[18px] gap-y-1.5 border-b-[1.5px] border-dashed border-line-2 pb-3.5 text-[13.5px] text-ink-2">
      {items.map(({ icon: Icon, value, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <Icon className="size-4" strokeWidth={1.6} aria-hidden />
          <span>
            <b className="font-semibold text-ink">{value}</b>
            {label.startsWith(',') ? label : ` ${label}`}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function Planner() {
  const { id } = useParams()
  const dayN = usePlan((s) => s.selectedDay)
  const selectDay = usePlan((s) => s.selectDay)
  const selectedId = usePlan((s) => s.selectedStopId)
  const selectStop = usePlan((s) => s.selectStop)
  const canUndo = usePlan((s) => s.history.length > 0)
  const undo = usePlan((s) => s.undo)
  const stops = useDayStops(dayN)
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  if (id !== TRIP.id) return <NotFound />

  const day = DAYS.find((d) => d.n === dayN) ?? DAYS[0]
  const selected = stops.find((s) => s.id === selectedId) ?? null
  const mapLabel = `Map of day ${day.n} in ${day.city}, stops numbered in order`

  const open = (stopId: string) => {
    selectStop(stopId)
    setDrawerOpen(true)
  }

  return (
    <div className="min-h-svh">
      <AppNav />
      <main className="mx-auto grid max-w-[1440px] lg:grid-cols-[200px_minmax(0,1fr)_320px] xl:grid-cols-[240px_minmax(0,1fr)_440px]">
        {/* Left: days, route, ideas shelf (desktop) */}
        <aside aria-label="Trip days" className="hidden flex-col gap-1.5 border-r border-line px-4 py-[22px] lg:flex">
          <Kicker className="px-2 pb-2">{DAYS.length} days</Kicker>
          <DayList selected={dayN} onSelect={selectDay} />
          <RouteMini day={dayN} className="mt-3.5" />
          <IdeasShelf />
        </aside>

        {/* Centre: the day */}
        <section aria-labelledby="day-h" className="flex min-w-0 flex-col gap-4 px-5 pt-5 pb-10 md:px-10 lg:px-[30px] lg:pt-6">
          <DayTabs selected={dayN} onSelect={selectDay} className="lg:hidden" />
          <motion.div
            key={`head-${dayN}`}
            variants={rise}
            initial="hidden"
            animate="show"
            className="flex flex-wrap items-end justify-between gap-3"
          >
            <div className="flex flex-col gap-1">
              <span className="mono-label text-ink-3">
                Day {day.n} · {day.date} · {day.city}
              </span>
              <h1 id="day-h" className="font-serif text-[38px] leading-none tracking-[-0.02em] sm:text-[46px]">
                {day.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {canUndo && (
                <Button variant="outline" size="sm" onClick={undo}>
                  <Undo2 aria-hidden />
                  Undo
                </Button>
              )}
              <AddStopDialog day={day.n} count={stops.length} />
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <MapIcon aria-hidden />
                    Map
                  </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="max-h-[92svh] gap-0 overflow-y-auto rounded-t-[22px] border-line bg-surface p-0">
                  <SheetHeader className="px-5 pt-5 pb-3">
                    <SheetTitle className="font-serif text-[28px] font-normal">
                      Day {day.n} · {day.city}
                    </SheetTitle>
                    <SheetDescription>Stops numbered in the order of your list.</SheetDescription>
                  </SheetHeader>
                  <DayMap
                    stops={stops}
                    label={mapLabel}
                    selectedId={selectedId}
                    offline
                    zoomable
                    className="mx-4 mb-4 aspect-[4/5] max-h-[70svh] shrink-0 rounded-[18px] border border-line sm:aspect-[4/3]"
                  />
                </SheetContent>
              </Sheet>
            </div>
          </motion.div>
          <DayStats day={day} stops={stops} />

          {stops.length > 0 ? (
            <StopList key={`list-${dayN}`} day={day.n} stops={stops} selectedId={selectedId} onOpen={open} />
          ) : (
            <p className="rounded-2xl border-[1.5px] border-dashed border-line-2 px-5 py-8 text-center text-ink-3">
              Nothing planned for day {day.n} yet. Add a stop, take one from the ideas shelf, or ask for a change below.
            </p>
          )}

          <AskBar key={`ask-${dayN}`} day={day.n} stops={stops} className="mt-2" />

          {/* Under 1024px the side cards follow the day */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:hidden">
            <IdeasShelf />
            <BeforeYouGo day={day} />
            <FromTheGroup />
            <RouteMini day={dayN} />
          </div>
        </section>

        {/* Right: map and notes (desktop) */}
        <aside aria-label="Map and notes" className="hidden flex-col gap-3.5 py-[22px] pr-[22px] lg:flex">
          <DayMap
            stops={stops}
            label={mapLabel}
            selectedId={selectedId}
            offline
            zoomable
            className="h-[420px] rounded-[18px] border border-line xl:h-[520px]"
          />
          <BeforeYouGo day={day} />
          <FromTheGroup />
        </aside>
      </main>

      <StopDrawer
        day={day.n}
        stop={selected}
        open={drawerOpen}
        onOpenChange={(o) => {
          setDrawerOpen(o)
        }}
      />
    </div>
  )
}
