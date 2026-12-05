// Две судьбы обложки: неразумное хозяйство (канал 1) и разумное (канал 2). При нулях остров прежний.
import * as THREE from 'three'
import { noise, col, mix, lerp, rng, V, spruce, stone, box, cyl, rod } from './geo.js'
import { TAU, disc, pool, scatterIn, taper } from './shapes.js'
import { turbineTower as tower, turbineRotor as rotor, ball } from './props.js'

export function fates(m, ctx, w) {
  const { R, ground, pitR, OUT, FLOOR, damZ, MID, UP, DOWN, RIVER, toPath, inner, clearOf } = w
  const r = rng(307)
  const when = (x, z) => noise(x * 0.9, z * 0.9) * 0.75

  // ── неразумно: земля жухнет, вода мутнеет, растут свалки, дым и пыль ──
  const outside = (x, z) => pitR(x, z) > OUT + 0.05
  m.paint(1, '#9c8452', (x, y, z, id) => (id === 1 && y > -0.35 && y < 2.4 && outside(x, z) ? when(x, z) : -1), { vary: 0.24 })
  m.paint(1, '#8b7c58', (x, y, z, id) => (id === 2 ? when(x, z) : -1), { mat: 'leaf', vary: 0.2 })
  m.paint(1, '#9a8450', (x, y, z, id) => (id === 2 ? when(x, z) : -1), { vary: 0.3 })
  m.paint(1, '#8f7a48', (x, y, z, id) => (id === 10 ? when(x, z) : -1), { mat: 'leaf' })
  const lake = (x, z) => z < damZ(x) - 0.08 && Math.abs(x - MID) < 3.05 && z > -6.1
  const river = (x, z) => z >= damZ(x) + 0.45 && toPath(x, z, RIVER) < 1.0
  for (const [level, where] of [[UP + 0.012, lake], [DOWN + 0.012, river]]) {
    m.morph(1, 'arrive', { at: [0, -0.9, 0] }, () => pool(m, R, ground, level, where, { rings: 80, spokes: 220, mat: 'murk' }))
  }
  for (const [x, z, s] of [[2.6, -2.5, 0.55], [8.7, -3.7, 0.5], [1.5, 3.6, 0.42], [-1.7, 1.6, 0.36], [9.2, 0.9, 0.34]]) {
    const y = ground(x, z)
    m.morph(1, 'grow', { at: [x, y, z], phase: 0.2 + r() * 0.6 }, () => {
      for (let i = 0; i < s * 90; i++) {
        const a = r() * TAU, d = Math.sqrt(r()) * s
        m.add(stone(0.05 + r() * 0.1, i + x * 9, 0).translate(x + Math.cos(a) * d, y + 0.06 + (s - d) * 0.55 * r(), z + Math.sin(a) * d), ['#8d8f94', '#c8bfa6', '#7a5a42', '#3f6f8a', '#b5503c'][Math.floor(r() * 5)], { id: 13, vary: 0.3 })
      }
    })
  }
  const clouds = [[8.55, 2.9, -2.85, 1.6], [9.0, 2.5, -1.75, 1.35], [6.0, 3.4, -4.8, 1.9], [4.9, 0.9, 4.3, 1.7], [3.3, 1.0, 7.0, 1.1], [-5.5, 1.2, 4.9, 1.4], [-2.4, 0.9, 6.0, 1.0]]
  clouds.forEach(([x, y, z, k], n) => {
    ctx.mover((s) => {
      const q = rng(330 + n), dark = n < 3
      for (let i = 0; i < 17; i++) s.add(ball(0.18 + q() * 0.34, (q() - 0.5) * 1.8, (q() - 0.5) * 0.5 + (i % 4) * 0.13, (q() - 0.5) * 1.2, 1.2, 0.8, 1.1, 2), dark ? (q() > 0.5 ? '#6e6a68' : '#8d8680') : q() > 0.5 ? '#c3a676' : '#a98c62', { id: 73, mat: 'dust' })
    }, (g, t, ch) => {
      const u = (t * 0.085 + n * 0.157) % 1
      g.position.set(x + u * (n < 3 ? 1.3 : -1.6), y + u * (n < 3 ? 2.1 : 1.0), z)
      g.rotation.y = t * 0.08 + n
      g.visible = ch[1] > 0.05
      g.scale.setScalar(Math.max(0.001, ch[1] * k * (0.5 + u * 0.8) * Math.min(1, u * 6) * Math.min(1, (1 - u) * 4)))
    }, { ao: false })
  })

  // ── разумно: саженцы, солнечные панели, новые ветряки, озеро на месте карьера ──
  const meadow = (x, z) => clearOf(x, z) && ground(x, z) < 1.3 && ground(x, z) > -0.1
  for (const [x, z] of scatterIn(r, R, 150, 0.46, meadow, 0.35, 20000)) {
    const y = ground(x, z)
    m.morph(2, 'grow', { at: [x, y, z], phase: 0.15 + r() * 0.8 }, () => spruce(m, x, y - 0.03, z, 0.32 + r() * 0.3, r, { young: true }))
  }
  const level = -0.72
  m.morph(2, 'arrive', { at: [0, level - FLOOR - 0.3 < 0 ? -1.3 : -(level - FLOOR + 0.28), 0] }, () => disc(m, R, () => level, () => col('#0e4450'), {
    rings: 120, spokes: 320, id: 3, mat: 'water',
    skip: (a, b, c) => pitR((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3) > OUT - 0.22 || Math.min(ground(...a), ground(...b), ground(...c)) > level,
  }))
  m.paint(2, '#789b38', (x, y, z, id) => (id === 1 && pitR(x, z) < OUT + 0.05 && y > level - 0.05 && y < 0.15 ? 0.1 + noise(x * 1.6, z * 1.6) * 0.75 : -1), { vary: 0.4 })
  for (let i = 0; i < 90; i++) {
    const a = r() * TAU, rr = OUT - 0.18 - Math.floor(r() * 2) * 0.55 - r() * 0.16
    const x = 4.95 + Math.cos(a) * rr / 0.95, z = 4.35 + Math.sin(a) * rr / 1.06, y = ground(x, z)
    if (y < level + 0.05 || inner(x, z) < 0.3) continue
    m.morph(2, 'grow', { at: [x, y, z], phase: 0.3 + r() * 0.65 }, () => spruce(m, x, y - 0.03, z, 0.26 + r() * 0.24, r, { young: true }))
  }
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 5; i++) {
      const x = 8.35 + (row % 2) * 0.1 - row * 0.05 + i * 0.001, z = -1.15 + row * 0.62
      const px = x + i * 0.3 - 0.9, y = ground(px, z)
      if (inner(px, z) < 0.35) continue
      m.morph(2, 'grow', { at: [px, y, z], phase: 0.1 + (row * 5 + i) / 26 }, () => {
        m.add(box(0.26, 0.022, 0.38).rotateX(0.55).translate(px, y + 0.22, z), '#1f3f73', { id: 74, mat: 'glass' })
        m.add(cyl(0.016, 0.016, 0.2, px, y + 0.1, z, 6), '#c9ced4', { id: 8, mat: 'metal' })
      })
    }
  }
  ;[[1.6, -6.0, 2.3], [7.6, 2.9, 2.2], [-3.0, 1.9, 2.0]].forEach(([x, z, h], n) => {
    const y = ground(x, z) - 0.05
    m.morph(2, 'grow', { at: [x, y, z], phase: n * 0.18 }, () => m.at(x, y, z, { ry: -Math.PI / 2 }, () => tower(m, h)))
    ctx.mover((s) => rotor(s, h * 0.46), (g, t, ch) => {
      g.position.set(x, y + h + 0.03, z + 0.24)
      g.rotation.set(0, 0, -t * 1.1 - n * 2)
      g.visible = ch[2] > 0.7
      g.scale.setScalar(Math.max(0.001, (ch[2] - 0.7) / 0.3))
    }, { ao: false })
  })
}
