// Аумақтық масштаб: планета → Қазақстан → өңір → ауыл, и отдельно две калитки — общий и особый доступ.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, spruce, broadleaf, bush, tuft, stone, box, cyl, rod, tube, toPath } from './geo.js'
import { TAU, disc, pool, surface, rimOf, scatterIn, fringe, band, taper } from './shapes.js'
import { ball, sheep, horse, deer, block } from './props.js'
import { house, fence } from './machines.js'
import { LAND, KZ } from './mapdata.js'

const RAD = Math.PI / 180
const inRing = (lon, lat, ring) => {
  let hit = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j]
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}
// карта суши, нарисованная один раз: спросить точку в тысячу раз быстрее, чем обходить контуры
const RW = 2048, RH = 1024
function atlas() {
  const canvas = Object.assign(document.createElement('canvas'), { width: RW, height: RH })
  const g = canvas.getContext('2d', { willReadFrequently: true })
  const draw = (rings, ink) => {
    g.fillStyle = ink
    g.beginPath()
    for (const ring of rings) {
      for (const shift of [-360, 0, 360]) {
        let turn = 0
        ring.forEach(([lon, lat], i) => {
          if (i && lon + turn - ring[i - 1][0] - turn > 180) turn -= 360
          else if (i && lon - ring[i - 1][0] < -180) turn += 360
          const x = ((lon + turn + shift + 180) / 360) * RW, y = ((90 - lat) / 180) * RH
          i ? g.lineTo(x, y) : g.moveTo(x, y)
        })
        g.closePath()
      }
    }
    g.fill('evenodd')
  }
  draw(LAND, '#00ff00')
  draw([KZ], '#ff0000')
  const data = g.getImageData(0, 0, RW, RH).data
  return (lon, lat) => {
    const x = Math.min(RW - 1, Math.max(0, Math.floor(((lon + 180) / 360) * RW))), y = Math.min(RH - 1, Math.max(0, Math.floor(((90 - lat) / 180) * RH)))
    const i = (y * RW + x) * 4
    return data[i] > 127 ? 2 : data[i + 1] > 127 ? 1 : 0
  }
}

