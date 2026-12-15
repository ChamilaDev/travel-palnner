# Postmark — project rules for Claude Code

Postmark is a travel planner. You describe a trip in one sentence ("6 days in Portugal with 3 friends, slow pace, we love food and viewpoints, about €1,600 each"), Postmark drafts a day-by-day itinerary with real travel times and costs, and then the group shapes it together: edit days, ask for changes in plain words, vote on decisions, split costs, and carry tickets and the day's plan on the phone during the trip.

It is **front-end only** for now: no backend, no real AI call, no real bookings. The demo trip "Portugal, slowly" lives in `src/data/trip.ts`. "Asking for a change" uses the canned presets in `ASK_PRESETS` (keyword match → a defined edit), written so a real LLM endpoint can replace it later (`src/lib/planner-ai.ts` with one `requestChange(day, text)` function). All state (brief, edits, votes, likes, bookings, settled debts, checked-off stops) lives in zustand stores persisted to localStorage.

## Read these first
- `DESIGN.md` — tokens, type, components, motion. Follow it exactly. It must not look like a generic AI app.
- `PAGES.md` — every route and phone screen, its sections in order and its behaviour.
- `IMAGES.md` — the photo list. **You find and download every image yourself** (Prompt 2).
- `design-system/globals.css` → `src/index.css`; `design-system/motion.ts` → `src/lib/motion.ts`.
- `data/trip.ts` → `src/data/trip.ts`. **If a number in a reference file differs from trip.ts, trip.ts wins.**
- `reference/*.dc.html` — the approved designs. Open the matching file in a browser before building a screen (it loads `reference/postmark.css`) and match layout, spacing and copy. State and sample data are in the script at the bottom of each file. Rebuild in React + Tailwind; never paste the HTML.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** (`@tailwindcss/vite`) + **shadcn/ui** (Vite setup): Button, Input, Label, Textarea, Select, Switch, Checkbox, Tabs, Dialog, Sheet, DropdownMenu, Popover, Tooltip, Separator, Sonner
- **React Router v7**, **zustand** + `persist`, **motion** (`motion/react`), **lucide-react** (stroke 1.6), **react-hook-form + zod**
- **@dnd-kit/core + @dnd-kit/sortable** for reordering stops in the itinerary
- **sharp** (dev) for `scripts/optimize-images.mjs`
- Maps are **hand-drawn schematic SVGs** (as in the design), not a map library. Pins and routes come from `map.x/y` in trip.ts. Keep a `DayMap` component so a real map (MapLibre) can replace it later.

## Folder structure
```
public/images/{hero,ideas,places,trips}/
scripts/optimize-images.mjs
src/
  main.tsx, App.tsx, routes.tsx, index.css
  data/trip.ts, data/image-credits.ts
  lib/motion.ts, lib/utils.ts (cn, formatEUR, formatLKR, daysUntil), lib/planner-ai.ts (canned requestChange)
  store/brief.ts      the one-sentence brief tokens
  store/plan.ts       per-day stop lists, edit history (undo), selected day/stop, ideas shelf
  store/group.ts      votes, likes, ideas added to days
  store/money.ts      bookings booked, debts settled, currency (EUR/LKR)
  store/trip-day.ts   phone: checked-off stops, wallet order
  components/brand/   Logo (postmark mark), Postmark (round stamp), Stamp (perforated frame), Postcard (+ flip), WavyLines
  components/layout/  SiteNav, SiteFooter, AppNav (trip switcher + tabs + avatars), PhoneShell (TabBar)
  components/plan/    BriefSentence (token buttons), DraftSheet, DayList, StopRow, TravelLeg, AskBar, StopDrawer, DayMap (SVG), RouteMini
  components/money/   BudgetBar, CategoryLegend, SettleUp, BookingsTable
  components/group/   PollCard, IdeaCard, PeopleList, ActivityFeed
  components/ui/      shadcn + Chip, Segmented, Tag, Avatar, AvatarStack, PhotoFrame
  pages/              Home, Drafting, Planner, Budget, Together, Trips, Credits, NotFound
  pages/phone/        Today, NextStop, Wallet     (routes /m/today, /m/stop, /m/tickets; render inside a 390px phone frame on desktop, full screen on mobile)
```

## Rules
- Money in EUR (`€1,475`); a currency toggle shows approximate LKR at `BUDGET.lkrRate` with the word "approx.".
- Budget maths must hold: categories sum to €5,899 → €1,475 each; paid so far €4,332 → fair share €1,083; Isuru owes 543, Mei 703, Tom 951 to Nadia.
- The current user is **Isuru** (Together page votes as Isuru).
- Never use sparkle/magic-wand icons, purple gradients or chat bubbles for the AI. The AI is a **fountain-pen nib** that "drafts"; requests go through the AskBar.
- No emoji anywhere. Booking type marks are short mono codes (FLT, BED, RAIL, TIX, BOAT).
- No hard-coded hex in components except data colours (people, budget categories); use theme tokens.
- Accessibility: real buttons/links, the brief tokens are buttons with aria-labels ("Change destination: Portugal"), drag-and-drop has keyboard support and up/down buttons, map SVGs have role="img" + a label, dialogs/sheets trap focus.
- Responsive: designed at 1440; the planner's three columns become day tabs + list + a "Map" sheet under 1024px; phone screens work at 390.
- `npm run build` and `npm run lint` pass with zero errors after every prompt.
