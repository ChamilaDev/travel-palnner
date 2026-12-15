import * as React from 'react'
import { motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { Stamp } from '@/components/brand/Stamp'
import { PhotoFrame } from '@/components/ui/photo-frame'
import { ease, flip as flipMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface PostcardProps {
  /** .jpg path of the photo */
  image?: string
  alt: string
  /** Serif italic caption, e.g. "Lisbon" */
  title: string
  /** Mono caption on the right, e.g. "Day 1–3" */
  meta?: string
  /** Photo aspect ratio, e.g. "4/5" */
  ratio?: string
  /** Resting tilt in degrees */
  tilt?: number
  /** Width in px (or any CSS width) */
  width?: number | string
  /** Deal in on mount after this many seconds. Omit to skip the deal. */
  deal?: number
  /** Gentle floating loop */
  float?: boolean
  /** Hover lift with a slight tilt (default on) */
  lift?: boolean
  priority?: boolean
  /** sizes attribute for the photo's webp srcset */
  sizes?: string
  tone?: string
  /** Written back side. When given, the card gets a flip button. */
  back?: React.ReactNode
  /** Controlled flip state (optional) */
  flipped?: boolean
  onFlippedChange?: (flipped: boolean) => void
  /** Overlay on the photo (a postmark, a tag) */
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

/** A photo in a perforated stamp frame with a caption row. Dealt in, floats, lifts on hover, can flip. */
export function Postcard({
  image,
  alt,
  title,
  meta,
  ratio = '4/5',
  tilt = 0,
  width,
  deal,
  float = false,
  lift = true,
  priority,
  sizes,
  tone,
  back,
  flipped: flippedProp,
  onFlippedChange,
  children,
  className,
  style,
}: PostcardProps) {
  const [flippedState, setFlippedState] = React.useState(false)
  const flipped = flippedProp ?? flippedState
  const setFlipped = (v: boolean) => {
    if (flippedProp === undefined) setFlippedState(v)
    onFlippedChange?.(v)
  }

  const front = (
    <Stamp className="h-full">
      <PhotoFrame src={image} alt={alt} ratio={ratio} tone={tone} priority={priority} sizes={sizes}>
        {children}
      </PhotoFrame>
      <div className="flex items-baseline justify-between gap-3 px-1 pt-2.5 pb-0.5">
        <span className="font-serif text-[22px] leading-tight italic">{title}</span>
        {meta && <span className="mono-label shrink-0 text-ink-3">{meta}</span>}
      </div>
    </Stamp>
  )

  const card = back ? (
    <div className="relative [perspective:1400px]">
      <motion.div className="relative [transform-style:preserve-3d]" {...flipMotion(flipped)}>
        <div className="[backface-visibility:hidden]" aria-hidden={flipped || undefined}>
          {front}
        </div>
        <div
          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          aria-hidden={!flipped || undefined}
        >
          <Stamp className="h-full">
            <div className="h-full bg-surface">{back}</div>
          </Stamp>
        </div>
      </motion.div>
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? 'Show the photo side' : 'Turn the postcard over'}
        onClick={() => setFlipped(!flipped)}
        className="absolute top-5 right-5 z-10 grid size-9 place-items-center rounded-full border border-line bg-surface/95 text-ink-2 shadow-sm transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none"
      >
        <RotateCcw className="size-4" strokeWidth={1.6} aria-hidden />
      </button>
    </div>
  ) : (
    front
  )

  const dealProps =
    deal !== undefined
      ? {
          initial: { opacity: 0, y: 40, rotate: tilt, scale: 0.96 },
          animate: { opacity: 1, y: 0, rotate: tilt, scale: 1 },
          transition: { duration: 0.9, ease, delay: deal },
        }
      : { initial: false as const, animate: { rotate: tilt } }

  return (
    <motion.figure className={cn('m-0', className)} style={{ width, ...style }} {...dealProps}>
      <motion.div
        animate={float ? { y: [0, -10, 0], rotate: [0, 0.5, 0] } : undefined}
        transition={
          float ? { duration: 7, delay: (deal ?? 0) + 0.9, repeat: Infinity, ease: 'easeInOut' } : undefined
        }
      >
        <motion.div
          whileHover={lift ? { y: -4, rotate: -0.4 } : undefined}
          transition={{ duration: 0.35, ease }}
          className={cn(lift && 'transition-[filter] duration-300 hover:drop-shadow-[0_18px_28px_rgb(19_33_44/0.16)]')}
        >
          {card}
        </motion.div>
      </motion.div>
    </motion.figure>
  )
}
