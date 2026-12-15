import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CloudSun, PenTool } from 'lucide-react'
import { Reveal } from '@/components/layout/Reveal'
import { DayMap } from '@/components/plan/DayMap'
import { KindIcon } from '@/components/plan/KindIcon'
import { Chip } from '@/components/ui/chip'
import { Kicker } from '@/components/ui/kicker'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tag } from '@/components/ui/tag'
import { ASK_PRESETS, DAYS, KIND_LABEL, TRIP } from '@/data/trip'
import { KIND_TONE } from '@/lib/kinds'
import { ease } from '@/lib/motion'
import type { AskEffect, PlanStop } from '@/lib/plan-types'
import { requestChange } from '@/lib/planner-ai'
import { cn } from '@/lib/utils'

interface Asked {
  effect: AskEffect
  stops: PlanStop[]
  /** Short note for the green tag */
  note: string
  /** Full sentence for screen readers */
  reply: string
}

/** A short version of the reply, for the tag (the full reply is announced). */
function shortNote(effect: AskEffect, stops: PlanStop[]) {
  if (effect === 'drop-one-stop') {
    const longer = stops.find((s) => s.tag === 'Longer here')
    return longer ? `Dropped one stop, longer at ${longer.name.split(' ').slice(0, 3).join(' ')}` : 'Dropped one stop'
  }
  if (effect === 'vegetarian-lunch') {
    const veg = stops.find((s) => s.tag === 'Vegetarian')
    const meal = veg?.name.includes('dinner') ? 'Dinner' : 'Lunch'
    return `${meal} swapped: veggie tasca`
  }
  return 'Backup added: tile museum'
}

function StopList({ stops }: { stops: PlanStop[] }) {
  return (
    <ol className="flex flex-col">
      <AnimatePresence initial={true}>
        {stops.map((s, i) => {
          const last = i === stops.length - 1
          return (
            <motion.li
              key={s.id}
              layout="position"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease, delay: i * 0.07 } }}
              exit={{ opacity: 0, x: -16, transition: { duration: 0.25 } }}
              transition={{ layout: { duration: 0.4, ease } }}
            >
              <div
                className={cn(
                  '-mx-2.5 flex items-center gap-3.5 rounded-xl px-2.5 py-2.5 transition-colors duration-500',
                  s.tag && 'bg-green-soft',
                )}
              >
                <span className="w-12 shrink-0 font-mono text-xs text-ink-3">{s.time}</span>
                <KindIcon kind={s.kind} className={cn(s.tag && 'bg-surface')} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <b className="text-[13.5px] font-semibold">{s.name}</b>
                  <span className="text-xs text-ink-3">{s.note}</span>
                </span>
                {s.tag ? (
                  <Tag tone="green" className="bg-surface">
                    {s.tag}
                  </Tag>
                ) : (
                  <Tag tone={KIND_TONE[s.kind]} className="hidden sm:inline-flex">
                    {KIND_LABEL[s.kind]}
                  </Tag>
                )}
              </div>
              {s.legToNext && !last && (
                <div className="ml-[79px] flex h-[22px] items-center border-l-[1.5px] border-dashed border-line-2 pl-3 text-xs text-ink-3">
                  {s.legToNext}
                </div>
              )}
            </motion.li>
          )
        })}
      </AnimatePresence>
    </ol>
  )
}

