// Мелкие герои сцен. Все смотрят вдоль +x и стоят на y = 0.
import * as THREE from 'three'
import { box, cyl, rod, tube, prism, stone, wheelGeo, V, col, rng } from './geo.js'
import { taper, TAU } from './shapes.js'

const STEEL = '#8d949c', DARK = '#33373e', GLASS = '#223a52'

export const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, d = 2) => new THREE.IcosahedronGeometry(r, d).scale(sx, sy, sz).translate(x, y, z)

export function deer(m, { antlers = true, graze = false, mat = 'matte' } = {}) {
  const coat = '#a5652f', dark = '#6b3f20', o = { id: 33, mat }
  m.add(ball(0.17, 0, 0.42, 0, 1.75, 0.95, 0.82), coat, o)
  m.add(ball(0.1, -0.24, 0.45, 0, 0.9, 1, 0.95), '#f0e2c4', o)
  for (const x of [-0.19, 0.19]) {
    for (const z of [-0.085, 0.085]) {
      taper(m, [V(x, 0.4, z), V(x + (x > 0 ? 0.02 : -0.05), 0.2, z), V(x + (x > 0 ? 0.03 : -0.01), 0.0, z * 1.05)], 0.045, 0.018, dark, { id: 33, mat, n: 8, sides: 6 })
    }
  }
  const head = graze ? V(0.52, 0.16, 0) : V(0.43, 0.76, 0)
  taper(m, [V(0.2, 0.47, 0), V((0.2 + head.x) / 2 + 0.04, (0.5 + head.y) / 2, 0), head], 0.095, 0.05, coat, { id: 33, mat, n: 10 })
  m.add(ball(0.068, head.x + 0.045, head.y, 0, 1.5, 0.86, 0.86), coat, o)
  m.add(ball(0.026, head.x + 0.15, head.y - 0.012, 0), '#2a1a12', o)
  for (const s of [-1, 1]) {
    m.add(new THREE.ConeGeometry(0.028, 0.11, 6).rotateX(s * 0.8).translate(head.x - 0.02, head.y + 0.085, s * 0.065), dark, o)
    if (!antlers) continue
    const a = V(head.x - 0.01, head.y + 0.05, s * 0.035), b = V(head.x - 0.08, head.y + 0.27, s * 0.14), c = V(head.x + 0.0, head.y + 0.44, s * 0.2)
    taper(m, [a, b, c], 0.019, 0.007, '#e8d3a8', { id: 33, mat, n: 10, sides: 5 })
    taper(m, [b, V(b.x + 0.12, b.y + 0.07, b.z + s * 0.02)], 0.012, 0.005, '#e8d3a8', { id: 33, mat, n: 4, sides: 5 })
    taper(m, [V(b.x + 0.02, b.y + 0.09, b.z + s * 0.025), V(b.x - 0.08, b.y + 0.2, b.z + s * 0.08)], 0.011, 0.005, '#e8d3a8', { id: 33, mat, n: 4, sides: 5 })
  }
  m.add(ball(0.045, -0.31, 0.5, 0, 1, 0.8, 1), '#f6ecd6', o)
}

export function horse(m, coat = '#8a4c26', { graze = false } = {}) {
  const mane = '#241711', o = { id: 34 }
  m.add(ball(0.19, 0, 0.5, 0, 1.75, 1.0, 0.85), coat, o)
  for (const x of [-0.22, 0.22]) {
    for (const z of [-0.1, 0.1]) {
      taper(m, [V(x, 0.48, z), V(x + (z > 0 ? 0.035 : -0.02), 0.24, z), V(x + (z > 0 ? 0.015 : -0.03), 0.03, z)], 0.058, 0.027, coat, { id: 34, n: 8, sides: 6 })
      m.add(cyl(0.032, 0.038, 0.06, x + (z > 0 ? 0.015 : -0.03), 0.03, z, 8), mane, o)
    }
  }
  const head = graze ? V(0.6, 0.2, 0) : V(0.52, 0.87, 0)
  taper(m, [V(0.22, 0.55, 0), V((0.22 + head.x) / 2, (0.6 + head.y) / 2 + 0.03, 0), head], 0.13, 0.065, coat, { id: 34, n: 10 })
  m.add(ball(0.08, head.x + 0.075, head.y - 0.04, 0, 1.65, 0.85, 0.8).translate(0, 0, 0), coat, o)
  taper(m, [V(0.17, 0.66, 0), V((0.2 + head.x) / 2 - 0.07, (0.68 + head.y) / 2 + 0.09, 0), V(head.x + 0.02, head.y + 0.075, 0)], 0.05, 0.02, mane, { id: 34, n: 10, sides: 6, flatten: 1.5 })
  for (const s of [-1, 1]) m.add(new THREE.ConeGeometry(0.028, 0.095, 5).translate(head.x - 0.01, head.y + 0.1, s * 0.05), coat, o)
  taper(m, [V(-0.31, 0.59, 0), V(-0.47, 0.48, 0), V(-0.5, 0.2, 0.02)], 0.055, 0.012, mane, { id: 34, n: 10, sides: 6 })
}

