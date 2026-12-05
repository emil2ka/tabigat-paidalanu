// Арочная плотина с водосбросом и полосы падающей воды.
import * as THREE from 'three'
import { box, cyl, rod, noise, col, lerp, V } from './geo.js'

/** Полоса падающей воды между двумя кромками; uv.y = 1 наверху. */
export function sheet(m, top, low, v1, v0, N = 6) {
  const pos = [], nor = [], uv = [], clr = []
  const nz = top[1][0] - top[0][0], nx = -(top[1][2] - top[0][2])
  const len = Math.hypot(nx, nz) || 1
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 8; k++) {
      const P = (u, t) => {
        const a = top[0].map((c, n) => lerp(c, top[1][n], u)), b = low[0].map((c, n) => lerp(c, low[1][n], u))
        return { p: a.map((c, n) => lerp(c, b[n], t)), uv: [u, lerp(v1, v0, t)] }
      }
      const q = [[i, k], [i + 1, k], [i + 1, k + 1], [i, k], [i + 1, k + 1], [i, k + 1]]
      for (const [a, b] of q) {
        const s = P(a / N, b / 8)
        pos.push(...s.p)
        nor.push((nx / len) * 0.9, 0.3, (nz / len) * 0.9)
        uv.push(...s.uv)
        clr.push(1, 1, 1)
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setAttribute('color', new THREE.Float32BufferAttribute(clr, 3))
  m.add(g, null, { id: 12, mat: 'foam', keepUv: true })
}

/** Брызги: мелкие полупрозрачные шарики. */
export function spray(m, r, count, at, s = 0.085) {
  for (let i = 0; i < count; i++) {
    const [x, y, z] = at(r)
    m.add(new THREE.IcosahedronGeometry(0.022 + r() * r() * s, 1).scale(1, 0.64, 1).translate(x, y, z), '#f2f8f8', { id: 12, mat: 'mist' })
  }
}

// профиль в плоскости zy толщиной w по x
function prismZ(points, w) {
  const s = new THREE.Shape()
  points.forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y)))
  return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2)
}

