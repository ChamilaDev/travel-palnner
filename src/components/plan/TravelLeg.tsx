import { Bus, CarTaxiFront, Footprints, Ship, TrainFront, TramFront, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const LEG_ICON = { tram: TramFront, bus: Bus, train: TrainFront, taxi: CarTaxiFront, boat: Ship, walk: Footprints } satisfies Record<
  string,
  LucideIcon
>

/** Pick an icon from the leg's wording ("Bus 434, 20 min", "Tram 15E, 25 min", "8 min walk"). */
function legKind(text: string): keyof typeof LEG_ICON {
  const t = text.toLowerCase()
  if (/tram/.test(t)) return 'tram'
  if (/bus/.test(t)) return 'bus'
  if (/train|metro/.test(t)) return 'train'
  if (/taxi|uber|car/.test(t)) return 'taxi'
  if (/boat|ferry/.test(t)) return 'boat'
  return 'walk'
}

/** The travel time between two stops, on a dashed line under the stop's icon. */
export function TravelLeg({ text, className }: { text: string; className?: string }) {
  const Icon = LEG_ICON[legKind(text)]
  return (
    <div
      className={cn(
        'flex h-[30px] items-center gap-2 border-l-2 border-dashed border-line-2 pl-3.5 text-xs text-ink-3',
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0" strokeWidth={1.6} aria-hidden />
      <span>
        <span className="sr-only">Then: </span>
        {text}
      </span>
    </div>
  )
}
