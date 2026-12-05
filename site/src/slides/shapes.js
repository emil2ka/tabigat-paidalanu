// Свободные формы: круглые пласты, оболочки по кольцам, корни и плавучие камни.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, stone } from './geo.js'

export const TAU = Math.PI * 2

/** Контур с мягкими неровностями: радиус в направлении a. */
export const rimOf = (base, amp, seed = 1) => (a) =>
  base + (noise(Math.cos(a) * 2.1 + seed, Math.sin(a) * 2.1 + seed * 2) - 0.5) * amp
  + (noise(Math.cos(a) * 6.4 + seed * 3, Math.sin(a) * 6.4 + seed) - 0.5) * amp * 0.34

export const within = (rim, x, z, pad = 0) => Math.hypot(x, z) <= rim(Math.atan2(z, x)) - pad

/** Рельеф внутри круглого контура. */
export function disc(model, rim, h, colour, { rings = 80, spokes = 230, flat = false, id = 1, mat = 'matte', skip = null, uv = null, lift = 0 } = {}) {
  const pos = [], nor = [], clr = [], tex = []
  const e = 0.05
  const P = (i, j) => {
    const a = (j / spokes) * TAU, r = rim(a) * (i / rings)
    return [Math.cos(a) * r, Math.sin(a) * r]
  }
  const tri = (a, b, c) => {
    if (skip && skip(a, b, c)) return
    const p = [a, b, c].map(([x, z]) => V(x, h(x, z) + lift, z))
    const face = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).normalize()
    if (face.y < 0) { face.negate(); [p[1], p[2]] = [p[2], p[1]] }
    for (const q of p) {
      const n = flat ? face : V(h(q.x - e, q.z) - h(q.x + e, q.z), e * 2, h(q.x, q.z - e) - h(q.x, q.z + e)).normalize()
      const k = colour(q.x, q.z, q.y, flat ? face.y : n.y)
      pos.push(q.x, q.y, q.z)
      nor.push(n.x, n.y, n.z)
      clr.push(k.r, k.g, k.b)
      if (uv) tex.push(...uv(q.x, q.z))
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < spokes; j++) {
      tri(P(i, j), P(i + 1, j), P(i + 1, j + 1))
      if (i > 0) tri(P(i, j), P(i + 1, j + 1), P(i, j + 1))
    }
  }
  if (!pos.length) return
  if (!uv) return model.raw(pos, nor, clr, { id, mat })
  const g = new THREE.BufferGeometry()
  for (const [name, arr, n] of [['position', pos, 3], ['normal', nor, 3], ['color', clr, 3], ['uv', tex, 2]]) g.setAttribute(name, new THREE.Float32BufferAttribute(arr, n))
  model.add(g, null, { id, mat, keepUv: true })
}

/** Вода на уровне level там, где дно ниже. */
export function pool(model, rim, h, level, where, { rings = 70, spokes = 200, id = 3, mat = 'water' } = {}) {
  disc(model, rim, () => level, () => col('#0e4450'), {
    rings, spokes, id, mat,
    skip: (a, b, c) => !where((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3) || Math.min(h(a[0], a[1]), h(b[0], b[1]), h(c[0], c[1])) > level,
  })
}

/**
 * Поверхность по сетке P(u, v): грани плоские, наружу — туда, куда укажет out(p).
 * colour(p, u, v) даёт цвет вершины.
 */
export function surface(model, nu, nv, P, colour, { id = 1, mat = 'matte', out = null, smoothed = false, skip = null } = {}) {
  const pos = [], nor = [], clr = []
  const grid = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => P(i / nu, j / nv)))
  const normalAt = (i, j) => {
    const a = grid[Math.min(nu, i + 1)][j].clone().sub(grid[Math.max(0, i - 1)][j])
    const b = grid[i][Math.min(nv, j + 1)].clone().sub(grid[i][Math.max(0, j - 1)])
    return a.cross(b).normalize()
  }
  const tri = (ids) => {
    const p = ids.map(([i, j]) => grid[i][j])
    if (skip && skip(p)) return
    let face = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0]))
    if (face.lengthSq() < 1e-10) return
    face.normalize()
    const mid = p[0].clone().add(p[1]).add(p[2]).divideScalar(3)
    const dir = out ? out(mid) : V(mid.x, 0, mid.z)
    if (face.dot(dir) < 0) face.negate()
    ids.forEach(([i, j], k) => {
      let n = face
      if (smoothed) {
        n = normalAt(i, j)
        if (n.dot(dir) < 0) n.negate()
      }
      const c = colour(p[k], i / nu, j / nv)
      pos.push(p[k].x, p[k].y, p[k].z)
      nor.push(n.x, n.y, n.z)
      clr.push(c.r, c.g, c.b)
    })
  }
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      tri([[i, j], [i + 1, j], [i + 1, j + 1]])
      tri([[i, j], [i + 1, j + 1], [i, j + 1]])
    }
  }
  model.raw(pos, nor, clr, { id, mat })
}

