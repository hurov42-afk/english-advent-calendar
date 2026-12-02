import { appearance, colors, seededRandom, TAU } from './sceneModel.js'

const SVG_NS = 'http://www.w3.org/2000/svg'
const FINALE_MS = 6000
const CENTER = 180
const STAR = { x: 180, y: 47 }
const TIERS = 11
// Bottom to top, alternating the direction of each turn of the flattened spiral.
const ROWS = [
  { y: 355, span: 137, count: 6 }, { y: 309, span: 114, count: 5 },
  { y: 262, span: 95, count: 5 }, { y: 216, span: 72, count: 4 },
  { y: 168, span: 41, count: 2 }, { y: 122, span: 0, count: 1 },
]
const TRIM_CLEARANCE = 25
const GIFTS = [
  { x: 62, y: 384, w: 46, h: 30, paper: colors.kraft, ribbon: colors.wax },
  { x: 104, y: 392, w: 28, h: 22, paper: colors.kraftDark, ribbon: colors.gold },
  { x: 236, y: 388, w: 38, h: 27, paper: colors.kraft, ribbon: colors.gold },
  { x: 239, y: 365, w: 22, h: 18, paper: colors.kraftDark, ribbon: colors.wax },
]
let instance = 0

const STYLE = `
.advent-fir { display:block; width:100%; height:100%; overflow:hidden; }
.advent-fir .ornament { cursor:pointer; outline:none; }
.advent-fir .focus-ring { opacity:0; }
.advent-fir .ornament:focus-visible .focus-ring,
.advent-fir .ornament.pulsed .focus-ring { opacity:1; }
.advent-fir .ornament.pulsed .focus-ring { animation:advent-focus 1.4s ease-out; }
@keyframes advent-focus { 50% { stroke-width:4; } }
.advent-fir .bulb { animation:advent-lamp 3.8s ease-in-out infinite alternate; }
.advent-fir .breathe { animation:advent-breathe 2.6s ease-in-out infinite alternate; }
.advent-fir .wire-lights { opacity:var(--light-level,.55); }
.advent-fir.finale .wire-lights { opacity:1; }
.advent-fir .crown-rays { opacity:var(--ray-level,.4); transition:opacity .6s; }
.advent-fir.finale .crown-rays { opacity:1; }
.advent-fir.paused :is(.bulb, .breathe) { animation-play-state:paused; }
@keyframes advent-lamp { from { opacity:.62; } to { opacity:1; } }
@keyframes advent-breathe { from { opacity:.45; } to { opacity:1; } }
@media (prefers-reduced-motion: reduce) { .advent-fir :is(.bulb, .breathe), .advent-fir .ornament.pulsed .focus-ring { animation:none; } }`

function element(parent, tag, attrs = {}) {
  const node = parent.ownerDocument.createElementNS(SVG_NS, tag)
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
  parent.append(node)
  return node
}

function starPath(points, outer, inner) {
  const path = []
  for (let i = 0; i < points * 2; i++) {
    const a = i * Math.PI / points - Math.PI / 2
    const r = i % 2 ? inner : outer
    path.push((i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(2) + ' ' + (r * Math.sin(a)).toFixed(2))
  }
  return path.join(' ') + 'Z'
}

function gradients(root, prefix) {
  const defs = element(root, 'defs')
  function gradient(kind, name, stops, attrs = {}) {
    const node = element(defs, kind, { id: prefix + name, ...attrs })
    for (const [offset, color, opacity = 1] of stops) {
      element(node, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity })
    }
  }
  for (const [key, light, middle, shade] of [
    [colors.wax, colors.waxLight, colors.wax, colors.waxDark],
    [colors.gold, colors.foil, colors.gold, colors.wood],
    [colors.cream, colors.snow, colors.cream, colors.kraft],
    [colors.teal, colors.frost, colors.teal, colors.fir],
    ['ice', colors.snow, colors.frost, colors.snowDeep],
  ]) {
    gradient('radialGradient', key.replace('#', ''), [[0, light], [0.55, middle], [1, shade]],
      { cx: '34%', cy: '27%', r: '84%' })
  }
  gradient('radialGradient', 'halo', [[0, colors.foil, 0.9], [0.45, colors.lantern, 0.5], [1, colors.lantern, 0]])
  gradient('radialGradient', 'warmth', [[0, colors.lantern, 0.22], [1, colors.lantern, 0]])
  gradient('radialGradient', 'drift', [[0, colors.snow], [0.6, colors.frost], [1, colors.snowDeep]],
    { cx: '45%', cy: '20%', r: '90%' })
  gradient('linearGradient', 'needles', [[0, colors.firLight], [0.45, colors.fir], [1, colors.firDark]])
  gradient('linearGradient', 'tuck', [[0, colors.firDark, 0.85], [0.55, colors.firDark, 0]],
    { x1: 0, y1: 0, x2: 0, y2: 1 })
  return name => 'url(#' + prefix + name.replace('#', '') + ')'
}

