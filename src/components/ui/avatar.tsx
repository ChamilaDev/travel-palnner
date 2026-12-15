import * as React from 'react'
import { cn } from '@/lib/utils'

/** The fields an avatar needs. PEOPLE entries in trip.ts satisfy this. */
export interface AvatarPerson {
  name: string
  initials: string
  bg: string
  fg: string
}

type AvatarProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  person: AvatarPerson
  /** Diameter in px. Default 28. */
  size?: number
  /** Hide from assistive tech when the name is already written next to it. */
  decorative?: boolean
}

/** Initials on the person's colour with a 2px surface ring. bg/fg are data colours from trip.ts. */
function Avatar({ person, size = 28, decorative = false, className, style, ...props }: AvatarProps) {
  return (
    <span
      data-slot="avatar"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : person.name}
      aria-hidden={decorative || undefined}
      title={person.name}
      className={cn(
        'inline-grid shrink-0 place-items-center rounded-full border-2 border-surface font-bold leading-none select-none',
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, Math.round(size * 0.39)),
        background: person.bg,
        color: person.fg,
        ...style,
      }}
      {...props}
    >
      {person.initials}
    </span>
  )
}

type AvatarStackProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  people: readonly AvatarPerson[]
  size?: number
  /** Show at most this many, then a "+n" bubble. */
  max?: number
}

/** Avatars overlapped by 8px. The group reads as one label: "Nadia, Isuru, Mei and Tom". */
function AvatarStack({ people, size = 28, max = 5, className, ...props }: AvatarStackProps) {
  const shown = people.slice(0, max)
  const rest = people.length - shown.length
  const names = people.map((p) => p.name)
  const label = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : (names[0] ?? '')

  return (
    <div data-slot="avatar-stack" role="img" aria-label={label} className={cn('flex items-center', className)} {...props}>
      {shown.map((p, i) => (
        <Avatar key={p.name} person={p} size={size} decorative className={i > 0 ? '-ml-2' : undefined} />
      ))}
      {rest > 0 && (
        <span
          aria-hidden
          className="-ml-2 inline-grid shrink-0 place-items-center rounded-full border-2 border-surface bg-sunken font-bold text-ink-2"
          style={{ width: size, height: size, fontSize: Math.max(9, Math.round(size * 0.36)) }}
        >
          +{rest}
        </span>
      )}
    </div>
  )
}

export { Avatar, AvatarStack }
