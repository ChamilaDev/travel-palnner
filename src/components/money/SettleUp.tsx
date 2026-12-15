import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Info } from 'lucide-react'
import { toast } from 'sonner'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { PEOPLE } from '@/data/trip'
import { DEBTS, FAIR_SHARE, PAID } from '@/lib/budget'
import { ease } from '@/lib/motion'
import { cn, formatMoney, type Currency } from '@/lib/utils'
import { useMoney } from '@/store/money'

const person = (id: string) => PEOPLE.find((p) => p.id === id) ?? PEOPLE[0]

/** Who owes whom for what has been paid so far. "Mark paid" turns a row green. */
export function SettleUp({ currency, className }: { currency: Currency; className?: string }) {
  const settled = useMoney((s) => s.settled)
  const settle = useMoney((s) => s.settle)
  const open = DEBTS.filter((d) => !settled.includes(d.from)).length

  return (
    <section aria-labelledby="settle-h" className={cn('flex flex-col gap-3.5 rounded-[18px] border border-line bg-surface px-6 py-[22px]', className)}>
      <div className="flex items-center justify-between">
        <h2 id="settle-h" className="text-h2">
          Settle up
        </h2>
        <Tag tone={open ? 'neutral' : 'green'}>{open ? `${open} open` : 'All square'}</Tag>
      </div>
      <p className="text-[13.5px] text-ink-2">
        Paid so far: <b className="text-ink">{formatMoney(PAID, currency)}</b>. Fair share is{' '}
        <b className="text-ink">{formatMoney(FAIR_SHARE, currency)}</b> each.
      </p>
      <ul className="flex flex-col gap-2.5">
        {DEBTS.map((d) => {
          const from = person(d.from)
          const to = person(d.to)
          const done = settled.includes(d.from)
          return (
            <li
              key={d.from}
              className={cn(
                'flex items-center gap-2.5 rounded-[14px] px-3 py-2.5 transition-colors duration-300',
                done ? 'bg-green-soft' : 'bg-bg',
              )}
            >
              <Avatar person={from} size={32} decorative />
              <ArrowRight className="hidden size-4 shrink-0 text-ink-3 sm:block" strokeWidth={1.6} aria-hidden />
              <Avatar person={to} size={32} decorative className="hidden sm:inline-grid" />
              <span className="flex min-w-0 grow flex-col">
                <span className="text-[13.5px]">
                  <b>{from.name}</b> owes {to.name}
                </span>
                <b>{formatMoney(d.amount, currency)}</b>
              </span>
              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <motion.span
                    key="done"
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <Tag tone="green" className="bg-surface">
                      <Check aria-hidden />
                      Settled
                    </Tag>
                  </motion.span>
                ) : (
                  <motion.span key="open" exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.12 } }}>
                    <Button
                      size="sm"
                      aria-label={`Mark ${from.name}’s ${formatMoney(d.amount, currency)} to ${to.name} as paid`}
                      onClick={() => {
                        settle(d.from)
                        toast.success(`${from.name} is all square`)
                      }}
                    >
                      Mark paid
                    </Button>
                  </motion.span>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
      <p className="mt-auto flex items-center gap-2 text-xs text-ink-3">
        <Info className="size-3.5 shrink-0" strokeWidth={1.6} aria-hidden />
        Postmark never moves money. Pay each other however you like.
      </p>
    </section>
  )
}
