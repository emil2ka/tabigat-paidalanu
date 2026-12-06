// Орман шаруашылығы: исполинский пень. На спиле — лесной холм, делянка, топор и олени.
import * as THREE from 'three'
import { col, mix, smooth, lerp, clamp, noise, fbm, rng, V, spruce, broadleaf, bush, tuft, stone, box, cyl, rod } from './geo.js'
import { TAU, rimOf, disc, surface, taper, scatterIn, fringe } from './shapes.js'
import { logTruck, logOne, house } from './machines.js'
import { deer, axe, ball } from './props.js'
import { forestry } from './woods.js'

const R = rimOf(5.0, 0.62, 4)
const H = 3.9
export const RING_CENTER = [1.35, 0.9]

const wood = (x, z) => (noise(x * 2.2, z * 2.2) - 0.5) * 0.025
// мох с холмом занимает заднюю левую часть спила
const edge = (x, z) => -(x * 0.62 + z * 0.82) - 0.5 + (noise(x * 1.3 + 4, z * 1.3) - 0.5) * 1.5 + (noise(x * 3.7, z * 3.7) - 0.5) * 0.45
const inner = (x, z) => R(Math.atan2(z, x)) - Math.hypot(x, z)
const hill = (x, z) => {
  const bumps = 1.3 * Math.exp(-((x + 2.4) ** 2 + (z + 2.3) ** 2) / 4.4) + 0.6 * Math.exp(-((x - 0.7) ** 2 + (z + 3.6) ** 2) / 2.2) + fbm(x * 1.1, z * 1.1) * 0.32
  return wood(x, z) + 0.025 + smooth(0, 0.9, edge(x, z)) * (0.09 + bumps * smooth(-0.1, 1.35, inner(x, z)))
}

function bark(a, s) {
  const c = Math.cos(a), n = Math.sin(a)
  const groove = Math.abs(Math.sin(a * 16 + noise(c * 6 + 3, n * 6 + s * 2.4) * 5.5))
  const r = R(a) + 0.13 + groove ** 0.55 * 0.23 + s ** 3 * 0.85 + (noise(c * 11 + s * 3, n * 11 + s * 8) - 0.5) * 0.17
  return { groove, r }
}

// что вырубают (всё, кроме дальнего левого угла), что горит и в каком порядке
const felled = (x, z) => edge(x, z) < 1.7 || x > -0.1
const burns = (x, z) => Math.hypot(x - 1.0, z + 3.0) < 1.35
const turnOf = (x, z) => clamp(edge(x, z) / 3.0 + (noise(x * 2.3, z * 2.3) - 0.5) * 0.3, 0, 0.9)

/** Пенёк после рубки: кора и светлый спил с кольцом. */
function freshStump(m, x, y, z, s) {
  m.add(cyl(s, s * 1.35, 0.22, x, y + 0.1, z, 12), '#6e4a2c', { id: 15 })
  m.add(new THREE.CircleGeometry(s * 0.97, 16).rotateX(-Math.PI / 2).translate(x, y + 0.213, z), '#e8c186', { id: 16 })
  m.add(new THREE.RingGeometry(s * 0.45, s * 0.56, 16).rotateX(-Math.PI / 2).translate(x, y + 0.216, z), '#b07f46', { id: 16 })
}

/** Обгорелый ствол с голыми сучьями. */
function snag(m, x, y, z, h, r) {
  m.add(cyl(h * 0.014, h * 0.045, h * 0.82, x, y + h * 0.4, z, 6), '#221a16', { id: 4 })
  for (let i = 0; i < 5; i++) {
    const a = r() * TAU, yy = y + h * (0.25 + r() * 0.5)
    m.add(rod(V(x, yy, z), V(x + Math.cos(a) * h * 0.17, yy + h * 0.09, z + Math.sin(a) * h * 0.17), h * 0.009, 4), '#2b211c', { id: 4 })
  }
}

