import { DAYS } from '@/data/trip'
import { cn } from '@/lib/utils'

interface DayPickerProps {
  selected: number
  onSelect: (day: number) => void
  className?: string
}

/** Desktop: the six days stacked in the left column. The selected day is ink. */
export function DayList({ selected, onSelect, className }: DayPickerProps) {
  return (
    <nav aria-label="Days" className={cn('flex flex-col gap-1.5', className)}>
      {DAYS.map((d) => {
        const on = d.n === selected
        return (
          <button
            key={d.n}
            type="button"
            aria-pressed={on}
            aria-label={`Day ${d.n}, ${d.city}, ${d.date}`}
            onClick={() => onSelect(d.n)}
            className={cn(
              'flex items-center gap-3 rounded-[14px] p-2.5 text-left transition-colors duration-200',
              on ? 'bg-ink text-white' : 'text-ink hover:bg-sunken',
            )}
          >
            <span className="w-[30px] font-serif text-[34px] leading-none">{d.n}</span>
            <span className="flex min-w-0 grow flex-col">
              <b className="truncate text-[13.5px] font-semibold">{d.city}</b>
              <span className="truncate text-xs opacity-75">{d.date}</span>
            </span>
            <span className="text-xs tabular-nums opacity-80">{d.weather}</span>
          </button>
        )
      })}
    </nav>
  )
}

/** Under 1024px: the days as a row of tabs-like buttons above the list. */
export function DayTabs({ selected, onSelect, className }: DayPickerProps) {
  return (
    <nav aria-label="Days" className={cn('-mx-5 overflow-x-auto px-5 md:-mx-10 md:px-10', className)}>
      <div className="flex w-max gap-1.5">
        {DAYS.map((d) => {
          const on = d.n === selected
          return (
            <button
              key={d.n}
              type="button"
              aria-pressed={on}
              aria-label={`Day ${d.n}, ${d.city}, ${d.date}`}
              onClick={() => onSelect(d.n)}
              className={cn(
                'flex h-[52px] items-center gap-2 rounded-[14px] border px-3 text-left transition-colors',
                on ? 'border-ink bg-ink text-white' : 'border-line bg-surface hover:border-ink-4',
              )}
            >
              <span className="font-serif text-[26px] leading-none">{d.n}</span>
              <span className="flex flex-col leading-tight">
                <b className="text-[13px] font-semibold">{d.city}</b>
                <span className="text-[11px] opacity-75">{d.date.slice(0, 3)}</span>
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
