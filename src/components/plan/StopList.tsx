import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
} from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { StopRow } from '@/components/plan/StopRow'
import { ease } from '@/lib/motion'
import type { PlanStop } from '@/lib/plan-types'
import { usePlan } from '@/store/plan'

interface StopListProps {
  day: number
  stops: PlanStop[]
  selectedId: string | null
  onOpen: (id: string) => void
}

/** The day's stops with travel legs. Drag (pointer or keyboard) or use the up/down buttons to reorder. */
export function StopList({ day, stops, selectedId, onOpen }: StopListProps) {
  const moveStop = usePlan((s) => s.moveStop)
  const removeStop = usePlan((s) => s.removeStop)

  // Motion's layout animation and dnd-kit's drag transforms fight over the same element,
  // so layout animation is paused while dragging and switched back on just after the drop.
  const [animateLayout, setAnimateLayout] = React.useState(true)
  const resume = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(resume.current), [])
  const resumeLayout = () => {
    window.clearTimeout(resume.current)
    resume.current = window.setTimeout(() => setAnimateLayout(true), 80)
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const ids = stops.map((s) => s.id)
  const nameOf = (id: string | number) => stops.find((s) => s.id === id)?.name ?? 'Stop'
  const posOf = (id: string | number) => ids.indexOf(String(id)) + 1

  const announcements: Announcements = {
    onDragStart: ({ active }) => `Picked up ${nameOf(active.id)}. It is stop ${posOf(active.id)} of ${ids.length}.`,
    onDragOver: ({ active, over }) =>
      over ? `${nameOf(active.id)} is over position ${posOf(over.id)} of ${ids.length}.` : undefined,
    onDragEnd: ({ active, over }) =>
      over ? `${nameOf(active.id)} dropped at position ${posOf(over.id)} of ${ids.length}.` : undefined,
    onDragCancel: ({ active }) => `Cancelled. ${nameOf(active.id)} stays at position ${posOf(active.id)}.`,
  }

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) moveStop(day, ids.indexOf(String(active.id)), ids.indexOf(String(over.id)))
    resumeLayout()
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={() => setAnimateLayout(false)}
      onDragEnd={onDragEnd}
      onDragCancel={resumeLayout}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable:
            'To reorder a stop, press Space on its handle, use the up and down arrow keys to move it, then press Space again to drop it, or Escape to cancel.',
        },
      }}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <ol className="flex flex-col" aria-label={`Stops on day ${day}, in order`}>
          <AnimatePresence initial={true}>
            {stops.map((s, i) => (
              <motion.li
                key={s.id}
                layout={animateLayout ? 'position' : false}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease, delay: Math.min(i, 8) * 0.05 } }}
                exit={{ opacity: 0, x: -24, transition: { duration: 0.25, ease } }}
                transition={{ layout: { duration: 0.4, ease } }}
              >
                <StopRow
                  stop={s}
                  index={i}
                  count={stops.length}
                  selected={s.id === selectedId}
                  showLeg={i < stops.length - 1}
                  onOpen={() => onOpen(s.id)}
                  onMove={(to) => moveStop(day, i, to)}
                  onRemove={() => removeStop(day, s.id)}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </SortableContext>
    </DndContext>
  )
}
