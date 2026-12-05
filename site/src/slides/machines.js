// Техника и постройки. Все смотрят «носом» вдоль +x и стоят колёсами на y = 0.
import * as THREE from 'three'
import { box, cyl, wheelGeo, logGeo, rod, tube, prism, stone, V, rng } from './geo.js'

const TYRE = '#1b1c20', STEEL = '#8d949c', DARK = '#33373e', GLASS = '#223a52'

function wheel(m, x, y, z, r, w, hub) {
  const s = Math.sign(z) || 1
  m.add(wheelGeo(r * 0.93, w, x, y, z), TYRE, { id: 7 })
  for (const k of [-0.28, 0.28]) m.add(new THREE.TorusGeometry(r * 0.87, r * 0.13, 6, 24).translate(x, y, z + k * w), TYRE, { id: 7 })
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2
    m.add(box(r * 0.2, r * 0.1, w * 0.92).translate(r * 0.95, 0, 0).rotateZ(a).translate(x, y, z), TYRE, { id: 7 })
  }
  m.add(wheelGeo(r * 0.5, 0.04, x, y, z + s * w * 0.52), hub, { id: 8, mat: 'metal' })
  m.add(wheelGeo(r * 0.16, 0.06, x, y, z + s * w * 0.58), DARK, { id: 7, mat: 'metal' })
}

export function haulTruck(m, { load = true, body = '#eda514', seed = 3 } = {}) {
  const r = rng(seed)
  m.add(box(1.5, 0.13, 0.46, -0.05, 0.4, 0), DARK, { id: 7 })
  for (const s of [-1, 1]) {
    wheel(m, 0.52, 0.27, s * 0.38, 0.27, 0.2, body)
    wheel(m, -0.42, 0.29, s * 0.4, 0.29, 0.26, body)
  }
  m.add(box(0.36, 0.2, 0.72, 0.66, 0.56, 0, 0.05), body, { id: 5 })
  for (let i = 0; i < 5; i++) m.add(box(0.02, 0.03, 0.34, 0.846, 0.5 + i * 0.035, 0), DARK, { id: 7 })
  m.add(box(0.34, 0.34, 0.3, 0.56, 0.84, -0.19, 0.05), body, { id: 6 })
  m.add(box(0.02, 0.18, 0.24, 0.735, 0.88, -0.19), GLASS, { id: 9, mat: 'glass' })
  m.add(box(0.22, 0.17, 0.02, 0.58, 0.89, -0.345), GLASS, { id: 9, mat: 'glass' })
  m.add(prism([[-0.9, 0.74], [-0.62, 0.55], [0.14, 0.55], [0.36, 0.98], [0.3, 1.02], [0.08, 0.7], [-0.62, 0.7], [-0.92, 0.86]], 0.82, 0.015), body, { id: 10 })
  for (const s of [-1, 1]) {
    m.add(prism([[-0.92, 0.72], [-0.62, 0.55], [0.14, 0.55], [0.36, 1.0], [-0.96, 0.98]], 0.07, 0.02).translate(0, 0, s * 0.39), body, { id: 10 })
    for (const x of [-0.55, -0.22, 0.08]) m.add(box(0.05, 0.4, 0.03, x, 0.77, s * 0.437), '#c8860a', { id: 10 })
    m.add(box(0.07, 0.06, 0.1, 0.86, 0.49, s * 0.26), '#fff1c4', { id: 11, mat: 'emit' })
  }
  m.add(box(0.5, 0.045, 0.86, 0.5, 1.06, 0, 0.015), body, { id: 10 })
  for (let i = 0; i < 4; i++) m.add(box(0.02, 0.018, 0.16, 0.9, 0.2 + i * 0.08, 0.3), STEEL, { id: 8, mat: 'metal' })
  m.add(rod(V(0.34, 1.06, 0.38), V(0.34, 1.24, 0.38), 0.012), STEEL, { id: 8, mat: 'metal' })
  if (load) {
    for (let i = 0; i < 70; i++) {
      const u = r(), v = r() - 0.5
      const y = 0.82 + (1 - Math.abs(u - 0.5) * 1.6) * (1 - Math.abs(v) * 1.4) * 0.28
      m.add(stone(0.07 + r() * 0.06, i + seed, 0).translate(-0.8 + u * 0.95, y, v * 0.68), r() > 0.8 ? '#35313a' : '#17151a', { id: 13, vary: 0.4 })
    }
  }
}

