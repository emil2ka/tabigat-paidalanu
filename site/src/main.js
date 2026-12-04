import './style.css'
import * as THREE from 'three'
import { makeMaterials, CLOCK } from './materials.js'
import { buildWorld, idsOf } from './world/index.js'
import { layerPoints } from './world/cut.js'
import { X1, Z1 } from './world/terrain.js'
import { skyEnvironment, SUN_DIR } from './atmosphere.js'
import { createPipeline } from './pipeline.js'
import { createRig } from './camera.js'
import { createOverlay } from './overlay.js'
import { createGis, GIS_Y } from './gis.js'
import { createDeck, slideIndex, HOME, REST, DRAW, REAL } from './deck.js'
import { place, GIS } from './content.js'

const params = new URLSearchParams(location.search)
const STILL = params.has('still') // неподвижный кадр без открытия: для снимков
const root = document.documentElement
if (STILL) root.classList.add('still')
const $ = (id) => document.getElementById(id)

await Promise.all(
  ['400 64px "Golos Text"', '600 64px "Golos Text"', '600 64px "Cormorant Garamond"', '400 16px "PT Mono"'].map((f) =>
    document.fonts.load(f, 'Қазақ тілі Әә Ғғ Ңң Өө Ұұ Үү Һһ Іі Abc 123'),
  ),
)

const canvas = $('c')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap
renderer.shadowMap.autoUpdate = false
renderer.localClippingEnabled = true

const scene = new THREE.Scene()
const HAZE = new THREE.Color('#bfc0c6')
scene.background = HAZE
scene.fog = new THREE.Fog(HAZE, 105, 330)
scene.environment = skyEnvironment(renderer)
scene.environmentIntensity = 0.42

const sun = new THREE.DirectionalLight('#ffd3a0', 3.5)
sun.position.copy(SUN_DIR).multiplyScalar(120)
sun.castShadow = true
sun.shadow.mapSize.set(4096, 4096)
Object.assign(sun.shadow.camera, { left: -58, right: 58, top: 46, bottom: -46, near: 30, far: 250 })
sun.shadow.bias = -0.0004
sun.shadow.normalBias = 0.065
sun.shadow.radius = 2.4
scene.add(sun, sun.target, new THREE.HemisphereLight('#a9ceff', '#9a7a52', 1.35))

const world = buildWorld(scene, makeMaterials())
const camera = new THREE.PerspectiveCamera(40, 16 / 9, 4, 700)
const pipeline = createPipeline(renderer, scene, camera)
pipeline.collectHidden()
pipeline.setMap(world.ink)
const rig = createRig(camera, HOME)
const gis = createGis()

// луч — вертикальная плоскость; справа от неё «реальность»
const NORMAL = new THREE.Vector3(Math.cos(0.31), 0, -Math.sin(0.31)).normalize()
const clamp = THREE.MathUtils.clamp
const lerp = THREE.MathUtils.lerp
const clamp01 = (x) => clamp(x, 0, 1)
const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2)
const seg = (t, a, b) => ease(clamp01((t - a) / (b - a)))
const soft = (u) => u * u * (3 - 2 * u)

let draw = 1, clock = STILL ? 3.2 : 0
const plane = { cur: DRAW, from: DRAW, to: DRAW, t: 1, dur: 2, held: false }
const intro = { on: false, t: 0 }
const spots = new Map() // круги «настоящего»: хозяйство → состояние
const cut = { want: false, t: 0, z: 9.2, zTo: 9.2, labelled: null }
const mood = { bad: 0, good: 0 }
const ring = { amt: 0, last: null }
let now = null // что просит текущий лист
let poseKey = ''
let labels = []
let gisUp = false

const edge = (v) => clamp(v, -92, 92) // дальше края кадра луч не уводим
function sendPlane(to, dur = 1.6) {
  Object.assign(plane, { from: edge(plane.cur), to, t: 0, dur, held: false })
}

