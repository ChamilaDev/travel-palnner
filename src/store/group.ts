import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { IDEAS_BOARD, PEOPLE, POLLS } from '@/data/trip'

/** The signed-in person (Together page votes as Isuru). */
export const ME = PEOPLE.find((p) => 'isMe' in p && p.isMe)?.id ?? 'isuru'

export interface PollOption {
  label: string
  meta?: string
  voters: string[]
}
export interface Poll {
  id: string
  question: string
  askedBy: string
  when: string
  open: boolean
  options: PollOption[]
}

interface GroupState {
  /** pollId → option index Isuru voted for */
  myVotes: Record<string, number>
  /** ideaId → liked by Isuru */
  liked: Record<string, boolean>
  /** ideaId → day number it was added to */
  ideasAdded: Record<string, number>
  /** Polls created with "Ask the group something" */
  customPolls: Poll[]

  /** Vote, or change the vote. Voting for the same option again removes the vote. */
  vote: (pollId: string, option: number) => void
  toggleLike: (ideaId: string) => void
  addIdeaToDay: (ideaId: string, day: number) => void
  addPoll: (question: string, options: string[]) => void
  reset: () => void
}

export const useGroup = create<GroupState>()(
  persist(
    (set) => ({
      myVotes: {},
      liked: {},
      ideasAdded: {},
      customPolls: [],

      vote: (pollId, option) =>
        set((s) => {
          const myVotes = { ...s.myVotes }
          if (myVotes[pollId] === option) delete myVotes[pollId]
          else myVotes[pollId] = option
          return { myVotes }
        }),
      toggleLike: (ideaId) => set((s) => ({ liked: { ...s.liked, [ideaId]: !s.liked[ideaId] } })),
      addIdeaToDay: (ideaId, day) => set((s) => ({ ideasAdded: { ...s.ideasAdded, [ideaId]: day } })),
      addPoll: (question, options) =>
        set((s) => ({
          customPolls: [
            {
              id: `c${Date.now().toString(36)}`,
              question,
              askedBy: ME,
              when: 'just now',
              open: true,
              options: options.map((label) => ({ label, voters: [] })),
            },
            ...s.customPolls,
          ],
        })),
      reset: () => set({ myVotes: {}, liked: {}, ideasAdded: {}, customPolls: [] }),
    }),
    { name: 'postmark-group', version: 1 },
  ),
)

/** All polls with Isuru's vote merged into the voter lists. */
export function pollsWithMyVotes(customPolls: Poll[], myVotes: Record<string, number>): Poll[] {
  const base: Poll[] = [...customPolls, ...POLLS.map((p) => ({ ...p, options: p.options.map((o) => ({ ...o })) }))]
  return base.map((p) => {
    if (!p.open || myVotes[p.id] === undefined) return p
    return {
      ...p,
      options: p.options.map((o, i) => ({
        ...o,
        voters: i === myVotes[p.id] ? [...o.voters.filter((v) => v !== ME), ME] : o.voters.filter((v) => v !== ME),
      })),
    }
  })
}

/** Open polls Isuru still has to vote on (the count on the "Together" tab). */
export function openVoteCount(customPolls: Poll[], myVotes: Record<string, number>) {
  return pollsWithMyVotes(customPolls, myVotes).filter((p) => p.open && !p.options.some((o) => o.voters.includes(ME))).length
}

/** Like count for an idea including Isuru's like. */
export function likeCount(ideaId: string, liked: Record<string, boolean>) {
  const base = IDEAS_BOARD.find((i) => i.id === ideaId)?.likes ?? 0
  return base + (liked[ideaId] ? 1 : 0)
}
