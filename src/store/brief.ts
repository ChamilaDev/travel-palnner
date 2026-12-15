import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** The tappable words in the one-sentence brief, in sentence order. The first option is the demo trip. */
export const BRIEF_OPTIONS = {
  days: ['6', '4', '10', '3'],
  where: ['Portugal', 'Japan', 'Sri Lanka', 'Istanbul', 'somewhere warm'],
  who: ['3 friends', 'my partner', 'the kids', 'nobody, just me'],
  pace: ['slow', 'balanced', 'packed'],
  love: ['food, viewpoints and wine', 'trains and old towns', 'beaches and long lunches', 'museums and markets'],
  budget: ['€1,600', '€900', '€2,500', 'as little as possible'],
} as const

export type BriefKey = keyof typeof BRIEF_OPTIONS

/** Accessible names for the token buttons: "Change destination: Portugal" */
export const BRIEF_LABELS: Record<BriefKey, string> = {
  days: 'trip length',
  where: 'destination',
  who: 'company',
  pace: 'pace',
  love: 'interests',
  budget: 'budget',
}

type BriefIndex = Record<BriefKey, number>

interface BriefState {
  index: BriefIndex
  /** Move a token to its next option (wraps around). */
  cycle: (key: BriefKey) => void
  set: (key: BriefKey, i: number) => void
  reset: () => void
}

const START: BriefIndex = { days: 0, where: 0, who: 0, pace: 0, love: 0, budget: 0 }

export const useBrief = create<BriefState>()(
  persist(
    (set) => ({
      index: START,
      cycle: (key) =>
        set((s) => ({ index: { ...s.index, [key]: (s.index[key] + 1) % BRIEF_OPTIONS[key].length } })),
      set: (key, i) => set((s) => ({ index: { ...s.index, [key]: i % BRIEF_OPTIONS[key].length } })),
      reset: () => set({ index: START }),
    }),
    { name: 'postmark-brief', version: 1 },
  ),
)

/** The current word for each token. */
export function briefWords(index: BriefIndex): Record<BriefKey, string> {
  return Object.fromEntries(
    (Object.keys(BRIEF_OPTIONS) as BriefKey[]).map((k) => [k, BRIEF_OPTIONS[k][index[k]] ?? BRIEF_OPTIONS[k][0]]),
  ) as Record<BriefKey, string>
}

/** "I want 6 days in Portugal with 3 friends, at a slow pace. …" as plain text (for titles, share text). */
export function briefSentence(index: BriefIndex) {
  const w = briefWords(index)
  return `I want ${w.days} days in ${w.where} with ${w.who}, at a ${w.pace} pace. We love ${w.love}, and we’d spend about ${w.budget} each.`
}