export function excavator(m, part = 'all') {
  const body = '#e8641a'
  const has = (k) => part === 'all' || part === k
  const track = [[-0.55, 0], [0.58, 0], [0.74, 0.1], [0.76, 0.22], [0.62, 0.33], [-0.58, 0.33], [-0.73, 0.23], [-0.72, 0.09]]
  if (has('base')) for (const s of [-1, 1]) {
    m.add(prism(track, 0.27, 0.025).translate(0, 0, s * 0.41), TYRE, { id: 7 })
    for (const x of [-0.52, -0.18, 0.18, 0.54]) {
      m.add(wheelGeo(0.1, 0.03, x, 0.165, s * 0.555, 16), STEEL, { id: 8, mat: 'metal' })
      m.add(wheelGeo(0.035, 0.05, x, 0.165, s * 0.565, 10), DARK, { id: 7 })
    }
    for (let i = 0; i < 13; i++) m.add(box(0.05, 0.02, 0.3, -0.6 + i * 0.1, 0.338, s * 0.41), '#2c2e34', { id: 7 })
  }
  if (has('base')) {
    m.add(box(0.7, 0.12, 0.55, 0, 0.27, 0), DARK, { id: 7 })
    m.add(cyl(0.33, 0.33, 0.1, -0.05, 0.4, 0, 24), DARK, { id: 7, mat: 'metal' })
  }
  if (has('top')) {
  m.add(box(1.0, 0.36, 0.92, -0.16, 0.64, 0, 0.08), body, { id: 5 })
  m.add(box(0.3, 0.46, 0.94, -0.68, 0.68, 0, 0.14), body, { id: 6 })
  m.add(box(0.42, 0.2, 0.42, -0.34, 0.9, -0.2, 0.07), body, { id: 5 })
  for (let i = 0; i < 6; i++) m.add(box(0.025, 0.2, 0.02, -0.55 + i * 0.075, 0.68, -0.468), DARK, { id: 7 })
  m.add(box(0.4, 0.4, 0.33, 0.14, 1.02, 0.27, 0.03), GLASS, { id: 9, mat: 'glass' })
  m.add(box(0.46, 0.06, 0.38, 0.13, 1.25, 0.27, 0.02), body, { id: 6 })
  for (const x of [-0.06, 0.34]) for (const z of [0.105, 0.435]) m.add(box(0.03, 0.42, 0.03, x, 1.02, z), body, { id: 6 })
  m.add(cyl(0.04, 0.04, 0.34, -0.48, 1.12, -0.28, 10), DARK, { id: 7, mat: 'metal' })
  }
  if (!has('arm')) return
  m.add(prism([[0.22, 0.64], [0.46, 0.56], [1.12, 1.36], [1.76, 1.24], [1.8, 1.38], [1.08, 1.6], [0.9, 1.52]], 0.19, 0.035).translate(0, 0, -0.07), body, { id: 10 })
  m.add(prism([[1.66, 1.38], [1.84, 1.3], [2.04, 0.5], [1.92, 0.44]], 0.13, 0.025).translate(0, 0, -0.07), body, { id: 12 })
  m.add(prism([[1.82, 0.56], [2.12, 0.58], [2.44, 0.24], [2.42, 0.06], [2.3, 0.14], [2.04, 0.14], [1.86, 0.3]], 0.46, 0.02).translate(0, 0, -0.07), '#565b63', { id: 14, mat: 'metal' })
  for (let i = 0; i < 4; i++) m.add(new THREE.ConeGeometry(0.03, 0.14, 6).rotateZ(-2.4).translate(2.47, 0.04, -0.24 + i * 0.115), '#c9ced4', { id: 8, mat: 'metal' })
  const ram = (a, b) => {
    const mid = a.clone().lerp(b, 0.55)
    m.add(rod(a, mid, 0.042), DARK, { id: 7, mat: 'metal' })
    m.add(rod(mid, b, 0.022), '#dfe3e8', { id: 8, mat: 'metal' })
  }
  ram(V(0.44, 0.68, 0.07), V(1.06, 1.24, 0.07))
  ram(V(1.14, 1.58, -0.07), V(1.74, 1.46, -0.07))
  ram(V(1.8, 1.2, 0.04), V(2.1, 0.58, 0.04))
}

