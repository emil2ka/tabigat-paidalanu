// Оценка воздействия: как вред перелетает между объектами (flows) и шесть ступеней самой оценки (stairs).
import * as THREE from 'three'
import { noise, mix, col, smooth, lerp, rng, V, spruce, bush, stone, box, cyl, rod } from './geo.js'
import { TAU, disc, surface, rimOf, band, fringe } from './shapes.js'
import { ball } from './props.js'

// дуги между объектами ряда: откуда, куда, подъём, канал, цвета частиц
const ARCS = [
  { from: [-17.6, 3.2, 1.4], to: [-8.6, 2.0, 1.2], up: 4.2, ch: 1, ink: '#a2742f', bits: ['#c49a5c', '#8f6e44', '#6d625c'], count: 46, size: 0.17 },
  { from: [-3.6, 0.6, 3.0], to: [4.6, -0.7, 3.8], up: 2.8, ch: 2, ink: '#6a4a24', bits: ['#6a4a24', '#8d6a30', '#4f5a28'], count: 26, size: 0.15 },
  { from: [17.2, 1.4, 3.0], to: [9.0, -0.7, 3.8], up: 3.4, ch: 2, ink: '#4c4750', bits: ['#4c4750', '#6a4a24', '#77707a'], count: 30, size: 0.16 },
]
const along = (a, u) => V(lerp(a.from[0], a.to[0], u), lerp(a.from[1], a.to[1], u) + Math.sin(u * Math.PI) * a.up, lerp(a.from[2], a.to[2], u))

export function flows(m, ctx) {
  const r = rng(733)
  ARCS.forEach((a, n) => {
    const total = 24
    for (let i = 0; i < total - 1; i++) {
      const p = along(a, i / total), q = along(a, (i + 0.58) / total)
      m.morph(a.ch, 'grow', { at: p.toArray(), phase: (i / total) * 0.8 }, () => m.add(rod(p, q, 0.085, 6), a.ink, { id: 40 + n, mat: 'lit', vary: 0.04 }))
    }
    const end = along(a, 1), way = end.clone().sub(along(a, 0.95)).normalize()
    m.morph(a.ch, 'grow', { at: end.toArray(), phase: 0.85 }, () => {
      const head = new THREE.ConeGeometry(0.46, 0.95, 16).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), way)).translate(end.x, end.y, end.z)
      m.add(head, a.ink, { id: 45 + n, mat: 'lit' })
    })
    for (let i = 0; i < a.count; i++) {
      const seed = r(), off = V((r() - 0.5) * 1.5, (r() - 0.5) * 1.2, (r() - 0.5) * 1.0), size = a.size * (0.55 + r() * 0.9), tone = a.bits[i % a.bits.length]
      ctx.mover((s) => s.add(stone(size, i * 3.1 + n, 0, 1, 1, 1), tone, { id: 50 + n, mat: n === 0 && i % 3 === 0 ? 'dust' : 'matte' }), (g, t, ch) => {
        const u = (t * (n === 0 ? 0.2 : 0.26) + seed) % 1
        const fat = Math.sin(u * Math.PI)
        g.position.copy(along(a, u)).addScaledVector(off, 0.25 + fat)
        g.rotation.set(t * 1.7 + i, t + n, 0)
        const k = smooth(0.35, 0.9, ch[a.ch])
        g.visible = k > 0.02
        g.scale.setScalar(Math.max(0.001, k * (0.45 + fat * 0.75)))
      }, { ao: false })
    }
  })
  return { foot: [0.2, 0.2, 0], float: 0, low: -3, high: 9 }
}

// ── шесть ступеней оценки ──────────────────────────────────────────────────────
export const STEP_X = (i) => (i - 2.5) * 5.25
export const STEP_Y = (i) => -2.3 + i * 0.72

