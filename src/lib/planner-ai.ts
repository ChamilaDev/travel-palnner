// "Ask for a change": the one seam between the planner UI and the drafting engine.
//
// For the demo this matches the request against ASK_PRESETS and applies a canned edit.
// To use a real model, replace the body of requestChange with a call to your endpoint
// (send the day's stops and the text, get back the new stops and a one-line reply).
// The signature, the 600 ms "drafting" wait and the ChangeResult shape stay the same.
import { ASK_PRESETS } from '@/data/trip'
import type { AskEffect, ChangeResult, PlanStop } from '@/lib/plan-types'
import { toMinutes } from '@/lib/utils'

const DRAFT_DELAY_MS = 600

/** Kinds the day is built around; "slower" never drops these. */
const ANCHORS = new Set<PlanStop['kind']>(['fly', 'stay', 'train'])

export const TILE_MUSEUM_BACKUP: Omit<PlanStop, 'id'> = {
  time: '16:30',
  kind: 'see',
  name: 'National Tile Museum',
  note: 'Indoor backup if it rains · 1 h 30',
  groupCost: 40,
  legToNext: 'Taxi, 15 min',
  map: { x: 560, y: 220 },
  image: '/images/places/tile-museum.jpg',
  tag: 'Backup',
}

export function matchPreset(text: string): AskEffect | null {
  const preset = ASK_PRESETS.find((p) => p.match.test(text))
  return preset ? preset.effect : null
}

/** Insert a stop so the day stays in time order. */
export function insertByTime(stops: PlanStop[], stop: PlanStop): PlanStop[] {
  const at = stops.findIndex((s) => toMinutes(s.time) > toMinutes(stop.time))
  return at === -1 ? [...stops, stop] : [...stops.slice(0, at), stop, ...stops.slice(at)]
}

function dropOneStop(stops: PlanStop[]): ChangeResult {
  // The last stop that isn't an anchor (flight, stay, train) and isn't the day's final stop.
  const idx = stops.findLastIndex((s, i) => i > 0 && i < stops.length - 1 && !ANCHORS.has(s.kind))
  if (stops.length < 3 || idx < 1) {
    return { ok: false, stops, reply: 'This day is already light. There is nothing left to drop without missing a train or a check-in.' }
  }
  const dropped = stops[idx]
  const prev = stops[idx - 1]
  const next = stops.slice(0, idx - 1)
  next.push({ ...prev, legToNext: dropped.legToNext ?? prev.legToNext, tag: 'Longer here' })
  next.push(...stops.slice(idx + 1))
  return {
    ok: true,
    effect: 'drop-one-stop',
    stops: next,
    reply: `Dropped ${dropped.name}. ${prev.name} now has more time, so the day ends earlier.`,
  }
}

function vegetarianLunch(stops: PlanStop[]): ChangeResult {
  const idx = stops.findIndex((s) => s.kind === 'food')
  if (idx === -1) {
    return { ok: false, stops, reply: 'There is no meal planned on this day yet, so there is nothing to swap.' }
  }
  const old = stops[idx]
  const meal = toMinutes(old.time) < 16 * 60 ? 'lunch' : 'dinner'
  const next = stops.slice()
  next[idx] = {
    ...old,
    name: `Vegetarian ${meal} at a local tasca`,
    note: 'Veggie plates and soups · same time, same area',
    tag: 'Vegetarian',
  }
  return {
    ok: true,
    effect: 'vegetarian-lunch',
    stops: next,
    reply: `Swapped ${old.name} for a vegetarian tasca nearby, still at ${old.time}.`,
  }
}

function rainyBackup(stops: PlanStop[]): ChangeResult {
  if (stops.some((s) => s.tag === 'Backup')) {
    return { ok: false, stops, reply: 'This day already has a rainy-day backup.' }
  }
  const backup: PlanStop = { ...TILE_MUSEUM_BACKUP, id: `backup-${Date.now().toString(36)}` }
  return {
    ok: true,
    effect: 'rainy-backup',
    stops: insertByTime(stops, backup),
    reply: 'Added the National Tile Museum at 16:30 as an indoor backup if it rains.',
  }
}

/** Apply a change synchronously (used by requestChange and handy in tests). */
export function applyChange(dayStops: PlanStop[], text: string): ChangeResult {
  switch (matchPreset(text)) {
    case 'drop-one-stop':
      return dropOneStop(dayStops)
    case 'vegetarian-lunch':
      return vegetarianLunch(dayStops)
    case 'rainy-backup':
      return rainyBackup(dayStops)
    default:
      return {
        ok: false,
        stops: dayStops,
        reply: 'I can make the day slower, swap a meal for vegetarian, or add a rainy-day backup. Try one of those.',
      }
  }
}

/**
 * Ask Postmark to change one day. Resolves after the drafting delay.
 * Pass an AbortSignal to cancel (the promise then rejects with an AbortError).
 */
export function requestChange(dayStops: PlanStop[], text: string, signal?: AbortSignal): Promise<ChangeResult> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'))
    const timer = setTimeout(() => resolve(applyChange(dayStops, text)), DRAFT_DELAY_MS)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}