export function sheep(m, seed = 1, { graze = true } = {}) {
  const r = rng(seed)
  for (let i = 0; i < 11; i++) m.add(ball(0.085 + r() * 0.03, (r() - 0.5) * 0.27, 0.25 + (r() - 0.5) * 0.08, (r() - 0.5) * 0.13, 1, 1, 1, 1), '#f1ebdc', { id: 35, vary: 0.12 })
  const y = graze ? 0.16 : 0.34
  m.add(ball(0.065, 0.25, y, 0, 1.35, 0.95, 0.9), '#3a2f29', { id: 35 })
  for (const s of [-1, 1]) m.add(ball(0.025, 0.22, y + 0.04, s * 0.07, 0.8, 0.6, 1.5), '#3a2f29', { id: 35 })
  for (const x of [-0.1, 0.1]) for (const z of [-0.065, 0.065]) m.add(cyl(0.018, 0.016, 0.17, x, 0.085, z, 6), '#3a2f29', { id: 35 })
}

/** Киіз үй: войлочные стены, купол, шаңырақ и красная узорная тесьма. Дверь смотрит вдоль +x. */
export function yurt(m, { r = 0.62, door = '#a8402a' } = {}) {
  const felt = '#f2ead8'
  m.add(cyl(r, r * 1.02, r * 0.62, 0, r * 0.31, 0, 36, true), felt, { id: 36, vary: 0.05 })
  const dome = [[r * 1.05, 0.6], [r * 0.93, 0.78], [r * 0.66, 0.96], [r * 0.34, 1.08], [r * 0.19, 1.11]].map(([x, y]) => new THREE.Vector2(x, y * r))
  m.add(new THREE.LatheGeometry(dome, 36), '#e9dfc9', { id: 37, vary: 0.07 })
  m.add(new THREE.TorusGeometry(r * 0.2, r * 0.045, 8, 24).rotateX(Math.PI / 2).translate(0, r * 1.115, 0), '#7a4526', { id: 38 })
  m.add(new THREE.CircleGeometry(r * 0.17, 20).rotateX(-Math.PI / 2).translate(0, r * 1.105, 0), '#3a2418', { id: 38 })
  for (const s of [-1, 0, 1]) m.add(box(r * 0.36, r * 0.025, r * 0.025, 0, r * 1.125, s * r * 0.08), '#7a4526', { id: 38 })
  for (let i = 0; i < 14; i++) {
    const a = ((i + 0.5) / 14) * TAU
    const P = (k) => { const [x, y] = [dome[k].x * 1.012, dome[k].y + 0.008]; return V(Math.cos(a) * x, y, Math.sin(a) * x) }
    for (let k = 0; k < 4; k++) m.add(rod(P(k), P(k + 1), r * 0.012, 4), '#a4442f', { id: 39 })
  }
  for (const y of [0.57, 0.07]) m.add(cyl(r * 1.035, r * 1.035, r * 0.075, 0, r * y, 0, 36, true), '#a8372b', { id: 39 })
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU
    if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.4) continue
    m.add(new THREE.OctahedronGeometry(r * 0.075, 0).scale(1, 1.45, 0.28).rotateY(Math.PI / 2 - a).translate(Math.cos(a) * r * 1.025, r * 0.32, Math.sin(a) * r * 1.025), i % 2 ? '#a8372b' : '#2f6f77', { id: 39 })
  }
  m.add(box(r * 0.14, r * 0.62, r * 0.5, r * 0.99, r * 0.31, 0, 0.02), '#6e3a20', { id: 38 })
  m.add(box(r * 0.05, r * 0.5, r * 0.36, r * 1.065, r * 0.28, 0), door, { id: 44 })
  m.add(box(r * 0.02, r * 0.5, r * 0.025, r * 1.1, r * 0.28, 0), '#f2d9a0', { id: 44 })
}

