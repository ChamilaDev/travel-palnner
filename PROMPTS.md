# Postmark: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`. You get a folder called `postmark`.
2. Check that `CLAUDE.md` sits directly inside that folder, not one level deeper.
3. Open a terminal there and run `claude`. It reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order. After each, check it in the browser (`npm run dev`, usually http://localhost:5173).
5. Don't rename `design-system`, `data` or `reference`.

Tip: plan mode (Shift+Tab twice) for prompt 1. Run `/clear` between prompts if the session gets long. **You don't need to collect any images: Prompt 2 makes Claude Code search for and download them itself.**

---

## Prompt 1: Project setup
```
Read CLAUDE.md, DESIGN.md, PAGES.md and IMAGES.md first.

Set up the project in this folder (keep the existing docs and folders):
- React + Vite + TypeScript (react-ts template, in the current folder), following the official shadcn/ui Vite guide with Tailwind CSS v4 and the "@/" alias.
- Install react-router-dom, zustand, motion, lucide-react, sonner, react-hook-form, zod, @hookform/resolvers, tw-animate-css, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, and sharp as a dev dependency.
- Replace src/index.css with design-system/globals.css. Copy data/trip.ts to src/data/trip.ts and design-system/motion.ts to src/lib/motion.ts. Create src/data/image-credits.ts with the type { file, photographer, source, pageUrl }[] and an empty array.
- Add shadcn components: button, input, label, textarea, select, switch, checkbox, tabs, dialog, sheet, dropdown-menu, popover, tooltip, separator, sonner.
- Restyle them to DESIGN.md: pill buttons 44px (sm 34, lg 54) with variants ink (default), blue, outline, ghost; inputs 46px radius 12 with an ink focus ring; switch blue when on. Add Chip, Segmented, Tag, Avatar and AvatarStack components.
- Create public/images/{hero,ideas,places,trips}.
- App.tsx: <MotionConfig reducedMotion="user">, <Toaster position="bottom-center" />, RouterProvider. routes.tsx with every route in PAGES.md (/, /drafting, /trip/:id, /trip/:id/budget, /trip/:id/together, /trips, /m/today, /m/stop, /m/tickets, /credits, 404) pointing to placeholder pages.
Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: Find and download the images yourself
```
Follow IMAGES.md. You are responsible for finding and downloading every photo yourself — don't ask me for images.
For each file in IMAGES.md:
1. Use your web search and fetch tools to search Unsplash (or Pexels) with the search ideas given. Open a few results and choose the photo that best matches "What it must show" and the postcard look (warm, natural light, not over-saturated, no logos, no face as the main subject). Keep the whole set consistent.
2. Download it yourself with curl into public/images/<path> using the exact file name (Unsplash: the images.unsplash.com/photo-… URL with ?w=2000&q=80&fm=jpg). Don't hotlink.
3. Add the photographer, source and photo page URL to src/data/image-credits.ts.
Then write scripts/optimize-images.mjs with sharp: crop each image to the ratio in IMAGES.md (cover, centre) and output <name>-1600.webp, <name>-800.webp and a <name>.jpg fallback at quality 78. Add "images:optimize" to package.json and run it.
Finish with a table: file, downloaded yes/no, size in KB, photographer. If the network blocks any download, tell me plainly and list each missing file with the photo page URL you chose, so I can download those by hand.
```

## Prompt 3: Brand pieces, layout and stores
```
Build the shared pieces (open reference/Main.dc.html and reference/Planner.dc.html):
1. Brand components: Logo (the postmark mark SVG + "Postmark" in Instrument Serif), Postmark (double-circle round stamp with mono text, colour and rotation props, stamp-in animation), Stamp (perforated-edge frame using the stamp utility), Postcard (photo in a Stamp with caption, tilt prop, deal-in + float + hover lift; optional flip with a back side), WavyLines, PhotoFrame (<picture> with webp srcset + jpg fallback over the striped tone placeholder; works when the file is missing).
2. Layout: SiteNav, SiteFooter, AppNav (logo, trip switcher pill with a tiny stamp, Itinerary / Budget / Together tabs with active state and the open-vote count, avatar stack, Share, My trips), PhoneShell with the bottom TabBar (shows a 390×844 rounded frame centred on desktop, full screen on mobile).
3. Stores (zustand + persist): brief, plan (per-day stops seeded from DAYS, selected day, selected stop, history for undo, ideas shelf), group (my votes, likes, ideas added), money (booked ids, settled debts, currency), trip-day (checked stops, wallet front ticket). Add lib/planner-ai.ts with requestChange(dayStops, text) that matches ASK_PRESETS and returns { stops, reply } (drop-one-stop marks the previous stop "Longer here", vegetarian-lunch renames the first food stop, rainy-backup appends the tile museum at 16:30) — async with a 600 ms delay so a real API can replace it.
Add a /kit route showing the brand pieces and controls. Build and lint.
```

## Prompt 4: Home
```
Open reference/Main.dc.html and build / per PAGES.md with the motion in DESIGN.md:
hero with the BriefSentence (each token a button that cycles its options, crossfading, saved in the brief store; aria-labels like "Change destination: Portugal") and Draft my trip; the three dealt postcards, the flight path that draws with an arrow travelling along it (motion pathLength + offset-path), the postmark stamping in; marquee band; How it works cards; the live sample with Day 1–6 tabs, stops animating, DayMap, and the three "Try asking" chips using requestChange; trip ideas with filters (layout animation, cards dealt in); feature strip; blue CTA band with the rotating postmark; footer.
Check 1440, 1024, 768 and 390. Build and lint.
```

## Prompt 5: Drafting and the itinerary
```
Open reference/Drafting.dc.html and reference/Planner.dc.html.
1. /drafting: brief card, three quick questions (chips, stored), the checklist that ticks with progress, the lined-paper DraftSheet revealing one day every 1.1 s (nib bobbing, shimmer lines, stop chips popping, a postmark per finished day), the ink status bar, Redraft and Open the plan.
2. /trip/:id: day list, route mini map, ideas shelf (+ adds to the selected day), day header with stats, StopRow list with TravelLegs, drag-to-reorder with dnd-kit (keyboard sensor too) plus up/remove buttons, Undo, Add a stop, AskBar (input + chips → requestChange, pending state on the button, green reply), DayMap with pins that follow the list order and highlight the selected / changed stops, Before you go and From the group cards, and the StopDrawer (Sheet from the right) with alternatives that swap the stop. Under 1024px: day tabs on top, the map in a "Map" sheet.
Build and lint.
```

## Prompt 6: Budget, Together and My trips
```
Open reference/Budget.dc.html, reference/Group.dc.html and reference/Trips.dc.html.
1. /trip/:id/budget: € / Rs toggle (approx. rate), totals, stacked BudgetBar that grows in, legend, Settle up with Mark paid, Bookings table with filters and Book now (updates counts everywhere, toast). Check the maths in CLAUDE.md.
2. /trip/:id/together: PollCards (vote as Isuru, change vote, fill bars animate, winner / tie line when 4 votes), "Ask the group something" dialog (react-hook-form + zod, 2–4 options) that adds a new poll, Ideas board with likes and Add to a day (adds to the plan store's day 5 and toasts), Who's coming, Copy invite link, activity feed.
3. /trips: the flipping postcard (3D, keyboard accessible), live days-to-go from TRIP.start, booking progress from the money store, filters with dealt-in cards, Start a new trip, stats strip.
Build and lint.
```

## Prompt 7: Phone screens
```
Open reference/PToday.dc.html, reference/PStop.dc.html and reference/PWallet.dc.html and build /m/today, /m/stop and /m/tickets inside PhoneShell:
Today with the live leave-in countdown and the tickable day list; Next stop with the moving dot along the route (offset-path), destination ping, countdown pill and direction steps that advance; Tickets with the restacking ticket stack (motion layout), QR codes generated from the ref (use a tiny QR library such as qrcode-generator), and the segmented filter. Add a "Phone view" link in AppNav that opens /m/today. Build and lint.
```

## Prompt 8: QA and polish
```
Full pass against PAGES.md, DESIGN.md and the reference files:
- Every route at 1440, 1024, 768 and 390; phone routes at 390. No overflow; text never collides with postcards.
- Keyboard: brief tokens, day list, drag-and-drop (keyboard), drawer and dialogs (focus trap, Escape), postcard flip, ticket stack.
- Reduce motion: nothing moves (countdowns still update numbers), everything visible.
- Numbers: budget total €5,899, €1,475 each, settle-up amounts, 28 stops, 4 of 9 booked at start.
- Images: every photo from IMAGES.md exists in public/images and loads as webp with jpg fallback; missing ones show the striped placeholder; hero eager, the rest lazy; width/height or aspect-ratio set (no layout shift). /credits lists all photos.
- No emoji, no sparkle icons, no hard-coded hex outside data and index.css, no any. Remove /kit.
- Lighthouse 90+ performance, 95+ accessibility, best practices and SEO; title + meta description per route.
- npm run build and npm run lint with zero warnings. Give me a short list of what you changed.
```

## Optional prompt 9: Deploy to Vercel
```
Prepare for Vercel: vercel.json rewrite for client-side routes, long cache headers for /images, confirm the build output, and give me the exact steps to deploy from GitHub.
```

## Optional prompt 10: Make the AI real (later)
```
Replace the canned requestChange in src/lib/planner-ai.ts with a real call: add a small serverless function (Vercel /api/change) that sends the day's stops and the request to an LLM with a JSON schema for the reply ({ stops, reply }), validates it with zod, and falls back to the canned presets on error. Keep the API key on the server only. Do the same for /drafting (stream the days in as they arrive).
```

---

## Notes
- The demo trip, people and prices are made up; edit them in `src/data/trip.ts`.
- Bookings and payments are simulated; Postmark never moves money.
