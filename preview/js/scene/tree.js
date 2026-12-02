import * as T from '../../vendor/three.module.min.js'
import { frameSize, FRAME_CENTER, TAU } from './sceneModel.js'
import { glowTexture } from './sceneKit.js'
import { buildScenery } from './treeScenery.js'
import { buildOrnaments } from './treeOrnaments.js'

const IDLE_SPEED = TAU / 72
const FINALE_SECONDS = 6
const TAP_DISTANCE = 8
const TAP_MS = 350
const SLOW_WINDOW = 3000
const SLOW_FRAME = 45
const CAMERA_TILT = 0.87   // camera height above the frame centre, 15 units away

export function isWebGLAvailable() {
  try {
    const gl = globalThis.document?.createElement('canvas').getContext('webgl2')
    if (!gl || gl.isContextLost()) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

function makeRenderer(canvas, low) {
  let renderer
  try {
    renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: !low })
    if (renderer.getContext().isContextLost()) throw new Error('Context lost at startup')
    renderer.setClearAlpha(0)
    return renderer
  } catch (cause) {
    renderer?.dispose()
    throw new Error('Unable to start the Advent tree. A working WebGL 2 context is required.', { cause })
  }
}

function disposeScene(scene) {
  const geometries = new Set(), materials = new Set(), textures = new Set()
  scene.traverse(object => {
    if (object.geometry) geometries.add(object.geometry)
    if (object.material) materials.add(object.material)
    if (object.isInstancedMesh) object.dispose()
  })
  for (const material of materials) {
    if (material.map) textures.add(material.map)
    material.dispose()
  }
  for (const texture of textures) texture.dispose()
  for (const geometry of geometries) geometry.dispose()
}