/** Ветряк: башня и гондола. Ротор отдаётся отдельно, чтобы он крутился. */
export function turbineTower(m, h = 3.2) {
  m.add(cyl(0.055, 0.13, h, 0, h / 2, 0, 14), '#eef0f0', { id: 70, vary: 0.02 })
  m.add(box(0.34, 0.15, 0.16, 0.03, h + 0.03, 0, 0.06), '#f5f6f4', { id: 71 })
  m.add(cyl(0.2, 0.24, 0.08, 0, 0.04, 0, 20), '#b9b4a8', { id: 72 })
}

export function turbineRotor(m, len = 1.45) {
  m.add(ball(0.075, 0.02, 0, 0, 1.3, 1, 1), '#d8483a', { id: 73 })
  for (let i = 0; i < 3; i++) {
    const g = prism([[-0.05, 0.05], [0.075, 0.2], [0.03, len * 0.7], [-0.012, len], [-0.045, len * 0.97], [-0.062, 0.18]], 0.026, 0.006)
    m.add(g.rotateY(Math.PI / 2).rotateX((i / 3) * TAU), '#fbfbf8', { id: 74, vary: 0.02 })
  }
}

export function block(m, w, h, d, wall, { roof = '#5d6a75', lit = 0.35, seed = 1 } = {}) {
  const r = rng(seed)
  m.add(box(w, h, d, 0, h / 2, 0, 0.025), wall, { id: 75, vary: 0.03 })
  m.add(box(w + 0.05, 0.06, d + 0.05, 0, h + 0.03, 0), roof, { id: 76 })
  m.add(box(w * 0.3, 0.13, d * 0.3, -w * 0.18, h + 0.12, 0), '#c9cfd4', { id: 77 })
  const rows = Math.max(1, Math.floor((h - 0.12) / 0.24))
  const win = (x, y, z, ry) => {
    const on = r() < lit
    m.add(box(0.1, 0.12, 0.02).rotateY(ry).translate(x, y, z), on ? '#ffd083' : GLASS, { id: 78, mat: on ? 'emit' : 'glass' })
  }
  for (let j = 0; j < rows; j++) {
    const y = 0.17 + j * 0.24
    const nx = Math.max(1, Math.floor(w / 0.2)), nz = Math.max(1, Math.floor(d / 0.2))
    for (let i = 0; i < nx; i++) win(-w / 2 + ((i + 0.5) / nx) * w, y, d / 2 + 0.005, 0)
    for (let i = 0; i < nz; i++) { win(w / 2 + 0.005, y, -d / 2 + ((i + 0.5) / nz) * d, Math.PI / 2); win(-w / 2 - 0.005, y, -d / 2 + ((i + 0.5) / nz) * d, Math.PI / 2) }
  }
}

export function chimney(m, h = 2.2, r = 0.17) {
  const n = 6
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n
    m.add(cyl(r * (1 - t1 * 0.3), r * (1 - t0 * 0.3), h / n, 0, (t0 + 0.5 / n) * h, 0, 18, true), i % 2 && i > 2 ? '#c0463a' : '#d9d1c4', { id: 79, vary: 0.05 })
  }
  m.add(new THREE.TorusGeometry(r * 0.72, 0.025, 6, 20).rotateX(Math.PI / 2).translate(0, h, 0), '#4a4650', { id: 80 })
  m.add(new THREE.CircleGeometry(r * 0.7, 16).rotateX(-Math.PI / 2).translate(0, h - 0.02, 0), '#17151a', { id: 80 })
}