export function logTruck(m, seed = 5) {
  const r = rng(seed), body = '#2f6f48'
  m.add(box(1.55, 0.1, 0.4, -0.12, 0.34, 0), DARK, { id: 7 })
  for (const s of [-1, 1]) for (const x of [0.5, -0.38, -0.78]) wheel(m, x, 0.2, s * 0.31, 0.2, 0.17, '#d7dade')
  m.add(box(0.44, 0.46, 0.58, 0.58, 0.64, 0, 0.09), body, { id: 5 })
  m.add(box(0.02, 0.2, 0.46, 0.805, 0.72, 0), GLASS, { id: 9, mat: 'glass' })
  for (const s of [-1, 1]) m.add(box(0.26, 0.19, 0.02, 0.58, 0.72, s * 0.292), GLASS, { id: 9, mat: 'glass' })
  m.add(box(0.48, 0.05, 0.6, 0.57, 0.89, 0, 0.02), '#e9ece8', { id: 6 })
  for (const x of [0.22, -0.3, -0.94]) for (const s of [-1, 1]) m.add(box(0.05, 0.46, 0.05, x, 0.62, s * 0.3), STEEL, { id: 8, mat: 'metal' })
  const rows = [[-0.2, -0.066, 0.067, 0.2], [-0.133, 0, 0.133], [-0.067, 0.067]]
  rows.forEach((zs, row) => {
    for (const z of zs) {
      const rad = 0.064 + r() * 0.012, x = -0.36 + (r() - 0.5) * 0.08, y = 0.47 + row * 0.116
      logOne(m, x, y, z, rad, 1.24)
    }
  })
  m.add(rod(V(0.28, 0.4, 0), V(0.28, 1.12, 0), 0.045), '#e0a21c', { id: 10 })
  m.add(rod(V(0.28, 1.12, 0), V(-0.3, 1.32, 0.12), 0.036), '#e0a21c', { id: 10 })
  m.add(rod(V(-0.3, 1.32, 0.12), V(-0.66, 0.99, 0.2), 0.028), '#e0a21c', { id: 12 })
  for (const s of [-1, 1]) m.add(tube([V(-0.66, 0.99, 0.2), V(-0.66 + s * 0.11, 0.9, 0.2), V(-0.66 + s * 0.05, 0.8, 0.2)], 0.014, 10, 6), DARK, { id: 7, mat: 'metal' })
}

/** Бревно вдоль оси x: кора и светлые спилы с годовыми кольцами. */
export function logOne(m, x, y, z, r, len, { id = 15 } = {}) {
  m.add(logGeo(r, len, x, y, z), '#6e4a2c', { id, vary: 0.3 })
  for (const s of [-1, 1]) {
    const face = (rad, color, off) => m.add(new THREE.CircleGeometry(rad, 14).rotateY((s * Math.PI) / 2).translate(x + s * (len / 2 + off), y, z), color, { id: 16, vary: 0 })
    face(r, '#d9ac6c', 0)
    face(r * 0.62, '#c2904f', 0.002)
    face(r * 0.42, '#d9ac6c', 0.004)
    face(r * 0.14, '#9a6c38', 0.006)
  }
}

export function house(m, { w = 1.2, h = 0.66, d = 0.9, wall = '#eadfc8', roof = '#a63f2c', chimney = true, rise = 0.46, lit = true } = {}) {
  m.add(box(w, h, d, 0, h / 2, 0), wall, { id: 40, vary: 0.04 })
  m.add(prism([[-d / 2, 0], [d / 2, 0], [0, rise]], w, 0).rotateY(Math.PI / 2).translate(0, h, 0), wall, { id: 40, vary: 0.04 })
  const a = Math.atan2(rise, d / 2), len = Math.hypot(rise, d / 2) + 0.13
  for (const s of [-1, 1]) {
    m.add(box(w + 0.16, 0.055, len).rotateX(s * a).translate(0, h + rise / 2 - Math.sin(a) * 0.03 + 0.045, s * (d / 4 + Math.cos(a) * 0.045)), roof, { id: 41 + (s > 0 ? 1 : 0) })
    for (let i = 1; i < 5; i++) {
      const t = i / 5
      m.add(box(w + 0.17, 0.018, 0.022, 0, h + rise * (1 - t) + 0.085, s * (d / 2) * t), '#7d2f22', { id: 41 })
    }
  }
  m.add(box(w + 0.18, 0.05, 0.07, 0, h + rise + 0.085, 0, 0.02), '#6e2a1f', { id: 43 })
  const win = (x, z, rot) => {
    m.add(box(0.2, 0.22, 0.025).rotateY(rot).translate(x, h * 0.58, z), '#f6f1e4', { id: 44 })
    m.add(box(0.15, 0.17, 0.035).rotateY(rot).translate(x, h * 0.58, z), lit ? '#ffc56e' : GLASS, { id: 45, mat: lit ? 'emit' : 'glass' })
    m.add(box(0.018, 0.18, 0.045).rotateY(rot).translate(x, h * 0.58, z), '#f6f1e4', { id: 44 })
  }
  for (const x of [-w * 0.3, w * 0.3]) win(x, d / 2, 0)
  win(w / 2, 0, Math.PI / 2)
  m.add(box(0.2, 0.36, 0.03, 0, 0.18, d / 2 + 0.005), '#6d4224', { id: 46 })
  m.add(box(0.34, 0.05, 0.16, 0, 0.025, d / 2 + 0.09), '#b9b1a3', { id: 47 })
  if (chimney) {
    m.add(box(0.14, 0.36, 0.14, -w * 0.28, h + rise * 0.85, -d * 0.12), '#a5593f', { id: 48 })
    m.add(box(0.18, 0.04, 0.18, -w * 0.28, h + rise * 0.85 + 0.2, -d * 0.12), '#5b5550', { id: 48 })
  }
}