// ── планета ────────────────────────────────────────────────────────────────────
export function globe(m, ctx) {
  const R = 3.45, LON = 67, TIP = 9 * RAD
  const place = (lon, lat, r = R) => V(Math.cos(lat * RAD) * Math.sin((lon - LON) * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos((lon - LON) * RAD)).multiplyScalar(r).applyAxisAngle(V(1, 0, 0), TIP)
  const g = new THREE.IcosahedronGeometry(1, 56)
  const at = atlas()
  const p = g.attributes.position
  const pos = [], nor = [], clr = []
  const a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), mid = V(0, 0, 0)
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2)
    mid.copy(a).add(b).add(c).normalize()
    const lat = Math.asin(mid.y) / RAD, lon = ((Math.atan2(mid.x, mid.z) / RAD + LON + 540) % 360) - 180
    const kind = at(lon, lat), kz = kind === 2, land = kind > 0
    const n = fbm(mid.x * 9 + 3, mid.y * 9 + mid.z * 7)
    let tone, lift = 1
    if (kz) { tone = mix(col('#e5531f'), col('#f39a2e'), n * 1.4 - 0.2); lift = 1.034 }
    else if (land) {
      const dry = smooth(0.35, 0.65, fbm(mid.x * 3.1, mid.z * 3.1 + mid.y)) * smooth(55, 20, Math.abs(lat - 25))
      tone = mix(mix(col('#4f8a3c'), col('#9bb558'), n * 1.7 - 0.4), col('#d9bd78'), dry * 1.2)
      if (Math.abs(lat) > 66) tone = mix(tone, col('#eef4f8'), smooth(64, 72, Math.abs(lat)))
      lift = 1.017 + n * 0.012
    } else {
      tone = mix(col('#155a86'), col('#2f93bd'), fbm(mid.x * 4, mid.y * 4 - mid.z * 3) * 1.5 - 0.25)
      if (Math.abs(lat) > 76) tone = col('#dcebf3')
    }
    const world = [a, b, c].map((v) => v.clone().normalize().multiplyScalar(R * lift).applyAxisAngle(V(1, 0, 0), TIP))
    const face = world[1].clone().sub(world[0]).cross(world[2].clone().sub(world[0])).normalize()
    for (const w of world) {
      const smoothN = w.clone().normalize()
      const nn = land ? face : smoothN
      pos.push(w.x, w.y, w.z); nor.push(nn.x, nn.y, nn.z); clr.push(tone.r, tone.g, tone.b)
    }
  }
  m.raw(pos, nor, clr, { id: 1 })
  // граница Казахстана и метка
  const edge = KZ.filter((_, i) => i % 5 === 0).map(([lon, lat]) => place(lon, lat, R * 1.043))
  m.add(tube([...edge, edge[0]], 0.028, 640, 5), '#fff3d6', { id: 40, mat: 'lit' })
  // орбита и спутник
  ctx.mover((s) => {
    s.add(new THREE.TorusGeometry(R * 1.38, 0.028, 6, 120).rotateX(Math.PI / 2), '#c99a3a', { id: 41, mat: 'metal' })
  }, (g2) => g2.rotation.set(0.2, 0, 0.26), { ao: false })
  ctx.mover((s) => {
    s.add(box(0.2, 0.2, 0.3, 0, 0, 0, 0.04), '#d9dfe4', { id: 42, mat: 'metal' })
    for (const side of [-1, 1]) s.add(box(0.5, 0.03, 0.24, side * 0.37, 0, 0), '#274a86', { id: 43, mat: 'glass' })
  }, (g2, t) => {
    const k = t * 0.5
    g2.position.set(Math.cos(k) * R * 1.38, 0, Math.sin(k) * R * 1.38).applyEuler(new THREE.Euler(0.2, 0, 0.26))
    g2.rotation.set(0.4, -k, 0.3)
  }, { ao: false })
  ctx.mover((s) => {
    s.add(new THREE.TorusGeometry(0.62, 0.045, 8, 40), '#ffffff', { id: 44, mat: 'emit' })
  }, (g2, t) => {
    const at = place(67.5, 48.2, R * 1.09)
    g2.position.copy(at)
    g2.quaternion.setFromUnitVectors(V(0, 0, 1), at.clone().normalize())
    const k = (t * 0.7) % 1
    g2.scale.setScalar(0.7 + k * 1.15)
    g2.visible = k < 0.85
  }, { ao: false })
  return { foot: [3.9, 3.9, 0], float: 0.2, low: -4.2, high: 4.4 }
}

// ── страна ─────────────────────────────────────────────────────────────────────
const K = 0.33, MID_LON = 67, MID_LAT = 48
const flat = (lon, lat) => [(lon - MID_LON) * 0.669 * K, -(lat - MID_LAT) * K]
const back = (x, z) => [x / (0.669 * K) + MID_LON, -z / K + MID_LAT]
export const ASTANA = flat(71.43, 51.15)
const AREA = 2.35 // градусов вокруг столицы — «өңір»
const PEAKS = [[84.6, 49.6, 1.0, 1.6], [86.0, 49.2, 0.8, 1.0], [80.4, 45.2, 0.75, 1.2], [77.3, 43.1, 0.95, 1.1], [75.2, 42.9, 0.8, 1.1], [70.8, 42.2, 0.7, 0.9], [68.8, 43.4, 0.4, 1.2], [79.6, 42.7, 0.9, 0.9], [75.6, 49.2, 0.22, 1.3], [58.6, 48.9, 0.2, 1.0]]
const RIVERS = [
  [[85.4, 48.0], [83.2, 49.2], [81.0, 50.2], [78.2, 51.6], [76.6, 52.8], [74.2, 54.2]],
  [[69.2, 41.4], [67.6, 43.2], [66.4, 44.4], [63.6, 45.2], [61.3, 46.1]],
  [[51.8, 46.9], [51.5, 49.0], [52.0, 50.9], [54.8, 51.0], [56.8, 50.6]],
  [[80.3, 43.9], [78.4, 43.8], [77.0, 44.4], [75.6, 45.3], [74.5, 46.2]],
  [[73.6, 50.5], [71.6, 51.1], [69.4, 51.9], [67.6, 52.9], [68.4, 54.7]],
]
const BALKHASH = [[73.5, 46.55], [74.3, 46.15], [75.5, 46.55], [76.8, 46.4], [78.0, 46.5], [79.1, 46.75]]

