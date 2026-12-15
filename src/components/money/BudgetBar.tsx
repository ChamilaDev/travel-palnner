import { motion } from 'motion/react'
import { BUDGET } from '@/data/trip'
import { CAP, TOTAL } from '@/lib/budget'
import { ease } from '@/lib/motion'
import { cn, formatMoney, type Currency } from '@/lib/utils'

/** Stacked bar of the categories against the group budget; the hatched end is what's left. */
export function BudgetBar({ currency, className }: { currency: Currency; className?: string }) {
  const label = `Spending by category against the ${formatMoney(CAP, currency)} budget: ${BUDGET.categories
    .map((c) => `${c.name} ${formatMoney(c.amount, currency)}`)
    .join(', ')}, ${formatMoney(CAP - TOTAL, currency)} left.`
  return (
    <div role="img" aria-label={label} className={cn('flex h-[18px] gap-0.5 overflow-hidden rounded-[9px]', className)}>
      {BUDGET.categories.map((c, i) => (
        <motion.span
          key={c.name}
          title={c.name}
          className="h-full origin-left"
          style={{ width: `${(c.amount / CAP) * 100}%`, background: c.color }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 + i * 0.08 }}
        />
      ))}
      <span
        title="Left in the budget"
        className="h-full flex-1 bg-[repeating-linear-gradient(135deg,var(--sunken)_0_4px,var(--hover)_4px_8px)]"
      />
    </div>
  )
}

/** Category swatches with amounts and share of the total. */
export function CategoryLegend({ currency, className }: { currency: Currency; className?: string }) {
  return (
    <ul className={cn('grid gap-x-5 gap-y-3 sm:grid-cols-2 xl:grid-cols-3', className)}>
      {BUDGET.categories.map((c) => (
        <li key={c.name} className="flex items-center gap-2.5">
          <span aria-hidden className="size-3 shrink-0 rounded-[3px]" style={{ background: c.color }} />
          <span className="flex grow flex-col">
            <span className="text-[13.5px]">{c.name}</span>
            <b className="font-semibold">{formatMoney(c.amount, currency)}</b>
          </span>
          <span className="text-xs text-ink-3">{Math.round((c.amount / TOTAL) * 100)}%</span>
        </li>
      ))}
    </ul>
  )
}
