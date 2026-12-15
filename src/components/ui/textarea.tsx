import * as React from 'react'
import { cn } from '@/lib/utils'
import { fieldClasses } from '@/components/ui/input'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClasses, 'field-sizing-content flex min-h-24 px-3.5 py-3 leading-[1.5]', className)}
      {...props}
    />
  )
}

export { Textarea }
