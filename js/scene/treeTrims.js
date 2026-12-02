import * as T from '../../vendor/three.module.min.js'
import { colors } from './sceneModel.js'
import { finishTexture, instanced, mergeParts } from './sceneKit.js'
import { spineY } from './treeFir.js'

// Small un-numbered trims, shaped so they can never pass for a day ornament.
const COUNTS = { high: { bow: 12, cane: 8, cone: 10, icicle: 9 }, low: { bow: 8, cane: 5, cone: 6, icicle: 6 } }
const CLEARANCE = 0.62    // distance from any day ornament
const SPACING = 0.55      // distance between two trims
const TRIM_SCALE = 1.5

function bowGeometry() {
  const parts = []
  for (const side of [-1, 1]) {
    const loop = new T.TorusGeometry(0.075, 0.026, 6, 14)
    loop.scale(1, 0.62, 0.7)
    loop.rotateZ(side * 0.35)
    loop.translate(side * 0.075, 0.012, 0)
    const tail = new T.BoxGeometry(0.04, 0.13, 0.016)
    tail.rotateZ(side * 0.32)
    tail.translate(side * 0.035, -0.07, 0)
    parts.push({ geometry: loop, tint: colors.wax }, { geometry: tail, tint: colors.waxDark })
  }
  parts.push({ geometry: new T.SphereGeometry(0.03, 8, 6), tint: colors.waxLight })
  return mergeParts(parts)
}

// A cane hanging from its hook: the hook top is the origin, the shaft goes down.
function caneGeometry() {
  const path = new T.CatmullRomCurve3([[0.11, -0.05], [0.105, 0.0], [0.07, 0.035], [0.025, 0.02],
    [0, -0.02], [0, -0.14], [0, -0.3]].map(([x, y]) => new T.Vector3(x, y, 0)))
  return new T.TubeGeometry(path, 40, 0.018, 7, false)
}

function stripeTexture(doc) {
  const canvas = doc.createElement('canvas')
  canvas.width = 64
  canvas.height = 16
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = colors.cream
  ctx.fillRect(0, 0, 64, 16)
  ctx.fillStyle = colors.wax
  for (let x = -16; x < 64; x += 16) {
    ctx.beginPath()
    ctx.moveTo(x, 16)
    ctx.lineTo(x + 7, 16)
    ctx.lineTo(x + 15, 0)
    ctx.lineTo(x + 8, 0)
    ctx.fill()
  }
  const texture = finishTexture(canvas)
  texture.wrapS = T.RepeatWrapping
  texture.repeat.set(7, 1)
  return texture
}

// Overlapping scales from a lathe, pointing down, with a short stem at the top.
function coneGeometry() {
  const profile = [[0.001, -0.17]]
  for (let i = 1; i <= 8; i++) {
    const t = i / 9
    const r = 0.055 * Math.sin(Math.PI * (0.15 + 0.8 * t)) * (i % 2 ? 1.25 : 0.85)
    profile.push([r, -0.17 + 0.17 * t])
  }
  profile.push([0.012, 0.0], [0.006, 0.04])
  const geometry = new T.LatheGeometry(profile.map(([x, y]) => new T.Vector2(x, y)), 7)
  return mergeParts([{ geometry, tint: colors.woodLight }])
}

function icicleGeometry() {
  const parts = [[0, 0.2, 0.022], [0.05, 0.12, 0.016], [-0.045, 0.15, 0.017]].map(([x, length, r]) => {
    const spike = new T.ConeGeometry(r, length, 6)
    spike.rotateX(Math.PI)
    spike.translate(x, -length / 2, 0)
    return { geometry: spike }
  })
  return mergeParts(parts)
}

// Where each kind of trim sits on a branch: along the spine (u), lift above it, and hang.
const PLACES = {
  bow: { u: 0.8, lift: 0.07, tiers: [0.08, 0.92] },
  cane: { u: 0.84, lift: 0.02, tiers: [0.05, 0.8] },
  cone: { u: 0.62, lift: -0.05, tiers: [0, 0.75] },
  icicle: { u: 0.95, lift: -0.03, tiers: [0, 0.6] },
}

function choosePerches(perches, avoid, low, random) {
  const counts = COUNTS[low ? 'low' : 'high']
  const shuffled = perches.map(perch => [random(), perch]).sort((a, b) => a[0] - b[0]).map(([, p]) => p)
  const chosen = Object.fromEntries(Object.keys(counts).map(kind => [kind, []]))
  const kinds = Object.keys(counts), taken = [], up = new T.Vector3(0, 1, 0)
  const scale = new T.Vector3().setScalar(TRIM_SCALE)
  let next = 0
  for (const perch of shuffled) {
    for (let k = 0; k < kinds.length; k++) {
      const name = kinds[(next + k) % kinds.length]
      const place = PLACES[name]
      if (chosen[name].length >= counts[name] || perch.tier < place.tiers[0] || perch.tier > place.tiers[1]) continue
      const point = new T.Vector3(place.u, spineY(place.u) + place.lift, 0).applyMatrix4(perch.matrix)
      if (avoid.some(p => p.distanceTo(point) < CLEARANCE) || taken.some(p => p.distanceTo(point) < SPACING)) continue
      taken.push(point)
      chosen[name].push(new T.Matrix4().compose(point, new T.Quaternion().setFromAxisAngle(up, perch.angle), scale))
      next = (next + k + 1) % kinds.length
      break
    }
  }
  return chosen
}

export function buildTrims(tree, doc, perches, avoid, low, random) {
  const at = choosePerches(perches, avoid, low, random)
  instanced(tree, bowGeometry(), new T.MeshStandardMaterial({
    vertexColors: true, roughness: 0.42, metalness: 0.1, emissive: colors.waxDark, emissiveIntensity: 0.25,
  }), at.bow)
  instanced(tree, caneGeometry(), new T.MeshStandardMaterial({
    map: stripeTexture(doc), roughness: 0.3, emissive: colors.cream, emissiveIntensity: 0.08,
  }), at.cane)
  instanced(tree, coneGeometry(), new T.MeshStandardMaterial({
    vertexColors: true, roughness: 0.8, flatShading: true,
  }), at.cone)
  instanced(tree, icicleGeometry(), new T.MeshStandardMaterial({
    color: colors.frost, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.86,
    emissive: colors.frost, emissiveIntensity: 0.18,
  }), at.icicle)
}
