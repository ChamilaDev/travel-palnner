import * as React from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tag } from '@/components/ui/tag'
import { PEOPLE, TRIP } from '@/data/trip'
import { cn } from '@/lib/utils'

const DETAIL: Record<string, { role: string; status: string; maybe?: boolean }> = {
  nadia: { role: 'Organiser · booked the flights', status: 'Going' },
  isuru: { role: 'You · can edit', status: 'Going' },
  mei: { role: 'Can edit', status: 'Going' },
  tom: { role: 'Can comment', status: 'Maybe day 6', maybe: true },
}

/** "Who's coming" with roles and the invite link. */
export function PeopleList({ className }: { className?: string }) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    const url = `https://${TRIP.inviteLink}`
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Invite link copied', { description: 'Anyone with it can join the trip.' })
    } catch {
      toast('Copy the link from the box', { description: url })
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section aria-labelledby="people-h" className={cn('flex flex-col gap-4 rounded-[18px] border border-line bg-surface px-6 py-[22px]', className)}>
      <h2 id="people-h" className="text-h2">
        Who’s coming
      </h2>
      <ul className="flex flex-col gap-3">
        {PEOPLE.map((p) => {
          const d = DETAIL[p.id] ?? { role: p.role, status: 'Going' }
          return (
            <li key={p.id} className="flex items-center gap-3">
              <Avatar person={p} size={36} decorative />
              <span className="flex min-w-0 grow flex-col">
                <b className="text-[14.5px] font-semibold">{p.name}</b>
                <span className="text-xs text-ink-3">{d.role}</span>
              </span>
              <Tag tone={d.maybe ? 'orange' : 'green'}>{d.status}</Tag>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-col gap-2 border-t border-line pt-4">
        <label htmlFor="invite" className="text-[13px] font-semibold">
          Invite link
        </label>
        <div className="flex gap-2">
          <Input id="invite" readOnly value={TRIP.inviteLink} onFocus={(e) => e.currentTarget.select()} className="font-mono text-xs" />
          <Button variant="outline" onClick={copy} className="w-[92px] shrink-0">
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </div>
    </section>
  )
}
