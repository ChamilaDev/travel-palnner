# Reference designs

The approved Postmark screens, exported from the design canvas. Open any `.dc.html` file in a browser; each loads `postmark.css` from this folder.

| File | Route |
|---|---|
| Main.dc.html | / |
| Drafting.dc.html | /drafting |
| Planner.dc.html | /trip/portugal-slowly |
| Budget.dc.html | /trip/portugal-slowly/budget |
| Group.dc.html | /trip/portugal-slowly/together |
| Trips.dc.html | /trips |
| PToday.dc.html | /m/today (phone) |
| PStop.dc.html | /m/stop (phone) |
| PWallet.dc.html | /m/tickets (phone) |

They are a visual and copy reference only. Striped boxes labelled `img · …` are where photos go (see IMAGES.md). `{{…}}`, `<sc-for>` and `<sc-if>` are the canvas's template syntax, so some text shows as placeholders when opened directly; the data and state for each screen are in the script at the bottom of its file (class `Component`, method `renderVals`). Rebuild with React + Tailwind using `src/data/trip.ts`. If a number here differs from `trip.ts`, `trip.ts` wins.
