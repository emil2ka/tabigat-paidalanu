// Конструктор объектов для слайдов: шестигранный пласт земли и всё, что на нём стоит.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { rng } from '../kit.js'
import { KIND } from './morph.js'

export { rng }
export const R = 6.2 // радиус шестигранника: вершины смотрят влево и вправо
export const FRONT = R * Math.sqrt(3) / 2
export const BOTTOM = -3.6

export const col = (hex) => new THREE.Color(hex)
export const mix = (a, b, t) => a.clone().lerp(b, THREE.MathUtils.clamp(t, 0, 1))
export const clamp = THREE.MathUtils.clamp
export const lerp = THREE.MathUtils.lerp
/** 0 у a, 1 у b; a может быть больше b. */
export const smooth = (a, b, x) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z)

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return s - Math.floor(s)
}
export function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
  return lerp(lerp(hash(ix, iy), hash(ix + 1, iy), u), lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v)
}
export const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1 + 3) * 0.3 + noise(x * 4.7 + 1, y * 4.7 + 9) * 0.15

export const insideHex = (x, z, pad = 0) => {
  const ax = Math.abs(x), az = Math.abs(z), f = FRONT - pad
  return az <= f && ax * (Math.sqrt(3) / 2) + az * 0.5 <= f
}

// ── простые тела ───────────────────────────────────────────────────────────────
const seg = (v) => Math.max(1, Math.min(14, Math.ceil(v / 0.3)))
export const box = (w, h, d, x = 0, y = 0, z = 0, r = 0) =>
  (r ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d, seg(w), seg(h), seg(d))).translate(x, y, z)

export const cyl = (rt, rb, h, x = 0, y = 0, z = 0, n = 18, open = false) =>
  new THREE.CylinderGeometry(rt, rb, h, n, Math.max(1, Math.ceil(h / 0.35)), open).translate(x, y, z)

/** Цилиндр, лежащий вдоль оси z (колёса) или x (брёвна). */
export const wheelGeo = (r, w, x, y, z, n = 24) => new THREE.CylinderGeometry(r, r, w, n, 1).rotateX(Math.PI / 2).translate(x, y, z)
export const logGeo = (r, len, x, y, z, n = 12) => new THREE.CylinderGeometry(r, r, len, n, Math.ceil(len / 0.3), true).rotateZ(Math.PI / 2).translate(x, y, z)

export function rod(a, b, r, n = 8) {
  const d = new THREE.Vector3().subVectors(b, a)
  const g = new THREE.CylinderGeometry(r, r, d.length(), n, Math.max(1, Math.ceil(d.length() / 0.4)))
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()))
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
}

export const tube = (pts, r, n = 40, sides = 8) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2), n, r, sides)

/** Профиль в плоскости xy, выдавленный на толщину depth с фаской. */
export function prism(points, depth, bevel = 0.03) {
  const s = new THREE.Shape()
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  const g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.01, depth - bevel * 2), bevelEnabled: bevel > 0, bevelThickness: bevel,
    bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 10,
  })
  return g.translate(0, 0, -(depth - bevel * 2) / 2)
}

/** Камень: икосаэдр, смятый шумом, с плоскими гранями. */
export function stone(r, seed, detail = 1, sx = 1, sy = 0.75, sz = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const k = 0.68 + noise((x + y * 1.7) * 2.2 / r + seed, (z - y) * 2.2 / r + seed * 3.1) * 0.62
    p.setXYZ(i, x * k * sx, y * k * sy, z * k * sz)
  }
  g.computeVertexNormals()
  return g
}

// ── сборка ─────────────────────────────────────────────────────────────────────
/** Копит геометрию одного объекта: цвет в вершинах, номер детали для чертежа. */
export class Model {
  constructor(index) {
    this.index = index
    this.buckets = new Map()
    this.stack = [new THREE.Matrix4()]
    this.anim = null
  }

  /**
   * Всё, что добавлено внутри fn, подчиняется каналу ch.
   * at — точка роста (grow, vanish, fall) или смещение (arrive, depart) в местных координатах.
   */
  morph(ch, kind, { at = [0, 0, 0], phase = 0 } = {}, fn) {
    const top = this.stack[this.stack.length - 1]
    const p = V(...at)
    if (kind === 'arrive' || kind === 'depart') p.applyMatrix3(new THREE.Matrix3().setFromMatrix4(top))
    else p.applyMatrix4(top)
    const keep = this.anim
    this.anim = [p.x, p.y, p.z, ch * 10 + KIND[kind] + clamp(phase, 0, 0.999) * 0.9]
    fn()
    this.anim = keep
  }

