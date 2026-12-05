// Открытый урок: слайды листаются щелчками, объекты живут на одном листе и переезжают между ними.
import './fonts.css'
import './style.css'
import * as THREE from 'three'
import { CLOCK } from '../materials.js'
import { skyEnvironment } from '../atmosphere.js'
import { createPipeline } from './pipeline.js'
import { createStage, ease } from './stage.js'
import { CATALOG } from './catalog.js'
import { SLIDES } from './lesson.js'

const ELEVATION = THREE.MathUtils.degToRad(33)
const params = new URLSearchParams(location.search)
const STILL = params.has('still')
const $ = (id) => document.getElementById(id)
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))

await Promise.all(['600 64px "Cormorant Garamond"', '400 16px "PT Mono"', '600 24px "Golos Text"', '400 24px "Golos Text"'].map((f) => document.fonts.load(f, 'Қазақ тілі Әә Ғғ Ңң Өө Ұұ Үү Һһ Іі Abc 123')))

const canvas = $('c')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap
renderer.shadowMap.autoUpdate = false

const scene = new THREE.Scene()
scene.environment = skyEnvironment(renderer)
scene.environmentIntensity = 0.36

const sun = new THREE.DirectionalLight('#ffe2b8', 3.5)
sun.castShadow = true
sun.shadow.mapSize.set(4096, 4096)
sun.shadow.bias = -0.00025
sun.shadow.normalBias = 0.028
sun.shadow.radius = 2.2
// тёплый отсвет от бумаги подсвечивает корни, дно капли и низ скал
const bounce = new THREE.DirectionalLight('#ffd9b4', 0.95)
bounce.position.set(0.55, -0.42, 0.72)
scene.add(sun, sun.target, bounce, new THREE.HemisphereLight('#c4dcff', '#8d7556', 1.25))

const camera = new THREE.PerspectiveCamera(19, 16 / 9, 20, 260)
const pipeline = createPipeline(renderer, scene, camera)
const stage = createStage({ renderer, scene, camera, pipeline, catalog: CATALOG, sun, names: $('names') })

// ── листы ──────────────────────────────────────────────────────────────────────
const sheets = SLIDES.map((s) => {
  const el = document.createElement('section')
  el.className = 'sheet'
  el.id = `sl-${s.id}`
  el.innerHTML = s.html ?? ''
  $('sheets').append(el)
  s.pins?.forEach((p) => {
    const pin = document.createElement('div')
    pin.className = `pin ${p.side ?? 'right'}`
    pin.dataset.at = p.from ?? 0
    pin.innerHTML = `<u></u><div><b>${p.text}</b>${p.note ? `<small data-at="${p.noteAt ?? p.from ?? 0}">${p.note}</small>` : ''}</div>`
    el.append(pin)
    p.el = pin
  })
  s.mount?.(el, { refresh })
  return el
})
const list = (v) => v.split(',').map(Number)
function reveal(el, step) {
  for (const n of el.querySelectorAll('[data-at]')) n.classList.toggle('in', step >= Number(n.dataset.at))
  for (const n of el.querySelectorAll('[data-only]')) n.classList.toggle('in', list(n.dataset.only).includes(step))
  for (const n of el.querySelectorAll('[data-up]')) n.classList.toggle('up', step >= Number(n.dataset.up))
  el.dataset.step = step
}

const spot = new THREE.Vector3()
function placePins(slide) {
  for (const p of slide.pins ?? []) {
    const thing = stage.things.get(p.obj)
    if (!thing?.built) continue
    thing.group.updateMatrixWorld()
    spot.set(...p.at).applyMatrix4(thing.group.matrixWorld).project(camera)
    const x = (spot.x * 0.5 + 0.5) * width, y = (0.5 - spot.y * 0.5) * height
    p.el.style.transform = `translate(${x}px, ${y}px)`
    if (p.column) p.el.style.setProperty('--reach', `${Math.max(12, p.column * width - x)}px`)
  }
}

// ── ход урока ──────────────────────────────────────────────────────────────────
let at = 0, step = 0
const blank = { wide: 55.5, tall: 24, y: 0.7, shiftX: 0, table: -9.5, grid: 0, lab: 86.4 }
const viewOf = (s, k) => ({ ...blank, ...(typeof s.view === 'function' ? s.view(k) : s.view) })
const first = viewOf(SLIDES[0], 0)
const cam = { from: { ...first }, to: first, t: 1, now: { ...first } }

function go(i, k = 0, instant = false) {
  i = Math.min(SLIDES.length - 1, Math.max(0, i))
  const slide = SLIDES[i]
  k = Math.min(slide.steps - 1, Math.max(0, k))
  const moved = i !== at
  stage.arrange(slide.cast?.(k) ?? {}, instant)
  const view = viewOf(slide, k)
  cam.from = { ...cam.now }
  cam.to = view
  cam.t = instant ? 1 : 0
  if (instant) cam.now = { ...view }
  document.documentElement.style.setProperty('--lab', `${view.lab}%`)
  sheets.forEach((el, n) => {
    el.classList.toggle('on', n === i)
    if (n === i) reveal(el, k)
  })
  at = i
  step = k
  document.body.dataset.slide = slide.id
  document.body.dataset.step = k
  $('count').textContent = `${i + 1} / ${SLIDES.length}`
  for (const b of $('menu').querySelectorAll('button')) b.classList.toggle('here', Number(b.dataset.i) === i)
  if (moved || instant) SLIDES.forEach((s, n) => n !== i && s.leave?.(sheets[n]))
  slide.show?.(sheets[i], k)
}

