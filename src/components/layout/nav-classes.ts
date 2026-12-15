import { cn } from '@/lib/utils'

/** Pill nav link: 38px, ink-2, sunken on hover, ink when active. */
export const navLinkClasses = (active = false) =>
  cn(
    'inline-flex h-[38px] items-center gap-[7px] rounded-full px-3 text-sm font-[550] transition-colors focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none',
    active ? 'bg-ink text-white' : 'text-ink-2 hover:bg-sunken hover:text-ink',
  )
