import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { PlanStop } from '@/lib/plan-types'
import { cn } from '@/lib/utils'

interface DayMapProps {
  stops: PlanStop[]
  /** Accessible name, e.g. "Map of day 3 in Sintra" */
  label: string
  selectedId?: string | null
  /** Show the "Saved for offline" pill */
  offline?: boolean
  /** Zoom in / out buttons */
  zoomable?: boolean
  className?: string
}

const ZOOMS = [1, 1.25, 1.6, 2]

/**
 * Hand-drawn schematic map of one day: water, parks, roads, a flowing dashed route and numbered pins.
 * Pins come from stop.map.x/y on a 640×640 board. Keep this API so a real map (MapLibre) can replace it.
 */
export function DayMap({ stops, label, selectedId, offline = false, zoomable = false, className }: DayMapProps) {
  const [zoom, setZoom] = React.useState(0)
  // Zoom towards the middle of the day's pins.
  const cx = stops.length ? stops.reduce((n, s) => n + s.map.x, 0) / stops.length : 320
  const cy = stops.length ? stops.reduce((n, s) => n + s.map.y, 0) / stops.length : 320
  const size = 640 / ZOOMS[zoom]
  const vx = Math.min(640 - size, Math.max(0, cx - size / 2))
  const vy = Math.min(640 - size, Math.max(0, cy - size / 2))
  const route = stops.length > 1 ? 'M' + stops.map((s) => `${s.map.x} ${s.map.y}`).join(' L') : ''
  const description = `${label}. ${stops.map((s, i) => `${i + 1}, ${s.name}`).join('; ')}.`

  return (
    <div className={cn('relative overflow-hidden bg-map-land', className)}>
      <svg
        viewBox={`${vx} ${vy} ${size} ${size}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={description}
        className="absolute inset-0 h-full w-full font-sans"
      >
        <path d="M0 560 C 160 520, 300 600, 640 540 L640 640 L0 640z" fill="var(--map-water)" />
        <g fill="none" stroke="var(--map-road)" strokeWidth="10" strokeLinecap="round">
          <path d="M40 200 L600 260" />
          <path d="M200 40 L260 600" />
          <path d="M420 40 L380 580" />
          <path d="M60 420 L600 380" />
        </g>
        <g fill="none" stroke="var(--map-road)" strokeOpacity=".7" strokeWidth="5">
          <path d="M100 80 L560 120" />
          <path d="M320 40 L330 560" />
          <path d="M520 40 L500 560" />
        </g>
        <rect x="90" y="250" width="90" height="70" rx="12" fill="var(--map-park)" />
        {route && (
          <path
            d={route}
            fill="none"
            stroke="var(--blue)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="9 7"
            className="animate-dash"
          />
        )}
        <AnimatePresence initial={true}>
          {stops.map((s, i) => {
            const selected = s.id === selectedId
            const changed = !!s.tag
            const r = selected ? 21 : 17
            return (
              <motion.g
                key={s.id}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1], delay: 0.15 + i * 0.08 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <circle
                  cx={s.map.x}
                  cy={s.map.y}
                  r={r}
                  fill={selected ? 'var(--blue)' : changed ? 'var(--green)' : 'var(--ink)'}
                  stroke="var(--surface)"
                  strokeWidth="3"
                />
                <text
                  x={s.map.x}
                  y={s.map.y + 5}
                  textAnchor="middle"
                  fontSize={selected ? 16 : 14}
                  fontWeight="700"
                  fill="var(--surface)"
                >
                  {i + 1}
                </text>
              </motion.g>
            )
          })}
        </AnimatePresence>
      </svg>
      {offline && (
        <span className="absolute bottom-3 left-3 inline-flex h-9 items-center gap-2 rounded-full bg-surface px-3 text-[13.5px] text-ink shadow-pop">
          <WifiOff className="size-4" strokeWidth={1.6} aria-hidden />
          Saved for offline
        </span>
      )}
      {zoomable && (
        <div className="absolute top-3 right-3 flex gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Zoom in"
            disabled={zoom === ZOOMS.length - 1}
            onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))}
            className="bg-surface hover:bg-surface/80"
          >
            <Plus aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Zoom out"
            disabled={zoom === 0}
            onClick={() => setZoom((z) => Math.max(0, z - 1))}
            className="bg-surface hover:bg-surface/80"
          >
            <Minus aria-hidden />
          </Button>
        </div>
      )}
    </div>
  )
}
