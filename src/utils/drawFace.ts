// Draws the Feelings Faces boy as an SVG string from a small set of feature settings.
// Everything is built from our own shapes, with no external images.

const SKIN = '#FFD7B0'
/** Skin colour under the angry red tint, so eyelids blend in */
const SKIN_RED = '#FFC6A4'
const SKIN_PALE = '#EFCFB3'
const LINE = '#3a2a1a'
const HAIR = '#6b4226'
const MOUTH = '#7a1f2b'
const EYE = { l: 72, r: 128, y: 100 }

type Side = 'l' | 'r'
type Pair = [number, number]

export interface EyeSpec {
  type?: 'open' | 'wide' | 'happy' | 'shut' | 'squeeze'
  /** Pupil offset */
  px?: number
  py?: number
  /** Upper eyelid: [outer, inner], how far it comes down */
  lid?: Pair
  /** Lower eyelid pushed up (squint) */
  lower?: number
}

export type MouthSpec =
  | { type: 'curve'; k: number; w?: number }
  | { type: 'o'; rx?: number; ry?: number }
  | { type: 'grin' | 'scared' | 'wavy' | 'flat' | 'side' | 'clench' | 'bleh' | 'squiggle' | 'shout' | 'hmm' | 'wail' | 'tongue' | 'grimace' | 'pout' | 'laugh' }

export type Extra = 'blush' | 'bigblush' | 'tear' | 'tears' | 'sweat' | 'crinkle' | 'wrinkle' | 'red' | 'pale' | 'bags'

export interface FaceSpec {
  /** Brows: [outer, inner] offsets (negative = higher), or per side */
  brows: Pair | { l: Pair; r: Pair }
  eyes: EyeSpec | { l: EyeSpec; r: EyeSpec }
  mouth: MouthSpec
  extras?: Extra[]
  /** Head tilt in degrees */
  tilt?: number
}

function eye(x: number, y: number, e: EyeSpec, side: Side, skin: string): string {
  const t = e.type ?? 'open'
  if (t === 'happy') return `<path d="M${x - 13},${y + 4} Q${x},${y - 12} ${x + 13},${y + 4}" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
  if (t === 'squeeze') {
    // > < shapes, eyes squeezed tight
    const d = side === 'l' ? `M${x - 10},${y - 8} L${x + 8},${y} L${x - 10},${y + 8}` : `M${x + 10},${y - 8} L${x - 8},${y} L${x + 10},${y + 8}`
    return `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
  }
  if (t === 'shut') return `<path d="M${x - 12},${y} Q${x},${y + 7} ${x + 12},${y}" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
  const wide = t === 'wide'
  const rx = wide ? 15 : 12
  const ry = wide ? 18 : 14
  const pr = wide ? 5 : 6.5
  const px = x + (e.px ?? 0)
  const py = y + (e.py ?? 0)
  let s = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${LINE}" stroke-width="3.5"/>`
  s += `<circle cx="${px}" cy="${py}" r="${pr}" fill="${LINE}"/><circle cx="${px + 2}" cy="${py - 2}" r="1.8" fill="#fff"/>`
  const lx = x - rx - 2
  const rx2 = x + rx + 2
  if (e.lid) {
    const [o, i] = e.lid
    const top = y - ry - 4
    const yl = y - ry + (side === 'l' ? o : i)
    const yr = y - ry + (side === 'l' ? i : o)
    s += `<path d="M${lx},${top} L${rx2},${top} L${rx2},${yr} L${lx},${yl} Z" fill="${skin}"/>`
    s += `<path d="M${lx + 2},${yl} L${rx2 - 2},${yr}" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>`
  }
  if (e.lower) {
    const bot = y + ry + 4
    const yb = y + ry - e.lower
    s += `<path d="M${lx},${bot} L${rx2},${bot} L${rx2},${yb} L${lx},${yb} Z" fill="${skin}"/>`
    s += `<path d="M${lx + 3},${yb} Q${x},${yb - 4} ${rx2 - 3},${yb}" fill="none" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>`
  }
  return s
}

