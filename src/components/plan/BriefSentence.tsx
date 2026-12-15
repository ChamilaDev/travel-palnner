import { AnimatePresence, motion } from 'motion/react'
import { BRIEF_LABELS, briefWords, useBrief, type BriefKey } from '@/store/brief'
import { cn } from '@/lib/utils'

/** One editable word: a button that cycles to the next option and crossfades. */
function BriefToken({ k }: { k: BriefKey }) {
  const word = useBrief((s) => briefWords(s.index)[k])
  const cycle = useBrief((s) => s.cycle)
  return (
    <button
      type="button"
      onClick={() => cycle(k)}
      aria-label={`Change ${BRIEF_LABELS[k]}: ${word}`}
      className="token px-0.5 leading-[1.15] transition-colors hover:bg-blue-soft"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ opacity: 0, filter: 'blur(3px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.22 } }}
          exit={{ opacity: 0, filter: 'blur(3px)', transition: { duration: 0.12 } }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

/**
 * "I want 6 days in Portugal with 3 friends, at a slow pace. We love …, and we’d spend about €1,600 each."
 * Every bold word is a token button saved in the brief store.
 */
export function BriefSentence({ className }: { className?: string }) {
  return (
    <p className={cn('font-serif text-[30px] leading-[1.5] tracking-[-0.01em]', className)}>
      I want <BriefToken k="days" /> days in <BriefToken k="where" /> with <BriefToken k="who" />, at a{' '}
      <BriefToken k="pace" /> pace. We love <BriefToken k="love" />, and we’d spend about <BriefToken k="budget" /> each.
    </p>
  )
}