export function kz(m, ctx) {
  const mountain = (lon, lat) => PEAKS.reduce((h, [x, y, amp, w]) => h + amp * Math.exp(-(((lon - x) * 0.7) ** 2 + (lat - y) ** 2) / w), 0)
  const ground = (x, z) => {
    const [lon, lat] = back(x, z)
    const h = mountain(lon, lat)
    return h * (0.65 + noise(x * 5, z * 5) * 0.65) + (fbm(x * 1.7, z * 1.7) - 0.5) * 0.09
  }
  const water = (lon, lat) => toPath(lon, lat, BALKHASH) < 0.34 + (noise(lon * 3, lat * 3) - 0.5) * 0.18 || Math.hypot((lon - 60.4) * 0.8, lat - 46.15) < 0.72 + (noise(lon * 2, lat * 2) - 0.5) * 0.4 || Math.hypot((lon - 84) * 0.8, lat - 48.05) < 0.34
  const tone = (x, z) => {
    const [lon, lat] = back(x, z)
    const w = lat + (fbm(lon * 0.35, lat * 0.35) - 0.5) * 3.4
    let c = col('#dcc08a')
    c = mix(c, col('#cdb468'), smooth(44.6, 46.8, w))
    c = mix(c, col('#c4bf62'), smooth(47.4, 49.4, w))
    c = mix(c, col('#8fae55'), smooth(50.4, 52.2, w))
    c = mix(c, col('#689447'), smooth(52.8, 54.2, w))
    c = mix(c, col('#dfc795'), smooth(0.55, 0.72, fbm(lon * 0.5 + 9, lat * 0.5)) * smooth(49, 45, lat))
    const h = mountain(lon, lat)
    c = mix(c, col('#5f7e3e'), smooth(0.12, 0.3, h))
    c = mix(c, col('#8d725c'), smooth(0.34, 0.56, h))
    c = mix(c, col('#f2f5f8'), smooth(0.72, 0.9, ground(x, z)))
    const near = Math.hypot((lon - 71.43) * 0.67, lat - 51.15)
    if (near < AREA) c = mix(c, col('#f0873a'), 0.5)
    if (Math.abs(near - AREA) < 0.13) c = col('#fff3d6')
    if (water(lon, lat)) c = mix(col('#1f7fb0'), col('#49b0d2'), noise(x * 6, z * 6))
    if (Math.min(...RIVERS.map((r) => toPath(lon, lat, r))) < 0.17) c = col('#3597c4')
    return c.multiplyScalar(0.95 + noise(x * 9, z * 9) * 0.1)
  }
  const rim = KZ.map(([lon, lat]) => flat(lon, lat))
  const inside = (x, z) => inRing(x, z, rim)
  // верх: сетка по прямоугольнику, лишнее отрезано по границе
  const STEP = 0.062
  const pos = [], nor = [], clr = []
  const x0 = Math.min(...rim.map((p) => p[0])), x1 = Math.max(...rim.map((p) => p[0]))
  const z0 = Math.min(...rim.map((p) => p[1])), z1 = Math.max(...rim.map((p) => p[1]))
  for (let x = x0; x < x1; x += STEP) {
    for (let z = z0; z < z1; z += STEP) {
      for (const t of [[[x, z], [x, z + STEP], [x + STEP, z]], [[x + STEP, z], [x, z + STEP], [x + STEP, z + STEP]]]) {
        if (!inside((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3)) continue
        const q = t.map(([a, b]) => V(a, ground(a, b), b))
        const face = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize()
        if (face.y < 0) face.negate()
        for (const v of q) { const k = tone(v.x, v.z); pos.push(v.x, v.y, v.z); nor.push(face.x, face.y, face.z); clr.push(k.r, k.g, k.b) }
      }
    }
  }
  m.raw(pos, nor, clr, { id: 1 })
  // бока слоями и кант по границе
  const wall = { pos: [], nor: [], clr: [] }
  for (let i = 0; i < rim.length; i++) {
    const [ax, az] = rim[i], [bx, bz] = rim[(i + 1) % rim.length]
    const n = V(bz - az, 0, ax - bx).normalize()
    if (inside((ax + bx) / 2 + n.x * 0.03, (az + bz) / 2 + n.z * 0.03)) n.negate()
    let top = [ground(ax, az), ground(bx, bz)]
    for (const [depth, c] of [[0.2, '#8a5f36'], [0.5, '#c79a5e'], [0.74, '#8d4f35']]) {
      const low = [-depth, -depth]
      const q = [[ax, top[0], az], [bx, top[1], bz], [bx, low[1], bz], [ax, top[0], az], [bx, low[1], bz], [ax, low[0], az]]
      const k = col(c).multiplyScalar(0.9 + noise(i * 0.7, depth * 9) * 0.22)
      for (const v of q) { wall.pos.push(...v); wall.nor.push(n.x, n.y, n.z); wall.clr.push(k.r, k.g, k.b) }
      top = low
    }
  }
  m.raw(wall.pos, wall.nor, wall.clr, { id: 21, mat: 'rock' })
  const line = rim.filter((_, i) => i % 2 === 0).map(([x, z]) => V(x, ground(x, z) + 0.02, z))
  m.add(tube([...line, line[0]], 0.045, 900, 5), '#7a4a2c', { id: 40 })
  // леса на севере и востоке
  const r = rng(641)
  for (let i = 0, n = 0; i < 4000 && n < 150; i++) {
    const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()), [lon, lat] = back(x, z)
    const wooded = (lat > 52.4 && lon > 63) || (mountain(lon, lat) > 0.14 && mountain(lon, lat) < 0.5)
    if (!wooded || !inside(x, z) || water(lon, lat)) continue
    spruce(m, x, ground(x, z) - 0.02, z, 0.14 + r() * 0.13, r, { tone: r() })
    n++
  }
  // столица: башня-шар и звезда над ней
  const [ax, az] = ASTANA, y = ground(ax, az)
  m.add(cyl(0.025, 0.06, 0.55, ax, y + 0.27, az, 8), '#eef0f0', { id: 41 })
  m.add(ball(0.11, ax, y + 0.62, az), '#e9b53a', { id: 42, mat: 'crystal' })
  for (const [dx, dz, h] of [[-0.2, 0.08, 0.2], [0.2, 0.1, 0.27], [0.05, 0.22, 0.15], [-0.1, -0.17, 0.17]]) m.add(box(0.11, h, 0.11, ax + dx, y + h / 2, az + dz), '#e7ecef', { id: 43 })
  ctx.mover((s) => s.add(new THREE.TorusGeometry(0.4, 0.035, 8, 36).rotateX(Math.PI / 2), '#ffffff', { id: 44, mat: 'emit' }), (g, t) => {
    const k = (t * 0.7) % 1
    g.position.set(ax, y + 0.14, az)
    g.scale.setScalar(0.75 + k * 1.6)
    g.visible = k < 0.85
  }, { ao: false })
  return { foot: [4.9, 2.8, 0], float: 0.2, low: -1.1, high: 2 }
}

