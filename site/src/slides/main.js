// Открытый урок: слайды листаются щелчками, объекты живут на одном листе и переезжают между ними.
// Щелчок (press) может проигрывать несколько состояний (beat) подряд: slide.flow = [[0], [1, 2], [3]].
import './fonts.css'
import './style.css'
import * as THREE from 'three'
import { CLOCK } from '../materials.js'
import { skyEnvironment } from '../atmosphere.js'
import { createPipeline } from './pipeline.js'
import { createStage, ease } from './stage.js'
import { CATALOG } from './catalog.js'
import { SLIDES } from './lesson.js'
import { slideIcon, listIcon, chevron } from './icons.js'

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
    if (p.only) pin.dataset.only = p.only
    else pin.dataset.at = p.from ?? 0
    pin.innerHTML = `<u></u><div><b>${p.text}</b>${p.note ? `<small data-at="${p.noteAt ?? p.from ?? 0}">${p.note}</small>` : ''}</div>`
    el.append(pin)
    p.el = pin
  })
  s.spots?.forEach((p) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'spot'
    b.title = p.title
    b.dataset.only = p.on
    b.innerHTML = '<i>+</i>'
    b.addEventListener('click', () => { b.blur(); peek(p.to) })
    el.append(b)
    p.el = b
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
  for (const p of slide.spots ?? []) {
    const thing = stage.things.get(p.obj)
    if (!thing?.built) continue
    thing.group.updateMatrixWorld()
    spot.set(...p.at).applyMatrix4(thing.group.matrixWorld).project(camera)
    p.el.style.left = `${(spot.x * 0.5 + 0.5) * width}px`
    p.el.style.top = `${(0.5 - spot.y * 0.5) * height}px`
  }
}

// прожектор крупного плана: цветным остаётся только то, что внутри эллипсоида, остальное — чертёж
function placeFocus() {
  const v = cam.now
  const thing = v.fobj && stage.things.get(v.fobj)
  if (!thing?.built || v.fk < 0.001) return pipeline.focus.value.set(0, 0, 0, 0)
  thing.group.updateMatrixWorld()
  spot.set(v.fx, v.fy, v.fz).applyMatrix4(thing.group.matrixWorld)
  pipeline.focus.value.set(spot.x, spot.y, spot.z, v.fk)
  pipeline.focusR.value.set(v.frx, v.fry, v.frz).multiplyScalar(thing.group.scale.x)
}

// ── ход урока ──────────────────────────────────────────────────────────────────
let at = 0, press = 0, step = 0
let queue = [], pause = 0, home = null // ждущие состояния щелчка; откуда ушли по крестику
// каждое состояние из цепочки — отдельный щелчок; состояния вне цепочки доступны только по «+»
const flowOf = (s) => (s.flow ? s.flow.flat().map((k) => [k]) : Array.from({ length: s.steps }, (_, k) => [k]))
const gapOf = (s, k) => (typeof s.gap === 'number' ? s.gap : s.gap?.[k]) ?? 2.2
const blank = { wide: 55.5, tall: 24, y: 0.7, shiftX: 0, table: -9.5, grid: 0, lab: 86.4, x: 0, z: 0, el: 33, az: 0, fk: 0, fx: 0, fy: 0, fz: 0, frx: 1, fry: 1, frz: 1, fobj: '' }
const LENS = ['fx', 'fy', 'fz', 'frx', 'fry', 'frz', 'fobj']
function viewOf(s, k) {
  const { focus, ...own } = (typeof s.view === 'function' ? s.view(k) : s.view) ?? {}
  const v = { ...blank, ...own }
  if (focus) Object.assign(v, { fk: 1, fobj: focus.obj, fx: focus.at[0], fy: focus.at[1], fz: focus.at[2], frx: focus.r[0], fry: focus.r[1], frz: focus.r[2] })
  return v
}
const first = viewOf(SLIDES[0], 0)
const cam = { from: { ...first }, to: first, t: 1, now: { ...first } }

function aim(view, moved, instant) {
  const from = { ...cam.now }
  // прожектор загорается и гаснет на месте, а не прилетает из нуля и не переезжает на другой слайд
  if (moved) from.fk = 0
  if (from.fk < 0.01) for (const key of LENS) from[key] = view[key]
  else if (!view.fk) for (const key of LENS) view[key] = from[key]
  cam.from = from
  cam.to = view
  cam.t = instant ? 1 : 0
  if (instant) cam.now = { ...view }
}

/** Показывает одно состояние слайда. */
function show(i, k = 0, instant = false) {
  i = Math.min(SLIDES.length - 1, Math.max(0, i))
  const slide = SLIDES[i]
  k = Math.min(slide.steps - 1, Math.max(0, k))
  const moved = i !== at
  stage.arrange(slide.cast?.(k) ?? {}, instant)
  const view = viewOf(slide, k)
  aim(view, moved, instant)
  document.documentElement.style.setProperty('--lab', `${view.lab}%`)
  sheets.forEach((el, n) => {
    el.classList.toggle('on', n === i)
    if (n === i) reveal(el, k)
  })
  at = i
  step = k
  document.body.dataset.slide = slide.id
  document.body.dataset.step = k
  $('count').querySelector('.no').textContent = `${i + 1} / ${SLIDES.length}`
  $('count').querySelector('.cur').textContent = slide.title
  for (const b of $('menu').querySelectorAll('button')) b.classList.toggle('here', Number(b.dataset.i) === i)
  if (moved || instant) SLIDES.forEach((s, n) => n !== i && s.leave?.(sheets[n]))
  slide.show?.(sheets[i], k)
}

