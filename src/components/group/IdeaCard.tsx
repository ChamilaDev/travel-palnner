import { Check, Heart, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Stamp } from '@/components/brand/Stamp'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { PhotoFrame } from '@/components/ui/photo-frame'
import { IDEAS_BOARD, PEOPLE } from '@/data/trip'
import { cn } from '@/lib/utils'
import { likeCount, useGroup } from '@/store/group'
import { dayOfIdea, usePlan } from '@/store/plan'

type Idea = (typeof IDEAS_BOARD)[number]

/** Ideas found by the group go to this day (the free afternoon in Porto). */
const TARGET_DAY = 5

export function IdeaCard({ idea, tilt = 0 }: { idea: Idea; tilt?: number }) {
  const liked = useGroup((s) => s.liked)
  const toggleLike = useGroup((s) => s.toggleLike)
  const addIdea = usePlan((s) => s.addIdea)
  const inDay = usePlan((s) => dayOfIdea(s.stopsByDay, idea.id))
  const by = PEOPLE.find((p) => p.id === idea.by) ?? PEOPLE[0]
  const isLiked = !!liked[idea.id]
  const n = likeCount(idea.id, liked)

  return (
    <article
      className="h-full transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1"
      style={{ rotate: `${tilt}deg` }}
    >
      <Stamp className="h-full">
        <div className="flex h-full flex-col gap-3">
          <PhotoFrame src={idea.image} alt="" ratio="4/3" sizes="(max-width: 768px) 90vw, 300px" />
          <div className="flex flex-col gap-1 px-1">
            <h3 className="font-serif text-[22px] leading-[1.1] tracking-[-0.01em]">{idea.name}</h3>
            <p className="text-[13.5px] text-ink-2">“{idea.note}”</p>
          </div>
          <div className="mt-auto flex items-center gap-2 px-1 pb-1">
            <Avatar person={by} size={24} decorative />
            <span className="grow text-[13px] text-ink-3">{by.name}</span>
            <button
              type="button"
              aria-pressed={isLiked}
              aria-label={`${isLiked ? 'Unlike' : 'Like'} ${idea.name}, ${n} ${n === 1 ? 'like' : 'likes'}`}
              onClick={() => toggleLike(idea.id)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold transition-colors',
                isLiked ? 'bg-orange-soft text-orange-ink' : 'text-ink-3 hover:bg-hover hover:text-ink',
              )}
            >
              <Heart
                className={cn('size-4 transition-transform duration-200', isLiked && 'scale-110 fill-orange text-orange')}
                strokeWidth={1.6}
                aria-hidden
              />
              {n}
            </button>
          </div>
          {inDay ? (
            <Button variant="outline" size="sm" disabled className="w-full">
              <Check aria-hidden />
              In day {inDay}
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              aria-label={`Add ${idea.name} to day ${TARGET_DAY}`}
              onClick={() => {
                addIdea(idea.id, TARGET_DAY)
                toast.success(`${idea.name} added to day ${TARGET_DAY}`, { description: 'Pencilled in at 17:00. Move it in the plan.' })
              }}
            >
              <Plus aria-hidden />
              Add to a day
            </Button>
          )}
        </div>
      </Stamp>
    </article>
  )
}