const stage = {
  still: STILL,
  apply(next) {
    const changed = !now || now.key !== next.key
    now = next
    const cutShort = intro.on && !next.cover // ушли с обложки, не досмотрев открытие
    if (cutShort) skipIntro()
    const key = next.poseKey ?? JSON.stringify(next.pose)
    if (key !== poseKey) {
      poseKey = key
      if (!intro.on) rig.go(next.pose, STILL ? 0.01 : next.dur ?? 1.9)
      rig.autoSpin(next.spin ?? 0)
    }
    if (!intro.on && (cutShort || plane.to !== next.beam || (changed && plane.held))) sendPlane(next.beam)

    const wanted = next.spots ?? []
    for (const s of spots.values()) s.want = false
    wanted.forEach((k, i) => {
      const s = spots.get(k)
      if (s) s.want = true
      else spots.set(k, { k: 0, age: 0, want: true, delay: i * (next.stagger ?? 0.18) + 0.25 })
    })

    cut.want = next.cut != null
    if (cut.want) {
      cut.zTo = next.cut
      if (cut.t === 0) cut.z = next.cut
    }

    const wait = cut.want ? (1 - cut.t) * 2.5 : 0
    labels = (next.labels ?? []).map((l) => ({ ...l, delay: (l.delay ?? 0.7) + wait }))
    if (next.gis) {
      GIS.layers.forEach((text, i) => labels.push({ id: `gis-${i}`, text, style: 'chip', at: [X1, GIS_Y[i], Z1], dx: 1.6, dy: 0.2, side: 1, delay: 1.5 + i * 0.42 }))
    }
    cut.labelled = null
    overlay.set({ labels })
  },
}

const overlay = createOverlay($('draw'), camera, (key) => deck.pick(key))
const deck = createDeck(stage)

// ── открытие: лист вычерчивается, луч проходит и встаёт посередине ──────────────
function replay() {
  deck.goto(0)
  intro.on = true
  intro.t = 0
  plane.cur = DRAW
  rig.jump({ ...HOME, az: HOME.az + 0.16, el: HOME.el + 0.1, dist: HOME.dist * 1.08 })
  rig.go(HOME, 7.4)
  root.classList.remove('shown')
  for (const l of labels) l.delay = 0
}

function introFrame(dt) {
  intro.t += dt
  const t = intro.t
  draw = seg(t, 0.15, 3.0)
  let off = DRAW
  if (t > 2.9) off = lerp(90, -52, seg(t, 2.9, 5.6))
  if (t > 5.9) off = lerp(-52, REST, seg(t, 5.9, 7.5))
  plane.cur = off
  if (t > 7.5) {
    intro.on = false
    draw = 1
    Object.assign(plane, { cur: REST, from: REST, to: REST, t: 1 })
  }
}
const skipIntro = () => {
  if (!intro.on) return
  intro.on = false
  draw = 1
  root.classList.add('shown')
}

// ── мышь и клавиши ─────────────────────────────────────────────────────────────
const pointer = { x: 0, y: 0, down: false, moved: false, sx: 0, sy: 0, lx: 0, ly: 0, dirty: false, inside: false, mode: null }
const ray = new THREE.Raycaster()
const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1)
const wallPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
const hit = new THREE.Vector3(), ndc = new THREE.Vector2()
let width = 1, height = 1
let hover = null, hoverAmt = 0, hoverShown = null

const aim = (x, y) => ray.setFromCamera(ndc.set((x / width) * 2 - 1, -(y / height) * 2 + 1), camera)
function placeAt(x, y) {
  const id = pipeline.pick(x / width, y / height)
  aim(x, y)
  return world.placeAt(id, ray.ray)
}

function dragBeam(x, y) {
  aim(x, y)
  wallPlane.constant = -cut.z
  if (!ray.ray.intersectPlane(cut.want ? wallPlane : floor, hit)) return
  skipIntro()
  const off = clamp(hit.dot(NORMAL), -56, 56)
  Object.assign(plane, { from: plane.cur, to: off, t: 0, dur: 0.18, held: true })
}

canvas.addEventListener('pointerdown', (e) => {
  Object.assign(pointer, { down: true, moved: false, mode: null, sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY })
  canvas.setPointerCapture(e.pointerId)
  document.activeElement?.blur?.()
})
canvas.addEventListener('pointermove', (e) => {
  Object.assign(pointer, { x: e.clientX, y: e.clientY, dirty: true, inside: true })
  rig.pointer.x = (e.clientX / width) * 2 - 1
  rig.pointer.y = (e.clientY / height) * 2 - 1
  if (!pointer.down) return
  const dx = e.clientX - pointer.sx, dy = e.clientY - pointer.sy
  if (!pointer.moved && Math.hypot(dx, dy) > 6) {
    pointer.moved = true
    pointer.mode = now.card || now.gis ? 'orbit' : cut.want && Math.abs(dy) > Math.abs(dx) ? 'knife' : 'beam'
  }
  if (!pointer.moved) return
  if (pointer.mode === 'beam') dragBeam(e.clientX, e.clientY)
  else if (pointer.mode === 'knife') deck.moveKnife(cut.zTo + (e.clientY - pointer.ly) * (34 / height))
  else rig.orbit(-(e.clientX - pointer.lx) * 0.0052, (e.clientY - pointer.ly) * 0.0042)
  pointer.lx = e.clientX
  pointer.ly = e.clientY
})
canvas.addEventListener('pointerup', (e) => {
  pointer.down = false
  if (pointer.moved || cut.want) return
  skipIntro()
  deck.pick(placeAt(e.clientX, e.clientY))
})
canvas.addEventListener('pointercancel', () => (pointer.down = false))
canvas.addEventListener('pointerleave', () => (pointer.inside = false))
canvas.addEventListener('dblclick', () => rig.reset())
canvas.addEventListener('wheel', (e) => {
  e.preventDefault()
  rig.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0011))
}, { passive: false })

