// Мақсат: раскладная карта урока. По щелчку тропа доползает до следующего флажка (каналы 1–3).
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, spruce, broadleaf, bush, stone, box, cyl, rod, tube, toPath } from './geo.js'
import { TAU, surface, taper } from './shapes.js'
import { ball, miner } from './props.js'

const W = 19.6, D = 11.6, PANELS = 4
const fold = (x) => {
  const k = ((x + W / 2) / W) * PANELS, i = Math.min(PANELS - 1, Math.max(0, Math.floor(k))), f = k - i
  return lerp(i % 2 ? 0 : 0.85, i % 2 ? 0.85 : 0, f)
}
const PEAK = [5.9, -2.2]
const hill = (x, z) => 1.7 * Math.exp(-((x - PEAK[0]) ** 2 + (z - PEAK[1]) ** 2) / 3.4) + 0.45 * Math.exp(-((x + 0.4) ** 2 + (z + 3.2) ** 2) / 2.5)
export const height = (x, z) => fold(x) + hill(x, z)

const TRAIL = [
  [[-8.3, 3.9], [-7.4, 2.3], [-5.9, 2.5], [-5.1, 0.7]],
  [[-5.1, 0.7], [-3.3, -0.3], [-2.1, 2.5], [0.1, 3.0], [1.2, 1.5]],
  [[1.2, 1.5], [2.0, -0.4], [3.9, 0.7], [5.0, -0.6], [4.8, -1.8], [PEAK[0], PEAK[1]]],
]
export const FLAGS = [TRAIL[0].at(-1), TRAIL[1].at(-1), PEAK]
const RIVER = [[-2.4, -6], [-1.7, -3.2], [-3.0, -1.2], [-3.7, 1.8], [-2.8, 3.6], [-3.4, 6]]

