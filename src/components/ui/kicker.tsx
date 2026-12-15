import * as React from 'react'
import { cn } from '@/lib/utils'

type KickerProps = React.ComponentProps<'span'> & {
  /** Orange dot before the text (hero kicker) */
  dot?: boolean
}

/** Mono uppercase line above a headline: 11.5px, .08em, ink-3. */
function Kicker({ dot = false, className, children, ...props }: KickerProps) {
  return (
    <span
      data-slot="kicker"
      className={cn('inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.08em] text-ink-3 uppercase', className)}
      {...props}
    >
      {dot && <span aria-hidden className="size-2 shrink-0 rounded-full bg-orange" />}
      {children}
    </span>
  )
}

export { Kicker }
