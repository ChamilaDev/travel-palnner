import * as React from 'react'
import { cn } from '@/lib/utils'

type StampProps = React.ComponentProps<'div'> & {
  /** Drop the shadow (tiny stamps in pills and rows). */
  flat?: boolean
  /** Padding inside the perforated edge, in px. Default 9 (the utility's). */
  pad?: number
  /** Classes for the perforated paper itself, e.g. a background colour ("bg-sun"). */
  paperClassName?: string
}

/**
 * Postage-stamp frame: perforated edge on a surface background, with a soft drop shadow.
 * The shadow sits on an outer wrapper because a filter on the masked element would be masked away too.
 */
export function Stamp({ flat = false, pad, className, paperClassName, style, children, ...props }: StampProps) {
  return (
    <div
      data-slot="stamp"
      className={cn(!flat && 'drop-shadow-[0_8px_14px_rgb(19_33_44/0.14)]', className)}
      style={style}
      {...props}
    >
      <div className={cn('stamp h-full w-full filter-none', paperClassName)} style={pad !== undefined ? { padding: pad } : undefined}>
        {children}
      </div>
    </div>
  )
}
