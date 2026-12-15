import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { navLinkClasses } from '@/components/layout/nav-classes'
import { cn } from '@/lib/utils'

const LINKS = [
  { to: '/#how', label: 'How it works' },
  { to: '/#ideas', label: 'Trip ideas' },
  { to: '/trip/portugal-slowly/together', label: 'For groups' },
  { to: '/kit', label: 'Kit' },
] as const

/** Marketing header (Home, Credits, Kit, 404). */
export function SiteNav() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-2 px-5 md:px-10">
        <Link to="/" aria-label="Postmark home" className="rounded-md focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-[18px] hidden items-center gap-0.5 md:flex">
          {LINKS.map((l) =>
            l.to.includes('#') ? (
              <Link key={l.to} to={l.to} className={navLinkClasses()}>
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => navLinkClasses(isActive)}>
                {l.label}
              </NavLink>
            ),
          )}
        </nav>
        <span className="grow" />
        <NavLink to="/trips" className={({ isActive }) => cn(navLinkClasses(isActive), 'hidden md:inline-flex')}>
          Sign in
        </NavLink>
        <Button asChild className="hidden sm:inline-flex">
          <Link to="/#plan">
            Plan a trip
            <ArrowRight aria-hidden />
          </Link>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-surface">
            <SheetHeader>
              <SheetTitle className="font-serif text-[28px] font-normal">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
            </SheetHeader>
            <nav aria-label="Main" className="flex flex-col gap-1 px-4">
              {[...LINKS, { to: '/trips', label: 'Sign in' }].map((l) => (
                <SheetClose asChild key={l.to}>
                  <Link to={l.to} className={cn(navLinkClasses(), 'h-11 text-base')}>
                    {l.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-4">
                  <Link to="/#plan">
                    Plan a trip
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
