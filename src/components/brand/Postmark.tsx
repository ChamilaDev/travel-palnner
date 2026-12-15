import { motion } from 'motion/react'
import { ease } from '@/lib/motion'
import { cn } from '@/lib/utils'

const TONE = {
  orange: 'text-orange',
  blue: 'text-blue',
  ink: 'text-ink',
  white: 'text-white',
  green: 'text-green',
} as const

export type PostmarkTone = keyof typeof TONE

interface PostmarkProps {
  /** Top line, e.g. "Lisboa" */
  top?: string
  /** Middle line, bold and larger, e.g. "14 · III · 27" */
  middle?: string
  /** Bottom line; pass an empty string to leave it out */
  bottom?: string
  tone?: PostmarkTone
  /** Resting rotation in degrees. Default -10. */
  rotate?: number
  /** Diameter in px. Default 118. */
  size?: number
  /** stamp: lands big and rotated, then settles. spin: turns slowly forever. */
  animate?: 'stamp' | 'spin' | 'none'
  /** Delay before stamping in, in seconds */
  delay?: number
  /** Resting opacity. Default .8 */
  opacity?: number
  className?: string
  /** Accessible name; when omitted the postmark is decorative. */
  label?: string
}

/** Round double-circle postmark with mono text. Position it with className (absolute, top/left…). */
export function Postmark({
  top = 'Lisboa',
  middle = '14 · III · 27',
  bottom = 'Postmark',
  tone = 'orange',
  rotate = -10,
  size = 118,
  animate = 'stamp',
  delay = 0,
  opacity = 0.8,
  className,
  label,
}: PostmarkProps) {
  const scale = size / 118
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true }

  const face = (
    <span
      className={cn(
        'relative grid h-full w-full place-items-center rounded-full border-2 border-current text-center font-mono uppercase',
        animate === 'spin' && 'animate-spin-slow',
      )}
      style={{ fontSize: 10 * scale, letterSpacing: '0.12em', lineHeight: 1.3 }}
    >
      <span aria-hidden className="absolute rounded-full border border-current" style={{ inset: 7 * scale }} />
      <span className="relative">
        {top}
        <br />
        <b className="font-medium" style={{ fontSize: 14 * scale }}>
          {middle}
        </b>
        {bottom && (
          <>
            <br />
            {bottom}
          </>
        )}
      </span>
    </span>
  )

  const box = cn('pointer-events-none select-none', TONE[tone], className)
  const dims = { width: size, height: size }

  if (animate === 'stamp') {
    return (
      <motion.span
        {...a11y}
        className={cn('block', box)}
        style={dims}
        initial={{ opacity: 0, scale: 1.6, rotate: rotate - 8 }}
        animate={{ opacity, scale: 1, rotate }}
        transition={{ duration: 0.6, ease, delay }}
      >
        {face}
      </motion.span>
    )
  }
  return (
    <span {...a11y} className={cn('block', box)} style={{ ...dims, opacity, rotate: `${rotate}deg` }}>
      {face}
    </span>
  )
}