// ── подставки ──────────────────────────────────────────────────────────────────
function island(m, r, rim, top, paint, seed) {
  disc(m, rim, top, paint, { rings: 70, spokes: 220, flat: true })
  surface(m, 170, 24, (u, v) => {
    const a = u * TAU, k = Math.max(0.004, (1 - v) ** 0.7 * (1 + (noise(Math.cos(a) * 4 + v * 8 + seed, Math.sin(a) * 4 - v * 6) - 0.5) * 0.5 * Math.min(1, v * 5)))
    const d = rim(a) * k
    return V(Math.cos(a) * d, top(Math.cos(a) * rim(a), Math.sin(a) * rim(a)) * (1 - smooth(0, 0.2, v)) - v * 3.1, Math.sin(a) * d)
  }, (p) => {
    const y = p.y
    const tone = y > -0.4 ? ['#47301f', '#6f4a2c'] : y > -1.15 ? ['#b97c3c', '#e6b365'] : y > -1.95 ? ['#96482f', '#c46e44'] : ['#6a5f66', '#938389']
    return band(tone[0], tone[1], Math.atan2(p.z, p.x) * 5, y * 2.2).multiplyScalar(0.85 + noise(p.x * 3 + p.z, y * 4) * 0.34)
  }, { id: 21, mat: 'rock', out: (p) => V(p.x, -0.7, p.z) })
  fringe(m, rim, top, r, (x, z) => top(x, z) > -0.2, 210)
}