function dayPositions() {
  const days = []
  for (const [i, row] of ROWS.entries()) {
    for (let j = 0; j < row.count; j++) {
      const u = row.count === 1 ? 0 : (2 * j / (row.count - 1) - 1)
      days.push([CENTER + (i % 2 ? -u : u) * row.span, row.y + 6 * (1 - u * u)])
    }
  }
  return [...days, [STAR.x, STAR.y]]
}

function drawGround(root, paint) {
  element(root, 'ellipse', { cx: CENTER, cy: 300, rx: 175, ry: 150, fill: paint('warmth') })
  element(root, 'path', { d: 'M8 404Q30 380 110 382Q180 374 250 382Q332 380 352 404Q180 428 8 404Z',
    fill: paint('drift') })
  element(root, 'path', { d: 'M171 340L189 340L194 394Q181 399 166 394Z', fill: colors.wood })
}

// Overlapping tiers, each with a shaded underlayer, scalloped drooping tips and a few snow tufts.
function drawFir(root, paint) {
  const random = seededRandom(24)
  const tips = []
  for (let tier = 0; tier < TIERS; tier++) {
    const y = 378 - 29.5 * tier, r = 158 - 13.8 * tier
    const top = y - Math.min(84, r + 26)
    const edge = []
    const scallops = 15 - Math.floor(tier / 1.5)
    for (let i = 0; i < scallops; i++) {
      const side = 2 * i / (scallops - 1) - 1
      edge.push([CENTER + side * r, y + (1 - side * side) * 8 + random() * 5])
    }
    let path = 'M180 ' + top + ' Q' + (CENTER - r * 0.54) + ' ' + (y - 17) + ' ' + edge[0].join(' ')
    for (let i = 1; i < edge.length; i++) {
      const [x, h] = edge[i], [prev, base] = edge[i - 1]
      path += ' Q' + (prev + 0.42 * (x - prev)) + ' ' + (base - 12) + ' ' + x + ' ' + h
    }
    path += ' Q' + (CENTER + r * 0.51) + ' ' + (y - 27) + ' 180 ' + top + 'Z'
    element(root, 'path', { d: path, fill: colors.firDark, transform: 'translate(0 5)' })
    element(root, 'path', { d: path, fill: paint('needles'), stroke: colors.firDark, 'stroke-width': 1.2,
      'stroke-linejoin': 'round' })
    if (tier < TIERS - 1) element(root, 'path', { d: path, fill: paint('tuck') })
    for (const [x, h] of edge.slice(1)) {
      const lit = x < CENTER + r * 0.3
      element(root, 'path', { d: 'M' + (x - 10) + ' ' + (h - 8) + 'q6 2 10 8q-6 -3 -13 -3z',
        fill: lit ? colors.firTip : colors.firLight, opacity: lit ? 0.9 : 0.55 })
      if (random() < 0.34) {
        element(root, 'path', { d: 'M' + (x - 11) + ' ' + (h - 8) + 'q5 -4 9 -1l3 6q-6 -4 -12 -5z',
          fill: colors.snow })
      }
      tips.push([x - 4, h - 3])
    }
  }
  return tips
}

function swag(left, right, y, dip, rise) {
  return 'M' + left + ' ' + y + 'Q' + (left + right) / 2 + ' ' + (y + dip) + ' ' + right + ' ' + (y - rise)
}

