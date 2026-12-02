// sRGB values from css/tokens.css, shared by the canvas renderers.
export const colors = Object.freeze({
  night: '#061117', nightMid: '#0c2630', sky: '#16404a', snow: '#f4f7fb', frost: '#c9d6e4',
  snowDeep: '#8ea8c3', firDark: '#0f2a22', fir: '#1c4a3a', firLight: '#2f6b52', firTip: '#5a9472',
  wood: '#4a2e1f', woodDark: '#2b1a12', woodLight: '#7a5236', kraft: '#c9a77c', kraftDark: '#a8845a',
  wax: '#a3212b', waxDark: '#6f141c', waxLight: '#c9414a', gold: '#c9a24b', foil: '#ecd9a0',
  cream: '#f6efe2', teal: '#2f8f8a', lantern: '#ffb563', ink: '#1f2a44',
})

export const TAU = 2 * Math.PI
export const STAR_Y = 6.91
// The fir is a cone of branches: widest at TREE_BASE, closing at TREE_TOP under the star.
export const TREE_BASE = 1.2
export const TREE_TOP = 6.7
export const TREE_RADIUS = 2.78
// The orthographic camera looks at FRAME_CENTER; the frame spans the snow mound
// (half width MOUND_RADIUS, lowest point about -0.5) up to the rays of the star (about 8.05).
export const FRAME_CENTER = 3.78
export const MOUND_RADIUS = 3.3
const FRAME_HEIGHT = 8.7
const FRAME_WIDTH = 7.3
const glass = [colors.wax, colors.gold, colors.cream, colors.teal]

export function treeRadius(y) {
  const t = (TREE_TOP - y) / (TREE_TOP - TREE_BASE)
  return TREE_RADIUS * Math.min(1, Math.max(0, t)) ** 0.94
}

export function ornamentLayout() {
  return Array.from({ length: 24 }, (_, i) => {
    const day = i + 1
    if (day === 24) return { day, angle: 0, x: 0, y: STAR_Y, z: 0, size: 0.53 }
    const t = i / 22
    const angle = (i - 1.4) * (3 * TAU / 23)
    const radius = 2.84 - 2.26 * t
    return {
      day, angle, x: radius * Math.sin(angle), z: radius * Math.cos(angle),
      y: 1.28 + 4.62 * t, size: 0.37 - 0.085 * t,
    }
  })
}

// The `review` field is still accepted but no longer changes the look.
export function appearance(day, entry) {
  const state = entry?.state ?? 'locked'
  const locked = state === 'locked'
  const completed = state === 'completed'
  const base = day === 24 ? colors.gold : glass[(day - 1) % glass.length]
  return {
    state, base, frost: locked,
    roughness: locked ? 0.72 : 0.12, ring: state === 'started',
    glow: completed ? 0.78 : locked ? 0 : state === 'available' ? 0.42 : 0.2,
    spark: completed, breathe: state === 'available',
    ink: locked || base === colors.gold || base === colors.cream ? colors.ink : colors.cream,
  }
}

// Include the slight downward camera tilt and a margin on all four sides.
export function frameSize(aspect) {
  const height = Math.max(FRAME_HEIGHT, FRAME_WIDTH / aspect)
  return { width: height * aspect, height }
}

export function seededRandom(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
