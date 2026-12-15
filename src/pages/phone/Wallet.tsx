import * as React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check, WifiOff } from 'lucide-react'
import { PhoneShell } from '@/components/layout/PhoneShell'
import { QrCode } from '@/components/ui/qr-code'
import { Segmented } from '@/components/ui/segmented'
import { Tag } from '@/components/ui/tag'
import { BOOKINGS, DAY3_TICKETS, TRIP } from '@/data/trip'
import { ease } from '@/lib/motion'
import { isBooked, useMoney } from '@/store/money'
import { useTripDay } from '@/store/trip-day'

type View = 'today' | 'trip'

/** Where each card sits in the stack: the front one lowest and full size, the others tucked behind. */
const SLOT = [
  { top: 70, scale: 1 },
  { top: 34, scale: 0.96 },
  { top: 0, scale: 0.92 },
]

function TicketStack() {
  const front = useTripDay((s) => s.frontTicket)
  const setFront = useTripDay((s) => s.setFrontTicket)
  const n = DAY3_TICKETS.length
  const order = Array.from({ length: n }, (_, k) => (front + k) % n)

  return (
    <div className="relative mt-1 h-[470px]">
      {DAY3_TICKETS.map((t, i) => {
        const pos = order.indexOf(i)
        const slot = SLOT[pos] ?? SLOT[SLOT.length - 1]
        const isFront = pos === 0
        return (
          <motion.button
            key={t.ref}
            type="button"
            layout="position"
            onClick={() => setFront(i)}
            aria-pressed={isFront}
            aria-label={`${t.kind} ticket, ${t.title} at ${t.time}${isFront ? ', at the front' : '. Bring to the front'}`}
            initial={false}
            animate={{ scale: slot.scale }}
            transition={{ duration: 0.5, ease }}
            style={{ top: slot.top, zIndex: n - pos, background: t.color, transformOrigin: 'top center' }}
            className="absolute inset-x-0 flex h-[400px] cursor-pointer flex-col overflow-hidden rounded-[22px] text-left text-white shadow-pop focus-visible:ring-[3px] focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span className="flex flex-col gap-1 px-5 py-[18px]">
              <span className="flex items-center justify-between">
                <span className="font-mono text-[11.5px] tracking-[0.06em] uppercase opacity-70">{t.kind}</span>
                <b className="text-[13.5px]">{t.time}</b>
              </span>
              <b className="font-serif text-[28px] leading-[1.1] font-normal">{t.title}</b>
              <span className="text-xs opacity-75">{t.sub}</span>
            </span>
            <span aria-hidden className="mt-1 block border-t-2 border-dashed border-white/35" />
            <span className="flex items-start gap-4 px-5 py-4">
              <span className="shrink-0 rounded-[10px] bg-white p-1">
                <QrCode value={t.ref} size={128} label={`Ticket code ${t.ref}`} />
              </span>
              <span className="flex flex-col gap-2">
                <span className="flex flex-col">
                  <span className="text-xs opacity-70">Travellers</span>
                  <b className="text-[13.5px]">4 adults</b>
                </span>
                <span className="flex flex-col">
                  <span className="text-xs opacity-70">{t.k}</span>
                  <b className="text-[13.5px]">{t.v}</b>
                </span>
                <span className="flex flex-col">
                  <span className="text-xs opacity-70">Ref</span>
                  <b className="font-mono text-xs">{t.ref}</b>
                </span>
              </span>
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}

function WholeTrip() {
  const booked = useMoney((s) => s.booked)
  return (
    <ul className="flex flex-col gap-2">
      {BOOKINGS.map((b, i) => {
        const done = isBooked(b.id, booked)
        return (
          <motion.li
            key={b.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease, delay: i * 0.04 }}
            className="flex items-center gap-3 rounded-[14px] border border-line bg-surface px-3 py-2.5"
          >
            <span
              aria-hidden
              className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-bg font-mono text-[9px] font-medium text-ink-2"
            >
              {b.code}
            </span>
            <span className="flex min-w-0 grow flex-col">
              <b className="truncate text-[13.5px] font-semibold">{b.what}</b>
              <span className="text-xs text-ink-3">{b.when}</span>
            </span>
            {done ? (
              <Tag tone="green">
                <Check aria-hidden />
                Saved
              </Tag>
            ) : (
              <Tag tone="orange">To book</Tag>
            )}
          </motion.li>
        )
      })}
    </ul>
  )
}

export default function Wallet() {
  const [view, setView] = React.useState<View>('today')
  const booked = useMoney((s) => s.booked)
  const doneN = BOOKINGS.filter((b) => isBooked(b.id, booked)).length

  return (
    <PhoneShell label="Tickets" className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-[40px] leading-none">Tickets</h1>
        <Tag tone="green">
          <WifiOff aria-hidden />
          Saved offline
        </Tag>
      </div>
      <Segmented<View>
        aria-label="Which tickets"
        className="self-start"
        options={[
          { value: 'today', label: `Today (${DAY3_TICKETS.length})` },
          { value: 'trip', label: `Whole trip (${BOOKINGS.length})` },
        ]}
        value={view}
        onValueChange={setView}
      />
      {view === 'today' ? (
        <>
          <TicketStack />
          <p className="text-center text-xs text-ink-3">Tap a ticket to bring it to the front</p>
        </>
      ) : (
        <>
          <p className="text-xs text-ink-3">
            {doneN} of {BOOKINGS.length} booked and on everyone’s phone.{' '}
            {doneN < BOOKINGS.length && (
              <Link to={`/trip/${TRIP.id}/budget`} className="font-semibold text-blue underline-offset-2 hover:underline">
                Book the rest
              </Link>
            )}
          </p>
          <WholeTrip />
        </>
      )}
    </PhoneShell>
  )
}
