import * as T from '../../vendor/three.module.min.js'
import { colors, MOUND_RADIUS } from './sceneModel.js'
import { addMesh, glintMaterial, instanced, mergeParts, shade } from './sceneKit.js'

const MOUND_HEIGHT = 0.58
const MOUND_DEPTH = 2.4
const SPARKLES = { high: 38, low: 16 }
// x, z, width, height, depth, turn, paper, ribbon; `on` stacks a parcel on another one.
const GIFTS = [
  { x: -1.75, z: 1.7, w: 0.78, h: 0.48, d: 0.66, turn: 0.42, paper: colors.kraft, ribbon: colors.wax },
  { x: -0.9, z: 2.12, w: 0.46, h: 0.36, d: 0.44, turn: -0.35, paper: colors.kraftDark, ribbon: colors.gold },
  { x: 1.15, z: 1.95, w: 0.62, h: 0.44, d: 0.56, turn: -0.5, paper: colors.kraft, ribbon: colors.gold },
  { x: 1.12, z: 1.92, w: 0.34, h: 0.28, d: 0.32, turn: -0.15, paper: colors.kraftDark, ribbon: colors.wax, on: 2 },
]
const LETTERS = { x: 0.12, z: 2.25, turn: 0.2, papers: [colors.cream, colors.kraft, colors.cream] }
const LANTERN = { x: 2.2, z: 1.4, turn: 0.5 }

function lumps(u, v) {
  return 1 + 0.12 * Math.sin(5.1 * u + 1.3) * Math.cos(4.3 * v) + 0.06 * Math.sin(9.7 * u - 7.1 * v)
}

export function groundHeight(x, z) {
  const u = x / MOUND_RADIUS, v = z / MOUND_DEPTH
  return MOUND_HEIGHT * Math.sqrt(Math.max(0, 1 - u * u - v * v)) * lumps(u, v)
}

// A wide, soft drift: bright on top, cool blue towards the edges and in the dips.
function buildMound(scene) {
  const geometry = new T.SphereGeometry(1, 72, 18, 0, Math.PI * 2, 0, Math.PI / 2)
  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i), v = position.getZ(i)
    position.setXYZ(i, u * MOUND_RADIUS, position.getY(i) * MOUND_HEIGHT * lumps(u, v), v * MOUND_DEPTH)
  }
  geometry.computeVertexNormals()
  const tint = [], top = new T.Color(colors.snow), edge = new T.Color(colors.snowDeep), c = new T.Color()
  for (let i = 0; i < position.count; i++) {
    const rise = geometry.attributes.normal.getY(i) * Math.min(1, position.getY(i) / (0.5 * MOUND_HEIGHT))
    c.copy(edge).lerp(top, T.MathUtils.smoothstep(rise, 0.1, 0.85))
    tint.push(c.r, c.g, c.b)
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  addMesh(scene, geometry, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, envMapIntensity: 0.7 }))
}

function addSparkles(scene, shared, low, random) {
  const count = SPARKLES[low ? 'low' : 'high']
  const matrices = Array.from({ length: count }, () => {
    const x = (random() * 2 - 1) * MOUND_RADIUS * 0.9, z = (0.25 + 0.7 * random()) * MOUND_DEPTH
    return new T.Matrix4().makeTranslation(x, groundHeight(x, z) + 0.01, z)
  })
  const tint = new T.Color(colors.snow)
  instanced(scene, new T.PlaneGeometry(1, 1),
    glintMaterial(shared, { size: 0.09, twinkle: 0.95, rays: 0.7, power: 0.9 }),
    matrices, matrices.map(() => tint)).frustumCulled = false
}

function box(x, y, z, w, h, d, turn) {
  return new T.Matrix4().compose(new T.Vector3(x, y, z),
    new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), turn), new T.Vector3(w, h, d))
}

