import * as React from 'react'
import { NavLink } from 'react-router-dom'
import { CalendarDays, Map as MapIcon, Ticket, Users } from 'lucide-react'
import { TRIP } from '@/data/trip'
import { cn } from '@/lib/utils'

const TABS = [
  { to: '/m/today', label: 'Today', icon: CalendarDays },
  { to: '/m/stop', label: 'Map', icon: MapIcon },
  { to: '/m/tickets', label: 'Tickets', icon: Ticket },
  { to: `/trip/${TRIP.id}/together`, label: 'Group', icon: Users },
] as const

/** Bottom tab bar of the phone screens. */
export function TabBar() {
  return (
    <nav
      aria-label="On the trip"
      className="flex h-[84px] shrink-0 justify-around border-t border-line bg-surface px-[18px] pb-[18px]"
    >
      {TABS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              'flex min-w-14 flex-col items-center gap-[3px] rounded-lg pt-2.5 text-[11px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none',
              isActive ? 'text-blue' : 'text-ink-3 hover:text-ink',
            )
          }
        >
          <Icon className="size-[22px]" strokeWidth={1.6} aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

interface PhoneShellProps {
  children: React.ReactNode
  /** Remove the content padding (map screens draw edge to edge). */
  bleed?: boolean
  /** Accessible name of the screen */
  label: string
  className?: string
}

/**
 * Phone screens: a 390×844 rounded frame centred on desktop, full screen on a phone.
 * Content scrolls inside the frame; the TabBar stays at the bottom.
 */
export function PhoneShell({ children, bleed = false, label, className }: PhoneShellProps) {
  return (
    <div className="min-h-svh bg-bg-2 sm:grid sm:place-items-center sm:py-10">
      <div
        className={cn(
          'flex h-svh w-full flex-col overflow-hidden bg-bg',
          'sm:h-[844px] sm:max-h-[calc(100svh-40px)] sm:w-[390px] sm:rounded-[44px] sm:border-[1.5px] sm:border-line-2 sm:shadow-pop',
        )}
      >
        <main aria-label={label} className={cn('min-h-0 flex-1 overflow-y-auto', !bleed && 'px-5 pt-[22px] pb-6', className)}>
          {children}
        </main>
        <TabBar />
      </div>
    </div>
  )
}
