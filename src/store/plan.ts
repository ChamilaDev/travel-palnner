import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DAYS, IDEAS_BOARD } from '@/data/trip'
import type { ChangeTag, PlanStop } from '@/lib/plan-types'
import { insertByTime } from '@/lib/planner-ai'

type StopsByDay = Record<number, PlanStop[]>

/** One undoable change: the day's stops as they were before it. */
interface HistoryEntry {
  day: number
  prev: PlanStop[]
  label: string
}

/** Saved places waiting on the shelf (ids from IDEAS_BOARD). */
const START_SHELF = ['i4', 'i3', 'i2']
const HISTORY_LIMIT = 40

const seedStops = (): StopsByDay => Object.fromEntries(DAYS.map((d) => [d.n, d.stops.map((s) => ({ ...s }))]))

interface PlanState {
  stopsByDay: StopsByDay
  selectedDay: number
  selectedStopId: string | null
  history: HistoryEntry[]
  /** Reply line from the last change, shown in green under the AskBar */
  lastReply: string | null
  shelf: string[]

  selectDay: (day: number) => void
  selectStop: (id: string | null) => void
  /** Replace a day's stops as one undoable change. */
  commit: (day: number, stops: PlanStop[], label: string, reply?: string) => void
  moveStop: (day: number, from: number, to: number) => void
  /** Add a stop of your own in time order, tagged "Added", and select it. */
  addStop: (day: number, stop: Omit<PlanStop, 'id' | 'tag'>) => void
  removeStop: (day: number, id: string) => void
  /** Swap a stop for an alternative; it keeps its time and map position and is tagged "Swapped". */
  swapStop: (day: number, id: string, alt: Partial<PlanStop> & Pick<PlanStop, 'name'>) => void
  /** Put an idea (from IDEAS_BOARD) into a day at 17:00; it leaves the shelf if it was there. */
  addIdea: (ideaId: string, day: number) => void
  /** Move an idea from the shelf into the selected day at 17:00. */
  addFromShelf: (ideaId: string) => void
  undo: () => void
  clearReply: () => void
  reset: () => void
}

export const usePlan = create<PlanState>()(
  persist(
    (set, get) => ({
      stopsByDay: seedStops(),
      selectedDay: 3,
      selectedStopId: null,
      history: [],
      lastReply: null,
      shelf: START_SHELF,

      selectDay: (day) => set({ selectedDay: day, selectedStopId: null, lastReply: null }),
      selectStop: (id) => set({ selectedStopId: id }),

      commit: (day, stops, label, reply) =>
        set((s) => ({
          stopsByDay: { ...s.stopsByDay, [day]: stops },
          history: [...s.history, { day, prev: s.stopsByDay[day] ?? [], label }].slice(-HISTORY_LIMIT),
          lastReply: reply ?? null,
        })),

      moveStop: (day, from, to) => {
        const stops = get().stopsByDay[day] ?? []
        if (from === to || to < 0 || to >= stops.length) return
        const next = stops.slice()
        const [moved] = next.splice(from, 1)
        next.splice(to, 0, moved)
        const where = to < from ? 'earlier' : 'later'
        get().commit(day, next, `Moved ${moved.name}`, `Moved “${moved.name}” ${where}. Times will re-check when you save.`)
      },

      addStop: (day, input) => {
        const stop: PlanStop = { ...input, id: `custom-${Date.now().toString(36)}`, tag: 'Added' }
        const stops = get().stopsByDay[day] ?? []
        get().commit(day, insertByTime(stops, stop), `Added ${stop.name}`, `Added “${stop.name}” at ${stop.time}.`)
        set({ selectedStopId: stop.id })
      },

      removeStop: (day, id) => {
        const stops = get().stopsByDay[day] ?? []
        const gone = stops.find((s) => s.id === id)
        if (!gone) return
        get().commit(day, stops.filter((s) => s.id !== id), `Removed ${gone.name}`, `Removed “${gone.name}”.`)
        if (get().selectedStopId === id) set({ selectedStopId: null })
      },

      swapStop: (day, id, alt) => {
        const stops = get().stopsByDay[day] ?? []
        const old = stops.find((s) => s.id === id)
        if (!old) return
        const tag: ChangeTag = 'Swapped'
        const next = stops.map((s) => (s.id === id ? { ...s, ...alt, id: s.id, time: s.time, map: s.map, tag } : s))
        get().commit(day, next, `Swapped ${old.name}`, `Swapped “${old.name}” for ${alt.name}, same time (${old.time}).`)
      },

      addIdea: (ideaId, day) => {
        const idea = IDEAS_BOARD.find((i) => i.id === ideaId)
        if (!idea) return
        const stop: PlanStop = {
          id: `added-${ideaId}-${Date.now().toString(36)}`,
          time: '17:00',
          kind: 'see',
          name: idea.name,
          note: 'Added from the ideas shelf',
          groupCost: 0,
          map: { x: 520, y: 260 },
          image: idea.image,
          tag: 'Added',
        }
        get().commit(day, insertByTime(get().stopsByDay[day] ?? [], stop), `Added ${idea.name}`, `Added “${idea.name}” at 17:00.`)
        set((s) => ({ shelf: s.shelf.filter((x) => x !== ideaId) }))
      },

      addFromShelf: (ideaId) => get().addIdea(ideaId, get().selectedDay),

      undo: () => {
        const { history } = get()
        const last = history[history.length - 1]
        if (!last) return
        set((s) => {
          // Anything added from the shelf in that change goes back on the shelf.
          const now = s.stopsByDay[last.day] ?? []
          const returned = now
            .filter((st) => st.id.startsWith('added-') && !last.prev.some((p) => p.id === st.id))
            .map((st) => st.id.split('-')[1])
            .filter((id) => IDEAS_BOARD.some((i) => i.id === id) && !s.shelf.includes(id))
          return {
            stopsByDay: { ...s.stopsByDay, [last.day]: last.prev },
            history: history.slice(0, -1),
            selectedDay: last.day,
            lastReply: `Undone: ${last.label.charAt(0).toLowerCase()}${last.label.slice(1)}.`,
            shelf: [...s.shelf, ...returned],
          }
        })
      },

      clearReply: () => set({ lastReply: null }),
      reset: () =>
        set({ stopsByDay: seedStops(), selectedDay: 3, selectedStopId: null, history: [], lastReply: null, shelf: START_SHELF }),
    }),
    {
      name: 'postmark-plan',
      version: 1,
      partialize: ({ stopsByDay, selectedDay, history, shelf }) => ({ stopsByDay, selectedDay, history, shelf }),
    },
  ),
)

/** Stops of one day (stable reference from the store). */
export const useDayStops = (day: number) => usePlan((s) => s.stopsByDay[day] ?? EMPTY)
const EMPTY: PlanStop[] = []

/** The day an idea was added to, if it is in the plan. */
export function dayOfIdea(stopsByDay: Record<number, PlanStop[]>, ideaId: string): number | null {
  for (const [day, stops] of Object.entries(stopsByDay)) {
    if (stops.some((s) => s.id.startsWith(`added-${ideaId}-`))) return Number(day)
  }
  return null
}
