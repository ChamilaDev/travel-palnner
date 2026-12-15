import { cn } from '@/lib/utils'

const WAVE = 'c33-14 67-14 100 0s67 14 100 0 67-14 100 0 67 14 100 0'

interface WavyLinesProps {
  className?: string
  /** Number of wavy strokes (default 3, the cancellation mark). */
  lines?: number
  strokeWidth?: number
}

/** Postal cancellation waves. Colour comes from currentColor; size from className (default 380×58). */
export function WavyLines({ className, lines = 3, strokeWidth = 2 }: WavyLinesProps) {
  const gap = 20
  const height = 20 + (lines - 1) * gap
  const d = Array.from({ length: lines }, (_, i) => `M0 ${10 + i * gap}${WAVE}`).join('')
  return (
    <svg
      viewBox={`0 0 400 ${height}`}
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
      className={cn('block h-[58px] w-[380px]', className)}
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
