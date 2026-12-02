// Window at Dusk. Bars and quarter-note beats are zero-based. Pitches are MIDI.
const n = (bar, beat, dur, pitch, vel) => ({ bar, beat, dur, pitch, vel })

export const SCORE = {
  tempo: 72, metre: [3, 4], key: 'D major',
  bars: [{ chord: 'D' }, { chord: 'Gmaj7' }, { chord: 'Bm7' }, { chord: 'A' }, { chord: 'D/F#' }, { chord: 'Em7' }, { chord: 'G' }, { chord: 'D' }, { chord: 'Bm' }, { chord: 'G' }, { chord: 'D/A' }, { chord: 'A' }, { chord: 'Gmaj7' }, { chord: 'Em7' }, { chord: 'D/A' }, { chord: 'A7' }],
  voices: {
    melody: [
      n(0, 0, 1.5, 66, 0.76), n(0, 1.5, 0.5, 69, 0.67), n(0, 2, 1, 71, 0.67),
      n(1, 0, 1, 69, 0.76), n(1, 1, 2, 67, 0.67),
      n(2, 0, 0.5, 66, 0.76), n(2, 0.5, 1, 69, 0.67), n(2, 1.5, 1.5, 74, 0.67),
      n(3, 0, 2.5, 73, 0.76),
      n(4, 0, 1.5, 69, 0.76), n(4, 1.5, 0.5, 66, 0.67), n(4, 2, 1, 64, 0.67),
      n(5, 0, 1, 67, 0.76), n(5, 1, 2, 71, 0.67),
      n(6, 0, 0.5, 69, 0.76), n(6, 0.5, 1, 67, 0.67), n(6, 1.5, 1.5, 64, 0.67),
      n(7, 0, 2.5, 62, 0.76),
      n(8, 0, 1.5, 71, 0.76), n(8, 1.5, 0.5, 74, 0.67), n(8, 2, 1, 76, 0.67),
      n(9, 0, 1, 74, 0.76), n(9, 1, 2, 71, 0.67),
      n(10, 0, 0.5, 69, 0.76), n(10, 0.5, 1, 74, 0.67), n(10, 1.5, 1.5, 78, 0.67),
      n(11, 0, 2, 76, 0.76), n(11, 2, 1, 73, 0.67),
      n(12, 0, 1.5, 74, 0.76), n(12, 1.5, 0.5, 71, 0.67), n(12, 2, 1, 69, 0.67),
      n(13, 0, 1, 67, 0.76), n(13, 1, 2, 64, 0.67),
      n(14, 0, 1.5, 66, 0.76), n(14, 1.5, 1.5, 69, 0.67),
      n(15, 0, 1, 67, 0.76), n(15, 1, 2, 64, 0.67),
    ],
    left: [
      n(0, 0, 1, 50, 0.5), n(0, 1, 1, 57, 0.36), n(0, 2, 1, 61, 0.41),
      n(1, 0, 1, 43, 0.5), n(1, 1, 1, 54, 0.36), n(1, 2, 1, 59, 0.41),
      n(2, 0, 1, 47, 0.5), n(2, 1, 1, 54, 0.36), n(2, 2, 1, 57, 0.41),
      n(3, 0, 1, 45, 0.5), n(3, 1, 1, 52, 0.36), n(3, 2, 1, 61, 0.41),
      n(4, 0, 1, 42, 0.5), n(4, 1, 1, 50, 0.36), n(4, 2, 1, 57, 0.41),
      n(5, 0, 1, 40, 0.5), n(5, 1, 1, 55, 0.36), n(5, 2, 1, 59, 0.41),
      n(6, 0, 1, 43, 0.5), n(6, 1, 1, 50, 0.36), n(6, 2, 1, 59, 0.41),
      n(7, 0, 1, 50, 0.5), n(7, 1, 1, 54, 0.36), n(7, 2, 1, 57, 0.41),
      n(8, 0, 1, 47, 0.5), n(8, 1, 1, 54, 0.36), n(8, 2, 1, 62, 0.41),
      n(9, 0, 1, 43, 0.5), n(9, 1, 1, 55, 0.36), n(9, 2, 1, 59, 0.41),
      n(10, 0, 1, 45, 0.5), n(10, 1, 1, 54, 0.36), n(10, 2, 1, 62, 0.41),
      n(11, 0, 1, 45, 0.5), n(11, 1, 1, 52, 0.36), n(11, 2, 1, 61, 0.41),
      n(12, 0, 1, 43, 0.5), n(12, 1, 1, 54, 0.36), n(12, 2, 1, 59, 0.41),
      n(13, 0, 1, 40, 0.5), n(13, 1, 1, 55, 0.36), n(13, 2, 1, 62, 0.41),
      n(14, 0, 1, 45, 0.5), n(14, 1, 1, 54, 0.36), n(14, 2, 1, 62, 0.41),
      n(15, 0, 1, 45, 0.5), n(15, 1, 1, 55, 0.36), n(15, 2, 1, 61, 0.41),
    ],
    bells: [
      n(1, 0.5, 2.5, 83, 0.4),
      n(3, 0.5, 2.5, 81, 0.4),
      n(6, 0.5, 2.5, 79, 0.4),
      n(8, 0.5, 2.5, 86, 0.4),
      n(11, 0.5, 2.5, 85, 0.4),
      n(13, 0.5, 2.5, 83, 0.4),
      n(15, 0.5, 2.5, 81, 0.4),
    ],
  },
}