  /** Перекрашивает уже построенные треугольники: test(x, y, z, id) возвращает фазу 0…1 или −1. */
  paint(ch, color, test, { mat = 'matte', vary = 0.16 } = {}) {
    const c = typeof color === 'string' ? col(color) : color
    const src = this.buckets.get(mat) ?? [], dst = this.buckets.get(`${mat}~`) ?? []
    // уже перекрашенные другим каналом сетки тоже годятся: берутся их ещё нетронутые треугольники
    for (const g of [...src, ...dst.filter((d) => d.userData.painted)]) {
      const p = g.attributes.position
      const fresh = !g.attributes.aMorph
      const out = fresh ? new Float32Array(p.count * 4) : g.attributes.aMorph.array
      let any = false
      for (let i = 0; i < p.count; i += 3) {
        if (out[i * 4 + 3]) continue
        const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3
        const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3
        const z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3
        const ph = test(x, y, z, g.attributes.aId.getX(i))
        if (ph < 0) continue
        any = true
        const k = 1 + (hash(i * 0.31, p.count + ch) - 0.5) * vary
        for (let v = 0; v < 3; v++) out.set([c.r * k, c.g * k, c.b * k, ch * 10 + KIND.paint + clamp(ph, 0, 0.999) * 0.9], (i + v) * 4)
      }
      if (!any || !fresh) continue
      g.setAttribute('aMorph', new THREE.BufferAttribute(out, 4))
      g.userData.painted = true
      src.splice(src.indexOf(g), 1)
      dst.push(g)
    }
    if (dst.length) this.buckets.set(`${mat}~`, dst)
    if (!src.length) this.buckets.delete(mat)
  }

  at(x, y, z, { ry = 0, rx = 0, rz = 0, s = 1 } = {}, fn) {
    const m = new THREE.Matrix4().compose(
      V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(s, s, s))
    this.stack.push(this.stack[this.stack.length - 1].clone().multiply(m))
    fn()
    this.stack.pop()
  }

  add(geo, color, { id = 5, mat = 'matte', vary = 0.1, keepUv = false } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo
    const n = g.attributes.position.count
    if (color !== null) {
      const c = typeof color === 'string' ? col(color) : color
      const arr = new Float32Array(n * 3)
      let k = 1
      for (let i = 0; i < n; i++) {
        if (i % 3 === 0) k = 1 + (hash(i * 0.137 + n, this.index + id) - 0.5) * vary
        arr[i * 3] = c.r * k
        arr[i * 3 + 1] = c.g * k
        arr[i * 3 + 2] = c.b * k
      }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3))
    }
    for (const name of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'color'].includes(name) && !(keepUv && name === 'uv')) g.deleteAttribute(name)
    }
    g.clearGroups()
    g.applyMatrix4(this.stack[this.stack.length - 1])
    const count = g.attributes.position.count
    g.setAttribute('aId', new THREE.BufferAttribute(new Float32Array(count).fill(id), 1))
    if (this.anim) {
      const a = new Float32Array(count * 4)
      for (let i = 0; i < count; i++) a.set(this.anim, i * 4)
      g.setAttribute('aMorph', new THREE.BufferAttribute(a, 4))
    }
    const key = this.anim ? `${mat}~` : mat
    if (!this.buckets.has(key)) this.buckets.set(key, [])
    this.buckets.get(key).push(g)
    return this
  }

  /** Готовые треугольники: позиции, нормали, цвета. Обход выравнивается по нормалям. */
  raw(pos, nor, clr, opts = {}) {
    for (let i = 0; i < pos.length; i += 9) {
      const ux = pos[i + 3] - pos[i], uy = pos[i + 4] - pos[i + 1], uz = pos[i + 5] - pos[i + 2]
      const vx = pos[i + 6] - pos[i], vy = pos[i + 7] - pos[i + 1], vz = pos[i + 8] - pos[i + 2]
      const d = (uy * vz - uz * vy) * (nor[i] + nor[i + 3] + nor[i + 6]) + (uz * vx - ux * vz) * (nor[i + 1] + nor[i + 4] + nor[i + 7]) + (ux * vy - uy * vx) * (nor[i + 2] + nor[i + 5] + nor[i + 8])
      if (d >= 0) continue
      for (const arr of [pos, nor, clr]) {
        for (let k = 0; k < 3; k++) [arr[i + 3 + k], arr[i + 6 + k]] = [arr[i + 6 + k], arr[i + 3 + k]]
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(clr, 3))
    return this.add(g, null, opts)
  }

  build(kit) {
    const group = new THREE.Group()
    for (const [key, list] of this.buckets) {
      const morph = key.endsWith('~'), name = morph ? key.slice(0, -1) : key
      const geo = mergeGeometries(list, false)
      if (!geo) throw new Error(`Не склеилась геометрия: ${key}`)
      for (const g of list) g.dispose()
      geo.setAttribute('aAO', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count).fill(1), 1))
      const m = new THREE.Mesh(geo, kit.material(name, morph))
      m.name = name
      m.castShadow = !['water', 'murk', 'foam', 'mist', 'drop', 'dropIn', 'cloud'].includes(name)
      m.receiveShadow = true
      if (name === 'drop') m.renderOrder = 2 // плёнка капли ложится поверх пузырей и брызг
      if (morph) {
        m.frustumCulled = false
        m.customDepthMaterial = kit.depth
      }
      m.userData.g = kit.gbuffer(name, morph)
      group.add(m)
    }
    this.buckets.clear()
    return group
  }
}

