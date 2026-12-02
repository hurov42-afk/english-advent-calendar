import * as T from '../../vendor/three.module.min.js'
import { colors, ornamentLayout, seededRandom, TAU, STAR_Y } from './sceneModel.js'
import { addMesh, shade } from './sceneKit.js'
import { buildFir } from './treeFir.js'
import { buildTrims } from './treeTrims.js'
import { buildLights } from './treeLights.js'
import { buildGround } from './treeGround.js'

const FINALE_PARTICLES = 48
const ENV_BLUR = 0.04

// A soft studio of night sky, snow light and a warm lantern for glossy reflections.
function buildEnvironment(renderer) {
  const studio = new T.Scene()
  const dome = new T.SphereGeometry(20, 24, 12)
  const top = shade(colors.nightMid, 1.4), horizon = shade(colors.sky, 1.6), below = shade(colors.snowDeep, 0.55)
  const tint = []
  const position = dome.attributes.position
  for (let i = 0; i < position.count; i++) {
    const h = position.getY(i) / 20
    const c = h > 0 ? horizon.clone().lerp(top, h) : horizon.clone().lerp(below, Math.min(1, -h * 2))
    tint.push(c.r, c.g, c.b)
  }
  dome.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  studio.add(new T.Mesh(dome, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })))
  for (const [x, y, z, w, h, color, power] of [[-7, -1, 9, 7, 4, colors.lantern, 4],
    [-5, 10, 7, 9, 5, colors.snow, 2.6], [9, 4, 3, 4, 6, colors.cream, 1.3]]) {
    const panel = addMesh(studio, new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: shade(color, power), side: T.DoubleSide }))
    panel.position.set(x, y, z)
    panel.lookAt(0, 0, 0)
  }
  const pmrem = new T.PMREMGenerator(renderer)
  const target = pmrem.fromScene(studio, ENV_BLUR)
  pmrem.dispose()
  studio.traverse(object => {
    object.geometry?.dispose()
    object.material?.dispose()
  })
  return target
}

function addLights(scene) {
  scene.add(new T.HemisphereLight(colors.cream, colors.sky, 1.15))
  for (const [x, y, z, color, power] of [[-4, 7, 6, colors.cream, 2.2],
    [5, 5, -3, colors.frost, 1.7], [4, 2, 6, colors.lantern, 0.6]]) {
    const light = new T.DirectionalLight(color, power)
    light.position.set(x, y, z)
    scene.add(light)
  }
}

function addBurst(scene, low, glow, random) {
  const count = low ? FINALE_PARTICLES / 2 : FINALE_PARTICLES
  const positions = new Float32Array(count * 3)
  const velocities = Array.from({ length: count }, () => {
    const angle = random() * TAU
    const speed = 0.45 + random() * 1.35
    return [Math.cos(angle) * speed, 0.3 + random() * 1.4, Math.sin(angle) * speed]
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage))
  const material = new T.PointsMaterial({
    size: 7, sizeAttenuation: false, color: colors.gold, map: glow,
    blending: T.AdditiveBlending, transparent: true, depthWrite: false,
  })
  const cloud = new T.Points(geo, material)
  cloud.position.y = STAR_Y
  cloud.visible = false
  cloud.frustumCulled = false
  scene.add(cloud)
  return elapsed => {
    cloud.visible = elapsed >= 0 && elapsed < 2.3
    if (!cloud.visible) return
    velocities.forEach(([x, y, z], i) => {
      positions[i * 3] = x * elapsed
      positions[i * 3 + 1] = y * elapsed - 1.45 * elapsed * elapsed
      positions[i * 3 + 2] = z * elapsed
    })
    geo.attributes.position.needsUpdate = true
    material.opacity = 1 - elapsed / 2.3
  }
}

// Everything except the day ornaments: fir, trims, lights, snow mound, gifts and lantern.
// The tree group turns; the ground with its gifts and lantern stays still.
export function buildScenery(scene, tree, { renderer, doc, low, glow, reducedMotion }) {
  const random = seededRandom(2026)
  const env = buildEnvironment(renderer)
  scene.environment = env.texture
  addLights(scene)
  const avoid = ornamentLayout().map(({ x, y, z }) => new T.Vector3(x, y, z))
  const shared = { time: { value: 0 }, motion: { value: reducedMotion ? 0 : 1 } }
  const { occluder, perches } = buildFir(tree, low, random)
  buildTrims(tree, doc, perches, avoid, low, random)
  const lights = buildLights(tree, shared, avoid, low)
  const ground = buildGround(scene, shared, glow, low, random)
  const burst = reducedMotion ? null : addBurst(scene, low, glow, random)
  return {
    occluder,
    setPower(value) { lights.power.value = value },
    tick(time, finaleAge) {
      shared.time.value = time
      ground.tick(time, reducedMotion)
      burst?.(finaleAge)
    },
    dispose() {
      scene.environment = null
      env.dispose()
    },
  }
}

