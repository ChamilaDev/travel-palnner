import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ChevronDown, ChevronUp, GripVertical, X } from 'lucide-react'
import { TravelLeg } from '@/components/plan/TravelLeg'
import { Button } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { KIND_LABEL } from '@/data/trip'
import { KIND_ICON, KIND_TONE } from '@/lib/kinds'
import type { PlanStop } from '@/lib/plan-types'
import { cn, formatEUR } from '@/lib/utils'

interface StopRowProps {
  stop: PlanStop
  index: number
  count: number
  selected: boolean
  /** Show the travel leg after this stop */
  showLeg: boolean
  onOpen: () => void
  onMove: (to: number) => void
  onRemove: () => void
}

/**
 * One stop: drag handle · time · kind icon · name + note · kind tag · group cost · up / down / remove.
 * Drag with the pointer or, from the handle, with Space then the arrow keys.
 */
export function StopRow({ stop, index, count, selected, showLeg, onOpen, onMove, onRemove }: StopRowProps) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: stop.id,
  })
  const Icon = KIND_ICON[stop.kind]
  const changed = !!stop.tag

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn('relative', isDragging && 'z-20')}
    >
      <div
        className={cn(
          'flex items-center gap-2.5 rounded-2xl border-[1.5px] py-3 pr-2 pl-1.5 transition-[background-color,border-color,box-shadow] duration-300 sm:gap-3 sm:pr-3',
          selected
            ? 'border-blue bg-blue-soft'
            : changed
              ? 'border-green/30 bg-green-soft'
              : 'border-line bg-surface',
          isDragging && 'shadow-pop',
        )}
      >
        <button
          type="button"
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          aria-label={`Reorder ${stop.name}`}
          className="grid h-9 w-5 shrink-0 cursor-grab touch-none place-items-center rounded-md text-ink-4 hover:text-ink active:cursor-grabbing"
        >
          <GripVertical className="size-4" strokeWidth={1.6} aria-hidden />
        </button>
        <span className="w-[42px] shrink-0 font-mono text-[12.5px] text-ink-2 sm:w-[46px]">{stop.time}</span>
        <span
          aria-hidden
          className="hidden size-[38px] shrink-0 place-items-center rounded-full border border-line bg-surface text-ink-2 sm:grid"
        >
          <Icon className="size-4" strokeWidth={1.6} />
        </span>
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="flex min-w-0 grow flex-col rounded-lg text-left"
        >
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <b className="text-[15.5px] leading-snug font-semibold">{stop.name}</b>
            {changed && <Tag tone={stop.tag === 'Added' ? 'sun' : 'green'}>{stop.tag}</Tag>}
          </span>
          <span className="text-xs text-ink-3">{stop.note}</span>
        </button>
        <Tag tone={KIND_TONE[stop.kind]} className="hidden xl:inline-flex">
          {KIND_LABEL[stop.kind]}
        </Tag>
        <span className="hidden w-[52px] shrink-0 text-right text-[13.5px] text-ink-2 tabular-nums sm:block">
          {stop.groupCost ? formatEUR(stop.groupCost) : 'Free'}
        </span>
        <span className="flex shrink-0">
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-8"
            aria-label={`Move ${stop.name} earlier`}
            disabled={index === 0}
            onClick={() => onMove(index - 1)}
          >
            <ChevronUp aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-8"
            aria-label={`Move ${stop.name} later`}
            disabled={index === count - 1}
            onClick={() => onMove(index + 1)}
          >
            <ChevronDown aria-hidden />
          </Button>
          <Button variant="ghost" size="icon-sm" className="size-8" aria-label={`Remove ${stop.name}`} onClick={onRemove}>
            <X aria-hidden />
          </Button>
        </span>
      </div>
      {showLeg && stop.legToNext && <TravelLeg text={stop.legToNext} className="ml-[56px] sm:ml-[115px]" />}
    </div>
  )
}