export function fish(m, color = '#f0902c', { s = 1, stripe = '#fbf3e0' } = {}) {
  m.add(ball(0.16, 0, 0, 0, 1.65, 0.95, 0.55).scale(s, s, s), color, { id: 31, vary: 0.12, mat: 'lit' })
  m.add(new THREE.TorusGeometry(0.135, 0.022, 6, 20).scale(1, 0.98, 1).rotateY(Math.PI / 2).scale(s * 1, s * 1, s * 0.6).translate(0.06 * s, 0, 0), stripe, { id: 31, mat: 'lit' })
  const tail = prism([[0, 0], [-0.2, 0.15], [-0.14, 0], [-0.2, -0.15]], 0.025, 0.006).translate(-0.23, 0, 0).scale(s, s, s)
  m.add(tail, color, { id: 32, mat: 'lit' })
  m.add(prism([[0.08, 0.12], [-0.1, 0.24], [-0.13, 0.11]], 0.018, 0.004).scale(s, s, s), color, { id: 32, mat: 'lit' })
  for (const k of [-1, 1]) {
    m.add(ball(0.028, 0.17, 0.035, k * 0.063).scale(s, s, s), '#fdfdf8', { id: 31, mat: 'lit' })
    m.add(ball(0.015, 0.184, 0.035, k * 0.087).scale(s, s, s), '#15131a', { id: 31, mat: 'lit' })
    m.add(prism([[0.02, -0.03], [-0.11, -0.12], [-0.07, -0.02]], 0.012, 0.003).translate(0, 0, k * 0.09).scale(s, s, s), color, { id: 32, mat: 'lit' })
  }
}

export function miner(m, { swing = 0.6, mat = 'lit' } = {}) {
  const o = (id) => ({ id, mat })
  for (const s of [-1, 1]) m.add(rod(V(s * 0.05, 0, s * 0.045), V(0, 0.2, s * 0.045), 0.032, 7), '#3b4f78', o(82))
  m.add(ball(0.09, 0, 0.3, 0, 0.9, 1.3, 1), '#e8752a', o(83))
  m.add(cyl(0.088, 0.088, 0.025, 0, 0.285, 0, 14), '#f4f1d8', o(83))
  m.add(ball(0.06, 0.01, 0.47, 0), '#e0aa7e', o(84))
  m.add(new THREE.SphereGeometry(0.073, 16, 8, 0, TAU, 0, Math.PI / 2).translate(0.01, 0.485, 0), '#f6c322', o(85))
  m.add(ball(0.022, 0.085, 0.505, 0), '#fff4c8', { id: 11, mat: 'emit' })
  const hand = V(0.17, 0.36, 0.02)
  for (const s of [-1, 1]) m.add(rod(V(0, 0.37, s * 0.085), hand, 0.024, 6), '#e8752a', o(83))
  const tip = V(hand.x + Math.cos(swing) * 0.24, hand.y + Math.sin(swing) * 0.24, 0.02)
  m.add(rod(V(hand.x - Math.cos(swing) * 0.08, hand.y - Math.sin(swing) * 0.08, 0.02), tip, 0.014, 6), '#a4743f', o(86))
  const nx = -Math.sin(swing), ny = Math.cos(swing)
  taper(m, [V(tip.x + nx * 0.13, tip.y + ny * 0.13, 0.02), V(tip.x + Math.cos(swing) * 0.035, tip.y + Math.sin(swing) * 0.035, 0.02), V(tip.x - nx * 0.13, tip.y - ny * 0.13, 0.02)], 0.019, 0.01, '#cdd3da', { id: 87, mat, n: 10, sides: 5 })
}

export function cart(m, load = '#1b181d', { mat = 'lit', seed = 4 } = {}) {
  const r = rng(seed)
  m.add(prism([[-0.2, 0.09], [0.2, 0.09], [0.28, 0.31], [-0.28, 0.31]], 0.28, 0.012), '#8b5a3c', { id: 88, mat })
  for (const x of [-0.22, 0.22]) m.add(box(0.035, 0.24, 0.3, x * 1.05, 0.2, 0).rotateZ(0), '#555b64', { id: 89, mat })
  for (const x of [-0.14, 0.14]) for (const s of [-1, 1]) m.add(wheelGeo(0.065, 0.035, x, 0.065, s * 0.14, 14), '#2c2e34', { id: 90, mat })
  for (let i = 0; i < 22; i++) m.add(stone(0.045 + r() * 0.035, i + seed, 0).translate((r() - 0.5) * 0.42, 0.31 + r() * 0.07, (r() - 0.5) * 0.2), load, { id: 91, mat, vary: 0.4 })
}