// ── пласт земли ────────────────────────────────────────────────────────────────
const corners = Array.from({ length: 6 }, (_, k) => [R * Math.cos((k * Math.PI) / 3), R * Math.sin((k * Math.PI) / 3)])

function hexTriangles(N, fn) {
  for (let k = 0; k < 6; k++) {
    const [bx, bz] = corners[k], [cx, cz] = corners[(k + 1) % 6]
    const P = (i, j) => [bx * (i / N) + (cx - bx) * (j / N), bz * (i / N) + (cz - bz) * (j / N)]
    for (let i = 0; i < N; i++) {
      for (let j = 0; j <= i; j++) {
        fn(P(i, j), P(i + 1, j + 1), P(i + 1, j))
        if (j < i) fn(P(i, j), P(i, j + 1), P(i + 1, j + 1))
      }
    }
  }
}

export function terrain(model, h, colour, { N = 110, flat = false, id = 1 } = {}) {
  const pos = [], nor = [], clr = []
  const e = 0.05
  hexTriangles(N, (a, b, c) => {
    const pts = [a, b, c].map(([x, z]) => V(x, h(x, z), z))
    const face = V(0, 0, 0).crossVectors(pts[1].clone().sub(pts[0]), pts[2].clone().sub(pts[0])).normalize()
    if (face.y < 0) { face.negate(); [pts[1], pts[2]] = [pts[2], pts[1]] }
    for (const p of pts) {
      const n = flat ? face : V(h(p.x - e, p.z) - h(p.x + e, p.z), e * 2, h(p.x, p.z - e) - h(p.x, p.z + e)).normalize()
      const k = colour(p.x, p.z, p.y, flat ? face.y : n.y)
      pos.push(p.x, p.y, p.z)
      nor.push(n.x, n.y, n.z)
      clr.push(k.r, k.g, k.b)
    }
  })
  model.raw(pos, nor, clr, { id })
}

/** Поверхность воды на уровне level там, где дно ниже. */
export function waterPlane(model, h, level, where, { N = 80, id = 3 } = {}) {
  const pos = [], nor = [], clr = []
  hexTriangles(N, (a, b, c) => {
    const mx = (a[0] + b[0] + c[0]) / 3, mz = (a[1] + b[1] + c[1]) / 3
    if (!where(mx, mz) || Math.min(h(a[0], a[1]), h(b[0], b[1]), h(c[0], c[1])) > level) return
    let tri = [a, b, c]
    if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) tri = [a, c, b]
    for (const [x, z] of tri) { pos.push(x, level, z); nor.push(0, 1, 0); clr.push(0.05, 0.22, 0.27) }
  })
  model.raw(pos, nor, clr, { id, mat: 'water' })
}

