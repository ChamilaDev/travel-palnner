import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'

/**
 * Postmark pill buttons (DESIGN.md → Components).
 * Heights: sm 34 · default 44 · lg 54. Press scale .97.
 * Variants: ink (primary), blue, outline (line-2 → ink on hover), ghost (text).
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-[1.5px] border-transparent font-semibold whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-200 active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.6] [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        ink: 'bg-ink text-white hover:bg-ink-2',
        blue: 'bg-blue text-white hover:bg-blue-hover',
        outline: 'border-line-2 bg-surface text-ink hover:border-ink',
        ghost: 'bg-transparent text-ink-2 hover:bg-sunken hover:text-ink aria-expanded:bg-sunken',
      },
      size: {
        sm: "h-[34px] px-[13px] text-[13px] [&_svg:not([class*='size-'])]:size-4",
        default: 'h-11 px-[18px] text-[14.5px]',
        lg: 'h-[54px] px-[26px] text-base',
        icon: 'size-10 p-0',
        'icon-sm': "size-[34px] p-0 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: 'ink',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'ink',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
