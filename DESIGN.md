# Postmark — design

**Idea:** postcards and the post office. Paper, ink, stamps and dashed travel routes. Calm, editorial and a little playful. It must not read as an "AI product": no sparkles, no purple, no glowing gradients, no chat bubbles, no emoji.

Signature details:
- **Postage-stamp frames** (perforated edges) around photos: postcards, ideas, trip cards.
- **Round postmarks** (double circle, mono text, city + date) that stamp in, rotated about −10°.
- **Wavy cancellation lines** (three wavy strokes) beside the logo and in dark panels.
- **Dashed routes** that flow (animated stroke-dashoffset) on every map.
- **The one-sentence brief:** serif text with underlined italic blue words that are buttons.
- **Lined paper** for the draft sheet.

## Colour (`design-system/globals.css`)
| Token | Hex | Use |
|---|---|---|
| bg / bg-2 | #eef0ea / #e5e8e0 | page (fog), alt panels |
| surface | #fbfbf7 | cards, nav, inputs |
| sunken / hover | #e9ece5 / #e1e5dc | segmented bg, table header / hover, tracks |
| line / line-2 | #d8ddd3 / #c4cbbf | borders / inputs, outline buttons, dashed rules |
| ink / ink-2 / ink-3 / ink-4 | #13212c / #3b4954 / #5f6c74 / #9aa39f | text; primary buttons and selected states are ink |
| blue / blue-soft | #2442c9 / #e3e8fb | routes, links, brief tokens, "Change it" button, selected stop, big CTA band |
| orange / orange-soft | #e5542a / #fbe6dc | postmarks, stamps, kickers' numbers, "to book" |
| sun / sun-soft | #f3c24a / #fbf0cf | highlights (countdown numbers on ink, food tag) |
| green / green-soft | #2f6e4f / #dfeee5 | done, booked, changed-by-request highlight, offline ready |
| map land / water / park / road | #dfe6dc / #a9cbc6 / #c9dbb9 / #f6f7f2 | schematic maps |

## Type
- **Instrument Serif** (regular + italic) for display, headings, big numbers, postcard titles, the brief sentence.
- **Schibsted Grotesk** 400–700 for UI. **IBM Plex Mono** for small uppercase labels (dates, times, kickers, refs).
- d1 92/0.92 · d2 54/1.0 · h1 38/1.05 (serif) · h2 20/1.25 650 · h3 16 650 · body 15/1.5 · small 13.5 · micro 12 · mono 11 uppercase 0.06em.
- Accent words in headlines are serif *italic* in blue ("We’ll draft the days.").

## Components
- Buttons are pills: 44px (sm 34, lg 54). Ink primary, blue, outline (line-2 → ink on hover), text. Press scale .97.
- Chips 36px pill (selected = ink). Segmented control = pill on sunken with a white active pill. Tags 22px pill, 11.5px 650.
- Cards: surface, 1px line, radius 18; hero card radius 22 with the pop shadow.
- Avatars: initials on each person's colour, 2px surface ring, stacked with −8px overlap.
- **StopRow:** mono time · round kind icon · name + note · kind tag · group cost · up/remove buttons. Between stops a **TravelLeg** with a dashed left border ("Bus 434, 20 min"). Selected = blue-soft; changed by a request = green-soft with a "Longer here / Vegetarian / Backup" tag.
- **AskBar:** a raised card with the nib icon, an input ("Ask for a change…"), blue "Change it" button, suggestion chips, and a green reply line after a change.
- **DayMap:** schematic SVG (water, parks, roads), dashed blue route, numbered ink pins (selected = blue and larger, changed = green), "Saved for offline" pill.
- **PollCard:** option rows are buttons with a fill bar behind (width = votes/4), voter avatars, count; the leading option fills blue-soft; result line in green.
- **Ticket (phone):** coloured card, mono header, serif title, dashed tear line, QR, details.

## Motion (`design-system/motion.ts`)
- Load: sections rise 16px, staggered. Below the fold: reveal on scroll (once).
- Hero: three postcards are **dealt** in (rise + settle at their tilt), a dashed flight path **draws** between them with a little plane arrow travelling along it, then a postmark **stamps** on top. Postcards float gently; hover lifts with a slight tilt.
- Marquee of destination names (serif italic) on an ink band.
- Brief tokens: tap to cycle options; the word crossfades.
- Drafting: days appear one by one on lined paper (nib bobbing, shimmer lines while writing), stop chips pop in, a postmark stamps beside each finished day, the checklist ticks.
- Planner: stops animate with `layout` when reordered or removed (AnimatePresence); the map's route keeps flowing; pins pop when added; the drawer slides from the right.
- Polls: fill bars grow to the new width (0.6s). Settle up: row turns green with a pop.
- My trips: the big postcard **flips** (3D rotateY) to its written back; cards are dealt in when the filter changes.
- Phone: the countdown ticks; the walking dot moves along the route and the current direction step advances; tickets restack when tapped.
- `<MotionConfig reducedMotion="user">`: nothing moves, everything shows.
