import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Loader2, PenTool, Plus, Undo2 } from 'lucide-react'
import { toast } from 'sonner'
import { Logo, LogoMark, Postcard, Postmark, Stamp, WavyLines } from '@/components/brand'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteNav } from '@/components/layout/SiteNav'
import { Avatar, AvatarStack } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Chip } from '@/components/ui/chip'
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
import { PhotoFrame } from '@/components/ui/photo-frame'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Segmented } from '@/components/ui/segmented'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tag, type TagTone } from '@/components/ui/tag'
import { Textarea } from '@/components/ui/textarea'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { ASK_PRESETS, BUDGET, KIND_LABEL, PEOPLE, TRIP } from '@/data/trip'
import type { ChangeTag } from '@/lib/plan-types'
import { requestChange } from '@/lib/planner-ai'
import { pop } from '@/lib/motion'
import { cn, formatMoney, type Currency } from '@/lib/utils'
import { BRIEF_LABELS, BRIEF_OPTIONS, briefWords, useBrief, type BriefKey } from '@/store/brief'
import { openVoteCount, useGroup } from '@/store/group'
import { useMoney } from '@/store/money'
import { useDayStops, usePlan } from '@/store/plan'

function Section({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`${id}-h`} className="border-t border-line py-12">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id={`${id}-h`} className="text-h1">
          {title}
        </h2>
        {note && <p className="max-w-[520px] text-[13.5px] text-ink-3">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function Specimen({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-5', className)}>
      <span className="mono-label text-ink-3">{label}</span>
      {children}
    </div>
  )
}

/* ---------- Brief tokens (brief store) ---------- */

function BriefToken({ k }: { k: BriefKey }) {
  const word = useBrief((s) => briefWords(s.index)[k])
  const cycle = useBrief((s) => s.cycle)
  return (
    <button
      type="button"
      onClick={() => cycle(k)}
      aria-label={`Change ${BRIEF_LABELS[k]}: ${word}`}
      className="token focus-visible:ring-2 focus-visible:ring-blue focus-visible:outline-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className="inline-block"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

function BriefDemo() {
  const reset = useBrief((s) => s.reset)
  const T = BriefToken
  return (
    <Specimen label="Brief sentence · store/brief.ts">
      <p className="font-serif text-[30px] leading-[1.25]">
        I want <T k="days" /> days in <T k="where" /> with <T k="who" />, at a <T k="pace" /> pace. We love{' '}
        <T k="love" />, and we’d spend about <T k="budget" /> each.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-ink-3">
          Tap any underlined word to change it · {Object.values(BRIEF_OPTIONS).reduce((n, o) => n * o.length, 1)} combinations
        </span>
        <Button variant="ghost" size="sm" onClick={reset}>
          Reset brief
        </Button>
      </div>
    </Specimen>
  )
}

/* ---------- requestChange (lib/planner-ai.ts + plan store) ---------- */

const TAG_TONE: Record<ChangeTag, TagTone> = {
  'Longer here': 'green',
  Vegetarian: 'green',
  Backup: 'green',
  Swapped: 'blue',
  Added: 'sun',
}

function AskDemo() {
  const day = 3
  const stops = useDayStops(day)
  const commit = usePlan((s) => s.commit)
  const undo = usePlan((s) => s.undo)
  const reset = usePlan((s) => s.reset)
  const canUndo = usePlan((s) => s.history.length > 0)
  const lastReply = usePlan((s) => s.lastReply)
  const [text, setText] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [miss, setMiss] = React.useState<string | null>(null)
  const abort = React.useRef<AbortController | null>(null)

  React.useEffect(() => () => abort.current?.abort(), [])

  const ask = async (value: string) => {
    if (!value.trim() || busy) return
    abort.current?.abort()
    const ctrl = new AbortController()
    abort.current = ctrl
    setBusy(true)
    setMiss(null)
    try {
      const res = await requestChange(stops, value, ctrl.signal)
      if (res.ok) {
        commit(day, res.stops, value, res.reply)
        setText('')
      } else setMiss(res.reply)
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) throw e
    } finally {
      if (abort.current === ctrl) setBusy(false)
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <Specimen label="Day 3 · store/plan.ts">
        <ol className="flex flex-col">
          <AnimatePresence initial={false}>
            {stops.map((s) => (
              <motion.li
                key={s.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-2.5 py-2',
                  s.tag && s.tag !== 'Added' && 'bg-green-soft',
                )}
              >
                <span className="w-12 font-mono text-xs text-ink-3">{s.time}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{s.name}</span>
                  <span className="block truncate text-xs text-ink-3">{s.note}</span>
                </span>
                {s.tag ? <Tag tone={TAG_TONE[s.tag]}>{s.tag}</Tag> : <Tag>{KIND_LABEL[s.kind]}</Tag>}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </Specimen>
      <Specimen label="AskBar · lib/planner-ai.ts requestChange()">
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            void ask(text)
          }}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sunken text-ink" aria-hidden>
            <PenTool className="size-[18px]" strokeWidth={1.6} />
          </span>
          <Label htmlFor="kit-ask" className="sr-only">
            Ask for a change to day 3
          </Label>
          <Input id="kit-ask" placeholder="Ask for a change…" value={text} onChange={(e) => setText(e.target.value)} />
          <Button type="submit" variant="blue" disabled={busy || !text.trim()}>
            {busy ? <Loader2 className="animate-spin" aria-hidden /> : null}
            {busy ? 'Drafting' : 'Change it'}
          </Button>
        </form>
        <div className="flex flex-wrap gap-2">
          {ASK_PRESETS.map((p) => (
            <Chip key={p.effect} onClick={() => void ask(p.label)} disabled={busy}>
              {p.label}
            </Chip>
          ))}
        </div>
        <div aria-live="polite" className="min-h-6 text-sm">
          {busy ? (
            <span className="text-ink-3">Drafting the change…</span>
          ) : miss ? (
            <span className="text-ink-2">{miss}</span>
          ) : lastReply ? (
            <motion.span variants={pop} initial="hidden" animate="show" className="inline-flex items-center gap-1.5 font-semibold text-green">
              <Check className="size-4" aria-hidden />
              {lastReply}
            </motion.span>
          ) : null}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={undo} disabled={!canUndo || busy}>
            <Undo2 aria-hidden />
            Undo
          </Button>
          <Button variant="ghost" size="sm" onClick={reset} disabled={busy}>
            Reset plan
          </Button>
        </div>
      </Specimen>
    </div>
  )
}

/* ---------- Page ---------- */

export default function Kit() {
  const [flipped, setFlipped] = React.useState(false)
  const [chips, setChips] = React.useState<string[]>(['Europe'])
  const [filter, setFilter] = React.useState<'all' | 'booked' | 'to-book'>('all')
  const [notify, setNotify] = React.useState(true)
  const [agree, setAgree] = React.useState(false)
  const [replay, setReplay] = React.useState(0)
  const currency = useMoney((s) => s.currency)
  const setCurrency = useMoney((s) => s.setCurrency)
  const myVotes = useGroup((s) => s.myVotes)
  const customPolls = useGroup((s) => s.customPolls)

  return (
    <div className="min-h-svh">
      <SiteNav />
      <main className="mx-auto max-w-[1320px] px-5 pb-10 md:px-10">
        <header className="py-14">
          <p className="mono-label mb-4 flex items-center gap-2 text-ink-3">
            <span className="size-1.5 rounded-full bg-orange" aria-hidden />
            Design kit
          </p>
          <h1 className="text-d1">
            The shared <em className="text-blue">pieces.</em>
          </h1>
          <p className="mt-5 max-w-[560px] text-ink-2">
            Brand marks, controls and the stores every screen is built from. Everything here is live: tokens cycle, the
            AskBar drafts changes, and state persists in this browser.
          </p>
        </header>

        <Section id="brand" title="Brand" note="Logo, round postmarks, perforated stamps and cancellation waves.">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Specimen label="Logo">
              <Logo />
              <div className="flex items-center gap-4">
                <Logo size="sm" />
                <LogoMark className="text-blue" />
              </div>
            </Specimen>
            <Specimen label="Postmark · stamp in" className="relative min-h-[220px]">
              <div className="flex flex-1 items-center justify-center gap-6" key={replay}>
                <Postmark />
                <Postmark top="Porto" middle="17 · III · 27" bottom="Day 4" tone="blue" rotate={8} size={92} delay={0.3} />
              </div>
              <Button variant="ghost" size="sm" className="self-start" onClick={() => setReplay((r) => r + 1)}>
                Stamp again
              </Button>
            </Specimen>
            <Specimen label="Stamp frame">
              <div className="flex flex-1 items-center justify-center gap-6">
                <Stamp className="w-[120px] -rotate-3">
                  <PhotoFrame src="/images/places/sao-bento.jpg" alt="Blue tiles in São Bento station" ratio="4/5" sizes="120px" />
                </Stamp>
                <Stamp flat pad={4} className="size-[34px]" paperClassName="bg-sun">
                  <span className="block size-full rounded-[2px] bg-[color-mix(in_oklab,var(--sun),var(--ink)_22%)]" />
                </Stamp>
              </div>
            </Specimen>
            <Specimen label="On blue · spin + waves" className="relative overflow-hidden border-0 bg-blue text-white">
              <span className="mono-label text-white/70">CTA band</span>
              <WavyLines className="h-[40px] w-full opacity-45" />
              <Postmark
                tone="white"
                animate="spin"
                size={140}
                top="Postmark"
                middle="Bon voyage"
                bottom="since 2027"
                className="absolute -right-6 -bottom-8"
              />
            </Specimen>
          </div>
        </Section>

        <Section id="postcards" title="Postcards" note="Dealt in at their tilt, floating, lifting on hover. The last one flips to its written back.">
          <div className="grid items-start gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <Postcard image="/images/ideas/lisbon-tram.jpg" alt="A yellow tram on a Lisbon street" title="Lisbon" meta="Day 1–3" ratio="4/5" tilt={-6} deal={0.2} float priority />
            <Postcard image="/images/hero/porto-riverfront.jpg" alt="Porto riverside" title="Porto" meta="Day 4–6" ratio="1/1" tilt={5} deal={0.4} float />
            <div className="relative">
              <Postcard image="/images/places/pena-palace.jpg" alt="Pena Palace in Sintra" title="Sintra" meta="Day 3" ratio="5/4" tilt={-2} deal={0.6} float />
              <Postmark className="absolute -top-8 -right-6" size={96} delay={1.4} />
            </div>
            <Postcard
              image="/images/trips/lisbon-rooftops.jpg"
              alt="Lisbon rooftops at dusk"
              title="Greetings from Portugal"
              meta="Mar 27"
              ratio="4/5"
              tilt={2}
              deal={0.8}
              flipped={flipped}
              onFlippedChange={setFlipped}
              back={
                <div className="flex h-full flex-col gap-3 p-5">
                  <span className="mono-label text-ink-3">Portugal, slowly · 6 days</span>
                  <p className="font-serif text-[22px] leading-snug italic">
                    Three nights in Alfama, a day in Sintra, and the river in Porto. Wish you were here.
                  </p>
                  <span className="mt-auto flex flex-col gap-2" aria-hidden>
                    <span className="h-px bg-line-2" />
                    <span className="h-px bg-line-2" />
                    <span className="h-px bg-line-2" />
                  </span>
                </div>
              }
            />
          </div>
        </Section>

        <Section id="photos" title="PhotoFrame" note="webp srcset with a jpg fallback over the striped tone placeholder. A missing file keeps the placeholder.">
          <div className="grid gap-5 sm:grid-cols-3">
            <Specimen label="Loaded">
              <PhotoFrame src="/images/places/pena-palace.jpg" alt="Pena Palace" ratio="4/3" className="rounded-xl" sizes="400px" />
            </Specimen>
            <Specimen label="Missing file (monserrate.jpg)">
              <PhotoFrame src="/images/places/monserrate.jpg" alt="Monserrate Palace" ratio="4/3" tone="var(--map-park)" className="rounded-xl" />
            </Specimen>
            <Specimen label="No src, custom tone">
              <PhotoFrame alt="" ratio="4/3" tone="var(--sun-soft)" className="rounded-xl" />
            </Specimen>
          </div>
        </Section>

        <Section id="controls" title="Controls">
          <div className="grid gap-5 lg:grid-cols-2">
            <Specimen label="Buttons">
              <div className="flex flex-wrap items-center gap-2">
                <Button>
                  Plan a trip
                  <ArrowRight aria-hidden />
                </Button>
                <Button variant="blue">Change it</Button>
                <Button variant="outline">Share</Button>
                <Button variant="ghost">Cancel</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button>Default</Button>
                <Button size="lg">
                  <PenTool aria-hidden />
                  Draft my trip
                </Button>
                <Button size="icon" variant="outline" aria-label="Add a stop">
                  <Plus aria-hidden />
                </Button>
                <Button disabled>Disabled</Button>
              </div>
            </Specimen>
            <Specimen label="Chips · Tags">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Region">
                {['All', 'Europe', 'Asia', 'Under €1,000'].map((c) => (
                  <Chip
                    key={c}
                    selected={chips.includes(c)}
                    onClick={() => setChips((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]))}
                  >
                    {c}
                  </Chip>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <Tag tone="blue">Train</Tag>
                <Tag tone="orange">To book</Tag>
                <Tag tone="sun">Added</Tag>
                <Tag tone="green">
                  <Check aria-hidden />
                  Booked
                </Tag>
                <Tag tone="red">Closed Mon</Tag>
                <Tag>Sight</Tag>
                <Tag tone="ink">FLT</Tag>
              </div>
            </Specimen>
            <Specimen label="Segmented · currency in store/money.ts">
              <Segmented<Currency>
                aria-label="Currency"
                options={[
                  { value: 'EUR', label: '€' },
                  { value: 'LKR', label: 'Rs' },
                ]}
                value={currency}
                onValueChange={setCurrency}
              />
              <p className="font-serif text-[40px] leading-none">
                {formatMoney(Math.round(BUDGET.total / TRIP.people), currency)}
                <span className="ml-2 font-sans text-sm text-ink-3">each{currency === 'LKR' ? ', approx.' : ''}</span>
              </p>
              <Segmented
                size="sm"
                aria-label="Bookings filter"
                options={[
                  { value: 'all', label: 'All' },
                  { value: 'booked', label: 'Booked' },
                  { value: 'to-book', label: 'To book' },
                ]}
                value={filter}
                onValueChange={setFilter}
              />
            </Specimen>
            <Specimen label="Avatars · store/group.ts">
              <div className="flex items-center gap-4">
                {PEOPLE.map((p) => (
                  <Avatar key={p.id} person={p} size={36} />
                ))}
                <AvatarStack people={PEOPLE} size={32} />
              </div>
              <p className="text-sm text-ink-2">
                Open votes waiting on Isuru: <b className="text-ink">{openVoteCount(customPolls, myVotes)}</b> (the count on
                the Together tab)
              </p>
            </Specimen>
            <Specimen label="Fields">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="kit-name">Trip name</Label>
                  <Input id="kit-name" defaultValue="Portugal, slowly" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="kit-pace">Pace</Label>
                  <Select defaultValue="slow">
                    <SelectTrigger id="kit-pace" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="slow">Slow</SelectItem>
                      <SelectItem value="balanced">Balanced</SelectItem>
                      <SelectItem value="packed">Packed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="kit-note">Note for the group</Label>
                  <Textarea id="kit-note" placeholder="Bring a jacket for the bridge at sunset." />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2.5">
                  <Switch id="kit-offline" checked={notify} onCheckedChange={setNotify} />
                  <Label htmlFor="kit-offline">Save maps for offline</Label>
                </div>
                <div className="flex items-center gap-2.5">
                  <Checkbox id="kit-check" checked={agree} onCheckedChange={(v) => setAgree(v === true)} />
                  <Label htmlFor="kit-check">Tick off Pena Palace</Label>
                </div>
              </div>
            </Specimen>
            <Specimen label="Tabs">
              <Tabs defaultValue="day3">
                <TabsList aria-label="Days">
                  <TabsTrigger value="day2">Day 2</TabsTrigger>
                  <TabsTrigger value="day3">Day 3</TabsTrigger>
                  <TabsTrigger value="day4">Day 4</TabsTrigger>
                </TabsList>
                <TabsContent value="day2" className="pt-3 text-sm text-ink-2">Belém and the river.</TabsContent>
                <TabsContent value="day3" className="pt-3 text-sm text-ink-2">Sintra by train.</TabsContent>
                <TabsContent value="day4" className="pt-3 text-sm text-ink-2">North to Porto.</TabsContent>
              </Tabs>
              <Tabs defaultValue="itinerary">
                <TabsList variant="ink" aria-label="Trip sections">
                  <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                  <TabsTrigger value="budget">Budget</TabsTrigger>
                  <TabsTrigger value="together">Together</TabsTrigger>
                </TabsList>
              </Tabs>
            </Specimen>
            <Specimen label="Overlays" className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Ask the group something</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Ask the group something</DialogTitle>
                      <DialogDescription>Everyone gets a vote. You can change yours until it closes.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="kit-q">Question</Label>
                      <Input id="kit-q" placeholder="Tram 28 at 8 am, or sleep in?" />
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="ghost">Cancel</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button onClick={() => toast.success('Poll sent to the group')}>Send</Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline">Map</Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="bg-surface">
                    <SheetHeader>
                      <SheetTitle>Day 3 map</SheetTitle>
                      <SheetDescription>The planner’s map moves into this sheet under 1024px.</SheetDescription>
                    </SheetHeader>
                    <div className="photo-ph mx-4 mb-6 h-48 rounded-xl" />
                  </SheetContent>
                </Sheet>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Opening hours</Button>
                  </PopoverTrigger>
                  <PopoverContent className="text-sm">
                    <b>Pena Palace</b>
                    <p className="text-ink-3">09:30–18:30 · last entry 17:30</p>
                  </PopoverContent>
                </Popover>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost">Hover for a tooltip</Button>
                  </TooltipTrigger>
                  <TooltipContent>Walking time includes the hill</TooltipContent>
                </Tooltip>
                <Button variant="ghost" onClick={() => toast('Booked: Pena Palace, 10:00', { description: '4 tickets · €80' })}>
                  Show a toast
                </Button>
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="brief" title="Brief" note="Every word is a button that cycles its options; saved in localStorage.">
          <BriefDemo />
        </Section>

        <Section
          id="ask"
          title="Asking for a change"
          note="Keyword-matched presets with a 600 ms draft delay. Swap lib/planner-ai.ts for a real endpoint later. Every change is undoable."
        >
          <AskDemo />
        </Section>

        <Separator className="mt-4" />
      </main>
      <SiteFooter />
    </div>
  )
}