export function createTreeScene(container, { onPick, quality = 'high', reducedMotion = false, onSlow } = {}) {
  const doc = container.ownerDocument, win = doc.defaultView
  const canvas = doc.createElement('canvas')
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y'
  canvas.setAttribute('aria-label', 'Advent tree. Drag to turn and tap a numbered ornament.')
  const low = quality === 'low'
  const renderer = makeRenderer(canvas, low)
  const scene = new T.Scene(), tree = new T.Group()
  scene.add(tree)
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 40)
  camera.position.set(0, FRAME_CENTER + CAMERA_TILT, 15)
  camera.lookAt(0, FRAME_CENTER, 0)
  camera.updateMatrixWorld()
  const glow = glowTexture(doc)
  const scenery = buildScenery(scene, tree, { renderer, doc, low, glow, reducedMotion })
  const days = buildOrnaments(tree, doc, low, glow)
  if (renderer.getContext().isContextLost()) {
    scenery.dispose()
    disposeScene(scene)
    renderer.dispose()
    throw new Error('WebGL context lost while creating the Advent tree.')
  }
  container.append(canvas)

  const facing = new T.Quaternion(), center = new T.Vector3(), ray = new T.Raycaster()
  const targets = [...days.map(day => day.hit), scenery.occluder]
  const listeners = new win.AbortController()
  const options = { signal: listeners.signal }
  let completed = 0, turnTo = null, focused = 0, pulseStart = -Infinity
  let idleAfter = 0, finaleStart = -Infinity, velocity = 0, drag = null
  let disposed = false, paused = false, inView = !win.IntersectionObserver, sized = false
  let raf = null, previous = null, slowMs = 0, slowFrames = 0, reportedSlow = false
  const now = () => win.performance.now() / 1000

  function setStates(states) {
    completed = 0
    days.forEach((ornament, i) => {
      ornament.setState(states[i])
      if (states[i]?.state === 'completed') completed++
    })
  }

  function focusDay(n) {
    if (!Number.isInteger(n) || !days[n - 1]) return
    focused = n
    pulseStart = now()
    idleAfter = pulseStart + 3
    velocity = 0
    const delta = -days[n - 1].angle - tree.rotation.y
    turnTo = tree.rotation.y + Math.atan2(Math.sin(delta), Math.cos(delta))
    if (reducedMotion) {
      tree.rotation.y = turnTo
      turnTo = null
    }
  }

  function celebrate() {
    finaleStart = now()
    velocity = 0
    turnTo = null
  }

  function rotate(time, dt, finale) {
    if (drag) return
    if (turnTo !== null) {
      tree.rotation.y += (turnTo - tree.rotation.y) * (1 - Math.exp(-6 * dt))
      if (Math.abs(turnTo - tree.rotation.y) < 0.001) turnTo = null
      return
    }
    tree.rotation.y += velocity * dt
    velocity *= Math.exp(-4.4 * dt)
    if (!reducedMotion && (finale || time >= idleAfter)) {
      tree.rotation.y += (finale ? TAU / 17 : IDLE_SPEED) * dt
    }
  }

  function draw(timestamp) {
    raf = null
    const elapsed = previous === null ? 0 : timestamp - previous
    previous = timestamp
    const time = timestamp / 1000
    const finaleAge = time - finaleStart
    const finale = finaleAge >= 0 && finaleAge < FINALE_SECONDS
    rotate(time, Math.min(elapsed, 80) / 1000, finale)
    facing.copy(tree.quaternion).invert().multiply(camera.quaternion)
    const age = time - pulseStart
    const pulse = age >= 0 && age < 1.8 ? (reducedMotion ? 1 : Math.sin(Math.PI * age / 1.8) ** 2) : 0
    for (const day of days) day.animate(time, facing, day.day === focused ? pulse : 0, reducedMotion)
    scenery.setPower(finale ? 1.25 : 0.5 + 0.5 * completed / 24)
    scenery.tick(time, finale ? finaleAge : -1)
    renderer.render(scene, camera)
    if (elapsed > 0 && onSlow && !reportedSlow) {
      slowMs += elapsed
      slowFrames++
      if (slowMs >= SLOW_WINDOW) {
        reportedSlow = slowMs / slowFrames > SLOW_FRAME
        slowMs = slowFrames = 0
        if (reportedSlow) onSlow()
      }
    }
    schedule()
  }

  function schedule() {
    const active = !disposed && !paused && inView && sized && !doc.hidden
    if (active && raf === null) raf = win.requestAnimationFrame(draw)
    if (!active) {
      if (raf !== null) win.cancelAnimationFrame(raf)
      raf = previous = null
      slowMs = slowFrames = 0
    }
  }

  function resize() {
    const w = container.clientWidth, h = container.clientHeight
    sized = w > 0 && h > 0
    if (sized) {
      const { width, height } = frameSize(w / h)
      camera.left = -width / 2
      camera.right = width / 2
      camera.top = height / 2
      camera.bottom = -height / 2
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(win.devicePixelRatio || 1, low ? 1.25 : 2))
      renderer.setSize(w, h, false)
    }
    schedule()
  }

  function hitAt(event) {
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return
    ray.setFromCamera({
      x: (event.clientX - box.left) * 2 / box.width - 1,
      y: 1 - (event.clientY - box.top) * 2 / box.height,
    }, camera)
    tree.updateMatrixWorld(true)
    return ray.intersectObjects(targets, false)[0]?.object.userData.day
  }

  function pick(day) {
    const box = canvas.getBoundingClientRect()
    days[day - 1].face.getWorldPosition(center).project(camera)
    onPick?.(day, { x: box.left + (center.x + 1) * box.width / 2,
      y: box.top + (1 - center.y) * box.height / 2 })
  }

  function pointerDown(e) {
    if (e.button !== 0 || drag) return
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX,
      start: e.timeStamp, lastTime: e.timeStamp, moved: false }
    velocity = 0
    turnTo = null
    canvas.setPointerCapture(e.pointerId)
  }

  function pointerMove(e) {
    if (!drag) {
      if (e.pointerType === 'mouse') canvas.style.cursor = hitAt(e) ? 'pointer' : 'grab'
      return
    }
    if (drag.id !== e.pointerId) return
    const dx = e.clientX - drag.lastX
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > TAP_DISTANCE) drag.moved = true
    if (drag.moved) {
      const angle = dx * 4.2 / Math.max(1, canvas.clientWidth)
      tree.rotation.y += angle
      velocity = reducedMotion ? 0 : T.MathUtils.clamp(angle * 1000 /
        Math.max(8, e.timeStamp - drag.lastTime), -5, 5)
      canvas.style.cursor = 'grabbing'
    }
    drag.lastTime = e.timeStamp
    drag.lastX = e.clientX
  }

  function endDrag(e) {
    if (!drag || drag.id !== e.pointerId) return
    const tap = e.type === 'pointerup' && !drag.moved && e.timeStamp - drag.start <= TAP_MS &&
      Math.hypot(e.clientX - drag.x, e.clientY - drag.y) <= TAP_DISTANCE
    if (e.type !== 'pointerup' || e.timeStamp - drag.lastTime > 90) velocity = 0
    drag = null
    idleAfter = now() + 2.5
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
    const day = tap && hitAt(e)
    canvas.style.cursor = day ? 'pointer' : 'grab'
    if (day) pick(day)
  }

  canvas.addEventListener('pointerdown', pointerDown, options)
  canvas.addEventListener('pointermove', pointerMove, options)
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(name, endDrag, options)
  }
  doc.addEventListener('visibilitychange', schedule, options)
  win.addEventListener('resize', resize, options)
  const bounds = new win.ResizeObserver(resize)
  bounds.observe(container)
  const visibility = win.IntersectionObserver && new win.IntersectionObserver(entries => {
    inView = entries[entries.length - 1].isIntersecting
    schedule()
  })
  visibility?.observe(container)
  resize()

  return {
    kind: 'webgl', setStates, focusDay, celebrate,
    pause() { paused = true; schedule() },
    resume() { paused = false; schedule() },
    dispose() {
      if (disposed) return
      disposed = true
      schedule()
      listeners.abort()
      bounds.disconnect()
      visibility?.disconnect()
      scenery.dispose()
      disposeScene(scene)
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
