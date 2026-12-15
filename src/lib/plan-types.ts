import type { Stop } from '@/data/trip'

/** Why a stop looks different from the first draft. Shown as a tag; green-soft row highlight in the planner. */
export type ChangeTag = 'Longer here' | 'Vegetarian' | 'Backup' | 'Swapped' | 'Added'

/** A stop as it lives in the plan store: the drafted stop plus what changed about it. */
export interface PlanStop extends Stop {
  tag?: ChangeTag
}

export type AskEffect = 'drop-one-stop' | 'vegetarian-lunch' | 'rainy-backup'

export interface ChangeResult {
  /** false when the request did not match anything Postmark can do yet; stops are then unchanged */
  ok: boolean
  effect?: AskEffect
  stops: PlanStop[]
  /** One sentence saying exactly what changed (the green reply line under the AskBar) */
  reply: string
}
