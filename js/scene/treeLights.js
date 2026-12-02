import * as T from '../../vendor/three.module.min.js'
import { colors, TAU, TREE_BASE, TREE_TOP, treeRadius } from './sceneModel.js'
import { glintMaterial, instanced, shade } from './sceneKit.js'

const HOOK_ANGLE = 1.05     // radians of turn between two hooks of a swag
const SAMPLES = 2400
// phase, turns, gap between bulbs (or beads), distance outside the crown, depth of the swags
const BULB_STRANDS = [[0.2, 2.4, 0.36, 0.1, 1], [2.3, 2.4, 0.36, 0.1, 1], [4.4, 2.4, 0.36, 0.1, 1]]
const BEAD_STRAND = [1.25, 2.3, 0.074, 0.13, 1.9]
const BULB_CLEARANCE = 0.42
const BEAD_CLEARANCE = 0.4

// Points spaced evenly along a spiral that sags in swags between hooks on the crown.
function strand([phase, turns, gap, offset, sag]) {
  const points = []
  let previous = null, travelled = gap / 2
  for (let i = 0; i <= SAMPLES; i++) {
    const s = i / SAMPLES
    const lift = TREE_BASE + 0.25 + (TREE_TOP - 0.75 - TREE_BASE) * s
    const angle = phase + s * turns * TAU
    const radius = treeRadius(lift) + offset
    const swag = Math.sin(Math.PI * ((s * turns * TAU / HOOK_ANGLE) % 1))
    const y = lift - sag * (0.05 + 0.1 * radius / 2.8) * swag
    const point = new T.Vector3(Math.sin(angle) * (radius + 0.04 * swag), y, Math.cos(angle) * (radius + 0.04 * swag))
    if (previous) travelled += point.distanceTo(previous)
    previous = point
    if (travelled >= gap) {
      points.push(point)
      travelled -= gap
    }
  }
  return points
}

function clear(points, avoid, distance) {
  return points.filter(point => avoid.every(p => p.distanceTo(point) > distance))
}

function bulbTint(i) {
  if (i % 11 === 3) return shade(colors.waxLight, 1.3)
  if (i % 11 === 7) return shade(colors.gold, 1.2)
  if (i % 13 === 5) return new T.Color(colors.teal).lerp(new T.Color(colors.snow), 0.3)
  return new T.Color(colors.lantern).lerp(new T.Color(colors.cream), 0.3)
}

function translations(points) {
  return points.map(p => new T.Matrix4().makeTranslation(p.x, p.y, p.z))
}

// Warm bulbs on 2-3 strands (one additive draw call) and a strand of gold beads.
export function buildLights(tree, shared, avoid, low) {
  const power = { value: 0.5 }
  const bulbs = clear((low ? BULB_STRANDS.slice(0, 2) : BULB_STRANDS).flatMap(strand), avoid, BULB_CLEARANCE)
  instanced(tree, new T.PlaneGeometry(1, 1), glintMaterial({ ...shared, power }, { size: 0.26, grow: 0.34 }),
    translations(bulbs), bulbs.map((_, i) => bulbTint(i))).frustumCulled = false
  const beads = clear(strand(BEAD_STRAND), avoid, BEAD_CLEARANCE)
  instanced(tree, new T.SphereGeometry(0.03, low ? 6 : 8, low ? 4 : 6), new T.MeshStandardMaterial({
    color: colors.gold, metalness: 0.85, roughness: 0.26, emissive: colors.gold, emissiveIntensity: 0.12,
  }), translations(beads))
  return { power }
}