// Three strands of warm bulbs and a strand of gold beads, swagged across the crown.
function drawGarlands(root, paint) {
  for (let row = 0; row < 6; row++) {
    const y = 318 - row * 45, half = 128 - 21 * row
    element(root, 'path', { d: swag(CENTER - half, CENTER + half, y + 14, 30, -6), fill: 'none',
      stroke: colors.gold, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-dasharray': '0 4.6' })
  }
  const lights = element(root, 'g', { class: 'wire-lights' })
  const tints = [colors.foil, colors.lantern, colors.foil, colors.waxLight, colors.foil, colors.lantern, colors.teal]
  let index = 0
  for (let row = 0; row < 7; row++) {
    const y = 344 - row * 42, half = 140 - 21 * row
    const left = CENTER - half, right = CENTER + half
    const count = Math.max(4, 16 - 2 * row)
    for (let j = 0; j <= count; j++) {
      const t = j / count, x = left + (right - left) * t
      const cy = y + 4 * 24 * t * (1 - t) - 14 * t
      const tint = tints[index++ % tints.length]
      const bulb = element(lights, 'g', { class: 'bulb', style: 'animation-delay:-' + (index % 5) * 0.7 + 's' })
      element(bulb, 'circle', { cx: x, cy, r: 7, fill: paint('halo') })
      element(bulb, 'circle', { cx: x, cy, r: 2.3, fill: tint })
    }
  }
}

function far(point, days) {
  return days.every(([x, y]) => Math.hypot(point[0] - x, point[1] - y) > TRIM_CLEARANCE)
}

// Un-numbered trims on the free branch tips: bows, candy canes, pine cones and icicles.
function drawTrims(root, tips, days) {
  const free = tips.filter(tip => far(tip, days) && tip[1] > 90)
  const taken = []
  const kinds = ['bow', 'cane', 'cone', 'icicle']
  let next = 0
  for (const [x, y] of free) {
    if (taken.some(([a, b]) => Math.hypot(a - x, b - y) < 30)) continue
    taken.push([x, y])
    const kind = kinds[next++ % kinds.length]
    const at = 'translate(' + x + ' ' + y + ')'
    if (kind === 'bow') {
      element(root, 'path', { transform: at, d: 'M0 0l-7 -4v8zM0 0l7 -4v8zM-1 1l-3 7M1 1l3 7',
        fill: colors.wax, stroke: colors.wax, 'stroke-width': 1.3, 'stroke-linejoin': 'round' })
    } else if (kind === 'cane') {
      for (const [stroke, dash] of [[colors.cream, 'none'], [colors.wax, '2 2']]) {
        element(root, 'path', { transform: at, d: 'M0 14V2q0 -4 3.5 -4t3.5 4', fill: 'none', stroke,
          'stroke-width': 2.4, 'stroke-dasharray': dash, 'stroke-linecap': 'round' })
      }
    } else if (kind === 'cone') {
      element(root, 'ellipse', { transform: at, cy: 6, rx: 3.6, ry: 6.5, fill: colors.woodLight,
        stroke: colors.wood, 'stroke-width': 0.8, 'stroke-dasharray': '2 1.5' })
    } else {
      element(root, 'path', { transform: at, d: 'M-4 0l1.5 10l1.5 -10M0 0l1.5 14l1.5 -14M4 0l1.2 8l1.2 -8',
        fill: colors.frost, opacity: 0.9 })
    }
  }
}

// Gifts in kraft paper, a bundle of letters tied with twine and a glowing lantern on the snow.
function drawPresents(root, paint) {
  for (const { x, y, w, h, paper, ribbon } of GIFTS) {
    element(root, 'rect', { x: x - w / 2, y: y - h, width: w, height: h, rx: 1.5, fill: paper,
      stroke: colors.kraftDark, 'stroke-width': 0.8 })
    element(root, 'rect', { x: x - 2.5, y: y - h, width: 5, height: h, fill: ribbon })
    element(root, 'rect', { x: x - w / 2, y: y - h * 0.58, width: w, height: 4, fill: ribbon })
    element(root, 'path', { d: 'M' + x + ' ' + (y - h) + 'c-9 -9 -12 0 0 0c9 -9 12 0 0 0', fill: 'none',
      stroke: ribbon, 'stroke-width': 2.4 })
  }
  for (const [i, fill] of [colors.cream, colors.kraft, colors.cream].entries()) {
    element(root, 'rect', { x: 158 + i, y: 396 - 4 * i, width: 34, height: 6, rx: 1, fill,
      stroke: colors.kraftDark, 'stroke-width': 0.6, transform: 'rotate(' + (i - 1) * 3 + ' 175 393)' })
  }
  element(root, 'path', { d: 'M175 386v14M158 393h34', stroke: colors.kraftDark, 'stroke-width': 1.3 })
  element(root, 'circle', { cx: 300, cy: 378, r: 34, fill: paint('halo'), opacity: 0.7 })
  element(root, 'rect', { x: 291, y: 370, width: 18, height: 22, rx: 2, fill: colors.lantern,
    stroke: colors.woodDark, 'stroke-width': 2.4 })
  element(root, 'path', { d: 'M300 370v22M288 370h24l-12 -9z', stroke: colors.woodDark, 'stroke-width': 1.6,
    fill: colors.woodDark })
  element(root, 'circle', { cx: 300, cy: 357, r: 3.5, fill: 'none', stroke: colors.woodDark, 'stroke-width': 1.4 })
  element(root, 'ellipse', { cx: 300, cy: 382, rx: 2.4, ry: 4, fill: colors.cream })
  for (const [x, y] of [[40, 404], [132, 410], [214, 409], [330, 402], [96, 400]]) {
    element(root, 'path', { d: starPath(4, 3.6, 0.9), transform: 'translate(' + x + ' ' + y + ')', fill: colors.snow })
  }
}

function drawStarRays(root) {
  const rays = element(root, 'g', { class: 'crown-rays', transform: 'translate(' + STAR.x + ' ' + STAR.y + ')',
    stroke: colors.foil, 'stroke-linecap': 'round' })
  for (let i = 0; i < 16; i++) {
    const angle = TAU * i / 16, long = i % 2 === 0
    element(rays, 'line', { x1: 34 * Math.sin(angle), y1: 34 * Math.cos(angle),
      x2: (long ? 50 : 42) * Math.sin(angle), y2: (long ? 50 : 42) * Math.cos(angle),
      'stroke-width': long ? 2.2 : 1.4, opacity: long ? 0.9 : 0.6 })
  }
}

function makeDay(root, paint, day, x, y, onPick, signal) {
  const isStar = day === 24
  const group = element(root, 'g', { role: 'button', tabindex: 0, class: 'ornament', 'data-day': day,
    transform: 'translate(' + x + ' ' + y + ')' })
  const halo = element(group, 'circle', { r: isStar ? 52 : 31, fill: paint('halo') })
  element(group, 'circle', { r: isStar ? 33 : 21, fill: 'none', 'pointer-events': 'all' })
  if (!isStar) {
    element(group, 'path', { d: 'M0 -23q0 -5 ' + ((CENTER - x) * 0.07) + ' -12',
      fill: 'none', stroke: colors.gold, 'stroke-width': 0.9, opacity: 0.85 })
    element(group, 'ellipse', { cy: -20.4, rx: 2.5, ry: 3.5, stroke: colors.gold, fill: 'none' })
    element(group, 'rect', { x: -4.5, y: -19.4, width: 9, height: 5, rx: 1.2, fill: colors.gold,
      stroke: colors.wood, 'stroke-width': 0.4 })
  }
  const shape = isStar ? { d: starPath(5, 30, 14), 'stroke-linejoin': 'round', fill: paint(colors.gold) } : { r: 16.6 }
  const orb = element(group, isStar ? 'path' : 'circle', { ...shape, 'stroke-width': 1.2, stroke: colors.foil })
  const rim = isStar ? null : element(group, 'circle', { r: 15.6, fill: 'none', stroke: colors.snow,
    'stroke-width': 1, opacity: 0.3 })
  const ring = element(group, 'circle', { r: isStar ? 30 : 19.2, fill: 'none',
    stroke: colors.foil, 'stroke-width': 1.5 })
  const highlight = element(group, 'path', { d: isStar ? 'M-9 -2l6 -9' : 'M-11 -6q1.5 -4.5 6 -6', fill: 'none',
    stroke: colors.snow, 'stroke-linecap': 'round', 'stroke-width': 2.4, opacity: 0.8 })
  const cap = element(group, 'path', { d: 'M-12 -9q11 -14 24 0q-4 -2 -6 0t-5 -1q-2 -2 -5 0t-8 1z',
    fill: colors.snow })
  const spark = element(group, 'path', { d: starPath(4, 5, 1.3), transform: 'translate(13 -11)',
    fill: colors.foil })
  const number = element(group, 'text', { y: isStar ? 6.5 : 6.6, 'text-anchor': 'middle',
    'font-family': 'var(--font-display, Georgia, serif)', 'paint-order': 'stroke',
    'font-size': 19, 'font-weight': 700, 'stroke-width': 2.4, 'stroke-linejoin': 'round' })
  number.textContent = day
  element(group, 'circle', { class: 'focus-ring', r: isStar ? 34 : 21.5, fill: 'none', opacity: 0,
    stroke: colors.lantern, 'stroke-width': 2, 'stroke-dasharray': '3 2' })

  function select() {
    const point = root.createSVGPoint()
    const matrix = group.getScreenCTM()
    if (!matrix) return
    const center = point.matrixTransform(matrix)
    onPick?.(day, { x: center.x, y: center.y })
  }
  group.addEventListener('click', select, { signal })
  group.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (!event.repeat) select()
  }, { signal })

  function setState(entry) {
    const look = appearance(day, entry)
    group.setAttribute('aria-label', 'Day ' + day + ', ' + look.state)
    if (!isStar) orb.setAttribute('fill', paint(look.frost ? 'ice' : look.base))
    number.setAttribute('fill', look.ink)
    number.setAttribute('stroke', look.ink === colors.cream ? colors.waxDark : 'none')
    number.setAttribute('opacity', look.frost ? 0.8 : 1)
    // The star always glows a little; ornaments glow only once opened.
    halo.setAttribute('opacity', isStar ? 0.55 + 0.45 * look.glow / 0.78 : look.glow)
    halo.setAttribute('class', look.breathe ? 'breathe' : '')
    for (const [node, visible] of [[ring, look.ring], [spark, look.spark],
      [cap, look.frost && !isStar], [highlight, !look.frost], [rim, !isStar]]) {
      node?.setAttribute('display', visible ? 'inline' : 'none')
    }
  }
  setState()
  return { group, setState }
}

