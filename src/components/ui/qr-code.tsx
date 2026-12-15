import * as React from 'react'
import qrcode from 'qrcode-generator'
import { cn } from '@/lib/utils'

/** One SVG path of all dark modules, so the code renders as a single element. */
function qrPath(value: string) {
  const qr = qrcode(0, 'M')
  qr.addData(value)
  qr.make()
  const n = qr.getModuleCount()
  let d = ''
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
  }
  return { d, n }
}

type QrCodeProps = { value: string; size?: number; label: string; className?: string }

/** A real, scannable QR code of `value`, drawn in ink on white with the 4-module quiet zone. */
export function QrCode({ value, size = 128, label, className }: QrCodeProps) {
  const { d, n } = React.useMemo(() => qrPath(value), [value])
  const q = 4
  return (
    <svg
      viewBox={`${-q} ${-q} ${n + q * 2} ${n + q * 2}`}
      width={size}
      height={size}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className={cn('block rounded-[10px] bg-white', className)}
    >
      <path d={d} className="fill-ink" />
    </svg>
  )
}