// ── өңір: озеро, бор на сопках, поля и посёлок ─────────────────────────────────
export function region(m, ctx) {
  const r = rng(653)
  const rim = rimOf(3.9, 0.4, 9)
  const LAKE = [-1.2, 0.7]
  const lake = (x, z) => Math.hypot((x - LAKE[0]) * 0.85, z - LAKE[1]) + (noise(x * 2.2, z * 2.2) - 0.5) * 0.45
  const HILLS = [[-2.0, -1.6, 1.25, 0.9], [-0.4, -2.5, 1.0, 0.7], [-2.9, -0.2, 0.7, 0.6], [1.0, -2.8, 0.55, 0.5]]
  const RIVER = [[-1.0, 1.6], [-0.2, 2.3], [-0.5, 3.0], [0.0, 4.4]]
  const ROAD = [[4.2, -1.4], [2.4, -0.8], [1.3, 0.3], [1.6, 1.6], [0.9, 4.2]]
  const top = (x, z) => {
    let h = HILLS.reduce((s, [a, b, amp, w]) => s + amp * Math.exp(-((x - a) ** 2 + (z - b) ** 2) / w), 0)
    h += (fbm(x * 1.1, z * 1.1) - 0.5) * 0.2 + (noise(x * 5, z * 5) - 0.5) * 0.16 * smooth(0.35, 0.8, h)
    h = lerp(h, -0.42, smooth(1.4, 0.9, lake(x, z)))
    return lerp(h, -0.3, smooth(0.34, 0.14, toPath(x, z, RIVER)))
  }
  const fields = [[1.55, 3.0, -1.2, -0.05, '#e8bd4c'], [2.0, 3.2, 0.45, 1.75, '#8c5a34'], [0.2, 1.3, -1.7, -0.9, '#a9b84a']]
  island(m, r, rim, top, (x, z, y, ny) => {
    let c = mix(col('#5c8130'), col('#9aaa45'), fbm(x * 1.5, z * 1.5) * 1.7 - 0.4)
    for (const [a, b, d, e, tint] of fields) if (x > a && x < b && z > d && z < e) c = col(tint).multiplyScalar(Math.sin(z * 22) > 0 ? 1 : 0.82)
    c = mix(c, col('#8d7d6c'), Math.max(smooth(0.22, 0.45, 1 - ny) * smooth(0.3, 0.7, y), smooth(0.95, 1.15, y)))
    if (lake(x, z) < 1.34) c = mix(col('#d9c48c'), c, smooth(1.2, 1.34, lake(x, z)))
    if (y < -0.2) c = col('#6d6a4e')
    return mix(col('#d2b483'), c, smooth(0.1, 0.17, toPath(x, z, ROAD)))
  }, 3)
  pool(m, rim, top, -0.16, (x, z) => lake(x, z) < 1.4 || toPath(x, z, RIVER) < 0.5, { rings: 90, spokes: 260 })
  for (const [x, z] of scatterIn(r, rim, 110, 0.27, (x, z) => top(x, z) > 0.1 && top(x, z) < 0.95 && lake(x, z) > 1.45 && (x < 0.9 && z < 1.2), 0.2, 20000)) spruce(m, x, top(x, z) - 0.04, z, 0.34 + r() * 0.36, r, { tone: r() })
  for (const [x, z] of scatterIn(r, rim, 22, 0.42, (x, z) => (x < -2.2 && z > 0.4) || (z > 2.2 && Math.abs(x) > 1.1), 0.25, 20000)) broadleaf(m, x, top(x, z) - 0.04, z, 0.16 + r() * 0.1, r, ['#8aa53a', '#d2a63a', '#c9752f'])
  for (let i = 0; i < 30; i++) {
    const a = r() * TAU, x = -1.9 + Math.cos(a) * r() * 0.7, z = -1.5 + Math.sin(a) * r() * 0.5
    if (top(x, z) > 0.8) m.add(stone(0.1 + r() * 0.16, i * 4, 0).translate(x, top(x, z), z), '#b5a08a', { id: 30, vary: 0.25 })
  }
  // посёлок и метка
  for (const [x, z, ry, s] of [[1.95, -2.1, 0.3, 0.34], [2.65, -1.75, -0.2, 0.3], [1.35, -1.75, 0.1, 0.27], [2.35, -2.6, 0.8, 0.26]]) m.at(x, top(x, z) - 0.02, z, { ry, s }, () => house(m, { w: 1.2, h: 0.6, d: 0.85 }))
  ctx.mover((s) => {
    s.add(new THREE.ConeGeometry(0.2, 0.55, 20).rotateX(Math.PI).translate(0, 0.28, 0), '#d8483a', { id: 90, mat: 'lit' })
    s.add(ball(0.3, 0, 0.68, 0), '#d8483a', { id: 90, mat: 'lit' })
    s.add(ball(0.12, 0, 0.72, 0.24), '#fff7e6', { id: 91, mat: 'lit' })
  }, (g, t) => g.position.set(1.95, 1.05 + Math.abs(Math.sin(t * 2)) * 0.28, -2.05), { ao: false })
  return { foot: [4.4, 4.4, 0], float: 0.16, low: -3.4, high: 2.6 }
}

