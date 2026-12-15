import * as React from 'react'
import { cn } from '@/lib/utils'

export const chipClasses =
  "inline-flex h-9 shrink-0 items-center gap-[7px] rounded-full border-[1.5px] border-line-2 bg-surface px-3.5 text-sm font-[550] whitespace-nowrap text-ink-2 transition-all duration-200 ease-[cubic-bezier(.2,.8,.2,1)] hover:border-ink hover:text-ink active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white [&_svg]:shrink-0 [&_svg]:stroke-[1.6] [&_svg:not([class*='size-'])]:size-4"

type ChipProps = React.ComponentProps<'button'> & {
  /** Selected chips are ink. Sets aria-pressed. Leave undefined for action chips (suggestions). */
  selected?: boolean
}

/** 36px pill. Use `selected` for toggle/filter chips; omit it for one-shot suggestion chips. */
function Chip({ className, selected, type = 'button', ...props }: ChipProps) {
  return (
    <button
      type={type}
      data-slot="chip"
      aria-pressed={selected}
      className={cn(chipClasses, className)}
      {...props}
    />
  )
}

export { Chip }
