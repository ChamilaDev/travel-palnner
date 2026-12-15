import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { IDEAS_BOARD, PEOPLE } from '@/data/trip'
import { cn } from '@/lib/utils'
import { usePlan } from '@/store/plan'

/** Places the group saved for later. "+" drops one into the selected day at 17:00. */
export function IdeasShelf({ className }: { className?: string }) {
  const shelf = usePlan((s) => s.shelf)
  const day = usePlan((s) => s.selectedDay)
  const addFromShelf = usePlan((s) => s.addFromShelf)
  const ideas = shelf.map((id) => IDEAS_BOARD.find((i) => i.id === id)).filter((i) => i !== undefined)

  return (
    <div className={cn('rounded-[18px] border border-line bg-surface p-3.5', className)}>
      <div className="flex items-center justify-between">
        <h2 className="mono-label font-normal text-ink-3">Ideas shelf</h2>
        <span className="text-xs text-ink-3">{ideas.length} saved</span>
      </div>
      {ideas.length === 0 ? (
        <p className="mt-2.5 text-xs text-ink-3">Empty for now. Ideas the group saves land here.</p>
      ) : (
        <ul className="mt-2.5 flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {ideas.map((idea) => {
              const by = PEOPLE.find((p) => p.id === idea.by) ?? PEOPLE[0]
              return (
                <motion.li
                  key={idea.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                  className="flex items-center gap-2"
                >
                  <Avatar person={by} size={22} />
                  <span className="min-w-0 grow truncate text-xs font-semibold">{idea.name}</span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="size-7"
                    aria-label={`Add ${idea.name} to day ${day}`}
                    onClick={() => addFromShelf(idea.id)}
                  >
                    <Plus aria-hidden />
                  </Button>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  )
}
