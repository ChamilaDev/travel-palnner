# Postmark — pages

Reference file in brackets. Web pages use SiteNav (marketing) or AppNav (inside a trip).

## / — Home  [Main.dc.html]
1. **Hero** (two columns). Left: mono kicker with an orange dot, d1 "Tell us the trip. *We’ll draft the days.*", the **brief card**: the serif sentence "I want **6 days** in **Portugal** with **3 friends**, at a **slow** pace. We love **food, viewpoints and wine**, and we’d spend about **€1,600** each." Every bold word is a token button that cycles options (days, destination, company, pace, interests, budget) and is saved in the brief store. Below: "Tap any underlined word to change it" + **Draft my trip** (→ /drafting). Trust row (opening hours and travel times, plan with friends, works offline). Right: three dealt postcards (Lisbon, Porto, Sintra) with captions, the drawing flight path with a moving arrow, a postmark "Lisboa 14 · III · 27".
2. Ink marquee band with destination names.
3. **How it works** (#how): d2 headline + paragraph; three cards with mini UI vignettes (chips + quote, a two-stop timeline with a travel leg, an ask chip + a vote line).
4. **Live sample**: card with day tabs (Day 1–6); left: the day's stops (time, kind icon, name, note, tag, travel legs) animating in; right: the day map. Footer row "Try asking:" with three chips that change the sample (drop a stop / vegetarian dinner / rainy backup) and a green confirmation tag.
5. **Trip ideas** (#ideas): chips All / Europe / Asia / Under €1,000; six tilted postcard cards (photo, serif name, meta, "From €…", "Use this trip").
6. Feature strip (4 columns under an ink rule).
7. Blue CTA band with a slowly rotating postmark, wavy lines, "Where are you going *next?*", Draft a trip / See an example plan.
8. Footer.

## /drafting  [Drafting.dc.html]
Left column: "Your brief" (the sentence, Edit the brief → /), **Three quick questions** (Sintra day trip or one night; Douro wine day yes / group vote / no; dinners tascas or one splurge) as chip groups with an "x of 3" count, **Checked so far** list (opening hours · 23 places, train and metro times · 3 legs, walking per day · max 9.1 km, cost each · €1,475 of €1,600) whose items tick as drafting progresses.
Right: lined paper sheet "First draft · writing/ready — Portugal, slowly". Six day rows: big serif number, title, city tag, date, stop chips (time + name) — the current day shows the bobbing nib and shimmer lines; waiting days are faint; finished days get a postmark stamp (city + date). One day appears every ~1.1 s. Ink pill bar: spinner + "Drafting day n of 6…" → check + "Draft ready · 6 days, 28 stops, €1,475 each", **Redraft** (restarts) and **Open the plan** (→ /trip/portugal-slowly).

## /trip/:id — Itinerary  [Planner.dc.html] (AppNav, tab "Itinerary")
Three columns:
- **Left (240):** six day buttons (serif number, city, date, temperature; selected = ink), "The route" mini map (Lisbon → Sintra → Porto), **Ideas shelf** (saved places with who saved them and a + that adds them to the selected day).
- **Centre:** mono "Day 3 · Tue 16 Mar · Sintra", d2 day title, Undo (after any change) and Add a stop; stats row (stops, walking, group cost, weather). Stop list with travel legs; drag to reorder (dnd-kit) plus up/remove buttons; clicking a stop opens the drawer. **AskBar** below: input + Change it (keyword-matched via `ASK_PRESETS`), three suggestion chips, green reply sentence describing exactly what changed. Every change is undoable.
- **Right (440):** DayMap (520 tall) with numbered pins, flowing route, Map/Satellite segmented, zoom buttons, "Saved for offline"; **Before you go** card (all stops open, tickets needed → Book, rain chance); **From the group** comment.
- **Stop drawer:** photo, kind tag, serif name, note, three facts (arrive, group cost, hours), good-to-know list, **Swap for something similar** (ALTERNATIVES; swapping marks the stop "Swapped"), Book tickets, Done.

## /trip/:id/budget  [Budget.dc.html]
Header with € / Rs segmented and Export. Left card: trip total (serif 64), each, "€… under your €1,600 budget", stacked category bar against the budget (hatched remainder), legend grid with amounts and %. Right card: **Settle up** (paid so far, fair share, three debt rows Isuru/Mei/Tom → Nadia with **Mark paid** → green "Settled"). **Bookings** table with filter chips (All / Booked / To book): mono code tile, what + detail, when, paid by, cost, status (Booked tag or To book + **Book now**, which books it and toasts). Footer note on food/transport estimates and the rate.

## /trip/:id/together  [Group.dc.html]
Header. **Polls** (POLLS): status tag, asked by/when, votes x of 4, serif question, option buttons with fill bars and voter avatars; the user (Isuru) votes once per open poll and can change it; when all 4 have voted show the winner ("… wins · added to the plan") or "Tied 2–2 · {asker} makes the call"; the closed poll shows its result. "Ask the group something" (dialog: question + 2–4 options). **Ideas board:** stamp cards (photo, serif name, quote, who, like toggle with count, "Add to a day" → toast + "In day 5"). Right: **Who’s coming** (avatars, roles, status), invite link with Copy, **Lately** activity feed.

## /trips — My trips  [Trips.dc.html]
"Hello, Isuru. *Where next?*" + Draft a new trip. Big postcard (photo with "Greetings from Portugal") that **flips** on click to a written back (summary, stamp, postmark, address lines); beside it: "Next trip", serif name, **days to go** (computed from TRIP.start), "4 of 9 booked" bar, Open the plan, open-vote button. Filter segmented (All trips / Drafts / Been there) and a grid of trip postcards (Draft tag or "Visited" postmark) + a dashed "Start a new trip" card. Travel stats strip.

## Phone (on the trip) — /m/today, /m/stop, /m/tickets  [PToday, PStop, PWallet .dc.html]
All three share a bottom TabBar (Today, Map, Tickets, Group). No fake status bar.
- **Today:** mono "Tue 16 Mar · Day 3 of 6", "Offline ready" tag, serif city + weather. Ink **Next up** card: train, platform, walk time, a live minutes-until-you-should-leave countdown (sun yellow), Walk there (→ /m/stop) and Ticket (→ /m/tickets). Day checklist: tap a stop to tick it off (strikes through, green check).
- **Next stop:** top half schematic map with the walking route, moving dot and destination ping; back button and "25 min · 1.4 km uphill" pill that counts down. Bottom sheet: "Stop 2 of 5", Pena Palace, hours, Ticket button, numbered directions whose current step advances (done = green), a note from Mei.
- **Tickets:** "Saved offline", Today / Whole trip segmented, a stack of three tickets (DAY3_TICKETS) — tap one to bring it to the front (others tuck behind, scaled); each has a QR, travellers, platform/gate, ref.

## Also
- `/credits` lists every photo credit; a 404 page "Lost the map".
