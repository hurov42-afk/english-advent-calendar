import * as T from '../../vendor/three.module.min.js'
import { appearance, colors, ornamentLayout } from './sceneModel.js'
import { addMesh, finishTexture, mergeParts } from './sceneKit.js'

// Face space: the glass ball has radius 1; the ornament hangs from a hook at HANG above its centre.
const HANG = 1.62
const FROST_MIX = 0.88
const STAR = {
  locked: { halo: 0.5, rays: 0.34, glow: 0.3, raySize: 4.1 },
  open: { halo: 0.72, rays: 0.55, glow: 0.45, raySize: 4.5 },
  completed: { halo: 1, rays: 0.9, glow: 0.75, raySize: 5 },
}

function starShape(points, inner) {
  const shape = new T.Shape()
  for (let i = 0; i < points * 2; i++) {
    const angle = Math.PI / 2 + i * Math.PI / points
    const r = i % 2 ? inner : 1
    const x = r * Math.cos(angle), y = r * Math.sin(angle)
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
}

function canvas2d(doc, width, height) {
  const canvas = doc.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return [canvas, canvas.getContext('2d')]
}

// White digits over a soft dark edge: the sprite colour tints the digits, the edge keeps them crisp.
function labelTexture(doc, day) {
  const [canvas, ctx] = canvas2d(doc, 256, 172)
  ctx.font = 'bold 150px Georgia, "Times New Roman", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  ctx.lineWidth = 12
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)'
  ctx.strokeText(String(day), 128, 94)
  ctx.fillStyle = '#fff'
  ctx.fillText(String(day), 128, 94)
  return finishTexture(canvas)
}

// Glass sheen: a soft rim and a window-shaped highlight at the upper left.
function sheenTexture(doc) {
  const [canvas, ctx] = canvas2d(doc, 128, 128)
  const rim = ctx.createRadialGradient(64, 64, 44, 64, 64, 64)
  rim.addColorStop(0, 'rgba(255,255,255,0)')
  rim.addColorStop(0.82, 'rgba(255,255,255,0.08)')
  rim.addColorStop(0.97, 'rgba(255,255,255,0.42)')
  rim.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = rim
  ctx.fillRect(0, 0, 128, 128)
  ctx.save()
  ctx.translate(42, 38)
  ctx.rotate(-0.7)
  const spot = ctx.createRadialGradient(0, 0, 0, 0, 0, 20)
  spot.addColorStop(0, 'rgba(255,255,255,0.95)')
  spot.addColorStop(0.5, 'rgba(255,255,255,0.45)')
  spot.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.scale(1, 0.55)
  ctx.fillStyle = spot
  ctx.beginPath()
  ctx.arc(0, 0, 20, 0, 2 * Math.PI)
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = 'rgba(255,255,255,0.35)'
  ctx.beginPath()
  ctx.arc(86, 92, 5, 0, 2 * Math.PI)
  ctx.fill()
  return finishTexture(canvas)
}

// Long and short tapered rays for the star, fading out well before the edge.
function raysTexture(doc) {
  const [canvas, ctx] = canvas2d(doc, 256, 256)
  ctx.translate(128, 128)
  for (let i = 0; i < 16; i++) {
    const long = i % 2 === 0
    const length = long ? 124 : 80
    const ray = ctx.createLinearGradient(0, 0, 0, -length)
    ray.addColorStop(0, 'rgba(255,255,255,0.9)')
    ray.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = ray
    ctx.beginPath()
    ctx.moveTo(-(long ? 7 : 5), 0)
    ctx.lineTo(0, -length)
    ctx.lineTo(long ? 7 : 5, 0)
    ctx.fill()
    ctx.rotate(Math.PI / 8)
  }
  return finishTexture(canvas)
}

function sprite(parent, texture, size, additive = false) {
  const material = new T.SpriteMaterial({
    map: texture, transparent: true, depthWrite: false,
    blending: additive ? T.AdditiveBlending : T.NormalBlending,
  })
  const object = new T.Sprite(material)
  object.scale.setScalar(size)
  parent.add(object)
  return object
}

function makeKit(doc, low) {
  const star = new T.ExtrudeGeometry(starShape(5, 0.46), {
    depth: 0.16, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: low ? 1 : 2, steps: 1,
  })
  star.translate(0, 0, -0.08)
  return {
    ball: new T.SphereGeometry(1, low ? 18 : 30, low ? 12 : 22),
    star, sheen: sheenTexture(doc), rays: raysTexture(doc),
    metal: new T.MeshStandardMaterial({ color: colors.gold, roughness: 0.28, metalness: 0.8,
      emissive: colors.gold, emissiveIntensity: 0.12 }),
    snow: new T.MeshStandardMaterial({ color: colors.snow, roughness: 0.9, emissive: colors.frost, emissiveIntensity: 0.15 }),
    hanger: mergeParts([new T.CylinderGeometry(0.24, 0.3, 0.22, 14).translate(0, 1.02, 0),
      new T.TorusGeometry(0.13, 0.03, 6, 14).translate(0, 1.24, 0),
      new T.CylinderGeometry(0.018, 0.018, 0.34, 5).translate(0, 1.48, 0)].map(geometry => ({ geometry }))),
    ring: new T.TorusGeometry(1.1, 0.034, 6, 48),
    spark: new T.ShapeGeometry(starShape(4, 0.26)),
    gold: new T.MeshBasicMaterial({ color: colors.foil }),
    hit: new T.MeshBasicMaterial({ visible: false }),
  }
}

