import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Tabs as TabsPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

function Tabs({ className, orientation = 'horizontal', ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn('group/tabs flex gap-3 data-[orientation=horizontal]:flex-col', className)}
      {...props}
    />
  )
}

/**
 * default = Postmark segmented control (pill on sunken, white active pill).
 * ink = nav-style pills where the active tab is ink (day tabs, AppNav).
 */
const tabsListVariants = cva('group/tabs-list inline-flex w-fit items-center rounded-full', {
  variants: {
    variant: {
      default: 'gap-0.5 bg-sunken p-[3px]',
      ink: 'gap-1 bg-transparent',
    },
  },
  defaultVariants: { variant: 'default' },
})

function TabsList({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'inline-flex h-8 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap text-ink-3 transition-all duration-200 hover:text-ink disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.6] [&_svg:not([class*=\'size-\'])]:size-4',
        'group-data-[variant=default]/tabs-list:data-[state=active]:bg-surface group-data-[variant=default]/tabs-list:data-[state=active]:text-ink group-data-[variant=default]/tabs-list:data-[state=active]:shadow-[0_1px_3px_rgb(19_33_44/0.12)]',
        'group-data-[variant=ink]/tabs-list:h-[38px] group-data-[variant=ink]/tabs-list:px-3 group-data-[variant=ink]/tabs-list:text-sm group-data-[variant=ink]/tabs-list:text-ink-2 group-data-[variant=ink]/tabs-list:hover:bg-sunken group-data-[variant=ink]/tabs-list:data-[state=active]:bg-ink group-data-[variant=ink]/tabs-list:data-[state=active]:text-white',
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn('flex-1 outline-none', className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
