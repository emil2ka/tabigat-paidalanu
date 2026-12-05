// Запекание видимости неба в вершины: сцену снимают с десятков направлений
// и для каждой вершины считают, с каких из них она видна.
import * as THREE from 'three'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'
import { hiddenAtStart } from './morph.js'

const SKIP_CAST = ['water', 'murk', 'foam', 'mist', 'dust', 'drop', 'dropIn', 'bell']

export function bakeAO(renderer, group, { samples = 96, size = 1536, all = false } = {}) {
  const solid = group.children.filter((m) => !SKIP_CAST.includes(m.name))
  const total = solid.reduce((n, m) => n + m.geometry.attributes.position.count, 0)
  if (!total) return 0
  const W = 2048, H = Math.ceil(total / W)
  const pos = new Float32Array(W * H * 4), nor = new Float32Array(W * H * 4)
  let at = 0
  for (const m of solid) {
    const p = m.geometry.attributes.position, n = m.geometry.attributes.normal
    const thin = m.name === 'leaf' ? 2 : 1
    for (let i = 0; i < p.count; i++, at++) {
      pos.set([p.getX(i), p.getY(i), p.getZ(i), thin], at * 4)
      nor.set([n.getX(i), n.getY(i), n.getZ(i), 0], at * 4)
    }
  }
  const data = (d) => {
    const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType)
    t.needsUpdate = true
    return t
  }

  const shell = new THREE.Scene()
  const blind = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide })
  const spare = []
  for (const m of solid) {
    // то, чего вначале не видно, не должно затенять землю
    const morph = m.geometry.attributes.aMorph
    if (!morph) {
      shell.add(new THREE.Mesh(m.geometry, blind))
      continue
    }
    const from = m.geometry.attributes.position.array, kept = new Float32Array(from.length)
    let n = 0
    for (let i = 0; i < morph.count; i += 3) {
      if (!all && hiddenAtStart(morph.getW(i))) continue
      kept.set(from.subarray(i * 3, i * 3 + 9), n)
      n += 9
    }
    if (!n) continue
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(kept.slice(0, n), 3))
    spare.push(g)
    shell.add(new THREE.Mesh(g, blind))
  }
  const bounds = new THREE.Box3()
  for (const m of solid) {
    m.geometry.computeBoundingBox()
    bounds.union(m.geometry.boundingBox)
  }
  const ball = bounds.getBoundingSphere(new THREE.Sphere())
  const r = ball.radius
  const cam = new THREE.OrthographicCamera(-r, r, r, -r, 0.1, r * 4)

  const depth = new THREE.WebGLRenderTarget(size, size)
  depth.depthTexture = new THREE.DepthTexture(size, size, THREE.FloatType)
  const acc = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })

  const mat = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, transparent: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    uniforms: { tPos: { value: data(pos) }, tNor: { value: data(nor) }, tDepth: { value: depth.depthTexture }, uVP: { value: new THREE.Matrix4() }, uDir: { value: new THREE.Vector3() }, uR: { value: r } },
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D tPos, tNor, tDepth; uniform mat4 uVP; uniform vec3 uDir; uniform float uR;
      void main() {
        ivec2 px = ivec2(gl_FragCoord.xy);
        vec4 p = texelFetch(tPos, px, 0);
        if (p.w < 0.5) discard;
        vec3 n = texelFetch(tNor, px, 0).xyz;
        float w = p.w > 1.5 ? 0.35 + 0.65 * abs(dot(n, uDir)) : max(dot(n, uDir), 0.0);
        if (w <= 0.001) discard;
        vec4 c = uVP * vec4(p.xyz + n * 0.035 + uDir * 0.045, 1.0);
        vec3 s = c.xyz / c.w * 0.5 + 0.5;
        float seen = step(s.z - 0.0006, texture2D(tDepth, s.xy).r);
        gl_FragColor = vec4(seen * w, w, 0.0, 1.0);
      }`,
  })
  const quad = new FullScreenQuad(mat)

  const keep = { clear: renderer.autoClear, color: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha() }
  renderer.setClearColor(0x000000, 0)
  renderer.setRenderTarget(acc)
  renderer.clear()
  const dir = new THREE.Vector3()
  for (let i = 0; i < samples; i++) {
    const y = 1 - ((i + 0.5) / samples) * 0.97
    const rad = Math.sqrt(1 - y * y), phi = i * 2.3999632
    dir.set(Math.cos(phi) * rad, y, Math.sin(phi) * rad)
    cam.position.copy(ball.center).addScaledVector(dir, r * 2)
    cam.up.set(0, y > 0.98 ? 0 : 1, y > 0.98 ? 1 : 0)
    cam.lookAt(ball.center)
    cam.updateMatrixWorld()
    renderer.autoClear = true
    renderer.setRenderTarget(depth)
    renderer.render(shell, cam)
    mat.uniforms.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    mat.uniforms.uDir.value.copy(dir)
    renderer.autoClear = false
    renderer.setRenderTarget(acc)
    quad.render(renderer)
  }
  const out = new Float32Array(W * H * 4)
  renderer.readRenderTargetPixels(acc, 0, 0, W, H, out)
  renderer.setRenderTarget(null)
  renderer.autoClear = keep.clear
  renderer.setClearColor(keep.color, keep.alpha)

  at = 0
  for (const m of solid) {
    const a = m.geometry.attributes.aAO
    for (let i = 0; i < a.count; i++, at++) {
      const w = out[at * 4 + 1]
      const v = w > 0.001 ? out[at * 4] / w : 0.35
      a.array[i] = 0.14 + 0.86 * Math.min(1, v * 1.08)
    }
    a.needsUpdate = true
  }
  for (const g of spare) g.dispose()
  depth.dispose()
  acc.dispose()
  quad.dispose()
  mat.uniforms.tPos.value.dispose()
  mat.uniforms.tNor.value.dispose()
  return total
}
