import * as T from '../../vendor/three.module.min.js'
import { colors, TAU, TREE_BASE, TREE_TOP, TREE_RADIUS, treeRadius } from './sceneModel.js'
import { addMesh, instanced, mergeParts, shade } from './sceneKit.js'

const TIERS = { high: 18, low: 12 }
const SEGMENTS = 6
const SNOW_SHARE = 0.4
const GOLDEN_TURN = 2.39996
// Hue variations of the needles, multiplied with the dark-root-to-light-tip vertex colours.
const HUES = [[1, 1, 1], [0.9, 1.03, 1.04], [1.08, 1.04, 0.86]]

// The spine of a branch in its own space: out along +x, rising a little, then drooping.
export function spineY(u) {
  return 0.1 * u - 0.24 * u * u
}

function halfWidth(u) {
  return 0.6 * u ** 0.55 * (1 - u) ** 0.45
}

// One spray of needles: a central ridge with leaflets fanning out and down on both sides,
// plus a lighter upper layer. Normals point up and outward so the crown shades as one volume.
function branchGeometry() {
  const position = [], normal = [], color = []
  const dark = new T.Color(colors.firDark), mid = new T.Color(colors.fir)
  const light = new T.Color(colors.firLight), tip = new T.Color(colors.firTip)
  function vertex(x, y, z, tint, side) {
    position.push(x, y, z)
    const n = new T.Vector3(0.5, 0.85, side * 0.32).normalize()
    normal.push(n.x, n.y, n.z)
    color.push(tint.r, tint.g, tint.b)
  }
  function ridge(u) {
    return [u, spineY(u) + 0.03 * (1 - u), 0]
  }
  const du = 1 / SEGMENTS
  for (let i = 0; i < SEGMENTS; i++) {
    const u0 = i * du, u1 = u0 + du, um = u0 + du / 2
    const w = halfWidth(um)
    const root = dark.clone().lerp(mid, u0), next = dark.clone().lerp(mid, u1)
    const leaf = mid.clone().lerp(light, Math.min(1, um * 1.4))
    const upper = light.clone().lerp(tip, um)
    for (const side of [-1, 1]) {
      vertex(...ridge(u0), root, 0)
      vertex(...ridge(u1), next, 0)
      vertex(u0 + 1.3 * du, spineY(um) - 0.34 * w, side * w, leaf, side)
      vertex(...ridge(um), root, 0)
      vertex(...ridge(Math.min(1, u1 + du / 2)), next, 0)
      vertex(u1 + 0.9 * du, spineY(u1) + 0.02, side * 0.55 * w, upper, side)
    }
  }
  for (const side of [-1, 1]) {
    vertex(...ridge(0.86), mid, 0)
    vertex(1.07, spineY(1) - 0.02, 0, tip, 0)
    vertex(0.9, spineY(0.9) - 0.02, side * 0.1, tip, side)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  return geometry
}

// Soft pillows of snow along the outer half of a branch, in the same space as the branch.
function snowGeometry() {
  const parts = [[0.72, 0.13, 0.04, 0.085], [0.9, 0.09, 0.038, 0.065]]
  const geometry = mergeParts(parts.map(([u, length, height, width]) => {
    const lump = new T.SphereGeometry(1, 10, 6)
    lump.scale(length, height, width)
    lump.rotateZ(Math.atan(0.1 - 0.48 * u))
    lump.translate(u, spineY(u) + 0.045, 0)
    return { geometry: lump }
  }))
  // Cool blue on the shaded underside, bright snow on top.
  const normal = geometry.attributes.normal, tint = geometry.attributes.color
  const top = new T.Color(colors.snow), under = new T.Color(colors.snowDeep), c = new T.Color()
  for (let i = 0; i < normal.count; i++) {
    c.copy(under).lerp(top, T.MathUtils.smoothstep(normal.getY(i), -0.2, 0.7))
    tint.setXYZ(i, c.r, c.g, c.b)
  }
  return geometry
}

function branchMatrix(rootY, angle, length, pitch, roll, spread) {
  const quaternion = new T.Quaternion().setFromEuler(new T.Euler(roll, angle - Math.PI / 2, pitch, 'YZX'))
  const root = new T.Vector3(Math.sin(angle) * 0.08, rootY, Math.cos(angle) * 0.08)
  return new T.Matrix4().compose(root, quaternion, new T.Vector3(length, length * 0.9, length * spread))
}

function needleTint(random, brightness) {
  const [r, g, b] = HUES[Math.floor(random() * HUES.length)]
  const k = brightness * (0.86 + 0.28 * random())
  return new T.Color(r * k, g * k, b * k)
}

// Outer branches (with snow and perches for trims) and a shorter, darker inner layer for depth.
function layoutBranches(low, random) {
  const tiers = low ? TIERS.low : TIERS.high
  const outer = [], inner = []
  for (let tier = 0; tier < tiers; tier++) {
    const f = tier / (tiers - 1)
    const y = TREE_BASE + (TREE_TOP - 0.3 - TREE_BASE) * f ** 1.05
    const reach = treeRadius(y) + 0.2
    const count = Math.round((low ? 0.75 : 1) * (6 + 16 * reach / TREE_RADIUS))
    const pitch = -0.06 + 0.34 * f
    for (let i = 0; i < count; i++) {
      const angle = TAU * (i + 0.4 * random()) / count + tier * GOLDEN_TURN
      const length = reach * (0.86 + 0.22 * random())
      outer.push({ tier: f, angle, length,
        matrix: branchMatrix(y + 0.05, angle, length, pitch + 0.12 * random(), 0.25 * (random() - 0.5),
          0.95 + 0.3 * random()),
        tint: needleTint(random, 1 + 0.12 * f), snow: random() < SNOW_SHARE })
    }
    for (let i = 0; i < Math.round(count * 0.55); i++) {
      const angle = TAU * (i + 0.5) / Math.round(count * 0.55) + tier * GOLDEN_TURN + 0.3
      inner.push({ matrix: branchMatrix(y + 0.16, angle, reach * (0.5 + 0.15 * random()), pitch + 0.1, 0, 1.1),
        tint: needleTint(random, 0.62) })
    }
  }
  return { outer, inner }
}

export function buildFir(tree, low, random) {
  const { outer, inner } = layoutBranches(low, random)
  const branches = [...outer, ...inner]
  const needles = new T.MeshStandardMaterial({
    vertexColors: true, side: T.DoubleSide, roughness: 0.86, envMapIntensity: 0.45,
  })
  instanced(tree, branchGeometry(), needles, branches.map(b => b.matrix), branches.map(b => b.tint))
  const snowy = outer.filter(branch => branch.snow)
  instanced(tree, snowGeometry(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92,
    envMapIntensity: 0.4 }), snowy.map(b => b.matrix))

  const height = TREE_TOP - TREE_BASE + 0.3
  const core = addMesh(tree, new T.ConeGeometry(TREE_RADIUS * 0.6, height, 18, 1, true),
    new T.MeshStandardMaterial({ color: colors.firDark, roughness: 1, envMapIntensity: 0.2 }))
  core.position.y = TREE_BASE - 0.1 + height / 2
  const trunk = addMesh(tree, new T.CylinderGeometry(0.15, 0.28, 1.8, 12),
    new T.MeshStandardMaterial({ color: shade(colors.wood, 1.1), roughness: 0.92 }))
  trunk.position.y = 0.6
  // Never drawn: hides the ornaments on the far side from taps.
  const occluder = addMesh(tree, new T.ConeGeometry(TREE_RADIUS * 0.84, height, 12),
    new T.MeshBasicMaterial({ visible: false }))
  occluder.position.y = core.position.y
  return { occluder, perches: outer }
}
