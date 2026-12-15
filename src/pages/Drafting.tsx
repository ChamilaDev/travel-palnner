import * as React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Check, Pencil, RotateCcw } from 'lucide-react'
import { AppNav } from '@/components/layout/AppNav'
import { DraftSheet } from '@/components/plan/DraftSheet'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { Kicker } from '@/components/ui/kicker'
import { BUDGET, DAYS, TRIP } from '@/data/trip'
import { rise } from '@/lib/motion'
import { cn, formatEUR } from '@/lib/utils'
import { briefWords, DRAFT_QUESTIONS, useBrief } from '@/store/brief'

const DAY_MS = 1100
const EACH = Math.round(BUDGET.total / TRIP.people)
const STOP_COUNT = DAYS.reduce((n, d) => n + d.stops.length, 0)
const MAX_WALK = Math.max(...DAYS.map((d) => parseFloat(d.walking)))

/** What the draft has checked, and the step at which each is done. */
const CHECKS = [
  { label: 'Opening hours', value: '23 places', at: 1 },
  { label: 'Train and metro times', value: '3 legs', at: 2 },
  { label: 'Walking per day', value: `max ${MAX_WALK} km`, at: 4 },
  { label: 'Cost each', value: `${formatEUR(EACH)} of €1,600`, at: 6 },
]

/** Counts finished days from 0 to 6, one every 1.1 s. Call redraft() to start over. */
function useDraftProgress() {
  const [run, setRun] = React.useState(0)
  const [step, setStep] = React.useState(0)
  const ready = step >= DAYS.length
  React.useEffect(() => {
    if (ready) return
    const t = window.setTimeout(() => setStep((s) => s + 1), DAY_MS)
    return () => window.clearTimeout(t)
  }, [step, ready, run])
  const redraft = () => {
    setStep(0)
    setRun((r) => r + 1)
  }
  return { step, ready, redraft }
}

/** A word from the brief, in blue italic. */
function Hi({ children }: { children: string }) {
  return <em className="text-blue">{children}</em>
}

function BriefCard() {
  const index = useBrief((s) => s.index)
  const w = briefWords(index)
  return (
    <div className="rounded-[18px] border border-line bg-surface px-[22px] py-5">
      <Kicker>Your brief</Kicker>
      <p className="mt-2.5 font-serif text-[23px] leading-[1.4]">
        {w.days} days in <Hi>{w.where}</Hi> with {w.who}, at a <Hi>{w.pace}</Hi> pace. We love <Hi>{w.love}</Hi>, about{' '}
        <Hi>{w.budget}</Hi> each.
      </p>
      <Button asChild variant="ghost" size="sm" className="mt-2.5 -ml-2.5">
        <Link to="/#plan">
          <Pencil aria-hidden />
          Edit the brief
        </Link>
      </Button>
    </div>
  )
}

function QuickQuestions() {
  const answers = useBrief((s) => s.answers)
  const answer = useBrief((s) => s.answer)
  const answered = Object.keys(answers).length
  return (
    <div className="rounded-[18px] border border-line bg-surface px-[22px] py-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-h3">Three quick questions</h2>
        <span className="text-xs text-ink-3" aria-live="polite">
          {answered} of {DRAFT_QUESTIONS.length}
        </span>
      </div>
      <p className="mt-1 text-xs text-ink-3">Answer while I draft. Skip any, I’ll pick sensibly.</p>
      <div className="mt-4 flex flex-col gap-[18px]">
        {DRAFT_QUESTIONS.map((q, qi) => (
          <div key={q.q} className="flex flex-col gap-2">
            <span id={`q-${qi}`} className="text-[13.5px] font-semibold">
              {q.q}
            </span>
            <div role="group" aria-labelledby={`q-${qi}`} className="flex flex-wrap gap-1.5">
              {q.options.map((o, oi) => (
                <Chip key={o} selected={answers[qi] === oi} onClick={() => answer(qi, oi)} className="h-8 text-[13px]">
                  {o}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Checklist({ step }: { step: number }) {
  return (
    <div className="rounded-[18px] border border-line bg-surface px-[22px] py-[18px]">
      <h2 className="text-h3">Checked so far</h2>
      <ul className="mt-3 flex flex-col gap-2.5">
        {CHECKS.map((c) => {
          const ok = step >= c.at
          return (
            <li
              key={c.label}
              className={cn('flex items-center gap-2.5 text-[13.5px] transition-opacity duration-400', !ok && 'opacity-45')}
            >
              <span
                className={cn(
                  'grid size-5 shrink-0 place-items-center rounded-full text-white transition-colors duration-400',
                  ok ? 'bg-green' : 'bg-line-2',
                )}
              >
                <Check className="size-3" strokeWidth={2.4} aria-hidden />
              </span>
              <span className="grow">
                {c.label}
                <span className="sr-only">{ok ? ', checked' : ', checking'}</span>
              </span>
              <b className="text-xs">{ok ? c.value : '…'}</b>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function StatusBar({ step, ready, onRedraft }: { step: number; ready: boolean; onRedraft: () => void }) {
  return (
    <div className="mt-[18px] flex flex-wrap items-center justify-between gap-3 rounded-[28px] bg-ink px-[18px] py-3.5 text-white sm:rounded-full">
      <span className="flex items-center gap-2.5 text-[13.5px]" role="status" aria-live="polite">
        {ready ? (
          <Check className="size-4 text-green-soft" strokeWidth={2} aria-hidden />
        ) : (
          <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        )}
        {ready
          ? `Draft ready · ${DAYS.length} days, ${STOP_COUNT} stops, ${formatEUR(EACH)} each`
          : `Drafting day ${Math.min(DAYS.length, step + 1)} of ${DAYS.length}…`}
      </span>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onRedraft}
          className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10"
        >
          <RotateCcw aria-hidden />
          Redraft
        </Button>
        <Button asChild variant="blue" size="sm">
          <Link to={`/trip/${TRIP.id}`}>
            Open the plan
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default function Drafting() {
  const { step, ready, redraft } = useDraftProgress()
  return (
    <div className="min-h-svh">
      <AppNav />
      <main className="mx-auto grid max-w-[1440px] items-start gap-8 px-5 pt-[30px] pb-[60px] md:px-10 lg:grid-cols-[380px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-4" aria-label="Brief and questions">
          <motion.div variants={rise} initial="hidden" animate="show" custom={0}>
            <BriefCard />
          </motion.div>
          <motion.div variants={rise} initial="hidden" animate="show" custom={0.08}>
            <QuickQuestions />
          </motion.div>
          <motion.div variants={rise} initial="hidden" animate="show" custom={0.16}>
            <Checklist step={step} />
          </motion.div>
        </aside>
        <motion.section variants={rise} initial="hidden" animate="show" custom={0.08} aria-label="First draft">
          <DraftSheet step={step} />
          <StatusBar step={step} ready={ready} onRedraft={redraft} />
        </motion.section>
      </main>
    </div>
  )
}
