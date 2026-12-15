import { useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Download, TrendingDown } from 'lucide-react'
import { toast } from 'sonner'
import { AppNav } from '@/components/layout/AppNav'
import { BookingsTable } from '@/components/money/BookingsTable'
import { BudgetBar, CategoryLegend } from '@/components/money/BudgetBar'
import { SettleUp } from '@/components/money/SettleUp'
import { Button } from '@/components/ui/button'
import { Kicker } from '@/components/ui/kicker'
import { Segmented } from '@/components/ui/segmented'
import { BOOKINGS, PEOPLE, TRIP } from '@/data/trip'
import { CAP_EACH, EACH, TOTAL, UNDER_EACH } from '@/lib/budget'
import { rise } from '@/lib/motion'
import { formatMoney, type Currency } from '@/lib/utils'
import { isBooked, useMoney } from '@/store/money'
import NotFound from '@/pages/NotFound'

const CURRENCIES = [
  { value: 'EUR', label: '€ Euro' },
  { value: 'LKR', label: 'Rs Rupee' },
] as const

function exportCsv(booked: string[]) {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
  const name = (id?: string) => PEOPLE.find((p) => p.id === id)?.name ?? ''
  const rows = [
    ['Code', 'What', 'Detail', 'When', 'Paid by', 'Cost (EUR)', 'Status'],
    ...BOOKINGS.map((b) => {
      const done = isBooked(b.id, booked)
      return [b.code, b.what, b.detail, b.when, b.paidBy ? name(b.paidBy) : done ? 'Nadia' : '', b.amount, done ? 'Booked' : 'To book']
    }),
  ]
  const blob = new Blob([rows.map((r) => r.map(esc).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${TRIP.id}-bookings.csv`
  a.click()
  URL.revokeObjectURL(url)
  toast.success('Bookings exported', { description: `${a.download} is in your downloads.` })
}

export default function Budget() {
  const { id } = useParams()
  const currency = useMoney((s) => s.currency)
  const setCurrency = useMoney((s) => s.setCurrency)
  const booked = useMoney((s) => s.booked)

  if (id !== TRIP.id) return <NotFound />

  const approx = currency === 'LKR'

  return (
    <div className="flex min-h-svh flex-col">
      <AppNav />
      <main className="mx-auto flex w-full max-w-[1320px] flex-col gap-6 px-5 pt-8 pb-16 md:px-10 md:pt-10">
        <motion.header
          variants={rise}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-end justify-between gap-5"
        >
          <div className="flex flex-col gap-2">
            <Kicker>Budget &amp; bookings</Kicker>
            <h1 className="text-d2">What it all costs</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Segmented<Currency>
              aria-label="Currency"
              options={CURRENCIES}
              value={currency}
              onValueChange={setCurrency}
            />
            <Button variant="outline" onClick={() => exportCsv(booked)}>
              <Download aria-hidden />
              Export
            </Button>
          </div>
        </motion.header>

        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <motion.section
            aria-labelledby="total-h"
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.08}
            className="flex flex-col gap-6 rounded-[18px] border border-line bg-surface px-6 py-6 md:px-7"
          >
            <h2 id="total-h" className="sr-only">
              Trip total
            </h2>
            <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
              <div className="flex flex-col gap-1">
                <span className="text-[13.5px] text-ink-3">Trip total, {TRIP.people} people</span>
                <span className="font-serif text-[44px] leading-none tracking-[-0.02em] md:text-[64px]">
                  {approx && <span className="sr-only">approximately </span>}
                  {formatMoney(TOTAL, currency)}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[13.5px] text-ink-3">Each</span>
                <span className="font-serif text-[30px] leading-none tracking-[-0.01em] md:text-[38px]">
                  {formatMoney(EACH, currency)}
                </span>
              </div>
              {approx && <span className="pb-1 font-mono text-[11.5px] tracking-[0.08em] text-ink-3 uppercase">approx.</span>}
            </div>
            <p className="flex items-center gap-2 text-sm font-semibold text-green">
              <TrendingDown className="size-4" strokeWidth={1.6} aria-hidden />
              {formatMoney(UNDER_EACH, currency)} under your {formatMoney(CAP_EACH, currency)} budget, each
            </p>
            <BudgetBar currency={currency} />
            <CategoryLegend currency={currency} />
          </motion.section>

          <motion.div variants={rise} initial="hidden" animate="show" custom={0.16} className="flex">
            <SettleUp currency={currency} className="w-full" />
          </motion.div>
        </div>

        <motion.div variants={rise} initial="hidden" animate="show" custom={0.24}>
          <BookingsTable currency={currency} />
        </motion.div>
      </main>
    </div>
  )
}