/** Исполинский топор, вогнанный лезвием в y = 0; топорище уходит вверх и назад по −x. */
export function axe(m, len = 2.9) {
  const head = [[-0.2, 0.84], [0.2, 0.84], [0.2, 0.56], [0.28, 0.36], [0.52, 0.14], [0.62, -0.02], [0.4, -0.12], [0.1, -0.18], [-0.22, -0.17], [-0.44, -0.08], [-0.36, 0.08], [-0.22, 0.28], [-0.17, 0.5], [-0.26, 0.62], [-0.26, 0.76]]
  m.add(prism(head, 0.22, 0.06), '#7d8894', { id: 92, mat: 'metal' })
  m.add(prism([[0.62, -0.02], [0.4, -0.12], [0.1, -0.18], [-0.22, -0.17], [-0.44, -0.08], [-0.33, 0.01], [0.04, -0.04], [0.38, 0.02], [0.5, 0.1]], 0.25, 0.025), '#e8eef4', { id: 93, mat: 'metal' })
  const grip = [V(0.02, 0.66, 0), V(-0.6, 1.14, 0), V(-1.4, 1.66, 0.02), V(-len * 0.76, len * 0.74, 0.03)]
  taper(m, [V(0.34, 0.5, 0), ...grip], 0.11, 0.135, '#c08248', { id: 94, n: 34, sides: 12, flatten: 0.9, vary: 0.22 })
  taper(m, [grip[2].clone().lerp(grip[3], 0.5), grip[3]], 0.15, 0.162, '#8f3b2a', { id: 95, n: 8, sides: 12 })
  m.add(ball(0.17, grip[3].x - 0.03, grip[3].y + 0.02, grip[3].z, 1, 1, 0.9, 1), '#8f3b2a', { id: 95 })
  m.add(box(0.46, 0.09, 0.27, 0, 0.84, 0, 0.02), '#5a626c', { id: 96, mat: 'metal' })
}

/** Копёр над стволом шахты: решётчатая вышка с площадкой под шкивы. */
export function headframe(m, h = 2.7) {
  const legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  const P = (sx, sz, t) => V(sx * (0.62 - 0.36 * t), h * t, sz * (0.46 - 0.2 * t))
  const red = '#b9422f'
  for (const [sx, sz] of legs) m.add(rod(P(sx, sz, 0), P(sx, sz, 1), 0.045, 6), red, { id: 97 })
  const lv = [0, 0.3, 0.57, 0.8, 1]
  for (let i = 1; i < lv.length; i++) {
    for (let k = 0; k < 4; k++) {
      const a = legs[k], b = legs[(k + 1) % 4]
      m.add(rod(P(...a, lv[i]), P(...b, lv[i]), 0.022, 5), red, { id: 97 })
      m.add(rod(P(...a, lv[i - 1]), P(...b, lv[i]), 0.016, 4), red, { id: 97 })
      m.add(rod(P(...b, lv[i - 1]), P(...a, lv[i]), 0.016, 4), red, { id: 97 })
    }
  }
  m.add(box(0.76, 0.07, 0.72, 0, h + 0.02, 0, 0.015), '#4a5058', { id: 98, mat: 'metal' })
  for (const z of [-0.2, 0.2]) for (const x of [-0.12, 0.12]) m.add(box(0.05, 0.34, 0.04, x, h + 0.2, z), '#4a5058', { id: 98, mat: 'metal' })
  m.add(prism([[-0.46, 0], [0.46, 0], [0, 0.3]], 0.62, 0.02).translate(0, h + 0.68, 0), '#3f5d78', { id: 99 })
  for (const x of [-0.34, 0.34]) for (const z of [-0.26, 0.26]) m.add(rod(V(x, h + 0.05, z), V(x * 0.9, h + 0.68, z), 0.018, 4), '#4a5058', { id: 98, mat: 'metal' })
}

export function sheave(m, r = 0.24) {
  m.add(new THREE.TorusGeometry(r, 0.032, 8, 32), '#e7b21d', { id: 81, mat: 'metal' })
  for (let i = 0; i < 6; i++) m.add(box(r * 1.9, 0.022, 0.022).rotateZ((i / 6) * Math.PI), '#c9ced4', { id: 81, mat: 'metal' })
  m.add(wheelGeo(0.045, 0.09, 0, 0, 0, 12), DARK, { id: 7, mat: 'metal' })
}

export { STEEL, DARK, GLASS }