export function tractor(m, body = '#b9322a') {
  for (const s of [-1, 1]) {
    wheel(m, -0.26, 0.28, s * 0.32, 0.28, 0.17, '#e7b21d')
    wheel(m, 0.42, 0.16, s * 0.25, 0.16, 0.11, '#e7b21d')
  }
  m.add(box(0.8, 0.12, 0.26, 0.05, 0.27, 0), DARK, { id: 7 })
  m.add(box(0.48, 0.24, 0.3, 0.3, 0.45, 0, 0.07), body, { id: 5 })
  m.add(box(0.36, 0.34, 0.38, -0.16, 0.72, 0, 0.03), GLASS, { id: 9, mat: 'glass' })
  for (const x of [-0.33, 0.01]) for (const z of [-0.18, 0.18]) m.add(box(0.032, 0.38, 0.032, x, 0.72, z), body, { id: 6 })
  m.add(box(0.46, 0.055, 0.46, -0.16, 0.93, 0, 0.02), body, { id: 6 })
  for (const s of [-1, 1]) m.add(box(0.34, 0.05, 0.19, -0.26, 0.59, s * 0.31, 0.02), body, { id: 6 })
  m.add(cyl(0.025, 0.025, 0.36, 0.34, 0.72, 0.09, 8), DARK, { id: 7, mat: 'metal' })
}

/** auger — с какой стороны труба выгрузки (+1 / −1); reel: false — мотовило отдаётся отдельно, чтобы крутиться. */
export function combine(m, { auger = 1, reel = true } = {}) {
  const body = '#2e7d33', yellow = '#ecb21c'
  for (const s of [-1, 1]) {
    wheel(m, 0.42, 0.37, s * 0.5, 0.37, 0.22, yellow)
    wheel(m, -0.62, 0.23, s * 0.43, 0.23, 0.15, yellow)
  }
  m.add(box(1.3, 0.14, 0.62, -0.12, 0.44, 0), DARK, { id: 7 })
  m.add(prism([[-0.9, 0.5], [0.28, 0.5], [0.34, 1.04], [-0.62, 1.08], [-0.9, 0.86]], 0.74, 0.07), body, { id: 5 })
  m.add(box(0.56, 0.18, 0.62, -0.2, 1.14, 0, 0.04), body, { id: 6 })
  m.add(box(0.48, 0.02, 0.54, -0.2, 1.235, 0), '#caa13c', { id: 17 })
  for (const s of [-1, 1]) {
    m.add(box(1.0, 0.07, 0.015, -0.28, 0.78, s * 0.377), yellow, { id: 10 })
    for (let i = 0; i < 6; i++) m.add(box(0.025, 0.16, 0.015, -0.78 + i * 0.07, 0.62, s * 0.377), DARK, { id: 7 })
  }
  m.add(box(0.44, 0.46, 0.56, 0.55, 1.0, 0, 0.05), GLASS, { id: 9, mat: 'glass' })
  for (const z of [-0.28, 0.28]) for (const x of [0.34, 0.765]) m.add(box(0.032, 0.48, 0.032, x, 1.0, z), body, { id: 6 })
  m.add(box(0.56, 0.08, 0.68, 0.54, 1.27, 0, 0.035), '#eef0ea', { id: 18 })
  m.add(cyl(0.035, 0.035, 0.06, 0.54, 1.35, 0.2, 10), '#ffb12e', { id: 11, mat: 'emit' })
  m.add(prism([[0.5, 0.5], [1.06, 0.12], [1.12, 0.3], [0.56, 0.72]], 0.4, 0.03), body, { id: 6 })
  m.add(prism([[0.96, 0.05], [1.46, 0.05], [1.5, 0.13], [1.06, 0.14], [1.02, 0.36], [0.96, 0.36]], 1.72, 0.012), yellow, { id: 10 })
  for (const s of [-1, 1]) m.add(prism([[0.95, 0.04], [1.5, 0.04], [1.56, 0.1], [1.24, 0.44], [0.95, 0.4]], 0.055, 0.015).translate(0, 0, s * 0.87), yellow, { id: 12 })
  if (reel) combineReel(m, 1.3, 0.34)
  m.add(tube([V(-0.5, 1.02, 0.34 * auger), V(-0.56, 1.32, 0.46 * auger), V(-0.82, 1.4, 0.84 * auger), V(-1.0, 1.36, 1.06 * auger)], 0.065, 24, 10), body, { id: 12 })
  m.add(cyl(0.04, 0.04, 0.3, -0.72, 1.2, -0.24, 10), DARK, { id: 7, mat: 'metal' })
}