const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.())
const act = (el, f) => el.addEventListener('click', (e) => { e.currentTarget.blur(); skipIntro(); f() })
act($('bPrev'), () => deck.prev())
act($('bNext'), () => deck.next())
act($('bFull'), fullscreen)
act($('bReplay'), replay)

window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if ((e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) || e.target.tagName === 'INPUT') return
  const k = e.key.toLowerCase()
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { skipIntro(); deck.next() }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { skipIntro(); deck.prev() }
  else if (e.key === 'Escape') deck.close()
  else if (e.key === 'Home') deck.goto(0)
  else if (e.key === 'End') deck.goto(99)
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') rig.reset()
  else if (k === 'f' || k === 'а') fullscreen()
  else if (k === 'r' || k === 'к') replay()
  else return
  e.preventDefault()
})

// ── кадр ───────────────────────────────────────────────────────────────────────
let quality = STILL ? 1.5 : Math.min(1.75, Math.max(window.devicePixelRatio || 1, 1.4))

function resize() {
  width = window.innerWidth
  height = window.innerHeight
  renderer.setPixelRatio(quality)
  renderer.setSize(width, height)
  const css = quality * clamp(Math.min(width / 1920, height / 1080), 0.75, 1.6)
  pipeline.setSize(Math.round(width * quality), Math.round(height * quality), css)
  overlay.resize(width, height)
}

let view = { elevation: 0.5, far: 1 }
let knife = [0, 0, 0, 0]
const cutState = { on: false, z: 9.2, drop: 0, depth: 49.5, land: world.land, wall: world.cut.wall, skip: [world.sky] }

function simulate(dt) {
  clock += dt
  CLOCK.value = clock
  deck.tick(dt)

  if (intro.on) introFrame(dt)
  else if (plane.t < 1) {
    plane.t = Math.min(1, plane.t + dt / plane.dur)
    plane.cur = plane.t >= 1 ? plane.to : lerp(plane.from, edge(plane.to), ease(plane.t))
  } else plane.cur = plane.to + (Math.abs(plane.to) < 60 && !plane.held && !STILL ? Math.sin(clock * 0.7) * 0.5 : 0)
  if (!intro.on || intro.t > 1.2) root.classList.add('shown')

  // круги вокруг мест: нужные растут, прежние гаснут
  const list = []
  for (const [key, s] of spots) {
    if (s.want) s.age += dt
    s.k = clamp01(s.k + (s.want ? (s.age >= s.delay ? dt / 1.8 : 0) : -dt / 0.8))
    if (!s.k && !s.want) { spots.delete(key); continue }
    const [x, z, r] = place(key).ring
    if (s.k > 0) list.push([x, z, r * ease(clamp01((s.k - 0.08) / 0.92)), s.k < 0.999 ? 1 : 0])
  }
  pipeline.setSpots(list)

  // разрез: черта пробегает по земле, передняя часть уходит вниз
  cut.t = clamp01(cut.t + (cut.want ? dt / 3.2 : -dt / 2.1))
  cut.z += (cut.zTo - cut.z) * Math.min(1, dt * 3.4)
  if (cut.want) rig.follow(cut.z)
  cutState.on = cut.t > 0.24
  cutState.z = cut.z
  cutState.drop = 50 * ease(clamp01((cut.t - 0.26) / 0.66))
  world.cut.wall.visible = cutState.on
  // режем ровно по стенке: расхождение в сотые доли прятало бы её целиком
  if (cutState.on) cutState.z = world.cut.setZ(cut.z)
  const amount = cut.t <= 0.001 ? 0 : 1 - clamp01((cut.t - 0.34) / 0.3)
  knife = [cut.z, lerp(-66, 68, seg(cut.t, 0.01, 0.27)), amount, 0]
  if (cut.want && (cut.labelled === null || Math.abs(cut.labelled - cut.z) > 0.05)) {
    cut.labelled = cut.z
    const at = layerPoints(cut.z, -15.5)
    for (const l of labels) if (l.layer) l.at = l.fixX ? [l.fixX[0], l.fixX[1], cut.z + 0.02] : at[l.layer]
  }

  // долина меняется постепенно
  const step = STILL ? 1 : dt / 2.4
  mood.bad += clamp((now.bad ?? 0) - mood.bad, -step, step)
  mood.good += clamp((now.good ?? 0) - mood.good, -step, step)
  world.scenario.set(soft(mood.bad), soft(mood.good))
  world.tick(clock)

  gisUp = gis.update(dt, now.gis ?? 0)

  view = rig.update(dt, width, height, 0.08)
  scene.fog.near = 105 * view.far
  scene.fog.far = 330 * view.far
  camera.updateMatrixWorld()

  // кольцо вокруг отмеченного или того, на что наведён курсор
  const mark = now.ring ?? (hover ? { place: hover, hover: true } : null)
  if (mark) ring.last = mark
  ring.amt = clamp01(ring.amt + (mark ? 5 : -5) * dt)
  if (ring.last) {
    const [x, z, r] = place(ring.last.place).ring
    pipeline.setRing(x, z, r * (0.9 + 0.1 * ease(ring.amt)), ring.amt, ring.last.color)
    pipeline.setHover(ring.last.hover ? idsOf(ring.last.place) : null, ring.last.hover ? ring.amt : 0)
  }
}