// упражнение изменило ответы: тот же щелчок, но объекты и кадр пересчитываются
function refresh() {
  const slide = SLIDES[at]
  stage.arrange(slide.cast?.(step) ?? {})
  cam.from = { ...cam.now }
  cam.to = viewOf(slide, step)
  cam.t = 0
  reveal(sheets[at], step)
}

const next = () => {
  if (step < SLIDES[at].steps - 1) go(at, step + 1)
  else if (at < SLIDES.length - 1) go(at + 1, 0)
}
const back = () => {
  if (step > 0) go(at, step - 1)
  else if (at > 0) go(at - 1, SLIDES[at - 1].steps - 1)
}

SLIDES.forEach((s, i) => {
  const b = document.createElement('button')
  b.dataset.i = i
  b.innerHTML = `<i>${i + 1}</i>${s.title}`
  b.addEventListener('click', () => { go(i); $('menu').classList.remove('open') })
  $('menu').append(b)
})
$('count').addEventListener('click', () => $('menu').classList.toggle('open'))

let typed = ''
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  const k = e.key.toLowerCase()
  if (SLIDES[at].key?.(k, sheets[at])) { e.preventDefault(); return }
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) {
    if (e.key === 'Enter' && typed) { go(Number(typed) - 1); typed = '' } else next()
  } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) back()
  else if (/^\d$/.test(k)) { typed = (typed + k).slice(-2); setTimeout(() => (typed = ''), 2500) }
  else if (k === 'r' || k === 'к') go(0)
  else if (k === 'm' || k === 'ь') $('menu').classList.toggle('open')
  else if (k === 'escape') $('menu').classList.remove('open')
  else if (k === 'f' || k === 'а') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
  else return
  e.preventDefault()
})
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return
  if ($('menu').classList.contains('open')) $('menu').classList.remove('open')
  else next()
})

// ── кадр ───────────────────────────────────────────────────────────────────────
let width = 0, height = 0
function frameCamera() {
  const v = cam.now
  const aspect = width / height
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const dist = Math.max(v.wide / 2 / (half * aspect), v.tall / 2 / half)
  const target = new THREE.Vector3(0, v.y, 0)
  camera.aspect = aspect
  camera.position.set(0, v.y + Math.sin(ELEVATION) * dist, Math.cos(ELEVATION) * dist)
  camera.near = Math.max(1, dist - 48)
  camera.far = dist + 140
  camera.lookAt(target)
  camera.setViewOffset(width, height, -width * v.shiftX, 0, width, height)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  pipeline.table.value = v.table
  pipeline.grid.value = v.grid
}

function resize() {
  width = window.innerWidth
  height = window.innerHeight
  const quality = STILL ? 2 : Math.min(1.5, Math.max(window.devicePixelRatio || 1, 1.25))
  renderer.setPixelRatio(quality)
  renderer.setSize(width, height)
  pipeline.setSize(Math.round(width * quality), Math.round(height * quality), quality * THREE.MathUtils.clamp(Math.min(width / 1920, height / 1080), 0.75, 1.6))
}

function advance(dt, time) {
  if (cam.t < 1) cam.t = Math.min(1, cam.t + dt / 1.35)
  const k = ease(cam.t)
  for (const key in cam.to) cam.now[key] = THREE.MathUtils.lerp(cam.from[key], cam.to[key], k)
  frameCamera()
  stage.advance(dt, time, width)
  placePins(SLIDES[at])
  SLIDES[at].tick?.(sheets[at], dt, step)
}

let clock = 0, last = performance.now()
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000) // на слабом ноутбуке переход не должен тянуться
  last = now
  if (!STILL) {
    clock += dt
    CLOCK.value = clock
    advance(dt, clock)
  }
  pipeline.render(clock)
  requestAnimationFrame(frame)
}

// ── запуск ─────────────────────────────────────────────────────────────────────
resize()
window.addEventListener('resize', () => {
  resize()
  if (STILL) advance(0, clock)
})

// снимки: ?still&s=id&k=щелчок; переход: ?still&from=id&fk=0&s=id&k=1&t=0.9
const index = (v, d) => {
  if (v === null) return d
  const n = SLIDES.findIndex((s) => s.id === v)
  return n >= 0 ? n : Number(v)
}
const start = index(params.get('s'), 0), startStep = Number(params.get('k') ?? 0)

if (STILL) {
  document.documentElement.classList.add('still')
  clock = Number(params.get('clock') ?? 3.2)
  if (params.has('from')) {
    go(index(params.get('from'), 0), Number(params.get('fk') ?? 0), true)
    advance(0, clock)
    go(start, startStep)
    for (let t = 0; t < Number(params.get('t') ?? 1); t += 1 / 60) {
      clock += 1 / 60
      advance(1 / 60, clock)
    }
  } else {
    go(start, startStep, true)
    advance(0, clock)
    advance(0, clock)
  }
  CLOCK.value = clock
} else {
  const order = [...new Set(SLIDES.flatMap((s) => Array.from({ length: s.steps }, (_, k) => Object.keys(s.cast?.(k) ?? {})).flat()))]
  const bar = $('load')
  for (let i = 0; i < order.length; i++) {
    bar.style.setProperty('--done', i / order.length)
    await nextFrame()
    stage.build(order[i])
  }
  bar.style.setProperty('--done', 1)
  await nextFrame()
  stage.warm()
  go(start, startStep)
  advance(0, 0)
}
pipeline.render(clock)
requestAnimationFrame((t) => {
  last = t
  frame(t)
  document.documentElement.classList.add('ready')
  window.__ready = true
})
window.__slide = { go, next, back, stage, renderer }
