import { Route, Users, Wallet, WifiOff } from 'lucide-react'
import { Reveal } from '@/components/layout/Reveal'
import { cn } from '@/lib/utils'

const FEATURES = [
  { icon: Route, title: 'Times that add up', text: 'Every leg has a real travel time, so your day never asks you to be in two places.' },
  { icon: Users, title: 'Plan with friends', text: 'Invite the group, vote on the big decisions, comment on any stop.' },
  { icon: Wallet, title: 'Costs, split', text: 'See what the trip costs each person, and who owes whom at the end.' },
  { icon: WifiOff, title: 'Offline on the road', text: 'Maps, tickets and the day’s plan stay on your phone without signal.' },
]

export function FeatureStrip() {
  return (
    <Reveal aria-label="What Postmark does" className="mx-auto max-w-[1320px] px-5 pt-[88px] md:px-10">
      <ul className="grid border-t-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={cn(
              'flex flex-col gap-2 py-6',
              // 1 column: rules between rows. 2 columns: a rule between columns and rows. 4 columns: rules between columns.
              i > 0 && 'border-t border-line sm:border-t-0',
              i >= 2 && 'sm:border-t lg:border-t-0',
              i % 2 === 1 && 'sm:border-l sm:pl-6',
              i % 2 === 0 && 'sm:pr-6',
              i > 0 && 'lg:border-l lg:px-6',
              i === 3 && 'lg:pr-0',
            )}
          >
            <Icon className="size-[26px]" strokeWidth={1.6} aria-hidden />
            <h3 className="text-h3">{title}</h3>
            <p className="text-[13.5px] text-ink-2">{text}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
