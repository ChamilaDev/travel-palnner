import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Tag } from '@/components/ui/tag'
import { BOOKINGS, PEOPLE } from '@/data/trip'
import { ease } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { ME, useGroup, type Poll } from '@/store/group'

const person = (id: string) => PEOPLE.find((p) => p.id === id) ?? PEOPLE[0]
const GROUP = PEOPLE.length

/** The line under a decided or fully-voted poll, or null while votes are still coming in. */
function resultLine(poll: Poll): string | null {
  const counts = poll.options.map((o) => o.voters.length)
  const total = counts.reduce((a, b) => a + b, 0)
  if (poll.open && total < GROUP) return null
  const top = Math.max(...counts)
  const leaders = poll.options.filter((o) => o.voters.length === top)
  const score = [...counts].sort((a, b) => b - a).slice(0, 2).join('–')
  if (leaders.length > 1) return `Tied ${score} · ${person(poll.askedBy).name} makes the call`
  const win = leaders[0]
  if (!poll.open) {
    const short = win.label.split(',')[0]
    const booking = BOOKINGS.find((b) => b.what.startsWith(short) && b.booked && b.paidBy)
    return `${short} won ${score}${booking ? ` · booked by ${person(booking.paidBy as string).name}` : ''}`
  }
  return `${win.label.split(',')[0]} wins · added to the plan`
}

export function PollCard({ poll }: { poll: Poll }) {
  const vote = useGroup((s) => s.vote)
  const asker = person(poll.askedBy)
  const voted = new Set(poll.options.flatMap((o) => o.voters)).size
  const top = Math.max(...poll.options.map((o) => o.voters.length))
  const result = resultLine(poll)
  const qId = `poll-${poll.id}-q`

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
      aria-labelledby={qId}
      className="flex flex-col gap-4 rounded-[18px] border border-line bg-surface px-6 py-[22px]"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <Tag tone={poll.open ? 'orange' : 'green'}>{poll.open ? 'Open vote' : 'Decided'}</Tag>
        <span className="text-[13px] text-ink-3">
          Asked by {asker.id === ME ? 'you' : asker.name} · {poll.when}
        </span>
        <span className="ml-auto text-[13px] text-ink-3">
          {voted} of {GROUP} voted
        </span>
      </div>
      <h3 id={qId} className="font-serif text-[22px] leading-[1.15] tracking-[-0.01em] md:text-[26px]">
        {poll.question}
      </h3>
      <ul className="flex flex-col gap-2" aria-label="Options">
        {poll.options.map((o, i) => {
          const n = o.voters.length
          const mine = o.voters.includes(ME)
          const leading = n > 0 && n === top
          return (
            <li key={o.label}>
              <button
                type="button"
                disabled={!poll.open}
                aria-pressed={poll.open ? mine : undefined}
                aria-label={`${o.label}${o.meta ? `, ${o.meta}` : ''}. ${n} ${n === 1 ? 'vote' : 'votes'}${mine ? ', your vote' : ''}`}
                onClick={() => vote(poll.id, i)}
                className={cn(
                  'relative flex w-full items-center gap-3 overflow-hidden rounded-[14px] border-[1.5px] bg-bg px-4 py-3 text-left transition-colors duration-200',
                  mine ? 'border-blue' : 'border-transparent',
                  poll.open ? 'cursor-pointer hover:border-line-2' : 'cursor-default',
                  mine && 'hover:border-blue',
                )}
              >
                <motion.span
                  aria-hidden
                  className={cn('absolute inset-0 origin-left transition-colors', leading ? 'bg-blue-soft' : 'bg-sunken')}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: n / GROUP }}
                  transition={{ duration: 0.6, ease }}
                />
                <span className="relative flex min-w-0 grow flex-col">
                  <b className="text-[15px] font-semibold">{o.label}</b>
                  {o.meta && <span className="text-[12.5px] text-ink-3">{o.meta}</span>}
                </span>
                <span aria-hidden className="relative flex items-center">
                  {o.voters.map((v, k) => (
                    <Avatar key={v} person={person(v)} size={24} decorative className={k > 0 ? '-ml-1.5' : undefined} />
                  ))}
                </span>
                <span aria-hidden className="relative w-4 text-right text-sm font-bold">
                  {n}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="min-h-0 text-[13.5px] font-semibold text-green empty:hidden">
        {result && (
          <span className="flex items-center gap-1.5">
            <Check className="size-4" strokeWidth={1.8} aria-hidden />
            {result}
          </span>
        )}
      </p>
      {poll.open && !result && (
        <p className="text-xs text-ink-3">
          {poll.options.some((o) => o.voters.includes(ME))
            ? 'Tap your choice again to take your vote back.'
            : 'You haven’t voted yet.'}
        </p>
      )}
    </motion.article>
  )
}
