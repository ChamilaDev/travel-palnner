import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { BOOKINGS } from '@/data/trip'
import type { Currency } from '@/lib/utils'

interface MoneyState {
  /** Bookings marked booked in the app (on top of those already booked in trip.ts) */
  booked: string[]
  /** Debtor ids whose debt to Nadia is settled */
  settled: string[]
  currency: Currency

  book: (id: string) => void
  settle: (from: string) => void
  setCurrency: (c: Currency) => void
  reset: () => void
}

export const useMoney = create<MoneyState>()(
  persist(
    (set) => ({
      booked: [],
      settled: [],
      currency: 'EUR',
      book: (id) => set((s) => (s.booked.includes(id) ? s : { booked: [...s.booked, id] })),
      settle: (from) => set((s) => (s.settled.includes(from) ? s : { settled: [...s.settled, from] })),
      setCurrency: (currency) => set({ currency }),
      reset: () => set({ booked: [], settled: [], currency: 'EUR' }),
    }),
    { name: 'postmark-money', version: 1 },
  ),
)

export const isBooked = (id: string, booked: string[]) =>
  booked.includes(id) || BOOKINGS.some((b) => b.id === id && b.booked)

/** "4 of 9" */
export function bookedCount(booked: string[]) {
  return { done: BOOKINGS.filter((b) => isBooked(b.id, booked)).length, total: BOOKINGS.length }
}
