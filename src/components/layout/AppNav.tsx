import { Link, NavLink } from 'react-router-dom'
import { Check, ChevronDown, Globe, Plus, Route, Share, Smartphone, Users, Wallet } from 'lucide-react'
import { toast } from 'sonner'
import { Logo } from '@/components/brand/Logo'
import { Stamp } from '@/components/brand/Stamp'
import { navLinkClasses } from '@/components/layout/nav-classes'
import { AvatarStack } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { MY_TRIPS, PEOPLE, TRIP } from '@/data/trip'
import { openVoteCount, useGroup } from '@/store/group'
import { cn } from '@/lib/utils'

/** Tiny sun-yellow stamp used as the trip's badge */
function TripStamp() {
  return (
    <Stamp flat pad={4} className="size-[34px] shrink-0" paperClassName="bg-sun">
      {/* the darker sun block inside the stamp */}
      <span className="block size-full rounded-[2px] bg-[color-mix(in_oklab,var(--sun),var(--ink)_22%)]" />
    </Stamp>
  )
}

function TripSwitcher() {
  const drafts = MY_TRIPS.filter((t) => t.status !== 'past' && t.id !== 'portugal')
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Trip: ${TRIP.name}. Switch trip`}
        className="flex min-w-0 items-center gap-2.5 rounded-full border border-line py-1.5 pr-3 pl-1.5 text-left transition-colors hover:bg-sunken focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none data-[state=open]:bg-sunken"
      >
        <TripStamp />
        <span className="flex min-w-0 flex-col leading-[1.2]">
          <b className="truncate text-[13.5px] font-bold">{TRIP.name}</b>
          <span className="truncate text-xs text-ink-3">
            {TRIP.dates} · {TRIP.people} friends
          </span>
        </span>
        <ChevronDown className="size-3.5 shrink-0" strokeWidth={1.6} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="mono-label text-ink-3">Your trips</DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link to={`/trip/${TRIP.id}`}>
            <span className="flex flex-col">
              <span className="font-semibold">{TRIP.name}</span>
              <span className="text-xs text-ink-3">{TRIP.dates}</span>
            </span>
            <Check className="ml-auto" aria-label="Current trip" />
          </Link>
        </DropdownMenuItem>
        {drafts.map((t) => (
          <DropdownMenuItem asChild key={t.id}>
            <Link to="/trips">
              <span className="flex flex-col">
                <span>{t.name}</span>
                <span className="text-xs text-ink-3">Draft · {t.meta.split(' · ')[0]}</span>
              </span>
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/trips">
            <Globe aria-hidden />
            All my trips
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/#plan">
            <Plus aria-hidden />
            Draft a new trip
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function TripTabs({ className }: { className?: string }) {
  const myVotes = useGroup((s) => s.myVotes)
  const customPolls = useGroup((s) => s.customPolls)
  const open = openVoteCount(customPolls, myVotes)
  const base = `/trip/${TRIP.id}`
  const tabs = [
    { to: base, label: 'Itinerary', icon: Route, end: true },
    { to: `${base}/budget`, label: 'Budget', icon: Wallet, end: false },
    { to: `${base}/together`, label: 'Together', icon: Users, end: false },
  ]
  return (
    <nav aria-label="Trip" className={cn('flex items-center gap-0.5', className)}>
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => cn(navLinkClasses(isActive), 'shrink-0')}>
          <Icon className="size-4" strokeWidth={1.6} aria-hidden />
          {label}
          {label === 'Together' && open > 0 && (
            <span className="inline-flex h-[18px] items-center rounded-full bg-orange-soft px-1.5 text-[11.5px] font-[650] text-orange-ink">
              {open}
              <span className="sr-only"> open {open === 1 ? 'vote' : 'votes'}</span>
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

/** Header inside a trip: logo, trip switcher, Itinerary / Budget / Together, people, Share, My trips. */
export function AppNav() {
  const share = async () => {
    const url = `https://${TRIP.inviteLink}`
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Invite link copied', { description: TRIP.inviteLink })
    } catch {
      toast('Invite link', { description: TRIP.inviteLink })
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-3 px-4 md:gap-4 md:px-10">
        <Link to="/" aria-label="Postmark home" className="rounded-md focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none">
          <Logo className="hidden sm:inline-flex" />
          <Logo markOnly className="sm:hidden" />
        </Link>
        <span aria-hidden className="mx-1 hidden h-[26px] w-px bg-line sm:block" />
        <TripSwitcher />
        <TripTabs className="ml-2 hidden lg:flex" />
        <span className="grow" />
        <AvatarStack people={PEOPLE} size={32} className="mr-1 hidden md:flex lg:hidden xl:flex" />
        <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
          <Link to="/m/today">
            <Smartphone aria-hidden />
            Phone view
          </Link>
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button asChild variant="ghost" size="icon" aria-label="Phone view" className="md:hidden">
              <Link to="/m/today">
                <Smartphone className="size-5" aria-hidden />
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Phone view</TooltipContent>
        </Tooltip>
        <Button variant="outline" size="sm" onClick={share} className="hidden sm:inline-flex">
          <Share aria-hidden />
          Share
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button asChild variant="ghost" size="icon" aria-label="My trips">
              <Link to="/trips">
                <Globe className="size-5" aria-hidden />
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent>My trips</TooltipContent>
        </Tooltip>
      </div>
      {/* Under 1024px the tabs move to their own row */}
      <TripTabs className="overflow-x-auto border-t border-line px-4 py-2 lg:hidden" />
    </header>
  )
}
