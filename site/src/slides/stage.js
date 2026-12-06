// Лист с объектами: собирает их, двигает между слайдами, оживляет и раздаёт места в пайплайне.
import * as THREE from 'three'
import { Model } from './geo.js'
import { createKit } from './materials.js'
import { bakeAO } from './ao.js'
import { COUNT } from './pipeline.js'
import { CHANNELS } from './morph.js'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
export const ease = (t) => t * t * (3 - 2 * t)
const backOut = (t) => 1 + 1.9 * (t - 1) ** 3 + 0.9 * (t - 1) ** 2
const approach = (v, to, step) => (v < to ? Math.min(to, v + step) : Math.max(to, v - step))
const place = (c) => ({ x: c.x ?? 0, y: c.y ?? 0, z: c.z ?? 0, s: c.s ?? 1, yaw: c.yaw ?? 0, tilt: c.tilt ?? 0 })
const channelsOf = (c) => Array.from({ length: CHANNELS }, (_, i) => c.ch?.[i] ?? 0)

export function createStage({ renderer, scene, camera, pipeline, catalog, sun, names }) {
  const things = new Map()
  const ids = Object.keys(catalog)

  const thing = (id) => {
    let t = things.get(id)
    if (!t) {
      t = { id, seed: ids.indexOf(id), built: false, want: false, appear: 0, alive: 0, aliveTo: 1, wait: 0, mix: 1, from: place({}), to: place({}), now: place({}), chTo: channelsOf({}), chDur: 2.6, enter: 'rise', label: null, el: null }
      things.set(id, t)
    }
    return t
  }

  /** Собирает объект: неподвижное тело и живые части, у каждой своя запечённая тень. */
  function build(id) {
    const t = thing(id)
    if (t.built) return t
    const spec = catalog[id]
    if (!spec) throw new Error(`Нет объекта «${id}»`)
    const began = performance.now()
    const kit = createKit()
    const model = new Model(t.seed)
    const movers = []
    const info = spec.build(model, { mover: (make, tick, o = {}) => movers.push({ make, tick, ...o }) })
    const body = model.build(kit)
    const baked = bakeAO(renderer, body, { size: spec.map ?? 1024, samples: spec.samples ?? 56, all: info.shadeAll })
    const group = new THREE.Group()
    group.add(body)
    const bounds = new THREE.Box3().setFromObject(body)
    const live = movers.map(({ make, tick, ao = true }) => {
      const sub = new Model(t.seed)
      make(sub)
      const g = sub.build(kit)
      if (ao) bakeAO(renderer, g, { samples: 24, size: 512 })
      group.add(g)
      return { g, tick }
    })
    if (bounds.isEmpty()) bounds.set(new THREE.Vector3(-1, -1, -1), new THREE.Vector3(1, 1, 1))
    group.visible = false
    scene.add(group)
    Object.assign(t, { built: true, ms: Math.round(performance.now() - began), group, live, kit, info, baked, low: info.low ?? bounds.min.y - (info.under ?? 0.3), high: info.high ?? bounds.max.y + (info.over ?? 0.4) })
    return t
  }

  /** Новое состояние листа: что где стоит, что ожило и какие перемены идут. */
  function arrange(cast, instant = false) {
    for (const id in cast) build(id)
    const leaving = [...things.values()].some((t) => t.want && !cast[t.id])
    for (const id in cast) {
      const c = cast[id], t = thing(id)
      const to = place(c)
      t.chTo = channelsOf(c)
      t.chDur = c.dur ?? 2.6
      if (!t.want && t.appear < 0.001) {
        // c.from — откуда объект вылетает при появлении (приближение по масштабу)
        t.from = c.from ? place({ ...c, ...c.from }) : to
        t.to = to
        t.now = { ...t.from }
        t.mix = c.from ? 0 : 1
        t.alive = 0
        t.enter = c.enter ?? 'rise'
        t.wait = (leaving ? 0.55 : 0.12) + (c.delay ?? 0)
        t.kit.channels.value = c.chFrom ? channelsOf({ ch: c.chFrom }) : [...t.chTo]
        // slide — вынимается из другого объекта: сразу цветной, без всплытия; home — куда вернуться
        t.home = t.enter === 'slide' ? t.from : null
        if (t.home) { t.appear = 1; t.alive = c.alive ?? 1; t.wait = 0 }
      } else {
        t.from = { ...t.now }
        t.to = to
        t.mix = 0
        if (!t.want) t.wait = 0
      }
      t.want = true
      t.aliveTo = c.alive ?? 1
      t.label = c.label ?? null
      if (instant) {
        t.from = t.to = t.now = to
        t.mix = 1
        t.appear = 1
        t.alive = t.aliveTo
        t.wait = 0
        t.kit.channels.value = [...t.chTo]
      }
    }
    for (const t of things.values()) {
      if (cast[t.id]) continue
      if (t.want && t.home) { t.from = { ...t.now }; t.to = t.home; t.mix = 0 }
      t.want = false
      if (instant) t.appear = t.alive = 0
    }
  }

  const point = new THREE.Vector3()
  const SUN = new THREE.Vector3(-0.52, 0.72, 0.46).normalize()
  let span = 0

  function label(t, x, width) {
    if (t.label && !t.el) {
      t.el = document.createElement('div')
      t.el.className = 'name'
      names.append(t.el)
    }
    if (!t.el) return
    if (t.label) {
      const key = JSON.stringify(t.label)
      if (t.el.dataset.key !== key) {
        t.el.dataset.key = key
        const { num, text, note } = t.label
        t.el.innerHTML = `${num ? `<i>${num}</i>` : ''}<b>${text}</b>${note ? `<small>${note}</small>` : ''}`
      }
      t.el.style.left = `${x * width}px`
    }
    t.el.classList.toggle('on', Boolean(t.want && t.label && t.appear > 0.8 && (t.alive > 0.5 || t.aliveTo === 0)))
  }

  function advance(dt, time, width) {
    let slot = 0, reach = 14
    for (const t of things.values()) {
      if (!t.built) continue
      if (t.want) {
        if (t.wait > 0) t.wait -= dt
        else {
          t.appear = Math.min(1, t.appear + dt / (t.enter === 'drop' ? 1.4 : 1.15))
          if (t.appear > 0.55) t.alive = approach(t.alive, t.aliveTo, dt / (t.alive < t.aliveTo ? (t.enter === 'drop' ? 2.3 : 1.8) : 0.8))
        }
      } else {
        t.alive = Math.max(0, t.alive - dt / (t.home ? 3 : 0.6))
        t.appear = Math.max(0, t.appear - dt / (t.home ? 0.85 : 0.95))
      }
      if (!(t.want && t.wait > 0 && t.appear < 0.001)) t.mix = Math.min(1, t.mix + dt / 1.35)
      const k = ease(t.mix)
      for (const key in t.to) t.now[key] = THREE.MathUtils.lerp(t.from[key], t.to[key], k)
      if (t.mix >= 1) t.now = { ...t.to }
      const ch = t.kit.channels.value
      if (t.appear > 0.6 || !t.want) for (let i = 0; i < CHANNELS; i++) ch[i] = approach(ch[i], t.chTo[i], dt / t.chDur)

      const shown = t.appear > 0.001 && slot < COUNT
      t.group.visible = shown
      const p = t.now
      point.set(p.x, p.y, p.z).project(camera)
      const sx = point.x * 0.5 + 0.5
      label(t, sx, width)
      if (!shown) continue
      const lift = t.enter === 'drop' ? 31 * (1 - t.appear) ** 3 : t.enter === 'pop' || t.home ? 0 : -19 * (1 - backOut(t.appear))
      const grow = t.home ? Math.max(0.001, ease(clamp01(t.appear * 2.6))) : t.enter === 'pop' ? Math.max(0.001, backOut(t.appear)) : t.enter === 'drop' ? 1 : 0.82 + 0.18 * ease(t.appear)
      const size = p.s * grow
      const y = p.y + lift + Math.sin(time * 0.62 + t.seed * 1.8) * (t.info.float ?? 0.16) * t.alive * Math.min(1, p.s)
      t.group.position.set(p.x, y, p.z)
      t.group.rotation.set(p.tilt, p.yaw + (t.info.spin ?? 0) * time, 0, 'YXZ')
      t.group.scale.setScalar(size)
      for (const part of t.live) part.tick(part.g, time, ch)
      const [rx, rz, cx = 0] = t.info.foot
      t.kit.slot.value = slot
      pipeline.spot[slot].set(p.x, p.z, t.group.rotation.y, 0)
      pipeline.box[slot].set(y + t.low * size, y + t.high * size, 0, 0)
      pipeline.foot[slot].set(rx * size, rz * size, cx * size, 0)
      pipeline.state[slot].set(ease(t.alive), 0, sx, ease(clamp01(t.appear * 1.25 - 0.1)))
      reach = Math.max(reach, Math.abs(p.x) + rx * size + 2, Math.abs(p.z) + rz * size + 2)
      slot++
    }
    for (; slot < COUNT; slot++) pipeline.state[slot].set(0, 0, -9, 0)
    frameShadows(Math.min(34, Math.ceil(reach)))
  }

  // тени солнца подгоняются под то, что сейчас на листе
  function frameShadows(next) {
    if (next === span) return
    span = next
    sun.position.copy(SUN).multiplyScalar(80)
    Object.assign(sun.shadow.camera, { left: -span, right: span, top: Math.min(span + 2, 22), bottom: -Math.min(span + 2, 22), near: 25, far: 145 })
    sun.shadow.camera.updateProjectionMatrix()
  }

  /** Один холостой кадр со всеми объектами, чтобы шейдеры собрались до начала урока. */
  function warm() {
    const seen = []
    for (const t of things.values()) {
      if (!t.built) continue
      seen.push([t, t.group.visible])
      t.group.visible = true
    }
    pipeline.render(0)
    for (const [t, v] of seen) t.group.visible = v
  }

  const calm = () => [...things.values()].every((t) => !t.want || (t.appear >= 1 && t.mix >= 1))

  return { build, arrange, advance, warm, calm, things }
}