/** A real draft: Day 1–6 tabs, the day's stops and map, and three "Try asking" chips. */
export function LiveSample() {
  const [day, setDay] = React.useState(3)
  const [asked, setAsked] = React.useState<Asked | null>(null)
  const [pending, setPending] = React.useState<AskEffect | null>(null)
  const [miss, setMiss] = React.useState<string | null>(null)
  const ctrl = React.useRef<AbortController | null>(null)

  React.useEffect(() => () => ctrl.current?.abort(), [])

  const current = DAYS.find((d) => d.n === day) ?? DAYS[0]
  const stops: PlanStop[] = asked?.stops ?? current.stops

  const clear = () => {
    ctrl.current?.abort()
    setPending(null)
    setAsked(null)
    setMiss(null)
  }

  const selectDay = (value: string) => {
    clear()
    setDay(Number(value))
  }

  const ask = async (preset: (typeof ASK_PRESETS)[number]) => {
    // Tapping the active chip again puts the day back.
    if (asked?.effect === preset.effect) return clear()
    ctrl.current?.abort()
    const c = new AbortController()
    ctrl.current = c
    setPending(preset.effect)
    setMiss(null)
    try {
      // Each chip changes the original day, one change at a time.
      const res = await requestChange(current.stops, preset.label, c.signal)
      if (res.ok && res.effect) {
        setAsked({ effect: res.effect, stops: res.stops, note: shortNote(res.effect, res.stops), reply: res.reply })
      } else {
        setAsked(null)
        setMiss(res.reply)
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return
      throw e
    } finally {
      if (ctrl.current === c) setPending(null)
    }
  }

  return (
    <Reveal aria-labelledby="sample-h" className="mx-auto max-w-[1320px] px-5 pt-[88px] md:px-10">
      <Tabs value={String(day)} onValueChange={selectDay} className="gap-0 overflow-hidden rounded-[26px] border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-line px-5 py-[22px] sm:px-[26px]">
          <div className="flex flex-col">
            <Kicker>A real draft · {DAYS.length} days</Kicker>
            <h2 id="sample-h" className="font-serif text-[34px] leading-tight">
              {TRIP.name}
            </h2>
          </div>
          <TabsList aria-label="Days" className="w-full sm:w-auto">
            {DAYS.map((d) => (
              <TabsTrigger key={d.n} value={String(d.n)} aria-label={`Day ${d.n}, ${d.city}`} className="flex-1 px-2 sm:flex-none sm:px-3.5">
                Day {d.n}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value={String(day)} className="mt-0 grid lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="flex flex-col px-5 py-[22px] sm:px-[26px]">
            <div className="mb-3.5 flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col">
                <span className="mono-label text-ink-3">
                  {current.date} · {current.city}
                </span>
                <h3 className="text-h2">{current.title}</h3>
              </div>
              <span className="flex items-center gap-1.5 text-[13.5px] text-ink-2">
                <CloudSun className="size-4" strokeWidth={1.6} aria-hidden />
                {current.weather} · {current.walking} on foot
              </span>
            </div>
            {/* key: the list deals in again when the day changes */}
            <StopList key={day} stops={stops} />
          </div>
          <DayMap
            key={day}
            stops={stops}
            label={`Map of day ${day} in ${current.city}`}
            className="aspect-square border-t border-line sm:aspect-[4/3] lg:aspect-auto lg:min-h-[380px] lg:border-t-0 lg:border-l"
          />
        </TabsContent>

        <div className="flex flex-wrap items-center gap-2 border-t border-line bg-bg px-5 py-4 sm:px-[26px]">
          <span id="try-asking" className="mr-1 flex items-center gap-1.5 text-[13.5px] text-ink-2">
            <PenTool className="size-4" strokeWidth={1.6} aria-hidden />
            Try asking:
          </span>
          <div role="group" aria-labelledby="try-asking" className="flex flex-wrap gap-2">
            {ASK_PRESETS.map((p) => (
              <Chip key={p.effect} selected={asked?.effect === p.effect} onClick={() => void ask(p)}>
                {p.label}
              </Chip>
            ))}
          </div>
          <span className="grow" />
          <div aria-live="polite" className="min-h-[22px]">
            <AnimatePresence mode="wait">
              {pending ? (
                <motion.span key="pending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Tag>
                    <PenTool className="animate-pulse" aria-hidden />
                    Drafting…
                  </Tag>
                </motion.span>
              ) : asked ? (
                <motion.span
                  key={asked.effect}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <Tag tone="green" className="h-auto min-h-[22px] py-0.5 whitespace-normal">
                    <Check aria-hidden />
                    {asked.note}
                  </Tag>
                  <span className="sr-only">{asked.reply}</span>
                </motion.span>
              ) : miss ? (
                <motion.span key="miss" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Tag className="h-auto min-h-[22px] py-0.5 whitespace-normal">{miss}</Tag>
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </Tabs>
    </Reveal>
  )
}
