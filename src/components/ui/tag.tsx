import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/** 22px pill, 11.5px / 650. Tones follow the reference: b o s g r n k. */
const tagVariants = cva(
  "inline-flex h-[22px] shrink-0 items-center gap-[5px] rounded-full px-2 text-[11.5px] font-[650] whitespace-nowrap [&_svg]:shrink-0 [&_svg]:stroke-[1.8] [&_svg:not([class*='size-'])]:size-3",
  {
    variants: {
      tone: {
        blue: 'bg-blue-soft text-blue',
        orange: 'bg-orange-soft text-orange-ink',
        sun: 'bg-sun-soft text-sun-ink',
        green: 'bg-green-soft text-green',
        red: 'bg-red-soft text-red',
        neutral: 'bg-sunken text-ink-2',
        ink: 'bg-ink text-white',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

export type TagTone = NonNullable<VariantProps<typeof tagVariants>['tone']>

function Tag({ className, tone, ...props }: React.ComponentProps<'span'> & VariantProps<typeof tagVariants>) {
  return <span data-slot="tag" className={cn(tagVariants({ tone }), className)} {...props} />
}

export { Tag, tagVariants }
