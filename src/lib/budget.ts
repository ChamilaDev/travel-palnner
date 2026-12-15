// Budget maths, derived from trip.ts in one place so every screen agrees.
//
//   categories 3,280 + 920 + 1,080 + 348 + 151 + 120 = €5,899  → €1,475 each (of 4)
//   paid so far (bookings booked in trip.ts)           = €4,332  → fair share €1,083
//   Isuru paid 540 → owes 543 · Mei 380 → 703 · Tom 132 → 951 · Nadia paid 3,280 → owed 2,197
import { BOOKINGS, BUDGET, PEOPLE, SETTLE_UP, TRIP } from '@/data/trip'

export const TOTAL = BUDGET.categories.reduce((n, c) => n + c.amount, 0)
export const EACH = TOTAL / TRIP.people
/** The group's spending cap (budgetTotal) and the brief's per-person budget */
export const CAP = TRIP.budgetTotal
export const CAP_EACH = CAP / TRIP.people
export const UNDER_EACH = (CAP - TOTAL) / TRIP.people

/** What has actually been paid: the bookings already booked when the trip was shared. */
const PAID_BOOKINGS = BOOKINGS.filter((b) => b.booked && b.paidBy)
export const PAID = PAID_BOOKINGS.reduce((n, b) => n + b.amount, 0)
export const FAIR_SHARE = PAID / TRIP.people

/** Each person's balance: paid minus fair share (negative = owes). */
export const BALANCES = Object.fromEntries(
  PEOPLE.map((p) => [p.id, PAID_BOOKINGS.filter((b) => b.paidBy === p.id).reduce((n, b) => n + b.amount, 0) - FAIR_SHARE]),
) as Record<string, number>

/** Debts to settle (from trip.ts, checked against the balances above). */
export const DEBTS = SETTLE_UP

/** Food at €45 a day each, local transport as given. */
export const FOOD_EST = BUDGET.foodPerPersonPerDay * TRIP.people * 6

if (import.meta.env.DEV) {
  const check = (ok: boolean, what: string) => {
    if (!ok) console.error(`[budget] maths does not hold: ${what}`)
  }
  check(TOTAL === 5899, `categories sum to ${TOTAL}, expected 5,899`)
  check(Math.round(EACH) === 1475, `each is ${EACH}, expected 1,475`)
  check(PAID === 4332, `paid so far is ${PAID}, expected 4,332`)
  check(Math.round(FAIR_SHARE) === 1083, `fair share is ${FAIR_SHARE}, expected 1,083`)
  for (const d of SETTLE_UP) {
    check(Math.round(-BALANCES[d.from]) === d.amount, `${d.from} owes ${-BALANCES[d.from]}, trip.ts says ${d.amount}`)
  }
  check(FOOD_EST === BUDGET.categories.find((c) => c.name.startsWith('Food'))?.amount, 'food estimate')
}
