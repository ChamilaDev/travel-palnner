import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Loader2, PenTool } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { ASK_PRESETS } from '@/data/trip'
import { ease } from '@/lib/motion'
import type { PlanStop } from '@/lib/plan-types'
import { requestChange } from '@/lib/planner-ai'
import { cn } from '@/lib/utils'
import { usePlan } from '@/store/plan'

interface AskBarProps {
  day: number
  stops: PlanStop[]
  className?: string
}

/**
 * Ask for a change in plain words. Sends the day's stops and the text to requestChange();
 * the result is one undoable change, described in the green line below.
 */
export function AskBar({ day, stops, className }: AskBarProps) {
  const commit = usePlan((s) => s.commit)
  const lastReply = usePlan((s) => s.lastReply)
  const [text, setText] = React.useState('')
  const [pending, setPending] = React.useState(false)
  // A request we couldn't do; shown until the next change replaces the reply.
  const [missed, setMissed] = React.useState<{ text: string; after: string | null } | null>(null)
  const miss = missed && missed.after === lastReply ? missed.text : null
  const ctrl = React.useRef<AbortController | null>(null)
  const inputId = React.useId()

  React.useEffect(() => () => ctrl.current?.abort(), [])

  const send = async (value: string) => {
    const request = value.trim()
    if (!request || pending) return
    ctrl.current?.abort()
    const c = new AbortController()
    ctrl.current = c
    setPending(true)
    setMissed(null)
    try {
      const res = await requestChange(stops, request, c.signal)
      if (res.ok) {
        commit(day, res.stops, request, res.reply)
        setText('')
      } else {
        setMissed({ text: res.reply, after: lastReply })
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return
      throw e
    } finally {
      if (ctrl.current === c) setPending(false)
    }
  }

  return (
    <div className={cn('rounded-[20px] border border-line bg-surface p-3.5 shadow-pop', className)}>
      <form
        className="flex items-center gap-2.5 pl-1.5"
        onSubmit={(e) => {
          e.preventDefault()
          void send(text)
        }}
      >
        <PenTool className="size-[18px] shrink-0 text-blue" strokeWidth={1.6} aria-hidden />
        <label htmlFor={inputId} className="sr-only">
          Ask for a change to day {day}
        </label>
        <input
          id={inputId}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setMissed(null)
          }}
          placeholder="Ask for a change: “start later”, “cheaper lunch”, “something for a rainy afternoon”"
          autoComplete="off"
          className="h-11 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink-4 focus-visible:outline-none"
        />
        <Button type="submit" variant="blue" size="sm" disabled={pending || !text.trim()} aria-busy={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
          {pending ? 'Drafting' : 'Change it'}
          {!pending && <ArrowRight aria-hidden />}
        </Button>
      </form>
      <div className="mt-2.5 flex flex-wrap gap-1.5 px-1.5" role="group" aria-label="Suggestions">
        {ASK_PRESETS.map((p) => (
          <Chip key={p.effect} className="h-[30px] text-[13px]" disabled={pending} onClick={() => void send(p.label)}>
            {p.label}
          </Chip>
        ))}
      </div>
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {miss ? (
            <motion.p
              key="miss"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="mt-3 rounded-xl bg-sunken px-3 py-2.5 text-[13.5px] text-ink-2"
            >
              {miss}
            </motion.p>
          ) : lastReply ? (
            <motion.p
              key={lastReply}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="mt-3 flex items-start gap-2.5 rounded-xl bg-green-soft px-3 py-2.5 text-[13.5px] text-green"
            >
              <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>{lastReply}</span>
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
