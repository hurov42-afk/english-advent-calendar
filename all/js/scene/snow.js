import { colors, TAU } from './sceneModel.js'

const MIN_FLAKES = 40
const MAX_FLAKES = 110
const BURST_COUNT = 40
const LAYERS = [
  { size: 2.4, speed: 14, drift: 4, alpha: 0.37 },
  { size: 4.1, speed: 26, drift: 7, alpha: 0.54 },
  { size: 6.1, speed: 43, drift: 11, alpha: 0.72 },
]

function makeSprite(doc, color, core) {
  const sprite = doc.createElement('canvas')
  sprite.width = sprite.height = 32
  const ctx = sprite.getContext('2d')
  const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
  gradient.addColorStop(0, core)
  gradient.addColorStop(0.34, color)
  gradient.addColorStop(0.73, color + '78')
  gradient.addColorStop(1, color + '00')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 32, 32)
  return sprite
}

function flake(index, width, height) {
  const layer = LAYERS[index % LAYERS.length]
  const variation = 0.77 + Math.random() * 0.46
  return { x: Math.random() * width, y: Math.random() * height, phase: Math.random() * TAU,
    size: layer.size * variation, speed: layer.speed * variation, drift: layer.drift, alpha: layer.alpha }
}

export function createSnow(canvas, { density = 1 } = {}) {
  const doc = canvas.ownerDocument, win = doc.defaultView
  const ctx = canvas.getContext('2d')
  const originalStyle = canvas.getAttribute('style')
  Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100%', height: '100%',
    pointerEvents: 'none', display: 'block' })
  const white = makeSprite(doc, colors.frost, colors.snow)
  const gold = makeSprite(doc, colors.lantern, colors.foil)
  const flakes = [], sparks = []
  let width = 0, height = 0, running = false, disposed = false
  let frame = null, previous = null, windTime = 0

  function resize() {
    const w = win.innerWidth, h = win.innerHeight
    const ratio = Math.min(win.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    for (const item of flakes) {
      item.x *= w / (width || 1)
      item.y *= h / (height || 1)
    }
    width = w
    height = h
    const count = Math.max(MIN_FLAKES, Math.min(MAX_FLAKES, Math.round(w * h / 10500 * density)))
    flakes.length = Math.min(flakes.length, count)
    while (flakes.length < count) flakes.push(flake(flakes.length, w, h))
  }

  function draw(timestamp) {
    frame = null
    const dt = previous === null ? 0 : Math.min((timestamp - previous) / 1000, 0.08)
    previous = timestamp
    windTime += dt
    ctx.clearRect(0, 0, width, height)
    for (const f of flakes) {
      f.x += f.drift * (0.6 + Math.sin(windTime * 0.51 + f.phase)) * dt
      f.y += f.speed * dt
      if (f.x > width + f.size) f.x = -f.size
      if (f.x < -f.size) f.x = width + f.size
      if (f.y > height + f.size) f.y = -f.size
      ctx.globalAlpha = f.alpha
      ctx.drawImage(white, f.x, f.y, f.size, f.size)
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]
      s.age += dt
      if (s.age >= s.life) {
        sparks.splice(i, 1)
        continue
      }
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.vy += 135 * dt
      ctx.globalAlpha = (1 - s.age / s.life) ** 0.8
      ctx.drawImage(s.sprite, s.x - s.size / 2, s.y - s.size / 2, s.size, s.size)
    }
    ctx.globalAlpha = 1
    schedule()
  }

  function schedule() {
    if (running && !doc.hidden && !disposed) {
      if (frame === null) frame = win.requestAnimationFrame(draw)
    } else {
      if (frame !== null) win.cancelAnimationFrame(frame)
      frame = previous = null
    }
  }
  function stop() {
    running = false
    schedule()
    sparks.length = 0
    ctx.clearRect(0, 0, width, height)
  }
  doc.addEventListener('visibilitychange', schedule)
  win.addEventListener('resize', resize)
  resize()

  return {
    start() { running = true; schedule() },
    stop,
    burst(x, y, kind = 'gold') {
      if (disposed) return
      for (let i = 0; i < BURST_COUNT; i++) {
        const angle = Math.random() * TAU, speed = 24 + Math.random() * 102
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 48,
          age: 0, life: 0.8 + Math.random() * 0.95, size: 3 + Math.random() * 5,
          sprite: kind === 'gold' ? gold : white })
      }
    },
    dispose() {
      if (disposed) return
      disposed = true
      stop()
      win.removeEventListener('resize', resize)
      doc.removeEventListener('visibilitychange', schedule)
      if (originalStyle === null) canvas.removeAttribute('style')
      else canvas.setAttribute('style', originalStyle)
      flakes.length = 0
    },
  }
}
