// Разрез земли: долина рассекается по линии, передняя часть уходит вниз,
// а на свежей стенке видны пласты — ровно под тем рельефом, что был сверху.
import * as THREE from 'three'
import { tag, rng } from '../kit.js'
import { height, noise, fbm, pitK, riverInfo, riverLevel, riverLevelUp, WATER, LAKE, DAM } from './terrain.js'
import { mapX } from './grid.js'

/** Одна плоскость на все материалы: ею отделяется часть, уходящая вниз. */
export const CUT_PLANE = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e5)

export const LAYER_IDS = { soil: 10, clay: 11, aquifer: 12, sandstone: 13, coal: 14, limestone: 15, bedrock: 16, ore: 17, shale: 18, oil: 19 }

const fold = (u, a, p) => Math.sin(u * 0.105 + p) * a + (fbm(u * 0.14 + p * 7, p) - 0.5) * a * 1.4
const BOTTOM = -52

// сверху вниз; floor — подошва пласта, выше рельефа пласт просто срезан
const BANDS = [
  { key: 'soil', mat: 'soil', id: 10, floor: (x, top) => top - (pitK(x, current) < 1.04 ? 0 : 0.5 + noise(x * 0.8, 3) * 0.24) },
  { key: 'rock', mat: 'granite', id: 16, floor: (x) => 1.55 + fold(x, 0.3, 0.9) },
  { key: 'clay', mat: 'clay', id: 11, floor: (x) => -1.3 + fold(x, 0.34, 0.4) },
  { key: 'aquifer', mat: 'aquifer', id: 12, floor: (x) => -2.8 + fold(x, 0.38, 1.7) },
  { key: 'sandstone', mat: 'sandstone', id: 13, floor: (x) => -4.2 + fold(x, 0.34, 2.2) },
  { key: 'coal', mat: 'coal', id: 14, floor: (x) => -6.5 + fold(x, 0.42, 2.5) },
  { key: 'limestone', mat: 'limestone', id: 15, floor: (x) => -9.3 + fold(x, 0.6, 3.9) },
  { key: 'shale', mat: 'shale', id: 18, floor: (x) => -13.4 + fold(x, 0.75, 5.1) },
  { key: 'bedrock', mat: 'bedrock', id: 16, floor: () => BOTTOM },
]
let current = 0 // где сейчас режем: нужно почве, чтобы не лечь на уступы карьера

/** Подошвы всех пластов в точке x на линии z: [верх земли, подошва 1, …]. */
export function column(x, z) {
  current = z
  const top = height(x, z)
  const levels = [top]
  for (const b of BANDS) levels.push(Math.min(levels[levels.length - 1], b.floor(x, top)))
  return levels
}

// уровень воды в точке, если она там есть
function waterAt(x, z, top) {
  const below = (x - DAM.x) * Math.sin(DAM.angle) + (z - DAM.z) * Math.cos(DAM.angle)
  if (below < -0.18 && Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) < 1.16 && top < WATER) return WATER
  const r = riverInfo(x, z)
  if (r.d > 1.3) return null
  const level = r.s > 0.36 || below > 0.4 ? riverLevel(r.s) : r.s < 0.2 ? riverLevelUp(r.s) - 0.12 : null
  return level !== null && top < level ? level : null
}

const N = 820
const XS = Float64Array.from({ length: N + 1 }, (_, i) => mapX(i / N))

function strip(id, material) {
  const pos = new Float32Array(N * 18)
  const nrm = new Float32Array(N * 18)
  for (let i = 2; i < nrm.length; i += 3) nrm[i] = 1
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3))
  tag(geo, id)
  const mesh = new THREE.Mesh(geo, material)
  mesh.receiveShadow = true
  mesh.frustumCulled = false
  return { mesh, pos }
}

