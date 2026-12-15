import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { BUDGET } from '@/data/trip'

/** Our type scale utilities (text-d1 … text-h3) are font sizes, not colours, so later sizes override them. */
const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: ['d1', 'd2', 'h1', 'h2', 'h3'] }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type Currency = 'EUR' | 'LKR'

/** €1,475 */
export function formatEUR(n: number) {
  return '€' + Math.round(n).toLocaleString('en-US')
}

/** Rs 486,750 (approximate, from EUR at BUDGET.lkrRate) */
export function formatLKR(eur: number) {
  return 'Rs ' + Math.round(eur * BUDGET.lkrRate).toLocaleString('en-US')
}

/** Format an EUR amount in the chosen display currency. */
export function formatMoney(eur: number, currency: Currency) {
  return currency === 'EUR' ? formatEUR(eur) : formatLKR(eur)
}

/** Whole days from today (local) until an ISO date like "2027-03-14". Never negative. */
export function daysUntil(iso: string, from: Date = new Date()) {
  const [y, m, d] = iso.split('-').map(Number)
  const target = new Date(y, m - 1, d)
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  return Math.max(0, Math.round((target.getTime() - today.getTime()) / 86_400_000))
}

/** "08:40" → minutes after midnight */
export function toMinutes(time: string) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}