function render(dt) {
  pipeline.render({
    normal: NORMAL, offset: plane.cur, draw, time: clock, beam: 1,
    haze: clamp01((view.elevation - 0.2) / 0.28), isolate: 0, zoom: view.far,
    cut: cutState, knife, beamBox: cut.t > 0.3 ? [-26, 15, 40] : [-1, 18, 34],
  })
  if (gisUp) {
    renderer.autoClear = false
    renderer.setRenderTarget(null)
    const bg = scene.background
    renderer.render(gis.scene, camera)
    scene.background = bg
    renderer.autoClear = true
  }
  const ready = intro.on ? seg(intro.t, 6.6, 7.8) : 1
  overlay.update(dt, ready, () => 1)
}

let tick = 0
function hoverFrame() {
  if (pointer.dirty && !pointer.down && tick % 4 === 0) {
    pointer.dirty = false
    const open = !cut.want && !now.card && !now.gis
    const key = pointer.inside && open ? placeAt(pointer.x, pointer.y) : null
    hover = key && key !== 'underground' ? key : null
    canvas.style.cursor = hover ? 'pointer' : now.card || now.gis ? 'grab' : 'ew-resize'
  }
  if (now.card || cut.want || now.gis || (pointer.down && pointer.moved)) hover = null
  if (hover) hoverShown = hover
  hoverAmt = clamp01(hoverAmt + (hover ? 0.1 : -0.1))
  const tip = $('tip')
  if (!hover || now.quiet) tip.hidden = true
  else {
    if (tip.dataset.key !== hover) {
      tip.dataset.key = hover
      tip.innerHTML = `<b>${place(hover).title}</b><span>қарау үшін басыңыз</span>`
    }
    tip.hidden = false
    tip.style.left = `${Math.min(pointer.x + 18, width - tip.offsetWidth - 14)}px`
    tip.style.top = `${Math.max(14, pointer.y - 52)}px`
  }
}

const frames = { n: 0, sum: 0, checks: 0 }
let last = performance.now()

resize()
window.addEventListener('resize', resize)

if (STILL) {
  deck.goto(Math.max(0, slideIndex(params.get('slide') ?? 'cover')), Number(params.get('step') ?? 0))
  if (params.has('knife')) deck.moveKnife(Number(params.get('knife')))
  for (let i = 0; i < 120; i++) simulate(0.1)
  const off = params.has('off') ? Number(params.get('off')) : now.beam
  Object.assign(plane, { to: off, cur: off, t: 1, held: true })
  root.classList.add('shown')
  overlay.update(9, 1, () => 1)
} else replay()

let ready = 0
renderer.setAnimationLoop((time) => {
  const raw = time - last
  const dt = Math.min(0.05, Math.max(0, raw / 1000))
  last = time
  tick++
  simulate(STILL ? 1 / 240 : dt)
  render(STILL ? 1 : dt)
  if (!STILL) hoverFrame()

  // слабый компьютер — снижаем разрешение, чтобы не тормозило
  if (!STILL && clock > 9 && frames.checks < 4 && raw < 400) {
    frames.n++
    frames.sum += raw
    if (frames.n >= 90) {
      if (frames.sum / frames.n > 28 && quality > 0.9) {
        quality = Math.max(0.85, quality - 0.25)
        resize()
      }
      frames.n = 0
      frames.sum = 0
      frames.checks++
    }
  }

  if (++ready === 4) {
    root.classList.add('ready')
    window.__ready = true
  }
})

// для проверки из консоли
window.__deck = { goto: (id, step) => deck.goto(slideIndex(id), step), next: () => deck.next(), prev: () => deck.prev(), deck, replay }