function frame(tree, layout, hang) {
  const anchor = new T.Group()
  anchor.position.set(layout.x, layout.y + hang * layout.size, layout.z)
  tree.add(anchor)
  const swing = new T.Group()
  anchor.add(swing)
  const face = new T.Group()
  swing.add(face)
  face.position.y = -hang * layout.size
  face.scale.setScalar(layout.size)
  return { anchor, swing, face }
}

function front(object, z) {
  object.position.z = z
  return object
}

// A glass ball: true colour when open, frosted blue-grey glass under a cap of snow when locked.
function makeBall(tree, doc, kit, glow, layout) {
  const { day, size } = layout
  const { anchor, swing, face } = frame(tree, layout, HANG)
  const material = new T.MeshStandardMaterial({ metalness: 0.2 })
  addMesh(face, kit.ball, material)
  addMesh(face, kit.hanger, kit.metal)
  const frost = addMesh(face, kit.ball, kit.snow)
  frost.scale.set(0.62, 0.24, 0.62)
  frost.position.y = 0.8
  const ring = addMesh(face, kit.ring, kit.gold)
  const halo = front(sprite(face, glow, 2.9, true), -0.2)
  const sheen = front(sprite(face, kit.sheen, 2.06), 1.04)
  const label = front(sprite(face, labelTexture(doc, day), 1), 1.08)
  label.scale.set(1.86, 1.25, 1)
  const spark = addMesh(face, kit.spark, kit.gold)
  spark.position.set(0.66, 0.62, 1.1)
  spark.scale.setScalar(0.24)
  const hit = addMesh(face, kit.ball, kit.hit)
  hit.scale.setScalar(1.3)
  hit.userData.day = day

  let look
  const tint = new T.Color()
  const frosted = new T.Color(colors.frost).lerp(new T.Color(colors.snowDeep), 0.6)
  function setState(entry) {
    look = appearance(day, entry)
    tint.set(look.base)
    if (look.frost) tint.lerp(frosted, FROST_MIX)
    material.color.copy(tint)
    material.roughness = look.roughness
    material.emissive.set(look.frost ? colors.frost : look.base)
    if (look.spark) material.emissive.lerp(new T.Color(colors.cream), 0.22)
    material.emissiveIntensity = look.frost ? 0.1 : look.spark ? 0.42 : 0.1
    halo.material.color.set(look.base).lerp(new T.Color(colors.lantern), 0.55)
    sheen.material.opacity = look.frost ? 0.5 : 0.92
    label.material.color.set(look.ink)
    label.material.opacity = look.frost ? 0.82 : 1
    frost.visible = look.frost
    ring.visible = look.ring
    spark.visible = look.spark
    halo.visible = look.glow > 0
  }
  function animate(time, facing, pulse, reduced) {
    anchor.quaternion.copy(facing)
    swing.rotation.z = reduced ? 0 : Math.sin(time * 1.64 + day) * (look.breathe ? 0.085 : 0.022)
    face.scale.setScalar(size * (1 + pulse * 0.16))
    const breath = look.breathe && !reduced ? 0.6 + 0.4 * Math.sin(time * 2 + day) : 1
    halo.material.opacity = look.glow * breath
    if (look.spark && !reduced) spark.rotation.z = time * 0.6 + day
  }
  setState()
  return { ...layout, face, hit, setState, animate }
}

// Day 24: a golden star with a halo and slow rays, calmer while locked, glorious when completed.
function makeStar(tree, doc, kit, glow, layout) {
  const { day, size } = layout
  const { anchor, face } = frame(tree, layout, 0)
  const material = new T.MeshStandardMaterial({ color: colors.gold, metalness: 0.7, roughness: 0.24,
    emissive: colors.foil })
  addMesh(face, kit.star, material)
  const halo = front(sprite(face, glow, 3.4, true), -0.3)
  const rays = front(sprite(face, kit.rays, 4.5, true), -0.35)
  rays.material.color.set(colors.foil)
  const ring = addMesh(face, kit.ring, kit.gold)
  ring.scale.setScalar(1.05)
  const label = front(sprite(face, labelTexture(doc, day), 1), 0.24)
  label.scale.set(1.3, 0.87, 1)
  label.material.color.set(colors.ink)
  const spark = addMesh(face, kit.spark, kit.gold)
  spark.position.set(0.72, 0.62, 0.3)
  spark.scale.setScalar(0.3)
  const hit = addMesh(face, kit.ball, kit.hit)
  hit.userData.day = day

  let look, mood
  function setState(entry) {
    look = appearance(day, entry)
    mood = look.spark ? STAR.completed : look.frost ? STAR.locked : STAR.open
    material.emissiveIntensity = mood.glow
    ring.visible = look.ring
    spark.visible = look.spark
  }
  function animate(time, facing, pulse, reduced) {
    anchor.quaternion.copy(facing)
    face.scale.setScalar(size * (1 + pulse * 0.16))
    const breath = reduced ? 1 : 0.88 + 0.12 * Math.sin(time * 1.3)
    halo.material.opacity = mood.halo * breath
    rays.material.opacity = mood.rays * breath
    rays.scale.setScalar(mood.raySize)
    if (!reduced) {
      rays.material.rotation = time * 0.07
      spark.rotation.z = time * 0.6
    }
  }
  setState()
  return { ...layout, face, hit, setState, animate }
}

export function buildOrnaments(tree, doc, low, glow) {
  const kit = makeKit(doc, low)
  return ornamentLayout().map(layout =>
    (layout.day === 24 ? makeStar : makeBall)(tree, doc, kit, glow, layout))
}
