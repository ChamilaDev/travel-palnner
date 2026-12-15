import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { Tag } from '@/components/ui/tag'
import { BOOKINGS, BUDGET, PEOPLE } from '@/data/trip'
import { FOOD_EST } from '@/lib/budget'
import { ease } from '@/lib/motion'
import { cn, formatMoney, type Currency } from '@/lib/utils'
import { isBooked, useMoney } from '@/store/money'

const FILTERS = ['All', 'Booked', 'To book'] as const
type Filter = (typeof FILTERS)[number]

const LOCAL_EST = BUDGET.categories.find((c) => c.name === 'Local transport')?.amount ?? 0

/** Who paid: from trip.ts, or Nadia (the organiser books with the group card) for bookings made here. */
function paidByName(id: string, booked: string[]) {
  const by = BOOKINGS.find((x) => x.id === id)?.paidBy
  if (by) return PEOPLE.find((p) => p.id === by)?.name ?? '—'
  return booked.includes(id) ? 'Nadia' : '—'
}

export function BookingsTable({ currency, className }: { currency: Currency; className?: string }) {
  const booked = useMoney((s) => s.booked)
  const book = useMoney((s) => s.book)
  const [filter, setFilter] = React.useState<Filter>('All')
  const doneN = BOOKINGS.filter((b) => isBooked(b.id, booked)).length
  const toBook = BOOKINGS.filter((b) => !isBooked(b.id, booked)).reduce((n, b) => n + b.amount, 0)
  const rows = BOOKINGS.filter((b) =>
    filter === 'All' ? true : filter === 'Booked' ? isBooked(b.id, booked) : !isBooked(b.id, booked),
  )

  return (
    <section aria-labelledby="bookings-h" className={cn('overflow-hidden rounded-[18px] border border-line bg-surface', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-[22px] py-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 id="bookings-h" className="text-h2">
            Bookings
          </h2>
          <span className="text-[13.5px] text-ink-3" aria-live="polite">
            {doneN} of {BOOKINGS.length} booked · {formatMoney(toBook, currency)} still to book
          </span>
        </div>
        <div role="group" aria-label="Show bookings" className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <Chip key={f} selected={f === filter} onClick={() => setFilter(f)} className="h-8 text-[13px]">
              {f}
            </Chip>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption className="sr-only">Bookings for the trip, filtered: {filter}</caption>
          <thead>
            <tr className="bg-sunken text-xs font-semibold whitespace-nowrap text-ink-3">
              <th scope="col" className="w-[34%] px-4 py-[11px] font-semibold">What</th>
              <th scope="col" className="w-[16%] px-4 py-[11px] font-semibold">When</th>
              <th scope="col" className="w-[14%] px-4 py-[11px] font-semibold">Paid by</th>
              <th scope="col" className="w-[14%] px-4 py-[11px] font-semibold">Cost</th>
              <th scope="col" className="w-[22%] px-4 py-[11px] font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {rows.map((b) => {
                const done = isBooked(b.id, booked)
                return (
                  <motion.tr
                    key={b.id}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.3, ease }}
                    className="border-t border-line text-sm hover:bg-bg/60"
                  >
                    <th scope="row" className="px-4 py-3 font-normal">
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-bg font-mono text-[9px] font-medium text-ink-2"
                        >
                          {b.code}
                        </span>
                        <span className="flex flex-col">
                          <b className="text-[13.5px] font-semibold">{b.what}</b>
                          <span className="text-xs text-ink-3">{b.detail}</span>
                        </span>
                      </span>
                    </th>
                    <td className="px-4 py-3 text-[13.5px] text-ink-2">{b.when}</td>
                    <td className="px-4 py-3 text-[13.5px]">{paidByName(b.id, booked)}</td>
                    <td className="px-4 py-3 text-[13.5px] font-semibold">{formatMoney(b.amount, currency)}</td>
                    <td className="px-4 py-3">
                      {done ? (
                        <Tag tone="green">
                          <Check aria-hidden />
                          Booked
                        </Tag>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Tag tone="orange">To book</Tag>
                          <Button
                            variant="outline"
                            size="sm"
                            aria-label={`Book ${b.what}`}
                            onClick={() => {
                              book(b.id)
                              toast.success(`${b.what.split(',')[0]} booked`, {
                                description: 'Tickets saved to everyone’s phone.',
                              })
                            }}
                          >
                            Book now
                          </Button>
                        </span>
                      )}
                    </td>
                  </motion.tr>
                )
              })}
            </AnimatePresence>
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[13.5px] text-ink-3">
                  {filter === 'To book' ? 'Everything is booked. Nice.' : 'Nothing booked yet.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap justify-between gap-3 border-t border-line bg-bg px-[22px] py-3.5 text-[13.5px] text-ink-2">
        <span>
          Food and local transport are estimates: {formatMoney(FOOD_EST, currency)} for food at €
          {BUDGET.foodPerPersonPerDay} a day each, {formatMoney(LOCAL_EST, currency)} for metro, trams and buses.
        </span>
        <span className="text-xs text-ink-3">
          {currency === 'LKR' ? `Approx. rate €1 = Rs ${BUDGET.lkrRate}` : 'Prices in euros'}
        </span>
      </div>
    </section>
  )
}