export function createTreeLite(container, { onPick } = {}) {
  const win = container.ownerDocument.defaultView
  const listeners = new win.AbortController()
  const root = element(container, 'svg', { viewBox: '0 0 360 430', class: 'advent-fir', role: 'group',
    'aria-label': 'Advent tree with 24 numbered ornaments' })
  element(root, 'style').textContent = STYLE
  const paint = gradients(root, 'advent-fir-' + ++instance + '-')
  const positions = dayPositions()
  drawGround(root, paint)
  const tips = drawFir(root, paint)
  drawGarlands(root, paint)
  drawTrims(root, tips, positions)
  drawPresents(root, paint)
  drawStarRays(root)
  const days = positions.map(([x, y], i) => makeDay(root, paint, i + 1, x, y, onPick, listeners.signal))
  let focusTimer, finaleTimer, focused
  return {
    kind: 'lite',
    setStates(states) {
      days.forEach((day, i) => day.setState(states[i]))
      const done = states.filter(entry => entry?.state === 'completed').length
      root.style.setProperty('--light-level', 0.55 + 0.45 * done / 24)
      root.style.setProperty('--ray-level', states[23]?.state === 'completed' ? 0.95 : 0.42)
    },
    focusDay(n) {
      if (!Number.isInteger(n) || !days[n - 1]) return
      win.clearTimeout(focusTimer)
      focused?.classList.remove('pulsed')
      focused = days[n - 1].group
      focused.focus({ preventScroll: true })
      focused.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
      focused.classList.add('pulsed')
      focusTimer = win.setTimeout(() => focused.classList.remove('pulsed'), 1500)
    },
    celebrate() {
      win.clearTimeout(finaleTimer)
      root.classList.add('finale')
      finaleTimer = win.setTimeout(() => root.classList.remove('finale'), FINALE_MS)
    },
    pause() { root.classList.add('paused') },
    resume() { root.classList.remove('paused') },
    dispose() {
      win.clearTimeout(focusTimer)
      win.clearTimeout(finaleTimer)
      listeners.abort()
      root.remove()
    },
  }
}