export function combineReel(m, ox = 0, oy = 0) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    const y = oy + Math.sin(a) * 0.18, x = ox + Math.cos(a) * 0.18
    m.add(wheelGeo(0.016, 1.66, x, y, 0, 6), '#c9432f', { id: 19 })
    for (const z of [-0.72, -0.24, 0.24, 0.72]) m.add(rod(V(ox, oy, z), V(x, y, z), 0.01, 5), STEEL, { id: 8, mat: 'metal' })
  }
  m.add(wheelGeo(0.028, 1.7, ox, oy, 0, 8), STEEL, { id: 8, mat: 'metal' })
}

export function pylon(m, h = 2.5) {
  const leg = (sx, sz) => [V(sx * 0.34, 0, sz * 0.34), V(sx * 0.09, h, sz * 0.09)]
  const P = (sx, sz, t) => leg(sx, sz)[0].clone().lerp(leg(sx, sz)[1], t)
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (const [sx, sz] of c) m.add(rod(...leg(sx, sz), 0.022, 5), STEEL, { id: 50, mat: 'metal' })
  const lv = [0, 0.22, 0.42, 0.6, 0.76, 0.9, 1]
  for (let i = 1; i < lv.length; i++) {
    for (let k = 0; k < 4; k++) {
      const a = c[k], b = c[(k + 1) % 4]
      m.add(rod(P(...a, lv[i]), P(...b, lv[i]), 0.011, 4), STEEL, { id: 50, mat: 'metal' })
      m.add(rod(P(...a, lv[i - 1]), P(...b, lv[i]), 0.009, 4), STEEL, { id: 50, mat: 'metal' })
    }
  }
  for (const y of [h * 0.86, h * 1.0]) {
    m.add(rod(V(0, y, -0.52), V(0, y, 0.52), 0.017, 5), STEEL, { id: 50, mat: 'metal' })
    for (const z of [-0.5, 0.5]) m.add(cyl(0.022, 0.022, 0.12, 0, y - 0.08, z, 6), '#4e7c86', { id: 51 })
  }
}

export function post(m, x, y, z, h = 0.22, c = '#8a6238') {
  m.add(box(0.045, h, 0.045, x, y + h / 2, z), c, { id: 52 })
}

export function fence(m, pts, ground, step = 0.34) {
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i]
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / step))
    for (let k = 0; k <= n; k++) {
      const x = ax + ((bx - ax) * k) / n, z = az + ((bz - az) * k) / n
      post(m, x, ground(x, z), z)
      if (k === n) continue
      const x2 = ax + ((bx - ax) * (k + 1)) / n, z2 = az + ((bz - az) * (k + 1)) / n
      for (const up of [0.09, 0.17]) m.add(rod(V(x, ground(x, z) + up, z), V(x2, ground(x2, z2) + up, z2), 0.012, 4), '#a47a4a', { id: 52 })
    }
  }
}