/** Сужающийся стебель по кривой: корни, водоросли, орнамент. */
export function taper(model, pts, r0, r1, colour, { id = 4, mat = 'matte', n = 28, sides = 8, flatten = 1, vary = 0.18, ribs = 0 } = {}) {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4)
  const g = new THREE.TubeGeometry(curve, n, 1, sides)
  const p = g.attributes.position
  const c = new THREE.Vector3()
  for (let i = 0; i <= n; i++) {
    curve.getPointAt(i / n, c)
    const r = lerp(r0, r1, i / n)
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j
      const rr = r * (1 + (ribs ? (Math.abs(Math.sin((j / sides) * TAU * 3 + noise(i * 0.22, j % sides) * 1.6)) - 0.6) * ribs : 0))
      p.setXYZ(k, c.x + (p.getX(k) - c.x) * rr, c.y + (p.getY(k) - c.y) * rr * flatten, c.z + (p.getZ(k) - c.z) * rr)
    }
  }
  g.computeVertexNormals()
  if (!ribs) return model.add(g, colour, { id, mat, vary })
  // борозды коры темнее гребней
  const flat = g.toNonIndexed()
  const q = flat.attributes.position, clr = new Float32Array(q.count * 3), base = col(colour), deep = base.clone().multiplyScalar(0.46)
  for (let i = 0; i < q.count; i++) {
    const k = mix(deep, base, smooth(0.2, 0.75, noise(q.getX(i) * 7 + q.getZ(i) * 5, q.getY(i) * 2.6))).multiplyScalar(0.84 + noise(q.getZ(i) * 9, q.getX(i) * 9 + q.getY(i) * 7) * 0.34)
    clr.set([k.r, k.g, k.b], i * 3)
  }
  flat.setAttribute('color', new THREE.BufferAttribute(clr, 3))
  model.add(flat, null, { id, mat })
}

/** Друза кристаллов: растут из точки вдоль направления dir. */
export function crystals(model, at, dir, size, color, r, { id = 28, count = 6 } = {}) {
  const base = dir.clone().normalize()
  for (let i = 0; i < count; i++) {
    const d = base.clone().add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(i === 0 ? 0.2 : 1.15)).normalize()
    const len = size * (i === 0 ? 1.35 : 0.45 + r() * 0.6), w = len * (0.15 + r() * 0.07)
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d)
    const body = new THREE.CylinderGeometry(w, w * 0.8, len, 6, 3).translate(0, len / 2, 0)
    const tip = new THREE.ConeGeometry(w, w * 1.7, 6, 1).translate(0, len + w * 0.84, 0)
    for (const g of [body, tip]) {
      const flat = g.toNonIndexed()
      flat.computeVertexNormals()
      flat.applyQuaternion(q).translate(at.x, at.y, at.z)
      model.add(flat, color, { id, mat: 'crystal', vary: 0.55 })
    }
  }
}

/** Летающая глыба рядом с островом. */
export function boulder(model, x, y, z, s, seed, top = '#6f8c34') {
  const r = rng(seed)
  const body = stone(s, seed, 1, 1, 1.15, 1)
  model.add(body.translate(x, y, z), '#8a7766', { id: 23, vary: 0.3 })
  model.add(stone(s * 0.78, seed + 5, 1, 1.05, 0.3, 1.05).translate(x, y + s * 0.78, z), top, { id: 1, vary: 0.25 })
  for (let i = 0; i < 4; i++) model.add(stone(s * 0.16, seed + i, 0).translate(x + (r() - 0.5) * s * 2.6, y - s * (0.4 + r()), z + (r() - 0.5) * s * 2), '#9a8776', { id: 30 })
}

export function scatterIn(r, rim, count, gap, ok, pad = 0.25, tries = 6000) {
  const out = []
  for (let i = 0; i < tries && out.length < count; i++) {
    const x = (r() * 2 - 1) * 12, z = (r() * 2 - 1) * 12
    if (!within(rim, x, z, pad) || !ok(x, z)) continue
    if (out.some(([a, b]) => (a - x) ** 2 + (b - z) ** 2 < gap * gap)) continue
    out.push([x, z])
  }
  return out
}

/** Бахрома травы по кромке круглого пласта. */
export function fringe(model, rim, h, r, ok = () => true, count = 300) {
  for (let i = 0; i < count; i++) {
    const a = ((i + r()) / count) * TAU, R = rim(a), x = Math.cos(a) * R, z = Math.sin(a) * R
    if (!ok(x, z)) continue
    const len = 0.1 + r() * 0.22
    model.add(new THREE.ConeGeometry(0.05 + r() * 0.045, len, 4).rotateX(Math.PI).translate(x * 1.004, h(x, z) - len / 2 + 0.035, z * 1.004), r() > 0.5 ? '#6c8c2c' : '#8aa638', { id: 1, vary: 0.25 })
  }
}

/** Цвет пласта в толще: полосы и зерно. */
export function band(light, dark, along, y) {
  const b = fbm(along * 0.55, y * 5.2 + noise(along * 0.8, y) * 1.4)
  return mix(col(light), col(dark), smooth(0.3, 0.72, b)).multiplyScalar(0.86 + noise(along * 7, y * 9) * 0.28)
}
