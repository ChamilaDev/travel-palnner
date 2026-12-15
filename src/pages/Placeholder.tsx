import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PlaceholderProps {
  /** Route path, shown as a mono kicker */
  route: string
  title: string
  /** Reference design file this page will be built from */
  reference: string
  /** Phone screens render inside a 390px frame on desktop */
  phone?: boolean
}

/** Temporary stand-in until each screen is built. */
export function Placeholder({ route, title, reference, phone = false }: PlaceholderProps) {
  return (
    <main
      className={cn(
        'mx-auto flex min-h-svh flex-col justify-center gap-5 px-10 py-16',
        phone ? 'max-w-[390px] bg-surface' : 'max-w-[1320px]',
      )}
    >
      <p className="mono-label text-ink-3">{route}</p>
      <h1 className="text-d2">{title}</h1>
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
    </main>
  )
}