export function stairs(m, ctx) {
  const r = rng(751)
  const COLORS = ['#c98a2a', '#b9962f', '#8f9c34', '#5f9440', '#3b8a58', '#2c7f78']
  for (let i = 0; i < 6; i++) {
    const x = STEP_X(i), y = STEP_Y(i)
    m.morph(1, 'arrive', { at: [0, -2.2 - i * 0.35, 0], phase: i * 0.12 }, () => m.at(x, y, 0, {}, () => {
      const rim = rimOf(2.05, 0.2, 40 + i)
      disc(m, rim, () => 0.012, (px, pz) => mix(col('#5f8730'), col('#9db046'), noise((px + x) * 2.4, pz * 2.4) * 1.5 - 0.25), { rings: 10, spokes: 60, flat: true })
      surface(m, 80, 12, (u, v) => {
        const a = u * TAU, k = Math.max(0.004, (1 - v) ** 0.6 * (1 + (noise(Math.cos(a) * 4 + v * 7 + i, Math.sin(a) * 4) - 0.5) * 0.45 * Math.min(1, v * 5)))
        return V(Math.cos(a) * rim(a) * k, -v * (2.2 + i * 0.22), Math.sin(a) * rim(a) * k)
      }, (p) => band(p.y > -0.5 ? '#6f4a2c' : p.y > -1.4 ? '#b97c3c' : '#6a5f66', p.y > -0.5 ? '#8a6038' : p.y > -1.4 ? '#e6b365' : '#938389', Math.atan2(p.z, p.x) * 4, p.y * 2.4), { id: 21, mat: 'rock', out: (p) => V(p.x, -0.5, p.z) })
      fringe(m, rim, () => 0, r, () => true, 90)
      m.add(new THREE.TorusGeometry(1.5, 0.075, 8, 44).rotateX(Math.PI / 2).translate(0, 0.07, 0), COLORS[i], { id: 40 + i, mat: 'lit' })
    }))
  }
  // пунктир-переход между ступенями
  for (let i = 0; i < 5; i++) {
    const a = V(STEP_X(i) + 1.9, STEP_Y(i) + 0.15, 0.4), b = V(STEP_X(i + 1) - 1.9, STEP_Y(i + 1) + 0.15, 0.4)
    for (let k = 0; k < 4; k++) {
      const p = a.clone().lerp(b, k / 4), q = a.clone().lerp(b, (k + 0.6) / 4)
      p.y += Math.sin((k / 4) * Math.PI) * 0.55
      q.y += Math.sin(((k + 0.6) / 4) * Math.PI) * 0.55
      m.morph(1, 'grow', { at: p.toArray(), phase: 0.45 + i * 0.1 }, () => m.add(rod(p, q, 0.075, 6), '#c4432f', { id: 50, mat: 'lit' }))
    }
  }
  const prop = (i, fn) => {
    const x = STEP_X(i), y = STEP_Y(i)
    m.morph(1, 'grow', { at: [x, y, 0], phase: 0.35 + i * 0.12 }, () => m.at(x, y, 0, {}, fn))
  }
  const sheet = (x, y, z, ry, w = 1.25, h = 1.6, tick = false) => m.at(x, y + h / 2 + 0.06, z, { ry, rx: -0.18 }, () => {
    m.add(box(w, h, 0.07, 0, 0, 0, 0.02), '#fbf6e6', { id: 60, mat: 'lit', vary: 0.03 })
    for (let k = 0; k < 5; k++) m.add(box(w * (k % 2 ? 0.55 : 0.72), 0.055, 0.02, k % 2 ? -w * 0.08 : 0, h * 0.3 - k * 0.2, 0.05), '#6b7682', { id: 61 })
    if (tick) {
      m.add(rod(V(-0.05, -0.42, 0.09), V(0.14, -0.62, 0.09), 0.065, 8), '#2f9a58', { id: 62, mat: 'lit' })
      m.add(rod(V(0.14, -0.62, 0.09), V(0.52, -0.22, 0.09), 0.065, 8), '#2f9a58', { id: 62, mat: 'lit' })
    }
  })
  const lens = (x, y, z, k = 1) => {
    m.add(new THREE.TorusGeometry(0.52 * k, 0.085 * k, 10, 36).translate(x, y, z), '#3a4a52', { id: 63, mat: 'metal' })
    m.add(new THREE.SphereGeometry(0.5 * k, 26, 18).scale(1, 1, 0.14).translate(x, y, z), '#d6f1ff', { id: 64, mat: 'bell' })
    m.add(rod(V(x + 0.36 * k, y - 0.36 * k, z), V(x + 0.88 * k, y - 0.9 * k, z), 0.095 * k, 10), '#9a5c32', { id: 65 })
  }
  // 1 заявление  2 что охватываем  3 отчёт  4 проверка отчёта  5 заключение  6 анализ после проекта
  prop(0, () => { sheet(-0.2, 0.05, 0, 0.2); sheet(0.45, 0.05, -0.55, -0.3, 1.0, 1.3) })
  prop(1, () => {
    for (const [px, pz] of [[-1, -0.75], [1, -0.75], [1, 0.75], [-1, 0.75]]) m.add(cyl(0.055, 0.07, 0.75, px, 0.37, pz, 8), '#e0a01c', { id: 66 })
    for (const [a, b] of [[[-1, -0.75], [1, -0.75]], [[1, -0.75], [1, 0.75]], [[1, 0.75], [-1, 0.75]], [[-1, 0.75], [-1, -0.75]]]) m.add(rod(V(a[0], 0.65, a[1]), V(b[0], 0.65, b[1]), 0.035, 6), '#d8483a', { id: 67, mat: 'lit' })
    spruce(m, -0.25, 0, -0.1, 1.35, r)
    bush(m, 0.5, 0, 0.2, 0.24, r)
  })
  prop(2, () => {
    for (let k = 0; k < 4; k++) m.add(box(1.5, 0.24, 1.1, (k % 2) * 0.09 - 0.04, 0.17 + k * 0.27, 0, 0.04), ['#2b6f8a', '#fbf6e6', '#c4543a', '#fbf6e6'][k], { id: 68 + (k % 2) })
    m.add(rod(V(-0.55, 1.15, 0.25), V(0.6, 1.27, -0.2), 0.075, 8), '#e0a01c', { id: 70 })
  })
  prop(3, () => { sheet(-0.25, 0.05, -0.3, 0.18); lens(0.35, 1.05, 0.42, 1) })
  prop(4, () => {
    sheet(0.35, 0.05, -0.35, -0.22, 1.35, 1.75, true)
    m.add(cyl(0.42, 0.46, 0.22, -0.72, 0.13, 0.5, 24), '#b4432c', { id: 71 })
    m.add(cyl(0.14, 0.2, 0.55, -0.72, 0.5, 0.5, 16), '#8a5a34', { id: 72 })
    m.add(ball(0.24, -0.72, 0.9, 0.5), '#8a5a34', { id: 72 })
  })
  prop(5, () => { spruce(m, 0, 0, 0, 2.0, r, { young: true }); bush(m, -0.75, 0, 0.35, 0.22, r) })
  ctx.mover((s) => {
    s.add(new THREE.TorusGeometry(1.28, 0.075, 8, 40, Math.PI * 1.6), '#2f9a58', { id: 73, mat: 'lit' })
    const end = Math.PI * 1.6
    s.add(new THREE.ConeGeometry(0.24, 0.5, 12).rotateZ(end).translate(Math.cos(end) * 1.28, Math.sin(end) * 1.28, 0), '#2f9a58', { id: 73, mat: 'lit' })
  }, (g, t, ch) => {
    const k = smooth(0.8, 1, ch[1])
    g.position.set(STEP_X(5), STEP_Y(5) + 1.15, 0.1)
    g.rotation.set(0, 0, t * 0.8)
    g.visible = k > 0.01
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
  return { foot: [15.4, 2.4, 0], shadeAll: true, float: 0.08, low: -6, high: 5.2 }
}
