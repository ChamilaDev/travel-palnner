import * as React from 'react'
import { cn } from '@/lib/utils'

/** Shared field look: 46px, radius 12, line-2 border, ink focus ring. Also used by Textarea and SelectTrigger. */
export const fieldClasses =
  'w-full min-w-0 rounded-[12px] border-[1.5px] border-line-2 bg-surface text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-4 focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_rgb(19_33_44/0.08)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red aria-invalid:shadow-[0_0_0_3px_rgb(194_53_42/0.1)]'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldClasses,
        'h-[46px] px-3.5 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
