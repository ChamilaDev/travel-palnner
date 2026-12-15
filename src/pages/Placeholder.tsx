import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AppNav } from '@/components/layout/AppNav'
import { PhoneShell } from '@/components/layout/PhoneShell'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteNav } from '@/components/layout/SiteNav'
import { Button } from '@/components/ui/button'

interface PlaceholderProps {
  /** Route path, shown as a mono kicker */
  route: string
  title: string
  /** Reference design file this page will be built from */
  reference: string
  /** Which shell: marketing (SiteNav + footer), inside a trip (AppNav) or a phone screen */
  shell?: 'site' | 'app' | 'phone'
}

/** Temporary stand-in until each screen is built. */
export function Placeholder({ route, title, reference, shell = 'site' }: PlaceholderProps) {
  const body = (
    <div className="flex flex-col gap-5">
      <p className="mono-label text-ink-3">{route}</p>
      <h1 className={shell === 'phone' ? 'text-h1' : 'text-d2'}>{title}</h1>
      <p className="text-[13.5px] text-ink-3">
        Placeholder · built from <span className="font-mono text-xs">reference/{reference}</span>
      </p>
      <div>
        <Button asChild variant="outline" size="sm">
          <Link to="/">
            <ArrowLeft aria-hidden />
            Home
          </Link>
        </Button>
      </div>
    </div>
  )

  if (shell === 'phone') return <PhoneShell label={title}>{body}</PhoneShell>

  return (
    <div className="flex min-h-svh flex-col">
      {shell === 'app' ? <AppNav /> : <SiteNav />}
      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 py-16 md:px-10">{body}</main>
      {shell === 'site' && <SiteFooter />}
    </div>
  )
}
