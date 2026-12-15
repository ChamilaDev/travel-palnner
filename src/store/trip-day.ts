import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** Phone screens during the trip: the day's checklist and the ticket wallet. */
interface TripDayState {
  /** Stop ids ticked off today */
  checked: string[]
  /** Index into DAY3_TICKETS of the ticket at the front of the stack */
  frontTicket: number

  toggleCheck: (stopId: string) => void
  setFrontTicket: (i: number) => void
  reset: () => void
}

export const useTripDay = create<TripDayState>()(
  persist(
    (set) => ({
      checked: ['d3s1'],
      frontTicket: 0,
      toggleCheck: (id) =>
        set((s) => ({ checked: s.checked.includes(id) ? s.checked.filter((x) => x !== id) : [...s.checked, id] })),
      setFrontTicket: (frontTicket) => set({ frontTicket }),
      reset: () => set({ checked: ['d3s1'], frontTicket: 0 }),
    }),
    { name: 'postmark-trip-day', version: 1 },
  ),
)