/** Боковые грани с пластами и дно. */
export function strata(model, h, { grass = null, seed = 1, rockAbove = null } = {}) {
  const layers = [
    { id: 20, c: ['#4a2f1c', '#6a4426'], low: (s, top) => top - 0.3 - noise(s * 1.7, 2) * 0.1 },
    { id: 21, c: ['#c08a4e', '#dcae6c'], low: (s) => -1.12 + (noise(s * 0.45, 5 + seed) - 0.5) * 0.45 },
    { id: 22, c: ['#a4543a', '#c4764c'], low: (s) => -1.95 + (noise(s * 0.4, 11 + seed) - 0.5) * 0.4 },
    { id: 23, c: ['#a89d88', '#c9bda2'], low: (s) => -2.8 + (noise(s * 0.55, 17 + seed) - 0.5) * 0.3 },
    { id: 24, c: ['#4d444a', '#6c5d5e'], low: () => BOTTOM },
  ]
  const M = 56, V_N = 4
  const buckets = layers.map(() => ({ pos: [], nor: [], clr: [] }))
  const r = rng(seed * 77 + 5)
  for (let k = 0; k < 6; k++) {
    const [ax, az] = corners[k], [bx, bz] = corners[(k + 1) % 6]
    const nx = Math.cos((k + 0.5) * Math.PI / 3), nz = Math.sin((k + 0.5) * Math.PI / 3)
    const column = (i) => {
      const t = i / M, x = lerp(ax, bx, t), z = lerp(az, bz, t), s = k * R + t * R
      const top = h(x, z)
      const ys = [top]
      for (const l of layers) ys.push(Math.min(ys[ys.length - 1], Math.max(BOTTOM, l.low(s, top))))
      ys[ys.length - 1] = BOTTOM
      return { x, z, s, ys }
    }
    let a = column(0)
    for (let i = 1; i <= M; i++) {
      const b = column(i)
      layers.forEach((l, n) => {
        const light = col(l.c[0]), dark = col(l.c[1]), bk = buckets[n]
        for (let q = 0; q < V_N; q++) {
          const quad = [[a, q], [b, q], [b, q + 1], [a, q], [b, q + 1], [a, q + 1]]
          for (const [c, row] of quad) {
            const y = lerp(c.ys[n], c.ys[n + 1], row / V_N)
            const band = fbm(c.s * 0.5, y * 5.5 + noise(c.s * 0.8, y) * 1.4)
            const k2 = mix(light, dark, smooth(0.3, 0.72, band)).multiplyScalar(0.86 + noise(c.s * 7, y * 9) * 0.28)
            if (rockAbove !== null && n < 2) k2.lerp(mix(col('#85786a'), col('#a99a84'), band), smooth(rockAbove, rockAbove + 0.45, y))
            bk.pos.push(c.x, y, c.z)
            bk.nor.push(nx, 0, nz)
            bk.clr.push(k2.r, k2.g, k2.b)
          }
        }
      })
      a = b
    }
    // камешки в толще и бахрома травы по краю
    for (let i = 0; i < 20; i++) {
      const t = r(), x = lerp(ax, bx, t), z = lerp(az, bz, t)
      const y = lerp(BOTTOM + 0.2, Math.min(h(x, z) - 0.5, -0.8), r())
      const size = 0.05 + r() * r() * 0.16
      model.add(stone(size, i + k * 9, 0, 1, 0.7, 1).translate(x, y, z), y < -2 ? '#8d8274' : '#c79a6a', { id: 30, vary: 0.3 })
    }
    if (grass) {
      for (let i = 0; i < 90; i++) {
        const t = (i + r()) / 90, x = lerp(ax, bx, t), z = lerp(az, bz, t), top = h(x, z)
        if (!grass(x, z)) continue
        const len = 0.08 + r() * 0.2
        const g = new THREE.ConeGeometry(0.06 + r() * 0.04, len, 4).rotateX(Math.PI).translate(x + nx * 0.015, top - len / 2 + 0.03, z + nz * 0.015)
        model.add(g, r() > 0.5 ? '#6f8f2c' : '#86a336', { id: 1, vary: 0.25 })
      }
    }
  }
  layers.forEach((l, n) => model.raw(buckets[n].pos, buckets[n].nor, buckets[n].clr, { id: l.id }))
  const base = new THREE.CylinderGeometry(R, R, 0.02, 6, 1).rotateY(Math.PI / 2).translate(0, BOTTOM, 0)
  model.add(base, '#3c343a', { id: 24 })
}