// ── ауыл: несколько домов, колодец, огороды, скот ──────────────────────────────
export function village(m) {
  const r = rng(661)
  const rim = rimOf(3.7, 0.35, 13)
  const top = (x, z) => (fbm(x * 0.9 + 4, z * 0.9) - 0.5) * 0.14
  const ROAD = [[-4, 0.9], [-1.6, 0.35], [0.4, 0.5], [2.0, -0.1], [4, -0.5]]
  const LANE = [[0.4, 0.5], [0.2, 2.2], [0.8, 4]]
  island(m, r, rim, top, (x, z) => {
    let c = mix(col('#5f8a30'), col('#9fb047'), fbm(x * 1.7, z * 1.7) * 1.7 - 0.4)
    if (x > -2.9 && x < -0.5 && z > 1.2 && z < 2.7) c = Math.sin(x * 19) > 0 ? col('#85542e') : col('#6b4224')
    return mix(col('#d6b887'), c, smooth(0.2, 0.33, Math.min(toPath(x, z, ROAD), toPath(x, z, LANE))))
  }, 7)
  const on = (x, z, o, fn) => m.at(x, top(x, z) - 0.03, z, o, fn)
  for (const [x, z, ry, w, wall, roof] of [[-1.85, -0.95, 0.15, 1.35, '#f0e4c8', '#a8402a'], [0.1, -1.55, -0.1, 1.15, '#bcd3da', '#4d6472'], [1.75, -1.35, -0.45, 1.25, '#efd9a8', '#7a4a32'], [2.15, 1.25, 2.9, 1.05, '#e9c9b4', '#3f6e50'], [-0.4, -2.85, 0.2, 0.8, '#d9c7a5', '#8a5a34']]) on(x, z, { ry, s: 0.82 }, () => house(m, { w, h: 0.7, d: 0.9, wall, roof }))
  fence(m, [[-3.0, 1.1], [-0.4, 1.1], [-0.4, 2.8], [-3.0, 2.8], [-3.0, 1.1]], top, 0.3)
  for (let x = -2.75; x < -0.6; x += 0.27) for (let z = 1.35; z < 2.65; z += 0.26) bush(m, x, top(x, z) - 0.02, z, 0.055 + r() * 0.025, r, r() > 0.25 ? '#4f8c30' : '#c4532f')
  on(1.2, 1.9, {}, () => {
    m.add(cyl(0.3, 0.32, 0.34, 0, 0.17, 0, 20), '#a39a90', { id: 40 })
    m.add(cyl(0.22, 0.22, 0.02, 0, 0.35, 0, 20), '#123a52', { id: 41, mat: 'glass' })
    for (const s of [-1, 1]) m.add(box(0.05, 0.72, 0.05, s * 0.28, 0.36, 0), '#7a5230', { id: 42 })
    m.add(box(0.8, 0.07, 0.42, 0, 0.76, 0), '#a8402a', { id: 43 })
  })
  for (const [x, z, s] of [[-2.9, -0.4, 0.3], [-3.0, -1.5, 0.26], [2.95, 0.4, 0.28], [1.1, -2.6, 0.24], [-1.9, -2.3, 0.28], [2.5, -2.3, 0.22]]) broadleaf(m, x, top(x, z) - 0.03, z, s, r, ['#6f9c36', '#98b53c', '#d3a834'])
  for (const [x, z, ry] of [[1.9, 2.3, 0.4], [2.5, 2.0, -1.2], [-1.4, 3.1, 2.4]]) on(x, z, { ry, s: 0.95 }, () => sheep(m, Math.round(x * 17 + 60)))
  on(-0.9, -0.15, { ry: 0.3, s: 0.8 }, () => horse(m))
  for (const [x, z] of scatterIn(r, rim, 70, 0.32, (x, z) => Math.min(toPath(x, z, ROAD), toPath(x, z, LANE)) > 0.4, 0.15)) tuft(m, x, top(x, z), z, r)
  return { foot: [4.2, 4.2, 0], float: 0.16, low: -3.4, high: 2.2 }
}