function forget() {
  home = null
  document.body.classList.remove('peek')
}

/** Переход на щелчок слайда; settled — сразу в конечное состояние (так идёт «назад»). */
function go(i, p = 0, settled = false) {
  i = Math.min(SLIDES.length - 1, Math.max(0, i))
  const slide = SLIDES[i], flow = flowOf(slide)
  press = Math.min(flow.length - 1, Math.max(0, p))
  const beats = flow[press]
  forget()
  queue = settled ? [] : beats.slice(1)
  if (queue.length) pause = gapOf(slide, queue[0])
  show(i, settled ? beats.at(-1) : beats[0])
}

// крестик «+»: заглянуть в место и вернуться туда же
function peek(k) {
  if (home === null) home = step
  queue = []
  document.body.classList.add('peek')
  show(at, k)
}
function unpeek() {
  if (home === null) return false
  const k = home
  forget()
  show(at, k)
  return true
}

// упражнение изменило ответы: тот же щелчок, но объекты и кадр пересчитываются
function refresh() {
  const slide = SLIDES[at]
  stage.arrange(slide.cast?.(step) ?? {})
  aim(viewOf(slide, step), false, false)
  reveal(sheets[at], step)
}

const next = () => {
  if (unpeek()) return
  if (press < flowOf(SLIDES[at]).length - 1) go(at, press + 1)
  else if (at < SLIDES.length - 1) go(at + 1)
}
const back = () => {
  if (unpeek()) return
  if (press > 0) go(at, press - 1, true)
  else if (at > 0) go(at - 1, flowOf(SLIDES[at - 1]).length - 1, true)
}

// список слайдов справа сверху: значок, номер и название; открывается кнопкой или клавишей M
const setMenu = (on = !$('nav').classList.contains('open')) => {
  $('nav').classList.toggle('open', on)
  $('count').setAttribute('aria-expanded', String(on))
}
$('count').innerHTML = `${listIcon}<span class="no"></span><span class="cur"></span>${chevron.replace('<svg', '<svg class="chev"')}`
$('menu').innerHTML = '<p>Слайдқа өту</p>'
SLIDES.forEach((s, i) => {
  const b = document.createElement('button')
  b.dataset.i = i
  b.innerHTML = `<span class="ic">${slideIcon(s.id)}</span><i>${i + 1}</i><b>${s.title}</b>`
  b.addEventListener('click', () => { go(i); setMenu(false) })
  $('menu').append(b)
})
$('count').addEventListener('click', () => setMenu())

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
  else if (k === 'm' || k === 'ь') setMenu()
  else if (k === 'escape') { setMenu(false); unpeek() }
  else if (k === 'f' || k === 'а') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
  else return
  e.preventDefault()
})
$('close').addEventListener('click', (e) => { e.currentTarget.blur(); unpeek() })
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return
  if ($('nav').classList.contains('open')) setMenu(false)
  else next()
})

// ── кадр ───────────────────────────────────────────────────────────────────────
let width = 0, height = 0
function frameCamera() {
  const v = cam.now
  const aspect = width / height
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const dist = Math.max(v.wide / 2 / (half * aspect), v.tall / 2 / half)
  const el = THREE.MathUtils.degToRad(v.el), az = THREE.MathUtils.degToRad(v.az)
  const target = new THREE.Vector3(v.x, v.y, v.z)
  camera.aspect = aspect
  camera.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist).add(target)
  camera.near = Math.max(0.6, dist - 48)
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
  if (queue.length && (pause -= dt) <= 0) {
    show(at, queue.shift())
    if (queue.length) pause = gapOf(SLIDES[at], queue[0])
  }
  if (cam.t < 1) cam.t = Math.min(1, cam.t + dt / 1.5)
  const k = ease(cam.t)
  for (const key in cam.to) cam.now[key] = typeof cam.to[key] === 'number' ? THREE.MathUtils.lerp(cam.from[key], cam.to[key], k) : cam.to[key]
  frameCamera()
  stage.advance(dt, time, width)
  placeFocus()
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
    show(index(params.get('from'), 0), Number(params.get('fk') ?? 0), true)
    advance(0, clock)
    show(start, startStep)
    for (let t = 0; t < Number(params.get('t') ?? 1); t += 1 / 60) {
      clock += 1 / 60
      advance(1 / 60, clock)
    }
  } else {
    show(start, startStep, true)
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
window.__slide = { go, show, next, back, peek, stage, renderer, state: () => ({ at, press, step }), flows: () => SLIDES.map((s) => flowOf(s).length) }
