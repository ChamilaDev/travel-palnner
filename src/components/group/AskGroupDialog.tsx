import * as React from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, X } from 'lucide-react'
import { toast } from 'sonner'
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
import { useGroup } from '@/store/group'

const schema = z.object({
  question: z.string().trim().min(5, 'Ask a question of at least a few words.').max(120, 'Keep it under 120 characters.'),
  options: z
    .array(z.object({ label: z.string().trim().min(1, 'Fill in this option, or remove it.').max(60, 'Keep it short.') }))
    .min(2, 'Give at least two options.')
    .max(4, 'Four options at most.')
    .refine((opts) => new Set(opts.map((o) => o.label.trim().toLowerCase())).size === opts.length, 'Each option should be different.'),
})
type Values = z.infer<typeof schema>

const EMPTY: Values = { question: '', options: [{ label: '' }, { label: '' }] }

/** "Ask the group something": a question with 2–4 options that becomes an open poll. */
export function AskGroupDialog() {
  const [open, setOpen] = React.useState(false)
  const addPoll = useGroup((s) => s.addPoll)
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: EMPTY })
  const { fields, append, remove } = useFieldArray({ control, name: 'options' })

  const submit = (v: Values) => {
    addPoll(
      v.question.trim(),
      v.options.map((o) => o.label.trim()),
    )
    toast.success('Question sent to the group', { description: 'Nadia, Mei and Tom can vote now.' })
    setOpen(false)
    reset(EMPTY)
  }

  const listError = errors.options?.root?.message ?? errors.options?.message

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) reset(EMPTY)
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus aria-hidden />
          Ask the group something
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-surface sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-serif text-[30px] font-normal">Ask the group</DialogTitle>
          <DialogDescription>Everyone gets a vote. Two to four options.</DialogDescription>
        </DialogHeader>
        <form id="ask-group" onSubmit={handleSubmit(submit)} className="flex flex-col gap-5" noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ask-q">Question</Label>
            <Input
              id="ask-q"
              placeholder="Dinner on day 2: seafood or petiscos?"
              aria-invalid={!!errors.question}
              aria-describedby={errors.question ? 'ask-q-err' : undefined}
              {...register('question')}
            />
            {errors.question && (
              <p id="ask-q-err" className="text-xs text-red">
                {errors.question.message}
              </p>
            )}
          </div>
          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2 text-sm font-semibold">Options</legend>
            {fields.map((f, i) => {
              const err = errors.options?.[i]?.label
              return (
                <div key={f.id} className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <Input
                      aria-label={`Option ${i + 1}`}
                      placeholder={`Option ${i + 1}`}
                      aria-invalid={!!err}
                      aria-describedby={err ? `ask-o${i}-err` : undefined}
                      {...register(`options.${i}.label`)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={fields.length <= 2}
                      aria-label={`Remove option ${i + 1}`}
                      onClick={() => remove(i)}
                    >
                      <X aria-hidden />
                    </Button>
                  </div>
                  {err && (
                    <p id={`ask-o${i}-err`} className="text-xs text-red">
                      {err.message}
                    </p>
                  )}
                </div>
              )
            })}
            {listError && <p className="text-xs text-red">{listError}</p>}
            {fields.length < 4 && (
              <div>
                <Button type="button" variant="outline" size="sm" onClick={() => append({ label: '' })}>
                  <Plus aria-hidden />
                  Add an option
                </Button>
              </div>
            )}
          </fieldset>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button type="submit" form="ask-group">
            Send to the group
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
