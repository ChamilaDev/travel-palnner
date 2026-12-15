import { Link } from 'react-router-dom'
import { ArrowLeftRight, Ticket, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PhotoFrame } from '@/components/ui/photo-frame'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { Tag } from '@/components/ui/tag'
import { ALTERNATIVES, KIND_LABEL, TRIP, type StopKind } from '@/data/trip'
import { KIND_TONE } from '@/lib/kinds'
import type { PlanStop } from '@/lib/plan-types'
import { formatEUR } from '@/lib/utils'
import { usePlan } from '@/store/plan'

/** A few practical notes per kind of stop. */
const GOOD_TO_KNOW: Record<StopKind, string[]> = {
  see: ['Last entry an hour before closing.', 'Busiest from 11:00 to 15:00; arrive early.', 'Steep paths, wear proper shoes.'],
  tour: ['Be there 15 minutes before it starts.', 'Bring the booking reference on your phone.'],
  view: ['Best light in the last hour before sunset.', 'Bring a layer, it gets windy up there.'],
  walk: ['Cobbles are slippery after rain.', 'Water fountains are rare; carry a bottle.'],
  food: ['Tables for four fill up after 13:00.', 'Ask for the prato do dia, it’s the best value.'],
  train: ['Tap in with a Navegante or contactless card.', 'Trains leave on time; be on the platform early.'],
  stay: ['Check-in from 13:00; bags can be left earlier.', 'Keys are in a lockbox, the code is in Tickets.'],
  fly: ['Check-in closes an hour before departure.', 'Boarding passes are saved offline in Tickets.'],
}

/** Kinds that can be swapped for one of the ALTERNATIVES. */
const SWAPPABLE = new Set<StopKind>(['see', 'view', 'walk', 'tour'])

interface StopDrawerProps {
  day: number
  stop: PlanStop | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Details of one stop, sliding in from the right, with similar places to swap it for. */
export function StopDrawer({ day, stop, open, onOpenChange }: StopDrawerProps) {
  const swapStop = usePlan((s) => s.swapStop)
  const alts = stop && SWAPPABLE.has(stop.kind) ? ALTERNATIVES.filter((a) => a.name !== stop.name) : []

  return (
    <Sheet open={open && !!stop} onOpenChange={onOpenChange}>
      <SheetContent side="right" showCloseButton={false} className="w-full gap-0 border-line bg-surface p-0 sm:max-w-[460px]">
        {stop && (
          <>
            <PhotoFrame src={stop.image} alt="" className="h-[240px] shrink-0" sizes="460px" priority>
              <SheetClose asChild>
                <Button variant="ghost" size="icon" aria-label="Close" className="absolute top-3.5 right-3.5 bg-surface hover:bg-surface/85">
                  <X aria-hidden />
                </Button>
              </SheetClose>
            </PhotoFrame>
            <div className="flex flex-col gap-4 overflow-y-auto px-6 py-[22px]">
              <div className="flex flex-col items-start gap-1.5">
                <Tag tone={KIND_TONE[stop.kind]}>{KIND_LABEL[stop.kind]}</Tag>
                <SheetTitle className="text-h1 font-normal text-ink">{stop.name}</SheetTitle>
                <SheetDescription className="text-[15px] text-ink-2">{stop.note}</SheetDescription>
              </div>

              <dl className="grid grid-cols-3 gap-2">
                {[
                  { k: 'Arrive', v: stop.time },
                  { k: 'Group cost', v: stop.groupCost ? formatEUR(stop.groupCost) : 'Free' },
                  { k: 'Then', v: stop.legToNext ?? 'Last stop' },
                ].map(({ k, v }) => (
                  <div key={k} className="flex flex-col rounded-xl bg-bg p-3">
                    <dt className="text-xs text-ink-3">{k}</dt>
                    <dd className="text-[14px] font-bold">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-2">
                <h3 className="text-[13.5px] font-bold">Good to know</h3>
                <ul className="list-disc pl-[18px] text-sm leading-relaxed text-ink-2">
                  {GOOD_TO_KNOW[stop.kind].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              {alts.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h3 className="text-[13.5px] font-bold">Swap for something similar</h3>
                  {alts.map((a) => (
                    <button
                      key={a.name}
                      type="button"
                      onClick={() => {
                        swapStop(day, stop.id, { name: a.name, note: a.meta, groupCost: a.groupCost, image: a.image, kind: 'see' })
                        onOpenChange(false)
                      }}
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2.5 text-left transition-colors hover:border-ink"
                    >
                      <PhotoFrame src={a.image} alt="" className="size-12 shrink-0 rounded-[10px]" sizes="48px" />
                      <span className="flex min-w-0 grow flex-col">
                        <b className="text-[13.5px]">{a.name}</b>
                        <span className="text-xs text-ink-3">{a.meta}</span>
                      </span>
                      <ArrowLeftRight className="size-4 shrink-0 text-ink-3" strokeWidth={1.6} aria-hidden />
                      <span className="sr-only">Swap {stop.name} for {a.name}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-1 flex gap-2">
                <Button asChild className="grow">
                  <Link to={`/trip/${TRIP.id}/budget`}>
                    <Ticket aria-hidden />
                    Book tickets
                  </Link>
                </Button>
                <SheetClose asChild>
                  <Button variant="outline">Done</Button>
                </SheetClose>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
