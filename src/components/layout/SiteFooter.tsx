import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'

const COLUMNS = [
  {
    title: 'Plan',
    links: [
      { to: '/#plan', label: 'New trip' },
      { to: '/#ideas', label: 'Trip ideas' },
      { to: '/trip/portugal-slowly/together', label: 'Plan with friends' },
    ],
  },
  {
    title: 'On the road',
    links: [
      { to: '/m/today', label: 'Phone app' },
      { to: '/m/stop', label: 'Offline maps' },
      { to: '/trip/portugal-slowly/budget', label: 'Split costs' },
    ],
  },
  {
    title: 'Postmark',
    links: [
      { to: '/trips', label: 'My trips' },
      { to: '/credits', label: 'Photo credits' },
      { to: '/kit', label: 'Design kit' },
    ],
  },
] as const

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1320px] px-5 md:px-10">
      <div className="grid gap-10 border-t-[1.5px] border-dashed border-line-2 pt-11 pb-7 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link to="/" aria-label="Postmark home" className="w-fit rounded-md focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none">
            <Logo />
          </Link>
          <p className="max-w-[300px] text-[13.5px] text-ink-3">
            A travel planner that drafts the days for you, then gets out of the way.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-[9px] text-[13.5px] text-ink-2">
            <b className="font-semibold text-ink">{col.title}</b>
            {col.links.map((l) => (
              <Link key={l.label} to={l.to} className="w-fit rounded-sm hover:text-ink hover:underline focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none">
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-9 text-xs text-ink-3">
        <span>© 2027 Postmark</span>
        <span className="mono-label">Made between trips</span>
      </div>
    </footer>
  )
}