function randomStream(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

const pianoPartials = [[1, 1], [2.003, 0.27], [3.994, 0.08]]
const bellPartials = [[1, 1], [2.71, 0.23], [4.16, 0.10]]

function strike(ctx, output, bell, pitch, velocity, start, end) {
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = bell ? 6200 : 1200 + velocity * 1800
  filter.Q.value = 0.55
  filter.connect(output)
  const partials = bell ? bellPartials : pianoPartials
  let remaining = partials.length
  for (const [ratio, weight] of partials) {
    const osc = ctx.createOscillator()
    const envelope = ctx.createGain()
    osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12) * ratio
    const peak = velocity * weight * 0.12
    const attack = start + Math.min(0.012, (end - start) / 4)
    envelope.gain.setValueAtTime(0, start)
    envelope.gain.linearRampToValueAtTime(peak, attack)
    envelope.gain.exponentialRampToValueAtTime(peak * 0.002, end)
    osc.connect(envelope)
    envelope.connect(filter)
    osc.onended = () => {
      osc.disconnect()
      envelope.disconnect()
      if (--remaining === 0) filter.disconnect()
    }
    osc.start(start)
    osc.stop(end)
  }
}

export function scheduleLoop(ctx, destination, startTime, passIndex = 0) {
  const random = randomStream(passIndex)
  const beatSeconds = 60 / SCORE.tempo
  const beats = SCORE.metre[0]
  const endTime = startTime + SCORE.bars.length * beats * beatSeconds
  for (const [voice, notes] of Object.entries(SCORE.voices)) {
    for (const { bar, beat, dur, pitch, vel } of notes) {
      const nominal = startTime + (bar * beats + beat) * beatSeconds
      const start = Math.max(startTime, nominal + (random() - 0.5) * 0.022)
      const end = Math.min(endTime, nominal + dur * beatSeconds)
      strike(ctx, destination, voice === 'bells', pitch, vel * (0.95 + random() * 0.1), start, end)
    }
  }
  return endTime
}

function mixer(ctx) {
  const master = ctx.createGain()
  const fade = ctx.createGain()
  const room = ctx.createConvolver()
  const wet = ctx.createGain()
  wet.gain.value = 0.09
  const impulse = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.85), ctx.sampleRate)
  const samples = impulse.getChannelData(0)
  const random = randomStream(42)
  for (let i = 0; i < samples.length; i++) {
    samples[i] = (2 * random() - 1) * (1 - i / samples.length) ** 4
  }
  room.buffer = impulse
  master.connect(room)
  room.connect(wet)
  wet.connect(fade)
  master.connect(fade)
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -9
  limiter.ratio.value = 20
  fade.gain.value = 0
  fade.connect(limiter)
  limiter.connect(ctx.destination)
  return { master, fade }
}

const figures = { open: [74, 78, 81], correct: [78, 86], retry: [62], done: [74, 78, 81, 86] }
const nativeContext = () => globalThis.AudioContext ?? globalThis.webkitAudioContext
const clamp = value => Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0

export function createMusic({ volume = 0.5, AudioContextImpl = nativeContext() } = {}) {
  let ctx, mix, timer, suspendTimer, next, lastChime = -Infinity
  let pass = 0
  let wanted = false
  let playing = false
  let disposed = false
  let generation = 0
  const doc = globalThis.document

  function schedule() {
    if (next <= ctx.currentTime + 1) {
      next = scheduleLoop(ctx, mix.master, Math.max(next, ctx.currentTime + 0.025), pass++)
    }
  }

  function fadeTo(target, duration) {
    const gain = mix.fade.gain
    const now = ctx.currentTime
    if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(now)
    else {
      const current = gain.value
      gain.cancelScheduledValues(now)
      gain.setValueAtTime(current, now)
    }
    gain.linearRampToValueAtTime(target, now + duration)
  }

  async function play() {
    if (playing || disposed || doc?.hidden || !AudioContextImpl) return
    const token = ++generation
    clearTimeout(suspendTimer)
    if (!ctx) {
      ctx = new AudioContextImpl()
      mix = mixer(ctx)
      mix.master.gain.value = clamp(volume)
      next = ctx.currentTime
    }
    await ctx.resume()
    if (token !== generation) return
    playing = true
    fadeTo(1, 1.5)
    schedule()
    timer = setInterval(schedule, 250)
  }

  function pause() {
    ++generation
    clearInterval(timer)
    clearTimeout(suspendTimer)
    playing = false
    if (!ctx || disposed) return
    fadeTo(0, 0.6)
    suspendTimer = setTimeout(() => void ctx.suspend().catch(() => {}), 620)
  }

  function visibility() {
    if (doc.hidden) pause()
    else if (wanted) void play().catch(() => {})
  }
  doc?.addEventListener('visibilitychange', visibility)
  return {
    start() { wanted = true; return play() },
    stop() { wanted = false; pause() },
    isPlaying: () => playing,
    setVolume(value) {
      volume = clamp(value)
      if (mix && !disposed) mix.master.gain.setTargetAtTime(volume, ctx.currentTime, 0.02)
    },
    chime(kind) {
      if (!playing || !Object.hasOwn(figures, kind)) return
      const now = ctx.currentTime
      // Bound polyphony when several UI events arrive in the same frame.
      if (now - lastChime < 0.09) return
      lastChime = now
      figures[kind].forEach((pitch, i) => {
        const start = now + i * 0.15
        strike(ctx, mix.master, true, pitch, kind === 'retry' ? 0.22 : 0.38, start, start + 0.72)
      })
    },
    dispose() {
      if (disposed) return
      disposed = true
      playing = wanted = false
      ++generation
      clearInterval(timer)
      clearTimeout(suspendTimer)
      doc?.removeEventListener('visibilitychange', visibility)
      if (ctx) void ctx.close().catch(() => {})
      mix = ctx = undefined
    },
  }
}
createMusic.supported = typeof nativeContext() === 'function'
