import { BedDouble, Camera, Compass, Footprints, Plane, Sun, TrainFront, Utensils, type LucideIcon } from 'lucide-react'
import type { StopKind } from '@/data/trip'
import type { TagTone } from '@/components/ui/tag'

export const KIND_ICON: Record<StopKind, LucideIcon> = {
  fly: Plane,
  stay: BedDouble,
  walk: Footprints,
  see: Camera,
  food: Utensils,
  train: TrainFront,
  view: Sun,
  tour: Compass,
}

/** Tag tone per kind (as in the reference: flights/trains blue, stays green, sights orange, food sun). */
export const KIND_TONE: Record<StopKind, TagTone> = {
  fly: 'blue',
  stay: 'green',
  walk: 'neutral',
  see: 'orange',
  food: 'sun',
  train: 'blue',
  view: 'orange',
  tour: 'orange',
}
