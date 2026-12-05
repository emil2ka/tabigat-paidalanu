// Қала мен зауыт на своём острове. Канал 1 — вред: чёрный дым, грязная река, свалка.
// Канал 2 — разумно: фильтры на трубах, очистные, панели и новые деревья.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, spruce, broadleaf, bush, stone, box, cyl, rod, toPath } from './geo.js'
import { TAU, disc, pool, surface, rimOf, scatterIn, fringe, band, taper } from './shapes.js'
import { block, chimney, ball } from './props.js'

const RIVER = [[-6, 2.3], [-3.2, 2.9], [-0.4, 2.5], [2.4, 3.1], [6, 2.4]]
export const STACKS = [[2.2, -2.0, 3.5], [3.35, -1.65, 2.9]]

export function city(m, ctx) {
  const r = rng(701)
  const rim = rimOf(5.0, 0.4, 23)
  const channel = (x, z) => toPath(x, z, RIVER)
  const top = (x, z) => lerp((fbm(x * 0.8, z * 0.8) - 0.5) * 0.1, -0.5, smooth(0.78, 0.42, channel(x, z)))
  const paved = (x, z) => z > -3.6 && z < 1.35 && Math.abs(x) < 4.2
  const road = (x, z) => Math.abs(z - 0.72) < 0.34 || Math.abs(x + 0.15) < 0.27 && z < 0.7 && z > -4.6
  disc(m, rim, top, (x, z, y) => {
    let c = mix(col('#5a822f'), col('#9aac46'), fbm(x * 1.5, z * 1.5) * 1.7 - 0.4)
    if (paved(x, z)) c = mix(col('#a7a49b'), col('#c6c2b6'), noise(x * 5, z * 5))
    if (road(x, z)) {
      c = col('#4c5058')
      if ((Math.abs(z - 0.72) < 0.03 && Math.sin(x * 9) > 0) || (Math.abs(x + 0.15) < 0.025 && Math.sin(z * 9) > 0)) c = col('#f3ecd6')
    }
    if (channel(x, z) < 0.86) c = mix(col('#c8b385'), c, smooth(0.72, 0.86, channel(x, z)))
    if (y < -0.3) c = col('#5f6350')
    return c
  }, { rings: 90, spokes: 300, flat: true })
  surface(m, 190, 28, (u, v) => {
    const a = u * TAU, k = Math.max(0.004, (1 - v) ** 0.68 * (1 + (noise(Math.cos(a) * 4 + v * 8, Math.sin(a) * 4 - v * 6) - 0.5) * 0.5 * Math.min(1, v * 5)))
    const d = rim(a) * k
    return V(Math.cos(a) * d, top(Math.cos(a) * rim(a), Math.sin(a) * rim(a)) * (1 - smooth(0, 0.2, v)) - v * 4.1, Math.sin(a) * d)
  }, (p) => {
    const y = p.y
    const tone = y > -0.45 ? ['#47301f', '#6f4a2c'] : y > -1.4 ? ['#b97c3c', '#e6b365'] : y > -2.5 ? ['#96482f', '#c46e44'] : ['#6a5f66', '#938389']
    return band(tone[0], tone[1], Math.atan2(p.z, p.x) * 6, y * 2).multiplyScalar(0.85 + noise(p.x * 3 + p.z, y * 4) * 0.34)
  }, { id: 21, mat: 'rock', out: (p) => V(p.x, -0.8, p.z) })
  fringe(m, rim, top, r, (x, z) => !paved(x, z) && channel(x, z) > 0.8, 240)
  pool(m, rim, top, -0.2, (x, z) => channel(x, z) < 0.9, { rings: 100, spokes: 300 })
  const on = (x, z, o, fn) => m.at(x, top(x, z) - 0.02, z, o, fn)

  // жилые дома
  const HOMES = [[-3.15, -0.45, 0.95, 1.25, 0.8, '#e9dcc0'], [-1.9, -0.55, 0.85, 1.85, 0.8, '#c9573f'], [-1.15, -2.0, 0.8, 2.5, 0.8, '#8fb0c4'], [-2.5, -2.05, 0.9, 1.6, 0.85, '#e7e4dc'], [-1.75, -3.35, 1.1, 1.15, 0.75, '#d9a441'], [-3.35, -1.65, 0.6, 0.95, 0.7, '#a9bd8f'], [0.8, -3.5, 0.85, 1.35, 0.75, '#d8b9a0']]
  HOMES.forEach(([x, z, w, h, d, wall], i) => on(x, z, {}, () => block(m, w, h, d, wall, { seed: 71 + i, lit: 0.4 })))
  // зауыт: цех с пилообразной крышей и две трубы
  on(2.1, -0.65, {}, () => {
    m.add(box(2.35, 0.9, 1.25, 0, 0.45, 0, 0.03), '#c7bfb0', { id: 40 })
    for (let i = 0; i < 4; i++) {
      const g = new THREE.CylinderGeometry(0.36, 0.36, 1.25, 3).rotateX(Math.PI / 2).rotateZ(Math.PI / 2 + 0.25).scale(0.95, 0.72, 1).translate(-0.86 + i * 0.57, 1.02, 0)
      m.add(g, '#5d6a75', { id: 41 })
    }
    for (let i = 0; i < 6; i++) m.add(box(0.24, 0.26, 0.03, -0.9 + i * 0.36, 0.5, 0.63), '#ffd083', { id: 42, mat: 'emit' })
  })
  for (const [x, z, h] of STACKS) on(x, z, {}, () => chimney(m, h, 0.24))
  for (const [x, z, s] of [[3.55, -0.2, 1], [4.0, -0.95, 0.75]]) on(x, z, { s }, () => {
    m.add(cyl(0.34, 0.34, 0.75, 0, 0.37, 0, 20), '#d9dee2', { id: 43, mat: 'metal' })
    m.add(ball(0.34, 0, 0.75, 0, 1, 0.45, 1), '#c0463a', { id: 44 })
  })
  // машины
  for (const [x, z, ry, c] of [[-2.6, 0.86, Math.PI / 2, '#e0a01c'], [1.2, 0.58, -Math.PI / 2, '#2b8fc0'], [-0.28, -1.4, 0, '#d8483a'], [3.5, 0.86, Math.PI / 2, '#f4f1e6']]) {
    on(x, z, { ry }, () => {
      m.add(box(0.22, 0.14, 0.44, 0, 0.12, 0, 0.04), c, { id: 45 })
      m.add(box(0.2, 0.11, 0.22, 0, 0.23, -0.03, 0.04), '#2c3a48', { id: 46, mat: 'glass' })
      for (const s of [-1, 1]) for (const k of [-0.14, 0.14]) m.add(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12).rotateZ(Math.PI / 2).translate(s * 0.11, 0.055, k), '#1d1b1f', { id: 47 })
    })
  }
  // мост и водосток
  m.add(box(0.62, 0.1, 2.0, -0.4, 0.02, 2.55, 0.03), '#9d9a92', { id: 48 })
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) m.add(box(0.04, 0.2, 0.04, -0.4 + s * 0.29, 0.16, 1.7 + k * 0.34), '#c0463a', { id: 49 })
  taper(m, [V(2.7, 0.12, 0.1), V(2.75, 0.14, 1.2), V(2.8, 0.06, 1.95), V(2.82, -0.1, 2.28)], 0.13, 0.13, '#6d6670', { id: 50, mat: 'metal', n: 20, sides: 10, vary: 0.05 })
  const free = (x, z) => !paved(x, z) && channel(x, z) > 0.95
  for (const [x, z] of scatterIn(r, rim, 46, 0.5, free, 0.35, 20000)) {
    if (r() > 0.45) spruce(m, x, top(x, z) - 0.04, z, 0.55 + r() * 0.5, r, { tone: r() })
    else broadleaf(m, x, top(x, z) - 0.03, z, 0.17 + r() * 0.1, r, ['#6f9c36', '#98b53c', '#b9ac3c'])
  }
  for (const [x, z] of [[-3.6, 0.35], [-2.1, 1.28], [0.7, -0.25], [0.55, -2.1], [1.4, 1.35]]) on(x, z, {}, () => broadleaf(m, 0, 0, 0, 0.15, r, ['#7fa83a', '#9cb93f']))

  // ── вред ──
  const when = (x, z) => noise(x * 1.1, z * 1.1) * 0.75
  m.paint(1, '#96804e', (x, y, z, id) => (id === 1 && y > -0.25 && !paved(x, z) ? when(x, z) : -1), { vary: 0.24 })
  m.paint(1, '#8b7a4c', (x, y, z, id) => (id === 2 ? when(x, z) : -1), { mat: 'leaf', vary: 0.22 })
  m.paint(1, '#94804c', (x, y, z, id) => (id === 2 ? when(x, z) : -1), { vary: 0.3 })
  m.paint(1, '#8d8478', (x, y, z, id) => (id === 75 ? when(x, z) * 0.9 : -1), { vary: 0.2 })
  m.morph(1, 'arrive', { at: [0, -0.55, 0] }, () => pool(m, rim, top, -0.18, (x, z) => channel(x, z) < 0.92 && x < 4.9, { rings: 100, spokes: 300, mat: 'murk' }))
  for (const [x, z, s] of [[3.2, 1.45, 0.45], [-3.7, 1.35, 0.4], [4.2, 3.6, 0.35]]) {
    const y = top(x, z)
    m.morph(1, 'grow', { at: [x, y, z], phase: 0.3 + r() * 0.5 }, () => {
      for (let i = 0; i < s * 100; i++) {
        const a = r() * TAU, d = Math.sqrt(r()) * s
        m.add(stone(0.05 + r() * 0.08, i + x * 9, 0).translate(x + Math.cos(a) * d, y + 0.05 + (s - d) * 0.6 * r(), z + Math.sin(a) * d), ['#8d8f94', '#c8bfa6', '#7a5a42', '#3f6f8a', '#b5503c'][Math.floor(r() * 5)], { id: 13, vary: 0.3 })
      }
    })
  }
  // слив из трубы
  for (let n = 0; n < 9; n++) {
    ctx.mover((s) => s.add(ball(0.09, 0, 0, 0, 1, 1.3, 1, 1), '#4a3822', { id: 51 }), (g, t, ch) => {
      const u = (t * 1.1 + n / 9) % 1
      g.position.set(2.82 + Math.sin(n * 5) * 0.04, -0.1 - u * u * 0.18, 2.3 + u * 0.42)
      g.visible = ch[1] > 0.1
      g.scale.setScalar(Math.max(0.001, ch[1] * (1 - u * 0.4)))
    }, { ao: false })
  }
  // дым: обычный белёсый, при вреде чёрный и густой, с фильтрами — почти исчезает
  STACKS.forEach(([x, z, h], k) => {
    for (const dirty of [false, true]) {
      for (let n = 0; n < (dirty ? 7 : 4); n++) {
        ctx.mover((s) => {
          const q = rng(720 + n + k * 11 + (dirty ? 50 : 0))
          for (let i = 0; i < 8; i++) s.add(ball(0.12 + q() * 0.16, (q() - 0.5) * 0.45, (q() - 0.5) * 0.25, (q() - 0.5) * 0.35, 1.1, 0.85, 1, 2), dirty ? (q() > 0.5 ? '#59545a' : '#7a7276') : q() > 0.5 ? '#f4f2ee' : '#dcd9d4', { id: 52, mat: dirty ? 'dust' : 'mist' })
        }, (g, t, ch) => {
          const u = (t * (dirty ? 0.16 : 0.2) + n / (dirty ? 7 : 4) + k * 0.3) % 1
          const power = dirty ? ch[1] * 1.5 : (1 - ch[1]) * (1 - ch[2] * 0.7)
          g.position.set(x + u * (dirty ? 2.1 : 0.8), top(x, z) + h + 0.2 + u * (dirty ? 2.6 : 1.5), z - u * 0.4)
          g.rotation.y = n + t * 0.1
          g.visible = power > 0.04
          g.scale.setScalar(Math.max(0.001, power * (0.35 + u * 0.9) * Math.min(1, u * 7) * Math.min(1, (1 - u) * 3.5)))
        }, { ao: false })
      }
    }
  })

  // ── разумно ──
  STACKS.forEach(([x, z, h], k) => {
    const y = top(x, z) + h
    m.morph(2, 'grow', { at: [x, y, z], phase: k * 0.15 }, () => {
      m.add(cyl(0.31, 0.31, 0.42, x, y + 0.12, z, 20), '#3f8a46', { id: 53 })
      m.add(new THREE.TorusGeometry(0.32, 0.035, 6, 24).rotateX(Math.PI / 2).translate(x, y + 0.34, z), '#e9f4e6', { id: 54, mat: 'lit' })
    })
  })
  const tank = (x, z, phase) => {
    const y = top(x, z)
    m.morph(2, 'grow', { at: [x, y, z], phase }, () => {
      m.add(cyl(0.46, 0.48, 0.26, x, y + 0.12, z, 28), '#cfd6da', { id: 55 })
      m.add(cyl(0.39, 0.39, 0.03, x, y + 0.26, z, 28), '#2f9ec8', { id: 3, mat: 'water' })
      m.add(box(0.88, 0.04, 0.07, x, y + 0.32, z), '#c0463a', { id: 56 })
    })
  }
  tank(3.55, 1.38, 0.35)
  tank(4.3, 0.55, 0.45)
  HOMES.forEach(([x, z, w, h, d], i) => {
    const y = top(x, z) + h + 0.09
    m.morph(2, 'grow', { at: [x, y, z], phase: 0.2 + i * 0.07 }, () => m.add(box(w * 0.86, 0.025, d * 0.7).rotateX(0.35).translate(x, y + 0.14, z), '#1f3f73', { id: 57, mat: 'glass' }))
  })
  for (const [x, z] of scatterIn(r, rim, 60, 0.34, (x, z) => channel(x, z) > 0.95 && (!paved(x, z)), 0.2, 20000)) {
    const y = top(x, z)
    m.morph(2, 'grow', { at: [x, y, z], phase: 0.3 + r() * 0.65 }, () => spruce(m, x, y - 0.03, z, 0.3 + r() * 0.25, r, { young: true }))
  }
  return { foot: [5.5, 5.5, 0], float: 0.15, low: -4.4, high: 6.6 }
}
