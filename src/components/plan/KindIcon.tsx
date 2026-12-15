import type { StopKind } from '@/data/trip'
import { KIND_ICON } from '@/lib/kinds'
import { cn } from '@/lib/utils'

/** Round 34px icon for a stop kind. */
export function KindIcon({ kind, className }: { kind: StopKind; className?: string }) {
  const Icon = KIND_ICON[kind]
  return (
    <span aria-hidden className={cn('grid size-[34px] shrink-0 place-items-center rounded-full bg-bg text-ink-2', className)}>
      <Icon className="size-4" strokeWidth={1.6} />
    </span>
  )
}
