import { cn } from '@/lib/utils'

interface LogoMarkProps {
  className?: string
  /** Width in px; height follows the 40×30 box. */
  size?: number
}

/** The postmark mark: a double circle with an orange tick and three cancellation waves. */
export function LogoMark({ className, size = 40 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={(size * 30) / 40}
      viewBox="0 0 40 30"
      aria-hidden
      focusable="false"
      className={cn('shrink-0', className)}
    >
      <circle cx="15" cy="15" r="12.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="15" cy="15" r="8.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <path
        d="M12 15.5l2.2 2.2 4.3-5"
        fill="none"
        className="stroke-orange"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 9c2.5-2 5-2 7.5 0s5 2 7.5 0M22 15c2.5-2 5-2 7.5 0s5 2 7.5 0M22 21c2.5-2 5-2 7.5 0s5 2 7.5 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

interface LogoProps {
  className?: string
  /** Hide the wordmark (mark only). */
  markOnly?: boolean
  /** "sm" for compact headers (phone, AppNav on small screens). */
  size?: 'default' | 'sm'
}

/** Mark + "Postmark" in Instrument Serif. Wrap in a Link with aria-label="Postmark home". */
export function Logo({ className, markOnly = false, size = 'default' }: LogoProps) {
  const sm = size === 'sm'
  return (
    <span
      className={cn(
        'inline-flex items-center font-serif leading-none tracking-[-0.02em] text-ink',
        sm ? 'gap-2 text-[24px]' : 'gap-2.5 text-[30px]',
        className,
      )}
    >
      <LogoMark size={sm ? 32 : 40} />
      {!markOnly && <span>Postmark</span>}
    </span>
  )
}