export function dam(m, r, { mid, damZ, piers = 3, half = 3.55, TOP = 1.12, LOW = -1.35, DOWN = -0.46, shut = null }) {
  const x0 = mid - half, x1 = mid + half
  // сечение: [сдвиг по z, высота]; нижняя грань пологая
  const face = (t) => [lerp(0.2, 0.74, t ** 1.5), lerp(TOP, LOW, t)]
  const section = [[-0.2, LOW], [-0.2, TOP], [0.2, TOP]]
  for (let i = 1; i <= 10; i++) section.push(face(i / 10))
  const N = 70
  const pos = [], nor = [], clr = []
  const at = (i, [dz, y]) => {
    const x = lerp(x0, x1, i / N)
    return V(x, y, damZ(x) + dz)
  }
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < section.length - 1; k++) {
      const q = [at(i, section[k]), at(i + 1, section[k]), at(i + 1, section[k + 1]), at(i, section[k + 1])]
      const n = q[1].clone().sub(q[0]).cross(q[3].clone().sub(q[0])).normalize()
      if (n.z * (k === 0 ? -1 : 1) < 0 && k !== 1) n.negate()
      if (k === 1 && n.y < 0) n.negate()
      for (const j of [0, 1, 2, 0, 2, 3]) {
        const p = q[j]
        const stain = 0.86 + noise(p.x * 5.5, p.y * 0.8) * 0.26
        const c = col('#d3cbb9').multiplyScalar(stain * (p.y < DOWN + 0.2 ? 0.72 : 1))
        pos.push(p.x, p.y, p.z)
        nor.push(n.x, n.y, n.z)
        clr.push(c.r, c.g, c.b)
      }
    }
  }
  m.raw(pos, nor, clr, { id: 11 })

  for (let i = -piers; i <= piers; i++) {
    const x = mid + i * 0.62, z = damZ(x)
    const profile = [[0.12, TOP + 0.02], [0.36, TOP + 0.02], [0.98, LOW], [0.12, LOW]]
    m.add(prismZ(profile, 0.15).translate(x, 0, z), '#e3dbc9', { id: 54 })
    m.add(box(0.2, 0.36, 0.34, x, TOP + 0.18, z + 0.12, 0.03), '#ede5d3', { id: 54 })
    m.add(box(0.24, 0.05, 0.4, x, TOP + 0.38, z + 0.12, 0.015), '#9a4a36', { id: 55 })
  }
  // ворота и водосброс в средних пролётах
  for (let i = -(piers - 1); i < piers - 1; i++) {
    const xa = mid + i * 0.62 + 0.09, xb = mid + (i + 1) * 0.62 - 0.09
    const zc = damZ((xa + xb) / 2)
    m.add(box(xb - xa, 0.2, 0.06, (xa + xb) / 2, TOP - 0.14, zc + 0.24), '#c0432f', { id: 56 })
    for (const dx of [-0.12, 0.12]) m.add(cyl(0.016, 0.016, 0.28, (xa + xb) / 2 + dx, TOP + 0.08, zc + 0.24, 6), '#70767e', { id: 8, mat: 'metal' })
    const flow = () => {
      for (let k = 0; k < 8; k++) {
        const t0 = 0.12 + (k / 8) * 0.8, t1 = 0.12 + ((k + 1) / 8) * 0.8
        const edge = (t) => {
          const [dz, y] = face(t)
          return [[xa, y, damZ(xa) + dz + 0.06], [xb, y, damZ(xb) + dz + 0.06]]
        }
        sheet(m, edge(t0), edge(t1), 1 - (k / 8) * 0.55, 1 - ((k + 1) / 8) * 0.55, 3)
      }
    }
    const churn = () => spray(m, r, 44, (r) => [lerp(xa, xb, r()), DOWN + 0.03 + r() * 0.07, zc + 0.76 + r() * r() * 0.42])
    if (shut === null) { flow(); churn() } else {
      // затворы закрываются: струя втягивается под ворота, пена гаснет
      m.morph(shut, 'vanish', { at: [(xa + xb) / 2, TOP - 0.14, zc + 0.24] }, flow)
      m.morph(shut, 'vanish', { at: [(xa + xb) / 2, DOWN, zc + 0.9] }, churn)
    }
  }
  // дорога по гребню и перила
  for (let i = 0; i < N; i++) {
    const xa = lerp(x0, x1, i / N), xb = lerp(x0, x1, (i + 1) / N)
    const a = V(xa, TOP + 0.035, damZ(xa)), b = V(xb, TOP + 0.035, damZ(xb))
    const ang = Math.atan2(-(b.z - a.z), b.x - a.x)
    m.add(box(a.distanceTo(b) + 0.012, 0.05, 0.42).rotateY(ang).translate((xa + xb) / 2, TOP + 0.02, (a.z + b.z) / 2), '#55565c', { id: 57 })
    for (const dz of [-0.22, 0.22]) {
      m.add(rod(V(xa, TOP + 0.18, a.z + dz), V(xb, TOP + 0.18, b.z + dz), 0.012, 4), '#f0ece2', { id: 58 })
      if (i % 3 === 0) m.add(box(0.025, 0.14, 0.025, xa, TOP + 0.11, a.z + dz), '#f0ece2', { id: 58 })
    }
    if (i % 8 === 4) m.add(box(0.15, 0.012, 0.025).rotateY(ang).translate(xa, TOP + 0.052, a.z), '#e9e4d6', { id: 57 })
  }
  for (const [u, c] of [[0.2, '#c0392b'], [0.72, '#e8e4da']]) {
    const x = lerp(x0, x1, u), ang = Math.atan2(-(damZ(x + 0.1) - damZ(x - 0.1)), 0.2)
    m.at(x, TOP + 0.05, damZ(x) - 0.07, { ry: ang }, () => {
      m.add(box(0.28, 0.09, 0.15, 0, 0.09, 0, 0.035), c, { id: 59 })
      m.add(box(0.15, 0.08, 0.14, -0.02, 0.165, 0, 0.035), '#2a4560', { id: 9, mat: 'glass' })
      for (const sx of [-0.09, 0.09]) for (const sz of [-0.075, 0.075]) m.add(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12).rotateX(Math.PI / 2).translate(sx, 0.045, sz), '#17181c', { id: 7 })
    })
  }
}