function brow(x: number, y: number, [outer, inner]: Pair, side: Side): string {
  const ox = side === 'l' ? x - 16 : x + 16
  const ix = side === 'l' ? x + 14 : x - 14
  const oy = y - 26 + outer
  const iy = y - 26 + inner
  const cx = (ox + ix) / 2
  const cy = Math.min(oy, iy) - 4
  return `<path d="M${ox},${oy} Q${cx},${cy} ${ix},${iy}" fill="none" stroke="${HAIR}" stroke-width="6" stroke-linecap="round"/>`
}

function mouth(m: MouthSpec): string {
  switch (m.type) {
    case 'curve': {
      const w = m.w ?? 30
      return `<path d="M${100 - w},148 Q100,${148 + m.k} ${100 + w},148" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
    }
    case 'grin':
      return `<path d="M68,140 Q100,188 132,140 Z" fill="${MOUTH}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/><path d="M73,142 Q100,152 127,142 L127,141 L73,141 Z" fill="#fff"/><ellipse cx="100" cy="162" rx="12" ry="5" fill="#e86a7a"/>`
    case 'o':
      return `<ellipse cx="100" cy="155" rx="${m.rx ?? 10}" ry="${m.ry ?? 13}" fill="${MOUTH}" stroke="${LINE}" stroke-width="4"/>`
    case 'scared':
      return `<path d="M74,160 Q100,132 126,160 Q100,170 74,160 Z" fill="${MOUTH}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/><path d="M80,152 Q100,142 120,152" fill="none" stroke="#fff" stroke-width="4"/>`
    case 'wavy':
      return `<path d="M72,154 q7,-7 14,0 t14,0 t14,0 t14,0" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
    case 'flat':
      return `<path d="M82,152 L118,152" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
    case 'side':
      return `<path d="M80,154 Q104,158 124,145" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
    case 'clench': {
      let s = `<rect x="70" y="142" width="60" height="20" rx="7" fill="#fff" stroke="${LINE}" stroke-width="4"/><path d="M72,152 L128,152" stroke="${LINE}" stroke-width="2"/>`
      for (const x of [82, 94, 106, 118]) s += `<path d="M${x},144 L${x},160" stroke="${LINE}" stroke-width="2"/>`
      return s
    }
    case 'bleh':
      return `<path d="M70,162 Q100,132 130,162 Z" fill="${MOUTH}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/><path d="M88,160 Q86,182 100,183 Q114,182 112,160 Z" fill="#e86a7a" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><path d="M100,163 L100,176" stroke="#c9485b" stroke-width="2.5" stroke-linecap="round"/>`
    case 'shout':
      // Wide-open shouting mouth: arched top, corners pulled down, teeth top and bottom
      return `<path d="M64,160 Q100,130 136,160 Q132,180 100,180 Q68,180 64,160 Z" fill="${MOUTH}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/><path d="M72,154 Q100,136 128,154 L124,159 Q100,145 76,159 Z" fill="#fff"/><path d="M78,175 Q100,180 122,175 L120,171 Q100,175 80,171 Z" fill="#fff"/>`
    case 'hmm':
      return `<path d="M90,156 L116,150" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
    case 'wail':
      return `<path d="M70,168 Q100,128 130,168 Q100,160 70,168 Z" fill="${MOUTH}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>`
    case 'laugh':
      return `<path d="M64,138 Q100,196 136,138 Z" fill="${MOUTH}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/><path d="M70,140 Q100,150 130,140 L130,139 L70,139 Z" fill="#fff"/><ellipse cx="100" cy="166" rx="15" ry="7" fill="#e86a7a"/>`
    case 'tongue':
      return `<path d="M74,146 Q100,170 126,146" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/><path d="M100,158 Q100,178 110,178 Q120,178 118,156" fill="#e86a7a" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>`
    case 'grimace': {
      let s = `<rect x="76" y="144" width="48" height="16" rx="6" fill="#fff" stroke="${LINE}" stroke-width="4"/><path d="M78,152 L122,152" stroke="${LINE}" stroke-width="2"/>`
      for (const x of [88, 100, 112]) s += `<path d="M${x},146 L${x},158" stroke="${LINE}" stroke-width="2"/>`
      return s
    }
    case 'pout':
      return `<path d="M86,158 Q100,146 114,158" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`
    case 'squiggle':
      return `<path d="M82,156 L91,150 L100,156 L109,150 L118,156" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
  }
}

function extras(list: Extra[]): string {
  let s = ''
  if (list.includes('blush')) s += `<ellipse cx="58" cy="128" rx="12" ry="7" fill="#ff8fa3" opacity=".55"/><ellipse cx="142" cy="128" rx="12" ry="7" fill="#ff8fa3" opacity=".55"/>`
  if (list.includes('bigblush')) s += `<ellipse cx="56" cy="126" rx="16" ry="10" fill="#ff6b8a" opacity=".6"/><ellipse cx="144" cy="126" rx="16" ry="10" fill="#ff6b8a" opacity=".6"/>`
  if (list.includes('tear')) s += `<path d="M132,118 Q126,130 132,134 Q138,130 132,118 Z" fill="#5ab4ff" stroke="#2f80c8" stroke-width="1.5"/>`
  if (list.includes('tears')) s += `<path d="M64,112 Q58,130 62,150 Q68,152 70,148 Q66,130 72,112 Z M136,112 Q142,130 138,150 Q132,152 130,148 Q134,130 128,112 Z" fill="#5ab4ff" opacity=".85"/>`
  if (list.includes('bags')) s += `<path d="M62,118 Q72,123 82,118 M118,118 Q128,123 138,118" fill="none" stroke="#b07a5a" stroke-width="2.5" stroke-linecap="round"/>`
  if (list.includes('sweat')) s += `<path d="M160,62 Q153,74 160,78 Q167,74 160,62 Z" fill="#9ad3ff" stroke="#2f80c8" stroke-width="1.5"/>`
  if (list.includes('crinkle')) s += `<path d="M46,96 L38,92 M46,102 L37,103 M154,96 L162,92 M154,102 L163,103" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round"/>`
  if (list.includes('wrinkle')) s += `<path d="M90,112 Q95,108 100,112 Q105,108 110,112 M91,118 Q95.5,115 100,118 Q104.5,115 109,118" fill="none" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round"/><path d="M62,124 L52,128 M138,124 L148,128" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round"/>`
  return s
}

const isPair = (b: FaceSpec['brows']): b is Pair => Array.isArray(b)
const isSplitEyes = (e: FaceSpec['eyes']): e is { l: EyeSpec; r: EyeSpec } => 'l' in e

export function drawFace(f: FaceSpec): string {
  const bl = isPair(f.brows) ? f.brows : f.brows.l
  const br = isPair(f.brows) ? f.brows : f.brows.r
  const el = isSplitEyes(f.eyes) ? f.eyes.l : f.eyes
  const er = isSplitEyes(f.eyes) ? f.eyes.r : f.eyes
  const ex = f.extras ?? []
  const skin = ex.includes('red') ? SKIN_RED : ex.includes('pale') ? SKIN_PALE : SKIN
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><g transform="rotate(${f.tilt ?? 0} 100 108)">
    <circle cx="100" cy="108" r="80" fill="${SKIN}" stroke="${LINE}" stroke-width="4"/>
    ${ex.includes('red') ? `<circle cx="100" cy="108" r="78" fill="#ff5a5a" opacity=".14"/>` : ''}
    ${ex.includes('pale') ? `<circle cx="100" cy="108" r="78" fill="#7aa7ff" opacity=".14"/>` : ''}
    <path d="M26,84 C22,34 66,20 100,22 C140,20 180,36 174,84 C162,52 142,42 100,42 C66,42 42,52 26,84 Z" fill="${HAIR}"/>
    ${extras(ex)}
    ${brow(EYE.l, EYE.y, bl, 'l')}${brow(EYE.r, EYE.y, br, 'r')}
    ${eye(EYE.l, EYE.y, el, 'l', skin)}${eye(EYE.r, EYE.y, er, 'r', skin)}
    <path d="M95,124 Q100,130 105,124" fill="none" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>
    ${mouth(f.mouth)}
  </g></svg>`
}