// Gifts in kraft paper with ribbons and bows, and a bundle of letters tied with twine.
function buildParcels(scene) {
  const papers = [], ribbons = [], loops = []
  const bases = []
  for (const gift of GIFTS) {
    const { x, z, w, h, d, turn, paper, ribbon } = gift
    const base = gift.on === undefined ? groundHeight(x, z) - 0.06 : bases[gift.on] + GIFTS[gift.on].h
    bases.push(base)
    const y = base + h / 2
    papers.push([box(x, y, z, w, h, d, turn), paper])
    ribbons.push([box(x, y, z, w + 0.012, h + 0.012, 0.085, turn), ribbon],
      [box(x, y, z, 0.085, h + 0.014, d + 0.012, turn), ribbon])
    for (const side of [-1, 1]) {
      const loop = new T.Matrix4().compose(new T.Vector3(x, base + h + 0.06, z),
        new T.Quaternion().setFromEuler(new T.Euler(0, turn + side * 0.75 + Math.PI / 2, side * 0.35)),
        new T.Vector3(1, 0.85, 1).multiplyScalar(0.6 + 0.5 * w))
      loops.push([loop, ribbon])
    }
  }
  const { x, z, turn } = LETTERS
  const floor = groundHeight(x, z) - 0.02
  LETTERS.papers.forEach((paper, i) => {
    papers.push([box(x + 0.02 * i, floor + 0.03 + 0.04 * i, z, 0.58, 0.035, 0.38, turn + 0.12 * (i - 1)), paper])
  })
  const twine = colors.kraftDark
  ribbons.push([box(x, floor + 0.08, z, 0.6, 0.15, 0.025, turn), twine],
    [box(x, floor + 0.08, z, 0.025, 0.15, 0.4, turn), twine])
  const cube = new T.BoxGeometry(1, 1, 1)
  for (const [list, material, geometry] of [
    [papers, new T.MeshStandardMaterial({ roughness: 0.88, envMapIntensity: 0.5 }), cube],
    [ribbons, new T.MeshStandardMaterial({ roughness: 0.38, metalness: 0.25 }), cube.clone()],
    [loops, new T.MeshStandardMaterial({ roughness: 0.38, metalness: 0.25 }), new T.TorusGeometry(0.1, 0.03, 6, 16)],
  ]) {
    instanced(scene, geometry, material, list.map(([m]) => m), list.map(([, color]) => new T.Color(color)))
  }
}

// An iron lantern with warm glass and a candle; its point light warms the lower branches.
function buildLantern(scene, glow) {
  const lantern = new T.Group()
  lantern.position.set(LANTERN.x, groundHeight(LANTERN.x, LANTERN.z) - 0.03, LANTERN.z)
  lantern.rotation.y = LANTERN.turn
  scene.add(lantern)
  const parts = []
  const piece = (geometry, x, y, z) => parts.push({ geometry: geometry.translate(x, y, z), tint: colors.woodDark })
  piece(new T.BoxGeometry(0.36, 0.05, 0.36), 0, 0.025, 0)
  piece(new T.BoxGeometry(0.33, 0.035, 0.33), 0, 0.44, 0)
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) piece(new T.BoxGeometry(0.03, 0.4, 0.03), x * 0.15, 0.24, z * 0.15)
  piece(new T.ConeGeometry(0.27, 0.17, 4).rotateY(Math.PI / 4), 0, 0.54, 0)
  piece(new T.TorusGeometry(0.06, 0.013, 6, 14), 0, 0.68, 0)
  addMesh(lantern, mergeParts(parts), new T.MeshStandardMaterial({
    vertexColors: true, metalness: 0.65, roughness: 0.4, emissive: colors.lantern, emissiveIntensity: 0.05,
  }))
  const glass = addMesh(lantern, new T.BoxGeometry(0.28, 0.36, 0.28),
    new T.MeshBasicMaterial({ color: shade(colors.lantern, 1.05), transparent: true, opacity: 0.88 }))
  glass.position.y = 0.24
  const halo = new T.Sprite(new T.SpriteMaterial({ map: glow, color: colors.lantern, transparent: true,
    depthWrite: false, blending: T.AdditiveBlending }))
  halo.scale.setScalar(1.9)
  halo.position.y = 0.26
  const flame = new T.Sprite(new T.SpriteMaterial({ map: glow, color: colors.cream, transparent: true,
    depthWrite: false, blending: T.AdditiveBlending }))
  flame.scale.set(0.2, 0.3, 1)
  flame.position.y = 0.25
  lantern.add(halo, flame)
  const light = new T.PointLight(colors.lantern, 7, 5, 1.4)
  light.position.set(-0.25, 0.45, -0.1)
  lantern.add(light)
  return { halo, flame, light }
}

export function buildGround(scene, shared, glow, low, random) {
  buildMound(scene)
  addSparkles(scene, shared, low, random)
  buildParcels(scene)
  const { halo, flame, light } = buildLantern(scene, glow)
  return {
    tick(time, reduced) {
      const flicker = reduced ? 1 : 0.92 + 0.05 * Math.sin(time * 7.3) + 0.03 * Math.sin(time * 17.9)
      light.intensity = 7 * flicker
      halo.material.opacity = 0.62 * flicker
      flame.scale.y = 0.3 * (reduced ? 1 : 0.94 + 0.08 * Math.sin(time * 11))
    },
  }
}
