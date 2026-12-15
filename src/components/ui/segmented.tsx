import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SegmentedOption<T extends string> {
  value: T
  label: React.ReactNode
}

interface SegmentedProps<T extends string> {
  options: readonly SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  /** Required: what the control switches, e.g. "Currency". */
  'aria-label': string
  size?: 'sm' | 'default'
  className?: string
}

/**
 * Pill on a sunken track with a white active pill (DESIGN.md).
 * A radiogroup: arrow keys move the selection, only the active option is in the tab order.
 */
function Segmented<T extends string>({
  options,
  value,
  onValueChange,
  size = 'default',
  className,
  ...aria
}: SegmentedProps<T>) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])

  const move = (from: number, step: number) => {
    const next = (from + step + options.length) % options.length
    onValueChange(options[next].value)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={aria['aria-label']}
      data-slot="segmented"
      className={cn('inline-flex gap-0.5 rounded-full bg-sunken p-[3px]', className)}
    >
      {options.map((opt, i) => {
        const on = opt.value === value
        return (
          <button
            key={opt.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onValueChange(opt.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault()
                move(i, 1)
              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault()
                move(i, -1)
              }
            }}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-all duration-200',
              size === 'sm' ? 'h-7 px-3 text-xs' : 'h-8 px-3.5 text-[13px]',
              on ? 'bg-surface text-ink shadow-[0_1px_3px_rgb(19_33_44/0.12)]' : 'text-ink-3 hover:text-ink',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

export { Segmented }
