import type * as React from 'react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon } from 'lucide-react'

/** Light-only toaster: ink pill on the fog page. */
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-green" strokeWidth={1.6} />,
        info: <InfoIcon className="size-4" strokeWidth={1.6} />,
        warning: <TriangleAlertIcon className="size-4 text-sun-ink" strokeWidth={1.6} />,
        error: <OctagonXIcon className="size-4 text-red" strokeWidth={1.6} />,
        loading: <Loader2Icon className="size-4 animate-spin" strokeWidth={1.6} />,
      }}
      style={
        {
          '--normal-bg': 'var(--surface)',
          '--normal-text': 'var(--ink)',
          '--normal-border': 'var(--line)',
          '--border-radius': '14px',
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: 'font-sans text-[13.5px] shadow-pop',
          description: 'text-ink-3',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