// ── растения ───────────────────────────────────────────────────────────────────
/** Ель: ярусы зубчатых ветвей с опущенными концами. */
export function spruce(model, x, y, z, height, r, { tone = 0, young = false } = {}) {
  const base = col(young ? '#5c8c34' : tone > 0.5 ? '#38682f' : '#27522e')
  const tip = col(young ? '#a9c956' : tone > 0.5 ? '#7da446' : '#4c8246')
  const rad = height * (0.2 + r() * 0.05)
  model.add(cyl(height * 0.018, height * 0.036, height * 0.45, x, y + height * 0.2, z, 7), '#5a3c28', { id: 4 })
  const tiers = Math.max(5, Math.round(height * 3.4))
  const pos = [], nor = [], clr = []
  const tri = (a, b, c, ca, cb, cc) => {
    const n = V(0, 0, 0).crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize()
    if (n.y < 0) n.negate()
    for (const [p, k] of [[a, ca], [b, cb], [c, cc]]) { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); clr.push(k.r, k.g, k.b) }
  }
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1)
    const tr = rad * (1 - f * 0.88) * (0.9 + r() * 0.2)
    const ty = y + height * (0.14 + f * 0.76)
    const th = (height / tiers) * 1.55
    const teeth = 9 + Math.round((1 - f) * 4)
    const turn = r() * 6.28
    const apex = V(x, ty + th, z)
    const ring = []
    for (let i = 0; i < teeth * 2; i++) {
      const a = turn + (i / (teeth * 2)) * Math.PI * 2
      const out = i % 2 === 0
      const rr = tr * (out ? 0.92 + r() * 0.24 : 0.56 + r() * 0.1)
      ring.push(V(x + Math.cos(a) * rr, ty + (out ? -th * 0.16 - r() * th * 0.1 : th * 0.1), z + Math.sin(a) * rr))
    }
    const shade = 0.9 + r() * 0.2
    const inner = base.clone().multiplyScalar(shade)
    const outer = mix(base, tip, 0.45 + f * 0.55).multiplyScalar(shade)
    for (let i = 0; i < ring.length; i++) {
      const p = ring[i], q = ring[(i + 1) % ring.length]
      tri(apex, q, p, inner, i % 2 ? outer : inner, i % 2 ? inner : outer)
    }
  }
  model.raw(pos, nor, clr, { id: 2, mat: 'leaf' })
}

/** Лиственное дерево: несколько смятых крон. */
export function broadleaf(model, x, y, z, size, r, colors = ['#7c9a34', '#a6ad3c', '#c49b32']) {
  const c = colors[Math.floor(r() * colors.length)]
  model.add(cyl(size * 0.08, size * 0.13, size * 1.2, x, y + size * 0.55, z, 7), '#d9d2c2', { id: 4 })
  for (let i = 0; i < 5; i++) {
    const s = size * (0.42 + r() * 0.24)
    model.add(stone(s, r() * 40, 2, 1, 0.95, 1).translate(x + (r() - 0.5) * size * 0.75, y + size * 1.3 + (r() - 0.35) * size * 0.65, z + (r() - 0.5) * size * 0.75), c, { id: 2, vary: 0.45 })
  }
}

export function bush(model, x, y, z, s, r, c = '#5b7d2c') {
  for (let i = 0; i < 3; i++) {
    model.add(stone(s * (0.6 + r() * 0.5), r() * 50, 1, 1, 0.8, 1).translate(x + (r() - 0.5) * s * 1.4, y + s * 0.35, z + (r() - 0.5) * s * 1.4), c, { id: 2, vary: 0.4 })
  }
}

export function tuft(model, x, y, z, r, c = '#8aa238') {
  for (let i = 0; i < 4; i++) {
    const h = 0.09 + r() * 0.12
    const g = new THREE.ConeGeometry(0.022, h, 3).translate(0, h / 2, 0).rotateZ((r() - 0.5) * 0.8).rotateX((r() - 0.5) * 0.8)
    model.add(g.translate(x + (r() - 0.5) * 0.18, y - 0.01, z + (r() - 0.5) * 0.18), c, { id: 1, vary: 0.3 })
  }
}

/** Точки внутри шестигранника с минимальным расстоянием друг от друга. */
export function scatter(r, count, gap, ok, tries = 4000) {
  const out = []
  for (let i = 0; i < tries && out.length < count; i++) {
    const x = (r() * 2 - 1) * R, z = (r() * 2 - 1) * FRONT
    if (!insideHex(x, z, 0.22) || !ok(x, z)) continue
    if (out.some(([a, b]) => (a - x) ** 2 + (b - z) ** 2 < gap * gap)) continue
    out.push([x, z])
  }
  return out
}

/** Расстояние до ломаной: дороги, реки, каналы. */
export function toPath(x, z, pts) {
  let best = 1e9
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i]
    const dx = bx - ax, dz = bz - az
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1)
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t))
  }
  return best
}