export function stump(m, ctx) {
  const r = rng(17)

  disc(m, R, wood, () => col('#ffffff'), { rings: 44, spokes: 240, id: 26, mat: 'rings', uv: (x, z) => [x, z] })

  const LIP = 0.065
  surface(m, 420, 46, (u, v) => {
    const a = u * TAU
    if (v < LIP) {
      const t = v / LIP, rr = lerp(R(a) - 0.012, bark(a, 0).r, t)
      return V(Math.cos(a) * rr, wood(Math.cos(a) * R(a), Math.sin(a) * R(a)) * (1 - t) + Math.sin(t * Math.PI) * 0.085, Math.sin(a) * rr)
    }
    const s = (v - LIP) / (1 - LIP), rr = bark(a, s).r
    return V(Math.cos(a) * rr, -s * H, Math.sin(a) * rr)
  }, (p, u, v) => {
    const a = u * TAU
    if (v < LIP) return mix(col('#e3bd80'), col('#5d3d27'), smooth(0.2, 0.62, v / LIP + (noise(p.x * 9, p.z * 9) - 0.5) * 0.25))
    const s = (v - LIP) / (1 - LIP)
    let c = mix(col('#301e12'), col('#8f6544'), smooth(0.12, 0.9, bark(a, s).groove))
    c.multiplyScalar(0.82 + noise(p.x * 7 + p.z * 7, p.y * 3.4) * 0.42)
    const moss = smooth(0.52, 0.72, fbm(p.x * 0.9 + p.z * 0.4, p.y * 1.25 + p.z * 0.8)) * smooth(-2.9, -0.4, p.y)
    return mix(c, mix(col('#4a6a20'), col('#8aa236'), noise(p.x * 9, p.y * 9)), moss * 0.92)
  }, { id: 25, mat: 'rock', out: (p) => (p.y > -0.14 ? V(p.x * 0.08, 1, p.z * 0.08) : V(p.x, 0.3, p.z)) })

  // корни: толстые расходятся в стороны, тонкие свисают под пнём
  const root = (x) => ({ id: 25, sides: 16, n: 34, ribs: 0.34, ...x })
  const turns = [0.28, 1.38, 2.05, 2.78, 3.62, 4.45, 5.25, 5.95]
  turns.forEach((a, i) => {
    const at = (d, y, twist = 0) => V(Math.cos(a + twist) * (R(a) + d), y, Math.sin(a + twist) * (R(a) + d))
    const bend = (r() - 0.5) * 0.2
    taper(m, [at(-0.62, -0.95), at(0.2, -2.35), at(0.82, -3.38, bend * 0.5), at(1.38, -3.93, bend), at(1.68, -4.48 - r() * 0.35, bend * 1.4)], 0.66 + r() * 0.14, 0.055, i % 2 ? '#80573a' : '#8f6443', root({ flatten: 0.9 }))
    const side = bend > 0 ? -1 : 1
    taper(m, [at(0.4, -2.85), at(0.64, -3.52, side * 0.17), at(0.82, -4.1, side * 0.25), at(0.72, -4.75 - r() * 0.3, side * 0.28)], 0.22, 0.025, '#7a5236', root({ sides: 9, n: 20, ribs: 0.22 }))
  })
  for (let i = 0; i < 17; i++) {
    const a = r() * TAU, d = r() * 3.6
    const x = Math.cos(a) * d, z = Math.sin(a) * d, l = 0.8 + r() * 1.5 * (1 - d / 5)
    taper(m, [V(x, -H + 0.15, z), V(x + (r() - 0.5) * 0.7, -H - l * 0.55, z + (r() - 0.5) * 0.7), V(x + (r() - 0.5) * 1.1, -H - l, z + (r() - 0.5) * 1.1)], 0.13 + r() * 0.19, 0.012, '#704b33', root({ sides: 9, n: 18, ribs: 0.24 }))
  }
  m.add(new THREE.CircleGeometry(5.35, 40).rotateX(Math.PI / 2).translate(0, -H + 0.12, 0), '#2c1c12', { id: 25 })

  // трутовики на коре
  const shelf = (a, y, s) => {
    const rr = bark(a, -y / H).r - 0.1
    m.at(Math.cos(a) * rr, y, Math.sin(a) * rr, { ry: -a }, () => {
      const half = (k) => new THREE.SphereGeometry(s * k, 30, 9, Math.PI / 2, Math.PI, 0, Math.PI / 2)
      m.add(half(1).scale(1, 0.34, 1.18), '#b8622a', { id: 67, vary: 0.2 })
      m.add(half(0.72).scale(1, 0.55, 1.18).translate(0, 0.012, 0), '#e0943f', { id: 68, vary: 0.2 })
      m.add(half(0.4).scale(1, 0.82, 1.18).translate(0, 0.022, 0), '#a4511f', { id: 67 })
      m.add(new THREE.TorusGeometry(s, 0.03, 6, 30, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI / 2).scale(1, 1, 1.18), '#f8e3b4', { id: 69 })
      m.add(new THREE.CircleGeometry(s * 0.99, 30, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2).scale(1, 1, 1.18).translate(0, -0.012, 0), '#f1e0ba', { id: 69 })
    })
  }
  for (const [a, y, s] of [[0.86, -0.82, 0.62], [1.06, -1.4, 0.8], [0.8, -2.02, 0.5], [1.22, -2.12, 0.42], [2.46, -1.15, 0.46], [2.62, -1.65, 0.34]]) shelf(a, y, s)

  // мох и бор
  disc(m, (a) => R(a) + 0.05, hill, (x, z, y, ny) => {
    let c = mix(col('#54742a'), col('#86a23a'), fbm(x * 1.5, z * 1.5) * 1.6 - 0.35)
    c = mix(c, col('#33501f'), smooth(0.5, 0.72, fbm(x * 0.9 + 9, z * 0.9)))
    return mix(c, col('#a3b64a'), 1 - smooth(0.02, 0.5, edge(x, z)))
  }, { rings: 84, spokes: 240, skip: (a, b, c) => edge((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3) < 0 })
  fringe(m, (a) => R(a) + 0.2, (x, z) => 0.1, r, (x, z) => edge(x * 0.96, z * 0.96) > 0.2, 330)

  const woods = (x, z) => edge(x, z) > 0.28
  const burning = []
  for (const [x, z] of scatterIn(r, R, 62, 0.56, woods, 0.22)) {
    const h = 0.95 + r() * 0.7 + smooth(0.3, 2.6, edge(x, z)) * 0.65
    const broad = r() < 0.1, y = hill(x, z) - (broad ? 0.05 : 0.07)
    const tree = () => (broad ? broadleaf(m, x, y, z, h * 0.4, r, ['#d29a2c', '#c9742a', '#8fa436']) : spruce(m, x, y, z, h, r, { tone: r() }))
    if (burns(x, z)) {
      const phase = clamp(Math.hypot(x - 1.0, z + 3.0) / 1.5, 0, 0.9)
      m.morph(4, 'vanish', { at: [x, y, z], phase }, tree)
      m.morph(4, 'grow', { at: [x, y, z], phase }, () => snag(m, x, y, z, h, r))
      burning.push([x, y, z, h])
    } else if (felled(x, z)) {
      const phase = turnOf(x, z)
      m.morph(2, 'fall', { at: [x, y, z], phase }, tree)
      m.morph(2, 'grow', { at: [x, y, z], phase: phase + 0.14 }, () => freshStump(m, x, y, z, 0.07 + h * 0.045))
    } else tree()
  }
  for (const [x, z] of scatterIn(r, R, 40, 0.36, (x, z) => edge(x, z) > 0.04, 0.15)) {
    const y = hill(x, z) - 0.03, size = 0.08 + r() * 0.1
    if (felled(x, z)) m.morph(2, 'vanish', { at: [x, y, z], phase: turnOf(x, z) }, () => bush(m, x, y, z, size, r))
    else bush(m, x, y, z, size, r)
  }
  for (const [x, z] of scatterIn(r, R, 220, 0.17, (x, z) => edge(x, z) > 0.06, 0.1)) tuft(m, x, hill(x, z), z, r)
  // гарь и голая земля на месте леса
  m.paint(4, '#2a201a', (x, y, z, id) => (id === 1 && y > 0.02 && burns(x, z) && edge(x, z) > 0 ? clamp(Math.hypot(x - 1.0, z + 3.0) / 1.5, 0, 0.9) : -1))
  m.paint(2, '#93663c', (x, y, z, id) => (id === 1 && y > 0.02 && edge(x, z) > -0.02 && felled(x, z) && !burns(x, z) && noise(x * 2.6, z * 2.6) < 0.82 ? turnOf(x, z) : -1))

  // мухоморы на опушке
  for (const [x, z] of scatterIn(r, R, 9, 0.5, (x, z) => edge(x, z) > 0.03 && edge(x, z) < 0.4 && z > -1.5, 0.35)) {
    const s = 0.08 + r() * 0.07, y = hill(x, z)
    m.morph(2, 'vanish', { at: [x, y, z], phase: 0.1 }, () => {
    m.add(cyl(s * 0.35, s * 0.45, s * 1.4, x, y + s * 0.7, z, 10), '#f2ead6', { id: 69 })
    m.add(new THREE.SphereGeometry(s, 18, 8, 0, TAU, 0, Math.PI / 2).scale(1, 0.75, 1).translate(x, y + s * 1.3, z), '#c8321f', { id: 67 })
    for (let i = 0; i < 6; i++) {
      const a = r() * TAU, t = 0.25 + r() * 0.95
      m.add(ball(s * 0.13, x + Math.cos(a) * Math.sin(t) * s, y + s * 1.3 + Math.cos(t) * s * 0.76, z + Math.sin(a) * Math.sin(t) * s, 1, 0.6, 1, 1), '#fbf6ea', { id: 69 })
    }
    })
  }

  // делянка: брёвна в штабеле, лесовоз, топор
  m.at(3.1, 0.02, -0.95, { ry: -0.34 }, () => {
    ;[5, 4, 3, 2].forEach((n, row) => {
      for (let i = 0; i < n; i++) logOne(m, (r() - 0.5) * 0.14, 0.15 + row * 0.245, (i - (n - 1) / 2) * 0.285, 0.14, 1.75)
    })
    for (const s of [-1, 1]) for (const x of [-0.6, 0.6]) m.add(box(0.07, 0.7, 0.07, x, 0.35, s * 0.76), '#7a5532', { id: 52 })
  })
  ctx.mover((s) => s.at(0, 0, 0, { s: 1.2 }, () => logTruck(s)), (g, t, ch) => {
    const d = (0.24 + Math.sin(t * 0.55) * 0.32) * ch[1] * (1 - ch[4])
    g.rotation.y = -0.74
    g.position.set(2.05 + Math.cos(0.74) * d, 0.03, 1.65 + Math.sin(0.74) * d)
  })
  m.at(3.1, 0.02, -0.95, { ry: -0.34 }, () => {
    ;[[-0.14, 1.12], [0.15, 1.12], [0, 1.36]].forEach(([z, y], i) => m.morph(1, 'grow', { at: [0, y, z], phase: i * 0.4 }, () => logOne(m, 0, y, z, 0.14, 1.75)))
  })
  for (const [x, z, a, n] of [[1.05, 3.05, 0.35, 0], [1.2, 3.38, 0.28, 1], [0.95, 2.72, 0.46, 2]]) m.morph(1, 'grow', { at: [x, 0.12, z], phase: 0.3 + n * 0.25 }, () => m.at(x, 0.13, z, { ry: a }, () => logOne(m, 0, 0, 0, 0.125, 1.4)))
  for (const [x, z, a] of [[3.75, 1.25, 0.42], [3.95, 1.55, 0.58], [0.55, 3.45, -0.16]]) m.at(x, 0.12, z, { ry: a }, () => logOne(m, 0, 0, 0, 0.12, 1.35))
  // топор убирается, когда на вырубке начинают сажать
  m.morph(3, 'vanish', { at: [-0.55, 0, 3.3] }, () => m.at(-0.55, -0.02, 3.3, { ry: -0.16, s: 1.04 }, () => axe(m, 3.0)))
  for (let i = 0; i < 70; i++) {
    const a = r() * TAU, d = 0.15 + r() * r() * 1.25
    const x = -0.15 + Math.cos(a) * d, z = 3.4 + Math.sin(a) * d * 0.7
    if (inner(x, z) < 0.15) continue
    m.add(box(0.07 + r() * 0.1, 0.022, 0.04 + r() * 0.05).rotateY(r() * 3).translate(x, 0.025, z), r() > 0.4 ? '#f0cf92' : '#c79558', { id: 16 })
  }
  // свежие пеньки
  for (const [x, z, s] of [[-0.95, -0.12, 0.15], [4.2, 0.35, 0.13], [-0.35, 1.35, 0.12], [1.95, -2.15, 0.15], [3.7, 2.65, 0.1]]) freshStump(m, x, 0, z, s)
  // посадки: молодые ели на холмиках
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const x = -3.85 + i * 0.68 + j * 0.2, z = 0.75 + j * 0.64 - i * 0.12
      if (edge(x, z) > -0.05 || inner(x, z) < 0.35) continue
      m.add(new THREE.SphereGeometry(0.27, 16, 8, 0, TAU, 0, Math.PI / 2).scale(1, 0.42, 1).translate(x, 0.005, z), '#6a4527', { id: 15 })
      spruce(m, x, 0.07, z, 0.58 + r() * 0.2, r, { young: true })
    }
  }
  m.at(3.35, 0.01, -2.85, { ry: -0.42, s: 0.84 }, () => house(m, { w: 1.3, h: 0.66, d: 0.96, wall: '#b07c4c', roof: '#8a3c2a' }))
  m.morph(4, 'vanish', { at: [-1.55, 0, 0.28] }, () => m.at(-1.55, hill(-1.55, 0.28) - 0.03, 0.28, { ry: -0.35, s: 1.3 }, () => deer(m)))
  m.morph(4, 'vanish', { at: [0.55, 0, -1.55], phase: 0.2 }, () => m.at(0.55, 0.0, -1.55, { ry: 2.7, s: 1.12 }, () => deer(m, { antlers: false, graze: true })))

  // эрозия: потоки грязи стекают по коре
  for (const [a0, len, wide, phase] of [[1.52, 0.64, 0.4, 0.1], [2.02, 0.44, 0.28, 0.4], [0.52, 0.5, 0.26, 0.6], [3.04, 0.48, 0.24, 0.72]]) {
    const top = [Math.cos(a0) * (R(a0) + 0.05), 0.05, Math.sin(a0) * (R(a0) + 0.05)]
    m.morph(4, 'grow', { at: top, phase }, () => surface(m, 12, 44, (u, v) => {
      const s = v * len
      const a = a0 + Math.sin(v * 12 + a0 * 5) * 0.045 + (u - 0.5) * (wide / 5) * (1.25 - v * 0.95 + (noise(v * 9, a0 * 3 + u * 2) - 0.5) * 0.7)
      const rr = v < 0.03 ? R(a) + 0.04 : bark(a, s).r + 0.035 + Math.sin(u * Math.PI) * 0.025
      return V(Math.cos(a) * rr, v < 0.03 ? 0.09 : -s * H, Math.sin(a) * rr)
    }, (p) => mix(col('#4a2b14'), col('#9a6a38'), smooth(0.3, 0.7, fbm(p.x * 7, p.y * 4))), { id: 15, mat: 'rock', out: (p) => V(p.x, 0.25, p.z) }))
    // размытый край спила и осыпь внизу
    m.morph(4, 'grow', { at: top, phase }, () => {
      for (let i = 0; i < 26; i++) {
        const a = a0 + (r() - 0.5) * wide / 3.4, d = R(a) - r() * r() * 1.1
        m.add(stone(0.05 + r() * 0.09, i * 3 + a0 * 7, 0, 1.3, 0.35, 1.3).translate(Math.cos(a) * d, 0.04, Math.sin(a) * d), r() > 0.5 ? '#8a5c32' : '#a97c4a', { id: 15, vary: 0.3 })
      }
    })
  }

  // посадки на вырубке: ровные ряды молодых елей и трава под ними
  for (let i = -9; i <= 9; i++) {
    for (let j = -9; j <= 9; j++) {
      const x = i * 0.56 + j * 0.2 + (r() - 0.5) * 0.08, z = j * 0.52 - i * 0.2 + (r() - 0.5) * 0.08
      if (edge(x, z) < 0.18 || !felled(x, z) || burns(x, z) || inner(x, z) < 0.35) continue
      const y = hill(x, z), phase = clamp(0.45 + j * 0.07 + i * 0.012, 0, 0.95)
      m.morph(3, 'grow', { at: [x, y, z], phase }, () => {
        m.add(new THREE.SphereGeometry(0.2, 12, 6, 0, TAU, 0, Math.PI / 2).scale(1, 0.34, 1).translate(x, y - 0.01, z), '#5c3a20', { id: 15 })
        spruce(m, x, y + 0.03, z, 0.5 + r() * 0.2, r, { young: true })
        for (let n = 0; n < 3; n++) tuft(m, x + (r() - 0.5) * 0.42, y, z + (r() - 0.5) * 0.42, r, '#9dbb3c')
      })
    }
  }

  // пожар в дальнем углу: пламя и дым
  burning.forEach(([x, y, z, h], n) => {
    ctx.mover((s) => {
      for (const [dx, dz, k, c] of [[0, 0, 1, '#ff7a1a'], [0.12, 0.08, 0.7, '#ffb21f'], [-0.1, 0.05, 0.55, '#e8431c']]) {
        s.add(new THREE.ConeGeometry(0.13 * k, 0.55 * k, 7, 3).translate(dx, 0.26 * k, dz), c, { id: 11, mat: 'emit', vary: 0.3 })
      }
    }, (g, t, ch) => {
      const k = ch[4] * (0.8 + Math.sin(t * 11 + n * 2.1) * 0.16 + Math.sin(t * 17 + n) * 0.1)
      g.visible = ch[4] > 0.02
      g.position.set(x, y + 0.02 + (n % 3) * h * 0.16, z + 0.06)
      g.scale.set(k, k * (1.1 + Math.sin(t * 7 + n * 5) * 0.2), k)
    })
  })
  for (let n = 0; n < 7; n++) {
    ctx.mover((s) => {
      for (const [dx, dy, dz, rr] of [[0, 0, 0, 0.3], [0.24, 0.12, 0.05, 0.2], [-0.2, 0.14, -0.06, 0.18]]) s.add(ball(rr, dx, dy, dz, 1, 0.85, 1, 2), n % 2 ? '#5f5752' : '#87807a', { id: 36, mat: 'dust' })
    }, (g, t, ch) => {
      const k = (t * 0.17 + n / 7) % 1
      g.visible = ch[4] > 0.02
      g.position.set(1.0 + (n % 3 - 1) * 0.55 + k * k * 1.5, 1.7 + k * 3.1, -3.0)
      g.scale.setScalar(ch[4] * (0.35 + Math.sin(Math.min(1, k * 1.1) * Math.PI) * 1.25))
    })
  }

  // чистый воздух: листочки поднимаются над лесом
  for (let n = 0; n < 3; n++) {
    ctx.mover((s) => {
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4 + n, d = 0.4 + ((i * 7) % 10) / 4
        s.add(new THREE.OctahedronGeometry(0.1, 0).scale(1.5, 0.28, 0.8).rotateY(a * 2).rotateZ(0.5).translate(-1.4 + Math.cos(a) * d, ((i * 13) % 9) / 10, -1.6 + Math.sin(a) * d * 0.8), i % 3 ? '#8fd04a' : '#c8ec6a', { id: 2, mat: 'lit' })
      }
    }, (g, t, ch) => {
      const k = (t * 0.16 + n / 3) % 1, on = ch[1] * (1 - ch[4]) * (1 - ch[2])
      g.visible = on > 0.02
      g.position.set(Math.sin(t * 0.8 + n * 2) * 0.18, 2.1 + k * 2.6, 0)
      g.scale.setScalar(on * Math.sin(k * Math.PI))
    })
  }

  // птицы над бором
  for (const [rad, y, speed, phase] of [[2.6, 3.9, 0.34, 0], [3.2, 4.5, 0.27, 2.2], [2.1, 4.25, 0.4, 4.1]]) {
    ctx.mover((s) => {
      s.at(rad, 0, 0, { ry: Math.PI / 2, s: 0.95 }, () => {
        for (const k of [-1, 1]) s.add(new THREE.ConeGeometry(0.07, 0.42, 4).rotateX(k * Math.PI / 2).scale(1, 0.22, 1).rotateX(-k * 0.34).translate(0, 0.07, k * 0.2), '#2c2a30', { id: 32 })
        s.add(ball(0.06, 0, 0, 0, 0.8, 0.7, 1.9, 1).rotateY(Math.PI / 2), '#34313a', { id: 32 })
      })
    }, (g, t, ch) => {
      g.position.set(-1.6 - ch[4] * 2.4, y + Math.sin(t * 1.3 + phase) * 0.16 + ch[4] * 1.4, -1.3)
      g.rotation.y = t * speed + phase
      g.scale.setScalar(Math.max(0.001, 1 - ch[4]))
    })
  }

  // подробности для крупных планов
  forestry(m, ctx, { ground: hill, R })

  return { foot: [6.35, 6.0, 0] }
}
