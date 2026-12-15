import type { ReactNode } from 'react'
import { Footprints, PenTool } from 'lucide-react'
import { Reveal } from '@/components/layout/Reveal'
import { Avatar } from '@/components/ui/avatar'
import { chipClasses } from '@/components/ui/chip'
import { Tag } from '@/components/ui/tag'
import { PEOPLE } from '@/data/trip'
import { cn } from '@/lib/utils'

const mei = PEOPLE.find((p) => p.id === 'mei')!

/** A chip drawn for illustration (not interactive). */
function FakeChip({ on, children }: { on?: boolean; children: string }) {
  return (
    <span className={cn(chipClasses, 'pointer-events-none h-[30px] text-[13px]', on && 'border-ink bg-ink text-white')}>
      {children}
    </span>
  )
}

function Card({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-3.5 rounded-[18px] border border-line bg-surface p-[22px]">
      <span className="mono-label text-orange">{step}</span>
      <h3 className="text-h2">{title}</h3>
      {/* Vignette: a glimpse of the UI, decorative */}
      <div aria-hidden className="rounded-[14px] bg-bg">
        {children}
      </div>
    </li>
  )
}

export function HowItWorks() {
  return (
    <Reveal id="how" aria-labelledby="how-h" className="mx-auto max-w-[1320px] scroll-mt-6 px-5 pt-[88px] md:px-10">
      <div className="mb-[30px] flex flex-wrap items-end justify-between gap-5">
        <h2 id="how-h" className="max-w-[640px] text-d2">
          From one sentence to a trip you’d actually take.
        </h2>
        <p className="max-w-[380px] text-ink-2">
          Postmark checks opening hours, train times and walking distances, so the draft works on the ground. Then you
          shape it together.
        </p>
      </div>
      <ol className="grid gap-[18px] lg:grid-cols-3">
        <Card step="01 · Tell it" title="Say what you like, not where to go">
          <div className="flex flex-col gap-2 p-3.5">
            <div className="flex flex-wrap gap-1.5">
              <FakeChip on>Food</FakeChip>
              <FakeChip on>Viewpoints</FakeChip>
              <FakeChip>Museums</FakeChip>
              <FakeChip on>Wine</FakeChip>
            </div>
            <span className="font-serif text-base text-ink-2 italic">“One of us is vegetarian. No alarms before 8.”</span>
          </div>
        </Card>
        <Card step="02 · Get a draft" title="Days that fit together">
          <div className="flex flex-col px-3.5 py-1.5 text-[13.5px]">
            <div className="flex items-center gap-2.5 border-b border-dashed border-line-2 py-2">
              <span className="w-11 font-mono text-xs text-ink-3">08:40</span>
              Train to Sintra
              <span className="ml-auto text-xs text-ink-3">€2.40</span>
            </div>
            <div className="flex items-center gap-1.5 py-1 pl-[54px] text-xs text-ink-3">
              <Footprints className="size-3" strokeWidth={1.6} />
              Bus 434, 20 min
            </div>
            <div className="flex items-center gap-2.5 py-2">
              <span className="w-11 font-mono text-xs text-ink-3">10:00</span>
              Pena Palace
              <Tag tone="green" className="ml-auto">
                Booked
              </Tag>
            </div>
          </div>
        </Card>
        <Card step="03 · Shape it" title="Drag, vote, or just ask">
          <div className="flex flex-col gap-2 p-3.5">
            <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-[13.5px] text-ink-2">
              <PenTool className="size-3.5 text-ink" strokeWidth={1.6} />
              Make day 3 slower
            </div>
            <div className="flex items-center gap-2 text-xs text-ink-2">
              <Avatar person={mei} size={24} decorative className="text-[9px]" />
              Mei voted for the Douro day
            </div>
          </div>
        </Card>
      </ol>
    </Reveal>
  )
}