// заполнить ленту между двумя линиями
function fill(s, z, hi, lo) {
  const p = s.pos
  let o = 0
  for (let i = 0; i < N; i++) {
    const a = XS[i], b = XS[i + 1]
    const quad = [a, hi[i], a, lo[i], b, lo[i + 1], a, hi[i], b, lo[i + 1], b, hi[i + 1]]
    for (let k = 0; k < 12; k += 2) { p[o++] = quad[k]; p[o++] = quad[k + 1]; p[o++] = z }
  }
  s.mesh.geometry.attributes.position.needsUpdate = true
}

export function createCut(parent, makeMaterial, water) {
  const wall = new THREE.Group()
  wall.visible = false
  parent.add(wall)
  const strips = BANDS.map((b) => {
    const s = strip(b.id, makeMaterial(b.mat))
    wall.add(s.mesh)
    return s
  })
  const sea = strip(3, water)
  wall.add(sea.mesh)

  // линзы: руда в нижних пластах, нефть с газовой шапкой в складке
  const r = rng(77)
  const lenses = new THREE.Group()
  wall.add(lenses)
  const lens = (x, y, rx, ry, id, mat, from = 0, to = Math.PI * 2, lift = 0) => {
    const g = new THREE.CircleGeometry(1, 34, from, to - from)
    const p = g.attributes.position
    const wobble = Array.from({ length: 35 }, () => 0.78 + r() * 0.4)
    for (let i = 1; i < p.count; i++) {
      const k = to - from < 6 ? 1 : wobble[(i - 1) % 34]
      p.setXY(i, p.getX(i) * k, p.getY(i) * k)
    }
    g.scale(rx, ry, 1)
    g.translate(x, y, lift)
    tag(g, id)
    lenses.add(new THREE.Mesh(g, makeMaterial(mat)))
  }
  for (const [x, y, rx, ry] of [[-27, -8.1, 2.6, 0.62], [-4.5, -15.6, 3.4, 0.7], [25.5, -8.0, 2.3, 0.55], [33, -16.5, 3.0, 0.75]]) lens(x, y, rx, ry, 17, 'ore')
  // нефтяная залежь: газ сверху, под ним нефть
  lens(7.5, -12.2, 6.2, 1.9, 19, 'oil', 0, Math.PI)
  lens(7.5, -12.2, 6.2, 0.75, 19, 'oil', Math.PI, Math.PI * 2)
  lens(7.5, -11.35, 2.9, 0.9, 19, 'gas', 0.06, Math.PI - 0.06, 0.003)

  const levels = Array.from({ length: BANDS.length + 1 }, () => new Float64Array(N + 1))
  const top = new Float64Array(N + 1)
  let at = null
  return {
    wall,
    /** Перестраивает стенку и возвращает z, на котором она реально стоит: по нему и надо резать. */
    setZ(z) {
      if (at !== null && Math.abs(at - z) < 0.006) return at
      at = z
      for (let i = 0; i <= N; i++) {
        const c = column(XS[i], z)
        for (let k = 0; k < c.length; k++) levels[k][i] = c[k]
        top[i] = waterAt(XS[i], z, c[0]) ?? c[0]
      }
      strips.forEach((s, k) => fill(s, z, levels[k], levels[k + 1]))
      fill(sea, z, top, levels[0])
      lenses.position.z = z + 0.006
      return at
    },
  }
}

/** Подписи пластов: точки на стенке у столбца x. */
export function layerPoints(z, x) {
  const c = column(x, z)
  const mid = (key) => {
    const i = BANDS.findIndex((b) => b.key === key)
    return [x, (c[i] + c[i + 1]) / 2, z + 0.02]
  }
  return {
    soil: mid('soil'), clay: mid('clay'), aquifer: mid('aquifer'), sandstone: mid('sandstone'),
    coal: mid('coal'), limestone: mid('limestone'), shale: [x, mid('shale')[1], z + 0.02],
    bedrock: [x, Math.max(-16.6, mid('shale')[1] - 3.4), z + 0.02],
    oil: [8.5, -12.45, z + 0.02], ore: [25.5, -8, z + 0.02],
  }
}
