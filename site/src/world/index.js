// Собирает долину и умеет отвечать, какое место под курсором.
import * as THREE from 'three'
import { strataMaterial } from '../materials.js'
import { skyDome } from '../atmosphere.js'
import { terrainTextures, terrainMesh, height, regionAt, outside } from './terrain.js'
import { createCut, CUT_PLANE } from './cut.js'
import { createScenario } from './scenario.js'
import * as O from './objects.js'

// номера объектов → место
const BY_ID = [
  [10, 19, 'underground'], [20, 22, 'water'], [30, 33, 'quarry'], [40, 43, 'farm'],
  [50, 53, 'pasture'], [60, 62, 'forest'], [70, 74, 'city'], [80, 82, 'wind'],
]
export const idsOf = (key) => BY_ID.filter((r) => r[2] === key).flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))

export function buildWorld(scene, M) {
  const sky = skyDome()
  scene.add(sky)
  const land = new THREE.Group() // всё, что режется и уходит вниз
  scene.add(land)
  const maps = terrainTextures()
  const ground = terrainMesh(maps.color, 2)
  land.add(ground)
  const ticks = []
  const parts = {}
  for (const name of ['water', 'dam', 'powerLine', 'quarry', 'farm', 'pasture', 'forest', 'city', 'turbines', 'farland']) {
    const out = O[name](land, M)
    parts[name] = out ?? {}
    if (out?.ticks) ticks.push(...out.ticks)
  }
  const scenario = createScenario(land, M, { ...parts, ground })
  const section = new THREE.MeshStandardMaterial({ color: '#2b7f95', roughness: 0.25, metalness: 0.15, side: THREE.DoubleSide })
  const cut = createCut(land, strataMaterial, section)

  const shared = [CUT_PLANE]
  land.traverse((o) => {
    for (const m of [o.material].flat()) {
      if (!m) continue
      m.clippingPlanes = shared
      m.clipShadows = true
    }
  })

  // дома и ветряки «дырявые»: щелчок между ними должен попадать в них же, а не в землю позади
  const zone = (key, x0, x1, z0, z1, h) => {
    const y = height((x0 + x1) / 2, (z0 + z1) / 2)
    return [key, new THREE.Box3(new THREE.Vector3(x0, y - 0.2, z0), new THREE.Vector3(x1, y + h, z1))]
  }
  const ZONES = [
    zone('city', 11, 31.8, -16.5, -6.5, 3),
    zone('wind', -3.4, 10.5, -17.6, -15.2, 8),
  ]
  const inside = new THREE.Vector3()

  const p = new THREE.Vector3()
  // луч мыши до поверхности: шагаем, пока не уйдём под землю
  function groundHit(ray) {
    let prev = 6
    for (let t = 6; t < 240; t += 0.7) {
      ray.at(t, p)
      if (p.y <= 14 && p.y <= height(p.x, p.z)) {
        let a = prev, b = t
        for (let i = 0; i < 8; i++) {
          const m = (a + b) / 2
          ray.at(m, p)
          if (p.y <= height(p.x, p.z)) b = m
          else a = m
        }
        return ray.at(b, new THREE.Vector3())
      }
      prev = t
    }
    return null
  }

  return {
    ink: maps.ink,
    land,
    cut,
    sky,
    scenario,
    tick(t) {
      for (const f of ticks) f(t)
      scenario.tick(t)
    },
    /** Ключ места по номеру объекта и лучу мыши. */
    placeAt(id, ray) {
      const hit = BY_ID.find(([a, b]) => id >= a && id <= b)
      if (hit) return hit[2]
      if (id !== 2 && id !== 3) return null
      const q = groundHit(ray)
      const far = q ? ray.origin.distanceTo(q) : Infinity
      const tall = ZONES.find(([, box]) => ray.intersectBox(box, inside) && ray.origin.distanceTo(inside) < far)
      if (tall) return tall[0]
      if (!q || outside(q.x, q.z) > 1) return id === 3 && q && q.x > -24 && q.x < 0 && q.z > -14 && q.z < 22 ? 'water' : null
      const where = regionAt(q.x, q.z)
      return where === 'wind' && Math.hypot(q.x - 3.5, q.z + 16) > 7 ? 'pasture' : where
    },
  }
}
