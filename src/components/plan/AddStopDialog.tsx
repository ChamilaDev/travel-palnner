import * as React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { KIND_LABEL, type StopKind } from '@/data/trip'
import { usePlan } from '@/store/plan'

const KINDS = Object.keys(KIND_LABEL) as StopKind[]

const schema = z.object({
  name: z.string().trim().min(2, 'Give the stop a name.').max(60, 'Keep it under 60 characters.'),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24-hour time, like 16:30.'),
  kind: z.enum(KINDS as [StopKind, ...StopKind[]]),
  note: z.string().trim().max(80, 'Keep the note short.'),
  cost: z.string().trim().regex(/^\d{0,5}$/, 'Whole euros for the group, or leave it empty.'),
})
type Values = z.infer<typeof schema>

/** A dialog to add a stop of your own to the day, placed in time order. */
export function AddStopDialog({ day, count }: { day: number; count: number }) {
  const [open, setOpen] = React.useState(false)
  const addStop = usePlan((s) => s.addStop)
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', time: '16:00', kind: 'see', note: '', cost: '' },
  })

  const submit = (v: Values) => {
    // No geocoding in the demo: put the pin on a free spot near the middle of the board.
    addStop(day, {
      time: v.time,
      kind: v.kind,
      name: v.name,
      note: v.note || 'Added by you',
      groupCost: v.cost ? Number(v.cost) : 0,
      map: { x: 220 + ((count * 97) % 240), y: 220 + ((count * 61) % 180) },
    })
    setOpen(false)
    reset()
  }

  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`add-${k}-err`} className="text-xs text-red">
        {errors[k]?.message}
      </p>
    ) : null

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) reset()
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Plus aria-hidden />
          Add a stop
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-surface sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle className="font-serif text-[30px] font-normal">Add a stop to day {day}</DialogTitle>
          <DialogDescription>It goes in time order. You can drag it anywhere after.</DialogDescription>
        </DialogHeader>
        <form id="add-stop" onSubmit={handleSubmit(submit)} className="grid grid-cols-2 gap-4" noValidate>
          <div className="col-span-2 flex flex-col gap-2">
            <Label htmlFor="add-name">What</Label>
            <Input
              id="add-name"
              placeholder="Coffee at A Brasileira"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'add-name-err' : undefined}
              {...register('name')}
            />
            {err('name')}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="add-time">Time</Label>
            <Input
              id="add-time"
              inputMode="numeric"
              placeholder="16:00"
              aria-invalid={!!errors.time}
              aria-describedby={errors.time ? 'add-time-err' : undefined}
              {...register('time')}
            />
            {err('time')}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="add-kind">Kind</Label>
            <Controller
              control={control}
              name="kind"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="add-kind" className="w-full" onBlur={field.onBlur}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {KINDS.map((k) => (
                      <SelectItem key={k} value={k}>
                        {KIND_LABEL[k]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="add-note">Note</Label>
            <Input id="add-note" placeholder="Optional" aria-invalid={!!errors.note} {...register('note')} />
            {err('note')}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="add-cost">Cost for the group (€)</Label>
            <Input
              id="add-cost"
              inputMode="numeric"
              placeholder="0"
              aria-invalid={!!errors.cost}
              aria-describedby={errors.cost ? 'add-cost-err' : undefined}
              {...register('cost')}
            />
            {err('cost')}
          </div>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button type="submit" form="add-stop">
            Add to day {day}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
