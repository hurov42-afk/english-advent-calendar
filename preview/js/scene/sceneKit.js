import * as T from '../../vendor/three.module.min.js'
import { colors } from './sceneModel.js'

// Small Three.js helpers shared by the tree modules.
export function addMesh(parent, geometry, material) {
  const mesh = new T.Mesh(geometry, material)
  parent.add(mesh)
  return mesh
}

export function finishTexture(canvas) {
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

export function glowTexture(doc) {
  const canvas = doc.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  for (const [offset, color] of [[0, colors.cream], [0.16, colors.foil + 'dc'],
    [0.46, colors.lantern + '55'], [1, colors.lantern + '00']]) {
    gradient.addColorStop(offset, color)
  }
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  return finishTexture(canvas)
}

export function shade(color, factor = 1) {
  return new T.Color(color).multiplyScalar(factor)
}

// Joins several geometries (each with its own flat colour) into one non-indexed geometry.
export function mergeParts(parts) {
  const position = [], normal = [], color = []
  for (const { geometry, tint = colors.snow } of parts) {
    const flat = geometry.index ? geometry.toNonIndexed() : geometry
    const c = new T.Color(tint)
    const p = flat.attributes.position.array, n = flat.attributes.normal.array
    for (let i = 0; i < p.length; i++) {
      position.push(p[i])
      normal.push(n[i])
    }
    for (let i = 0; i < p.length / 3; i++) color.push(c.r, c.g, c.b)
    if (flat !== geometry) flat.dispose()
    geometry.dispose()
  }
  const merged = new T.BufferGeometry()
  merged.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  merged.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
  merged.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  return merged
}

export function instanced(parent, geometry, material, matrices, tints) {
  const mesh = new T.InstancedMesh(geometry, material, matrices.length)
  matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix))
  tints?.forEach((tint, i) => mesh.setColorAt(i, tint))
  mesh.computeBoundingSphere()
  parent.add(mesh)
  return mesh
}

// Camera-facing additive points of light (bulbs, sparkles), one instanced draw call per set.
export function glintMaterial(shared, { size, grow = 0, twinkle = 0.3, rays = 0, power = 1 }) {
  return new T.ShaderMaterial({
    uniforms: { time: shared.time, motion: shared.motion, power: shared.power ?? { value: power },
      size: { value: size }, grow: { value: grow }, twinkle: { value: twinkle }, rays: { value: rays } },
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `
      uniform float time, motion, power, size, grow, twinkle;
      varying vec2 disc;
      varying vec3 tint;
      varying float shine;
      void main() {
        disc = uv * 2.0 - 1.0;
        vec3 p = instanceMatrix[3].xyz;
        float seed = fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        float wave = sin(time * (0.8 + 1.7 * seed) + seed * 40.0);
        shine = power * (1.0 - twinkle * motion * (0.5 - 0.5 * wave));
        tint = instanceColor;
        vec4 center = modelViewMatrix * vec4(p, 1.0);
        center.z += 0.3;
        center.xy += position.xy * (size + grow * shine);
        gl_Position = projectionMatrix * center;
      }`,
    fragmentShader: `
      uniform float rays;
      varying vec2 disc;
      varying vec3 tint;
      varying float shine;
      void main() {
        float r = length(disc);
        float core = 1.0 - smoothstep(0.05, 0.22, r);
        float haze = pow(max(0.0, 1.0 - r), 2.6);
        float cross = rays * (exp(-abs(disc.x) * 18.0) + exp(-abs(disc.y) * 18.0)) * max(0.0, 1.0 - r);
        vec3 color = mix(tint, vec3(1.0, 0.95, 0.86), core * 0.6);
        float alpha = core * (0.75 + 0.25 * min(shine, 1.0)) + (haze + cross) * (0.35 + 0.65 * shine);
        gl_FragColor = vec4(color, min(alpha, 1.0));
        #include <colorspace_fragment>
      }`,
  })
}
