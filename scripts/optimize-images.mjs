// Optimise the photos listed in IMAGES.md.
//
//   npm run images:optimize
//
// For each file: crop to its ratio (cover, centre) and write, next to it in public/images/,
//   <name>-1600.webp, <name>-800.webp and <name>.jpg (1600w fallback), all at quality 78.
//
// Originals are kept in images-src/ (not served). A file downloaded to public/images/<path> is
// moved there first, so re-running never re-crops its own output and a fresh download simply
// replaces the original. Files that are missing are reported and skipped.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = path.join(ROOT, 'public', 'images')
const SRC = path.join(ROOT, 'images-src')
const STATE = path.join(SRC, '.optimized.json')
const QUALITY = 78
const WIDTHS = [1600, 800]

/** Ratio (width / height) per file, from IMAGES.md. */
const RATIOS = {
  'ideas/lisbon-tram.jpg': 4 / 5,
  'hero/porto-riverfront.jpg': 1,
  'trips/lisbon-rooftops.jpg': 3 / 2,
  ...Object.fromEntries(
    ['ella-train', 'kyoto-maples', 'istanbul-ferry', 'iceland-road', 'hoi-an-lanterns'].map((n) => [`ideas/${n}.jpg`, 3 / 2]),
  ),
  ...Object.fromEntries(
    [
      'alfama', 'santa-luzia', 'custard-tarts', 'jeronimos', 'maat-riverside', 'lx-factory', 'senhora-do-monte',
      'pena-palace', 'sintra-village', 'regaleira', 'sao-bento', 'dom-luis-bridge', 'bolhao', 'river-cruise',
      'port-cellar', 'jardim-do-morro', 'sintra-train', 'porto-train', 'stay-lisbon', 'stay-porto', 'fado-dinner',
      'francesinha', 'seafood-rice', 'tins-tiles', 'porto-bookshop', 'cascais', 'food-hall', 'tile-museum',
      'tram-28', 'surf', 'monserrate', 'moorish-castle',
    ].map((n) => [`places/${n}.jpg`, 4 / 3]),
  ),
}

const exists = (p) => fs.stat(p).then((s) => s, () => null)
const kb = (bytes) => Math.round(bytes / 1024)

async function readState() {
  try {
    return JSON.parse(await fs.readFile(STATE, 'utf8'))
  } catch {
    return {}
  }
}

/** Moves a fresh download from public/ into images-src/. Returns the original's path, or null if there is none. */
async function locateOriginal(rel, state) {
  const pub = path.join(PUBLIC, rel)
  const src = path.join(SRC, rel)
  const pubStat = await exists(pub)
  const ours = state[rel] && pubStat && state[rel].size === pubStat.size && state[rel].mtimeMs === pubStat.mtimeMs
  if (pubStat && !ours) {
    await fs.mkdir(path.dirname(src), { recursive: true })
    await fs.rm(src, { force: true })
    await fs.rename(pub, src)
  }
  return (await exists(src)) ? src : null
}

async function optimise(rel, ratio, srcPath) {
  const dir = path.join(PUBLIC, path.dirname(rel))
  const name = path.basename(rel, path.extname(rel))
  await fs.mkdir(dir, { recursive: true })

  // Largest centre crop at the target ratio, so a small source gives a narrower image, never a wrong ratio.
  const meta = await sharp(srcPath).metadata()
  const [sw, sh] = (meta.orientation ?? 1) >= 5 ? [meta.height, meta.width] : [meta.width, meta.height]
  const maxW = Math.floor(Math.min(sw, sh * ratio))
  if (maxW < WIDTHS[0]) console.warn(`  ${rel}: source allows only ${maxW}px wide at this ratio (wanted ${WIDTHS[0]})`)

  const crop = (target) => {
    const w = Math.min(target, maxW)
    return sharp(srcPath)
      .rotate()
      .resize({ width: w, height: Math.round(w / ratio), fit: 'cover', position: 'centre' })
  }

  const outputs = []
  for (const w of WIDTHS) {
    const out = path.join(dir, `${name}-${w}.webp`)
    const info = await crop(w).webp({ quality: QUALITY }).toFile(out)
    outputs.push({ file: path.basename(out), ...info })
  }
  const jpg = path.join(dir, `${name}.jpg`)
  const info = await crop(WIDTHS[0]).jpeg({ quality: QUALITY, mozjpeg: true, progressive: true }).toFile(jpg)
  outputs.push({ file: path.basename(jpg), ...info })
  return { jpg, outputs }
}

const state = await readState()
const rows = []
const missing = []

for (const [rel, ratio] of Object.entries(RATIOS)) {
  const srcPath = await locateOriginal(rel, state)
  if (!srcPath) {
    missing.push(rel)
    continue
  }
  const srcSize = (await fs.stat(srcPath)).size
  const { jpg, outputs } = await optimise(rel, ratio, srcPath)
  const jpgStat = await fs.stat(jpg)
  state[rel] = { size: jpgStat.size, mtimeMs: jpgStat.mtimeMs }
  const [w1600, w800, fallback] = outputs
  rows.push({
    file: rel,
    original: `${kb(srcSize)} KB`,
    '1600.webp': `${w1600.width}x${w1600.height} ${kb(w1600.size)} KB`,
    '800.webp': `${kb(w800.size)} KB`,
    '.jpg': `${kb(fallback.size)} KB`,
  })
}

await fs.mkdir(SRC, { recursive: true })
await fs.writeFile(STATE, JSON.stringify(state, null, 2) + '\n')

console.table(rows)
console.log(`\nOptimised ${rows.length} of ${Object.keys(RATIOS).length} images.`)
if (missing.length) {
  console.log(`Missing (download to public/images/<path>, then re-run):\n  ${missing.join('\n  ')}`)
}
