import { Avatar } from '@/components/ui/avatar'
import { ACTIVITY, PEOPLE } from '@/data/trip'
import { cn } from '@/lib/utils'
import { ME } from '@/store/group'

/** "Lately": who did what, newest first. */
export function ActivityFeed({ className }: { className?: string }) {
  return (
    <section aria-labelledby="lately-h" className={cn('flex flex-col gap-4 rounded-[18px] border border-line bg-surface px-6 py-[22px]', className)}>
      <h2 id="lately-h" className="text-h2">
        Lately
      </h2>
      <ol className="flex flex-col gap-3.5">
        {ACTIVITY.map((a, i) => {
          const p = PEOPLE.find((x) => x.id === a.who) ?? PEOPLE[0]
          return (
            <li key={i} className="flex gap-3">
              <Avatar person={p} size={28} decorative />
              <p className="flex flex-col text-[13.5px] leading-snug">
                <span>
                  <b className="font-semibold">{p.id === ME ? 'You' : p.name}</b> {a.text}
                </span>
                <span className="text-xs text-ink-3">{a.when}</span>
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