// ── общий и особый доступ ──────────────────────────────────────────────────────
function person(m, coat, { s = 1 } = {}) {
  for (const k of [-1, 1]) m.add(rod(V(k * 0.07 * s, 0, 0), V(k * 0.05 * s, 0.34 * s, 0), 0.05 * s, 8), '#35445e', { id: 82 })
  m.add(ball(0.15 * s, 0, 0.53 * s, 0, 0.95, 1.45, 0.8), coat, { id: 83 })
  m.add(ball(0.11 * s, 0, 0.85 * s, 0), '#e0aa7e', { id: 84 })
  m.add(ball(0.115 * s, 0, 0.9 * s, -0.02, 1, 0.7, 1), '#3a2a20', { id: 85 })
}

export function access(m, ctx) {
  const r = rng(673)
  const rim = rimOf(7.4, 0.5, 17)
  const squash = (a) => rim(a) * (1 - 0.34 * Math.sin(a) ** 2)
  const LEFT = [[-1.9, 4.6], [-2.4, 2.4], [-3.4, 0.9], [-3.7, -0.4]]
  const RIGHT = [[2.3, 4.6], [3.1, 2.2], [3.4, 0.2], [3.9, -1.6]]
  const POND = [-4.1, -1.7]
  const pond = (x, z) => Math.hypot((x - POND[0]) * 0.75, z - POND[1]) + (noise(x * 2, z * 2) - 0.5) * 0.35
  const top = (x, z) => lerp((fbm(x * 0.8, z * 0.8) - 0.5) * 0.16, -0.4, smooth(1.3, 0.9, pond(x, z)))
  island(m, r, squash, top, (x, z, y) => {
    let c = mix(col('#5c8530'), col('#9bad45'), fbm(x * 1.4, z * 1.4) * 1.7 - 0.4)
    if (x > 0.2) c = mix(c, col('#7d8a46'), 0.4)
    if (pond(x, z) < 1.25) c = col('#d6c08a')
    if (y < -0.2) c = col('#6d6a4e')
    return mix(col('#d6b887'), c, smooth(0.28, 0.42, Math.min(toPath(x, z, LEFT), toPath(x, z, RIGHT))))
  }, 11)
  pool(m, squash, top, -0.15, (x, z) => pond(x, z) < 1.3, { rings: 80, spokes: 240 })
  fence(m, [[0.05, -4.2], [0.05, 4.4]], top, 0.42)
  const on = (x, z, o, fn) => m.at(x, top(x, z) - 0.02, z, o, fn)
  // слева: открытая тропа, люди идут свободно
  for (const s of [-1, 1]) on(-2.15 + s * 0.85, 3.35 - s * 0.12, {}, () => m.add(cyl(0.08, 0.11, 1.15, 0, 0.57, 0, 10), '#8a5a34', { id: 40 }))
  on(-2.15, 3.35, {}, () => m.add(box(2.0, 0.28, 0.1, 0, 1.24, 0, 0.04).rotateY(0.14), '#3f8a46', { id: 41 }))
  on(-3.0, 0.4, { ry: 0.4, s: 1.25 }, () => person(m, '#d8483a'))
  on(-2.5, 0.75, { ry: -0.3, s: 0.95 }, () => person(m, '#2b8fc0'))
  on(-5.4, -0.2, { ry: 1.2, s: 1.1 }, () => {
    person(m, '#e8a21c')
    m.add(rod(V(0.1, 0.55, 0), V(0.95, 1.25, -0.4), 0.018, 5), '#6b4a2c', { id: 86 })
  })
  on(-1.35, -0.9, { ry: -0.5 }, () => {
    m.add(new THREE.ConeGeometry(0.55, 0.8, 4).rotateY(Math.PI / 4).translate(0, 0.4, 0), '#e8752a', { id: 42 })
    m.add(new THREE.ConeGeometry(0.2, 0.45, 3).translate(0, 0.2, 0.34), '#5a3522', { id: 43 })
  })
  for (const [x, z] of [[-5.9, 1.2], [-6.2, -0.9], [-2.3, -3.1], [-1.2, -2.7], [-3.4, -3.6], [-5.8, -2.6], [-0.9, 1.5], [-4.9, 2.2]]) spruce(m, x, top(x, z) - 0.04, z, 0.85 + r() * 0.7, r, { tone: r() })
  for (const [x, z] of [[-5.2, 1.3], [-0.9, 2.6], [-4.4, 2.9]]) broadleaf(m, x, top(x, z) - 0.03, z, 0.3, r)
  // справа: заповедный бор и карьер за шлагбаумом
  for (const [x, z] of [[1.0, -2.9], [1.8, -3.5], [1.1, -1.7], [0.9, -0.4], [2.2, -2.5], [1.0, 1.3], [5.9, 1.4], [6.2, 0.3], [5.4, 2.4]]) spruce(m, x, top(x, z) - 0.04, z, 0.9 + r() * 0.75, r, { tone: r() })
  on(1.9, -0.8, { ry: -0.4, s: 1.35 }, () => deer(m))
  for (let i = 0; i < 80; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * 1.35, x = 5.0 + Math.cos(a) * d, z = -1.9 + Math.sin(a) * d * 0.8
    m.add(stone(0.14 + r() * 0.2, i * 2.9, 0).translate(x, top(x, z) + (1.35 - d) * 0.75 * r() + 0.08, z), ['#b9763f', '#8d6a52', '#5c5360', '#d09a58'][i % 4], { id: 13, vary: 0.3 })
  }
  on(4.65, 1.75, { ry: -0.35 }, () => {
    m.add(box(0.85, 1.05, 0.8, 0, 0.52, 0, 0.04), '#e7e0cc', { id: 44 })
    m.add(box(1.05, 0.14, 1.0, 0, 1.12, 0, 0.03), '#2d4a63', { id: 45 })
    m.add(box(0.5, 0.36, 0.03, 0, 0.7, 0.42), '#274a62', { id: 46, mat: 'glass' })
  })
  on(2.0, 2.75, {}, () => {
    m.add(box(0.28, 0.85, 0.28, 0, 0.42, 0, 0.04), '#e0a01c', { id: 47 })
    m.add(box(0.34, 0.12, 0.34, 0, 0.9, 0), '#3a3f46', { id: 48 })
  })
  on(4.15, 3.0, {}, () => m.add(cyl(0.07, 0.09, 0.7, 0, 0.35, 0, 10), '#8d949c', { id: 8, mat: 'metal' }))
  const lifted = (t) => {
    const u = (t % 7) / 7
    return smooth(0.34, 0.48, u) * (1 - smooth(0.82, 0.94, u))
  }
  ctx.mover((s) => {
    for (let i = 0; i < 9; i++) s.add(box(0.25, 0.15, 0.12, 0.13 + i * 0.25, 0, 0), i % 2 ? '#f4f1e6' : '#d8362a', { id: 49, mat: 'lit', vary: 0.03 })
  }, (g, t) => {
    g.position.set(2.0, 0.9 + top(2.0, 2.75), 2.75)
    g.rotation.set(0, -0.1, lifted(t) * 1.32)
  }, { ao: false })
  // пропуск летит к будке — и шлагбаум поднимается
  ctx.mover((s) => {
    s.add(box(0.72, 0.95, 0.05, 0, 0, 0, 0.02), '#fdf8ea', { id: 60, mat: 'lit' })
    for (let i = 0; i < 4; i++) s.add(box(0.48, 0.04, 0.02, 0, 0.27 - i * 0.14, 0.04), '#5d6a75', { id: 61 })
    s.add(new THREE.TorusGeometry(0.13, 0.035, 8, 24).translate(0.16, -0.27, 0.05), '#2f9a58', { id: 62, mat: 'lit' })
  }, (g, t) => {
    const u = (t % 7) / 7
    const k = smooth(0.04, 0.3, u)
    g.position.set(lerp(2.9, 4.45, k), lerp(3.1, 1.9, k) + Math.sin(k * Math.PI) * 0.8, lerp(4.0, 2.4, k))
    g.rotation.set(-0.35, -0.25 + (1 - k) * 0.6, (1 - k) * -0.3)
    g.scale.setScalar(Math.max(0.001, smooth(0.0, 0.07, u) * (1 - smooth(0.3, 0.37, u))))
  }, { ao: false })
  return { foot: [7.9, 5.4, 0], float: 0.12, low: -3.4, high: 3.2 }
}