export function goals(m, ctx) {
  const r = rng(521)

  // ── лист карты: четыре створки ──
  const paper = (x, z) => {
    let c = mix(col('#efe5c8'), col('#e6d9b4'), fbm(x * 1.4, z * 1.4))
    const green = fbm(x * 0.42 + 3, z * 0.42)
    if (green > 0.52) c = mix(c, col('#bccf8e'), smooth(0.52, 0.57, green))
    if (green > 0.66) c = mix(c, col('#8fb06a'), smooth(0.66, 0.7, green))
    const h = hill(x, z)
    if (h > 0.12) c = mix(c, mix(col('#e2c583'), col('#b98756'), smooth(0.5, 1.5, h)), smooth(0.12, 0.35, h))
    const ring = Math.abs(((h + 0.02) % 0.22) - 0.11)
    if (h > 0.18 && ring < 0.022) c = mix(c, col('#7e5b3c'), 0.75)
    const d = toPath(x, z, RIVER)
    if (d < 0.5) c = mix(col('#4fa8cf'), c, smooth(0.28, 0.5, d))
    const grid = Math.min(Math.abs(((x + 100) % 2.45) - 1.22), Math.abs(((z + 100) % 2.3) - 1.15))
    if (grid > 1.13) c = c.multiplyScalar(0.88)
    const edge = Math.min(W / 2 - Math.abs(x), D / 2 - Math.abs(z))
    if (edge < 0.42) c = edge > 0.3 ? col('#3a4a52') : col('#f6f0dc')
    const crease = Math.abs((((x + W / 2) / (W / PANELS)) % 1) - 0.5)
    if (crease > 0.485) c = c.multiplyScalar(0.82)
    return c
  }
  surface(m, 300, 180, (u, v) => {
    const x = (u - 0.5) * W, z = (v - 0.5) * D
    return V(x, height(x, z), z)
  }, (p) => paper(p.x, p.z), { id: 1, out: () => V(0, 1, 0) })
  // толщина бумаги и изнанка
  surface(m, 300, 4, (u, v) => {
    const x = (u - 0.5) * W, z = (v - 0.5) * D
    return V(x, height(x, z) - 0.16, z)
  }, () => col('#c9b98f'), { id: 22, mat: 'rock', out: () => V(0, -1, 0) })
  for (const side of [-1, 1]) {
    surface(m, 200, 1, (u, v) => { const x = (u - 0.5) * W, z = (side * D) / 2; return V(x, height(x, z) - v * 0.16, z) }, () => col('#a8956c'), { id: 23, out: () => V(0, 0, side) })
    surface(m, 60, 1, (u, v) => { const x = (side * W) / 2, z = (u - 0.5) * D; return V(x, height(x, z) - v * 0.16, z) }, () => col('#a8956c'), { id: 24, out: () => V(side, 0, 0) })
  }
  const on = (x, z, fn, s = 1) => m.at(x, height(x, z) - 0.02, z, { s }, fn)

  // немного жизни по краям, чтобы карта не была пустой
  for (const [x, z] of [[-8.4, -4.4], [-7.7, -4.0], [-8.0, -3.1], [8.3, 3.9], [7.5, 4.4], [8.6, 2.8], [-0.2, -4.6], [0.6, -4.2], [3.0, 4.6], [-8.6, -0.7]]) {
    on(x, z, () => spruce(m, 0, 0, 0, 0.85 + r() * 0.55, r, { tone: r() }))
  }
  // старт: булавка «вы здесь»
  on(TRAIL[0][0][0], TRAIL[0][0][1], () => {
    m.add(cyl(0.035, 0.012, 0.9, 0, 0.45, 0, 8), '#8d949c', { id: 8, mat: 'metal' })
    m.add(ball(0.27, 0, 1.0, 0), '#d8483a', { id: 90, mat: 'lit' })
  })

  // ── тропа ползёт, флажок встаёт ──
  TRAIL.forEach((pts, leg) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)))
    const n = Math.round(curve.getLength() / 0.42)
    for (let i = 1; i < n; i++) {
      const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n)
      const y = height(p.x, p.z)
      m.morph(leg + 1, 'grow', { at: [p.x, y, p.z], phase: (i / n) * 0.62 }, () => m.at(p.x, y + 0.05, p.z, { ry: Math.atan2(t.x, t.z) }, () => m.add(box(0.15, 0.07, 0.27, 0, 0, 0, 0.03), '#c4432f', { id: 91, mat: 'lit', vary: 0.05 })))
    }
  })
  const COLORS = ['#e8a21c', '#2b8fc0', '#3f8a46']
  FLAGS.forEach(([x, z], i) => {
    const y = height(x, z)
    // кружок-площадка виден сразу: впереди три остановки
    m.add(cyl(0.46, 0.5, 0.09, x, y + 0.02, z, 28), '#f8f3e2', { id: 92 })
    m.add(new THREE.TorusGeometry(0.42, 0.05, 6, 30).rotateX(Math.PI / 2).translate(x, y + 0.09, z), '#3a4a52', { id: 93 })
    m.morph(i + 1, 'grow', { at: [x, y, z], phase: 0.66 }, () => {
      m.add(cyl(0.05, 0.06, 2.5, x, y + 1.25, z, 10), '#6b4a2c', { id: 52 })
      m.add(ball(0.1, x, y + 2.55, z), '#f6c322', { id: 94, mat: 'lit' })
    })
    // полотнище колышется
    ctx.mover((s) => {
      for (let k = 0; k < 7; k++) {
        const w = 0.19, h = 0.82 - k * 0.075
        s.add(box(w, h, 0.045, k * w + w / 2 + 0.05, 0, 0), COLORS[i], { id: 95 + i, mat: 'lit', vary: 0.04 })
      }
    }, (g, t, ch) => {
      const k = Math.min(1, Math.max(0, (ch[i + 1] - 0.66 * 0.65 - 0.06) / 0.28))
      g.visible = k > 0.01
      g.position.set(x, y + 2.05, z)
      g.rotation.y = -0.18 + Math.sin(t * 2.1 + i * 2) * 0.16
      g.scale.set(Math.max(0.001, k), Math.max(0.001, k), 1)
    }, { ao: false })
  })

  // ── что вырастает у каждой остановки ──
  const pop = (leg, x, z, phase, fn, s = 1.25) => {
    const y = height(x, z)
    m.morph(leg, 'grow', { at: [x, y, z], phase }, () => on(x, z, fn, s))
  }
  // 1: виды природопользования — лес, вода, поле, карьер
  const [ax, az] = FLAGS[0]
  pop(1, ax - 2.0, az - 1.1, 0.55, () => { spruce(m, 0, 0, 0, 1.5, r); spruce(m, 0.5, 0, 0.35, 1.05, r, { tone: 1 }); spruce(m, -0.45, 0, 0.3, 0.9, r) })
  pop(1, ax - 0.1, az - 1.9, 0.65, () => {
    m.add(cyl(0.85, 0.9, 0.12, 0, 0.06, 0, 30), '#cdbb8e', { id: 40 })
    m.add(cyl(0.72, 0.72, 0.06, 0, 0.13, 0, 30), '#2a93c6', { id: 3, mat: 'water' })
    m.add(ball(0.17, 0.15, 0.2, 0.1, 1.4, 0.5, 0.8), '#c8402f', { id: 41 })
    m.add(cyl(0.015, 0.015, 0.5, 0.15, 0.45, 0.1, 6), '#7a5532', { id: 52 })
  })
  pop(1, ax + 1.8, az - 0.9, 0.75, () => {
    for (let a = -3; a <= 3; a++) {
      m.add(box(0.14, 0.09, 1.5, a * 0.22, 0.05, 0, 0.03), '#8a5a34', { id: 13 })
      for (let b = -3; b <= 3; b++) m.add(new THREE.ConeGeometry(0.055, 0.34 + r() * 0.1, 4).translate(a * 0.22, 0.26, b * 0.2), r() > 0.4 ? '#efc04c' : '#d99f2e', { id: 10, mat: 'leaf' })
    }
  })
  pop(1, ax + 1.9, az + 1.3, 0.85, () => {
    for (let i = 0; i < 22; i++) {
      const a = r() * TAU, d = Math.sqrt(r()) * 0.55
      m.add(stone(0.13 + r() * 0.12, i * 2.7, 0).translate(Math.cos(a) * d, 0.1 + (0.55 - d) * 0.9 * r(), Math.sin(a) * d), r() > 0.7 ? '#b9763f' : '#47424b', { id: 13, vary: 0.35 })
    }
    m.at(0.75, 0, 0.25, { ry: -0.6, s: 1.7 }, () => miner(m, { swing: 0.9 }))
  })
  // 2: способы оценки — весы и лупа
  const [bx, bz] = FLAGS[1]
  pop(2, bx + 1.9, bz + 0.9, 0.55, () => {
    m.add(cyl(0.42, 0.55, 0.18, 0, 0.09, 0, 24), '#5a4632', { id: 42 })
    m.add(cyl(0.07, 0.09, 1.9, 0, 1.1, 0, 12), '#c99a3a', { id: 43, mat: 'metal' })
    m.add(ball(0.13, 0, 2.12, 0), '#c99a3a', { id: 44, mat: 'metal' })
    m.add(rod(V(-0.95, 1.86, 0), V(0.95, 2.18, 0), 0.045, 8), '#c99a3a', { id: 43, mat: 'metal' })
    for (const [x, y, load] of [[-0.95, 1.86, 'green'], [0.95, 2.18, 'dark']]) {
      for (const dx of [-0.36, 0.36]) m.add(rod(V(x, y, 0), V(x + dx, y - 0.92, 0), 0.012, 5), '#8d949c', { id: 8, mat: 'metal' })
      m.add(cyl(0.47, 0.32, 0.11, x, y - 0.97, 0, 28), '#d9ac45', { id: 45, mat: 'metal' })
      if (load === 'green') spruce(m, x, y - 0.93, 0, 0.62, r, { young: true })
      else for (let i = 0; i < 7; i++) m.add(stone(0.1 + r() * 0.06, i * 3, 0).translate(x + (r() - 0.5) * 0.4, y - 0.86 + (i > 4 ? 0.13 : 0), (r() - 0.5) * 0.3), '#3d3841', { id: 13 })
    }
  })
  pop(2, bx - 0.9, bz - 2.0, 0.75, () => {
    m.add(new THREE.TorusGeometry(0.7, 0.1, 10, 40).translate(0.2, 1.25, 0), '#3a4a52', { id: 46, mat: 'metal' })
    m.add(new THREE.SphereGeometry(0.68, 30, 20).scale(1, 1, 0.14).translate(0.2, 1.25, 0), '#d6f1ff', { id: 47, mat: 'bell' })
    m.add(rod(V(-0.3, 0.74, 0), V(-0.95, 0.06, 0), 0.12, 10), '#9a5c32', { id: 48 })
    bush(m, 0.35, 0, -0.35, 0.3, r)
  })
  // 3: экологическая культура — росток в ладонях и деревья на вершине
  const [cx, cz] = FLAGS[2]
  pop(3, cx - 0.2, cz + 2.2, 0.72, () => {
    for (const s of [-1, 1]) {
      taper(m, [V(s * 1.0, 0.04, 0.55), V(s * 0.62, 0.22, 0.12), V(s * 0.2, 0.3, 0)], 0.17, 0.26, '#d99f74', { id: 49, n: 14, sides: 10, flatten: 0.75 })
      for (let f = 0; f < 4; f++) taper(m, [V(s * 0.27, 0.33, -0.28 + f * 0.17), V(s * 0.5, 0.58, -0.3 + f * 0.18), V(s * 0.52, 0.82 - f * 0.03, -0.3 + f * 0.18)], 0.085, 0.055, '#e2aa7e', { id: 60 + f, n: 10, sides: 7 })
    }
    m.add(ball(0.42, 0, 0.36, 0, 1.05, 0.55, 1.0), '#5d3d24', { id: 64 })
    taper(m, [V(0, 0.5, 0), V(0.04, 0.95, 0), V(0, 1.32, 0.02)], 0.06, 0.035, '#5f8a2c', { id: 65, n: 10, sides: 7 })
    for (const s of [-1, 1]) m.add(ball(0.34, 0, 0, 0, 1, 0.2, 0.56).rotateZ(s * 0.5).translate(s * 0.31, 1.34 + (s > 0 ? 0.12 : 0), 0), s > 0 ? '#86bb3c' : '#6da233', { id: 66, mat: 'lit' })
  }, 1.42)
  for (const [dx, dz, h, p] of [[-1.5, -0.6, 1.0, 0.8], [1.2, -0.5, 1.25, 0.86], [1.7, 0.7, 0.85, 0.92], [-0.7, -1.5, 0.9, 0.97], [0.7, -1.7, 1.05, 0.9]]) pop(3, cx + dx, cz + dz, p, () => broadleaf(m, 0, 0, 0, h * 0.5, r, ['#6f9c36', '#98b53c', '#d3a834']))

  return { foot: [10.4, 6.4, 0], shadeAll: true, float: 0.07, low: -0.7, high: 5.4 }
}
