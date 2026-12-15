# Images: Claude Code finds and downloads them itself

The approved design shows striped boxes labelled `img · …` where photos go. **The built app uses real photographs, and Claude Code finds and downloads every one of them itself** (Prompt 2). You don't need to supply anything. All paths below are already referenced in `src/data/trip.ts`.

## Rules for Claude Code
- **Search and download it yourself.** Use your web search / fetch tools to find each photo, pick the best match, and download it with `curl` into `public/images/` at the exact path below. Don't ask me to find images.
- **Sources:** only **Unsplash** (unsplash.com) or **Pexels** (pexels.com) — free for commercial use. For Unsplash, download the `images.unsplash.com/photo-…` URL with `?w=2000&q=80&fm=jpg`.
- **Never use:** Google Images, social media, travel blogs, booking sites, Wikipedia/Wikimedia (mixed licences), or anything with a visible brand logo. Avoid photos where a face is the main subject.
- **Look:** warm, natural light, a little faded rather than over-saturated, like a postcard. Keep the set consistent.
- **Optimise** with `sharp` in `scripts/optimize-images.mjs`: crop to the ratio given (cover, centre), output `.webp` at 1600w and 800w plus a `.jpg` fallback, quality 78. Use `<picture>` with `srcset`/`sizes`.
- **Credit** every photo in `src/data/image-credits.ts` (file, photographer, source, page URL) and list them on `/credits`.
- **Fallback:** `PhotoFrame` shows the striped tone placeholder from the design until the photo loads, and keeps it if a file is missing.
- **If downloads are blocked** by the network: say so, then list every missing file with the photo page URL you chose, so I can download them by hand. Don't silently skip.

## Hero and trips
| File | What it must show | Ratio | Search ideas | Used on |
|---|---|---|---|---|
| `ideas/lisbon-tram.jpg` | Yellow tram on a steep Lisbon street | 4:5 | "lisbon yellow tram hill" | Home hero postcard, trip idea |
| `hero/porto-riverfront.jpg` | Porto riverfront with colourful houses and boats | 1:1 | "porto ribeira boats" | Home hero postcard |
| `trips/lisbon-rooftops.jpg` | Lisbon terracotta rooftops at golden hour, wide, space top-left for a big title | 3:2 | "lisbon rooftops sunset" | My trips big postcard |

## Trip ideas (3:2)
| File | What it must show | Search ideas |
|---|---|---|
| `ideas/ella-train.jpg` | Blue train crossing the Nine Arches Bridge, Ella, Sri Lanka | "nine arches bridge ella train" |
| `ideas/kyoto-maples.jpg` | Red maple leaves with a temple, Kyoto in autumn | "kyoto autumn temple maple" |
| `ideas/istanbul-ferry.jpg` | Ferry on the Bosphorus at dusk, mosques on the skyline | "istanbul ferry bosphorus" |
| `ideas/iceland-road.jpg` | Empty road through lava fields or black sand, Iceland | "iceland ring road" |
| `ideas/hoi-an-lanterns.jpg` | Coloured lanterns over the river in Hội An at night | "hoi an lanterns" |

## Places (4:3, used in the stop drawer, ideas board and phone screens)
| File | What it must show | Search ideas |
|---|---|---|
| `places/alfama.jpg` | Steep cobbled lanes of Alfama, Lisbon, washing lines, tiled walls | "alfama lisbon street" |
| `places/santa-luzia.jpg` | View over Alfama rooftops and the Tagus from a terrace with tiles or bougainvillea | "miradouro santa luzia lisbon" |
| `places/custard-tarts.jpg` | Portuguese custard tarts (pastéis de nata) on a plate, close-up | "pastel de nata" |
| `places/jeronimos.jpg` | Jerónimos Monastery cloister or façade, Belém | "jeronimos monastery" |
| `places/maat-riverside.jpg` | Riverside walkway in Belém with the river and bridge | "belem riverside lisbon" |
| `places/lx-factory.jpg` | Industrial street with cafés and murals, LX Factory | "lx factory lisbon" |
| `places/senhora-do-monte.jpg` | Lisbon at sunset from a high viewpoint | "lisbon viewpoint sunset" |
| `places/pena-palace.jpg` | Pena Palace, colourful, ideally in mist or soft light | "pena palace sintra" |
| `places/sintra-village.jpg` | Sintra old town street, cafés | "sintra old town" |
| `places/regaleira.jpg` | The spiral initiation well at Quinta da Regaleira, looking down | "quinta da regaleira well" |
| `places/sao-bento.jpg` | Blue azulejo tiles in São Bento station hall | "sao bento station tiles" |
| `places/dom-luis-bridge.jpg` | Dom Luís I bridge over the Douro at sunset | "dom luis bridge porto sunset" |
| `places/bolhao.jpg` | Porto market stalls or a tiled shopping street | "porto market" |
| `places/river-cruise.jpg` | Traditional rabelo boats on the Douro in Porto | "porto rabelo boats" |
| `places/port-cellar.jpg` | Barrels in a port wine cellar, glasses of port | "port wine cellar barrels" |
| `places/jardim-do-morro.jpg` | Porto old town across the river at golden hour | "porto ribeira golden hour" |
| `places/sintra-train.jpg` | Lisbon Rossio station or a local train platform | "rossio station lisbon" |
| `places/porto-train.jpg` | Train window view through Portuguese countryside | "train window portugal" |
| `places/stay-lisbon.jpg` | Bright guesthouse room with tiles and a small balcony | "lisbon guesthouse room" |
| `places/stay-porto.jpg` | Apartment window looking at the Porto riverfront | "porto apartment river view" |
| `places/fado-dinner.jpg` | Small candlelit tavern table at night, wine glasses (no faces as subject) | "tavern dinner candle lisbon" |
| `places/francesinha.jpg` | Francesinha sandwich with sauce, top view | "francesinha" |
| `places/seafood-rice.jpg` | Seafood rice in a pot, shared table | "arroz de marisco" |
| `places/tins-tiles.jpg` | Colourful tinned fish shop shelves or tiles for sale | "tinned fish shop lisbon" |
| `places/porto-bookshop.jpg` | Ornate old bookshop interior with a carved staircase | "porto bookshop staircase" |
| `places/cascais.jpg` | Cascais bay with fishing boats | "cascais beach boats" |
| `places/food-hall.jpg` | Busy food hall with long tables | "food hall lisbon" |
| `places/tile-museum.jpg` | Blue and white azulejo tile panel close-up | "azulejo tiles blue" |
| `places/tram-28.jpg` | Yellow tram on a narrow Lisbon street | "lisbon tram 28" |
| `places/surf.jpg` | Surfboards on a sandy beach, Atlantic waves | "surfboards beach portugal" |
| `places/monserrate.jpg` | Monserrate Palace and gardens, Sintra | "monserrate palace" |
| `places/moorish-castle.jpg` | Stone walls of the Moorish Castle on the Sintra hills | "moorish castle sintra" |

Total: 40 photos.
