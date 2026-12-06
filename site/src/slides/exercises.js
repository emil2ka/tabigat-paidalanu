// Вторая половина урока: оценка воздействия, балльная таблица, группы, тест, итоги.
import { METHODS, MATRIX, GROUPS, QUIZ, MARKS, END } from '../content.js'

const yawFor = (x, turn = 0) => Math.atan2(-x, 90) * 0.55 + turn
export const ask = (kicker, question, up = 1, kind = '') => `<header class="ask ${kind}" data-up="${up}"><p>${kicker}</p><h1>${question}</h1></header>`
export const head = (only, kicker, title) => `<div class="head" data-only="${only}"><p class="kicker">${kicker}</p><h2>${title}</h2></div>`

// ── оценка воздействия: прямое → косвенное → накопленное → способы → ступени ──
export const assessSlide = {
  id: 'assess', title: 'Әсерді бағалау', steps: 7, flow: [[0], [1, 2, 3, 4], [5], [6]], gap: { 2: 5, 3: 3.4, 4: 3.4 },
  view: (k) => (k < 2 ? { wide: 36, tall: 22, y: 4.6, shiftX: 0, table: -6, grid: 0 } : k < 6 ? { wide: 54, tall: 29, y: 0.1, shiftX: 0, table: -9.5, grid: 0 } : { wide: 33.5, tall: 20, y: -0.5, shiftX: 0, table: -8.5, grid: 0 }),
  cast: (k) => {
    if (k === 0) return {}
    if (k === 1) return { city: { y: -0.6, s: 0.86, yaw: -0.1, enter: 'rise' } }
    if (k === 6) return { stairs: { ch: { 1: 1 }, chFrom: {}, dur: 3.8 } }
    const out = {
      mine: { x: -19.4, y: 0.5, s: 0.9, yaw: 0.1, ch: { 1: 1, 2: 1 }, chFrom: { 1: 1 }, dur: 3.2 },
      flows: { ch: { 1: +(k >= 3), 2: +(k >= 4) }, dur: 2.2 },
    }
    if (k >= 3) out.carpet = { x: -6.5, y: -0.6, s: 0.9, yaw: -0.12, tilt: 0.18, ch: { 1: 1, 2: 1 }, chFrom: { 1: 1 }, dur: 4 }
    if (k >= 4) {
      out.drop = { x: 6.5, y: 1.2, s: 0.84, yaw: -0.06, tilt: 0.16, ch: { 1: 1, 2: 1 }, chFrom: { 1: 1 }, dur: 4 }
      out.city = { x: 19.4, y: -0.3, s: 0.94, yaw: -0.16, ch: { 1: 1 }, chFrom: {}, dur: 4, delay: 0.2 }
    }
    return out
  },
  html: `${ask('Миға шабуыл', 'Карьердің зияны <em>тек сол жерде</em> қала ма?', 1, 'fade')}
  <div class="defn" data-only="1,2,3,4"><p class="kicker">Қоршаған ортаға әсерді бағалау</p><blockquote>${METHODS.def}</blockquote><p class="law">${METHODS.law}</p></div>
  <div class="quad" data-only="2,3,4">${METHODS.impacts.map((v, i) => `<div class="i${i + 1}" data-at="${i + 2}"><h3>${v.title}</h3><p>${v.text}</p></div>`).join('')}</div>
  ${head('5', 'Қалай бағалаймыз', 'Бағалау әдістері')}
  <div class="quad" data-only="5">${METHODS.ways.map(([k, v]) => `<div><h3>${k}</h3><p>${v}</p></div>`).join('')}</div>
  ${head('6', 'Рет-ретімен', 'Бағалау кезеңдері')}
  <div class="six" data-only="6">${METHODS.stages.map((v, i) => `<div><i>${i + 1}</i><p>${v}</p></div>`).join('')}</div>
  <p class="gate" data-only="6">${METHODS.gate}</p>`,
}

// ── балльная таблица: учитель щёлкает баллы, объект отвечает ───────────────────
const SITES = {
  quarry: { id: 'mine', wide: 31, tall: 17.5, y: -1.9, table: -11, pose: { yaw: -0.08 }, ch: (s) => ({ 1: 1, 2: s }) },
  water: { id: 'drop', wide: 31.5, tall: 18, y: -2.55, table: -12.2, pose: { tilt: 0.17 }, ch: (s) => ({ 1: 1, 2: s }) },
  city: { id: 'city', wide: 30, tall: 17, y: 0.2, table: -7.5, pose: { yaw: -0.18, tilt: 0.05 }, ch: (s) => ({ 1: s }) },
  farm: { id: 'carpet', wide: 31.5, tall: 17.8, shift: 0.25, y: -0.2, table: -8.2, pose: { yaw: -0.24, tilt: 0.2 }, ch: (s) => ({ 1: 1, 2: s }) },
  forest: { id: 'stump', wide: 31, tall: 17.5, y: -0.9, table: -8.6, pose: { yaw: -0.1 }, ch: (s) => ({ 1: 1, 2: s, 4: s }) },
}
const OBJECTS = MATRIX.objects.filter(([k]) => SITES[k])
const state = { site: 'quarry', scores: Object.fromEntries(OBJECTS.map(([k]) => [k, MATRIX.parts.map(() => null)])) }

export function level(key) {
  const row = state.scores[key]
  const total = row.reduce((a, b) => a + (b ?? 0), 0)
  const filled = row.filter((v) => v !== null).length
  const [, name, cls] = MATRIX.levels.find(([top]) => total <= top)
  return { total, filled, name, cls }
}

function paint(el) {
  const l = level(state.site)
  for (const b of el.querySelectorAll('[data-site]')) b.classList.toggle('on', b.dataset.site === state.site)
  for (const b of el.querySelectorAll('[data-score]')) {
    const [i, v] = b.dataset.score.split(':').map(Number)
    b.classList.toggle('on', state.scores[state.site][i] === v)
  }
  const total = el.querySelector('.total')
  total.className = `total ${l.filled ? l.cls : ''}`
  total.querySelector('b').textContent = l.total
  total.querySelector('em').textContent = l.filled ? `әсер деңгейі: ${l.name}` : 'балл қойыңыз'
  el.querySelector('.gauge u').style.width = `${(l.total / 18) * 100}%`
  el.querySelector('.gauge').className = `gauge ${l.filled ? l.cls : ''}`
}

export const matrixSlide = {
  id: 'matrix', title: 'Бағалау кестесі', steps: 1,
  view: () => {
    const s = SITES[state.site]
    return { wide: s.wide, tall: s.tall, y: s.y, shiftX: s.shift ?? 0.235, table: s.table, grid: 0 }
  },
  cast: () => {
    const s = SITES[state.site]
    return { [s.id]: { ...s.pose, ch: s.ch(level(state.site).total / 18), dur: 1.7 } }
  },
  html: `<div class="board">
    <p class="kicker">Балдық бағалау</p>
    <h2>Бағалау кестесі</h2>
    <p class="hint">${MATRIX.hint}</p>
    <div class="tabs">${OBJECTS.map(([k, t]) => `<button data-site="${k}">${t}</button>`).join('')}</div>
    <div class="rows">${MATRIX.parts.map((name, i) => `<span>${name}</span><div>${[0, 1, 2, 3].map((v) => `<button class="v${v}" data-score="${i}:${v}">${v}</button>`).join('')}</div>`).join('')}</div>
    <div class="total"><span>Қосынды: <b>0</b> / 18</span><em></em></div>
    <div class="gauge"><u></u></div>
    <p class="note">0–5 — төмен · 6–11 — орташа · 12–18 — жоғары</p>
  </div>`,
  mount: (el, { refresh }) => {
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button')
      if (!b) return
      if (b.dataset.site) state.site = b.dataset.site
      else {
        const [i, v] = b.dataset.score.split(':').map(Number)
        state.scores[state.site][i] = state.scores[state.site][i] === v ? null : v
      }
      b.blur()
      paint(el)
      refresh()
    })
  },
  show: (el) => paint(el),
}

// ── группы: три объекта, задания и солнце вместо часов ─────────────────────────
const TEAMS = [['mine', -16.2, 1.35, 0.76, 0.1, 0], ['drop', 0, 2.05, 0.7, 0, 0.16], ['city', 16.4, 0.75, 0.84, -0.14, 0.04]]
const FULL = GROUPS.minutes * 60
const timer = { left: FULL, since: 0, running: false, started: false, rang: false }
const remaining = () => Math.max(0, timer.running ? timer.left - (performance.now() - timer.since) / 1000 : timer.left)
function setRunning(on) {
  if (on === timer.running) return
  if (on) timer.since = performance.now()
  else timer.left = remaining()
  timer.running = on
  timer.started = true
}
function chime() {
  try {
    const ac = new AudioContext()
    ;[523, 659, 784, 1046].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.22
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.03)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1)
      o.connect(g).connect(ac.destination)
      o.start(t)
      o.stop(t + 1.2)
    })
  } catch {}
}
function paintTimer(el) {
  const left = remaining(), t = 1 - left / FULL
  const shown = Math.ceil(left)
  el.querySelector('.timer b').textContent = left > 0 ? `${String(Math.floor(shown / 60)).padStart(2, '0')}:${String(shown % 60).padStart(2, '0')}` : 'Уақыт бітті!'
  const u = 1 - t
  el.querySelector('.sun').setAttribute('transform', `translate(${u * u * 30 + 2 * u * t * 360 + t * t * 690} ${u * u * 150 + 2 * u * t * -112 + t * t * 150})`)
  el.querySelector('.past').style.strokeDashoffset = String(1 - t)
  el.querySelector('.timer').classList.toggle('late', left < 60)
  el.querySelector('[data-t=toggle]').textContent = timer.running ? 'Тоқтату' : timer.started ? 'Жалғастыру' : 'Бастау'
  if (left <= 0 && timer.running) {
    setRunning(false)
    if (!timer.rang) { timer.rang = true; chime() }
  }
}

export const groupsSlide = {
  id: 'groups', title: 'Топтық жұмыс', steps: 2,
  view: { wide: 52, tall: 29, y: 1.5, shiftX: 0, table: -9.5, grid: 0, lab: 69.5 },
  cast: () => Object.fromEntries(TEAMS.map(([id, x, y, s, yaw, tilt], i) => [id, { x, y, s, yaw, tilt, ch: { 1: id === 'city' ? 0 : 1 }, delay: 0.1 + i * 0.15, label: { text: GROUPS.list[i].what, note: GROUPS.list[i].name } }])),
  html: `${head('0', `${GROUPS.minutes} минут`, 'Топтық жұмыс')}
  <div class="timer" data-only="1">
    <svg viewBox="0 0 720 160" aria-hidden="true">
      <path class="way" d="M30 150 Q360 -112 690 150" />
      <path class="past" pathLength="1" d="M30 150 Q360 -112 690 150" />
      <g class="sun"><circle r="27" class="halo" /><circle r="17" /></g>
    </svg>
    <b></b>
    <div><button data-t="toggle"></button><button data-t="reset">Қайта</button></div>
  </div>
  <div class="quad tasks">${GROUPS.tasks.map((v, i) => `<div><i>${i + 1}</i><p>${v}</p></div>`).join('')}</div>`,
  mount: (el) => {
    el.querySelector('.timer').addEventListener('click', (e) => {
      const b = e.target.closest('button')
      if (!b) return
      if (b.dataset.t === 'reset') Object.assign(timer, { left: FULL, running: false, started: false, rang: false })
      else if (remaining() > 0) setRunning(!timer.running)
      b.blur()
      paintTimer(el)
    })
  },
  show: (el, k) => {
    if (k === 1 && !timer.started) setRunning(true)
    paintTimer(el)
  },
  tick: (el) => paintTimer(el),
}

// ── тест: пять карандашных набросков, правильный оживает ───────────────────────
const ROW = [['stump', -22.4, -0.2, 0.72, 'Орман'], ['sunwind', -11.5, -1.5, 0.95, 'Жел мен күн'], ['drop', -0.2, 1.0, 0.7, 'Бөген'], ['mine', 11.1, 0.4, 0.76, 'Карьер'], ['carpet', 22.4, -0.9, 0.84, 'Егістік']]
const ASKED = [['quarry', 'mine'], ['wind', 'sunwind'], ['forest', 'stump'], ['water', 'drop'], ['farm', 'carpet']].map(([a, id]) => ({ id, q: QUIZ.find((v) => v.a === a).q }))

export const testSlide = {
  id: 'test', title: 'Тест', steps: ASKED.length * 2,
  view: { wide: 57, tall: 28, y: 0.6, shiftX: 0, table: -9.5, grid: 0.5, lab: 74 },
  cast: (k) => {
    const n = Math.floor(k / 2), answered = k % 2 === 1
    return Object.fromEntries(ROW.map(([id, x, y, s, name], i) => {
      const when = ASKED.findIndex((v) => v.id === id)
      const right = answered && when === n, known = when < n || right
      return [id, { x, y: y + (right ? 1.5 : 0), s: s * (right ? 1.2 : 1), yaw: yawFor(x, id === 'carpet' ? -0.2 : -0.05), tilt: id === 'carpet' ? 0.16 : id === 'drop' ? 0.1 : 0, alive: known ? 1 : 0, ch: { 1: right ? 1 : 0 }, delay: 0.05 + i * 0.07, label: { num: i + 1, text: known ? name : '?' } }]
    }))
  },
  html: ASKED.map((v, i) => `<div class="head quiz" data-only="${i * 2},${i * 2 + 1}"><p class="kicker">Сұрақ ${i + 1} / ${ASKED.length}</p><h2>${v.q}</h2></div>`).join(''),
}

// ── бағалау және 3-2-1 ─────────────────────────────────────────────────────────
const marks = MARKS.criteria.map(() => GROUPS.list.map(() => false))
function paintMarks(el) {
  for (const b of el.querySelectorAll('[data-mark]')) {
    const [i, j] = b.dataset.mark.split(':').map(Number)
    b.classList.toggle('on', marks[i][j])
    b.textContent = marks[i][j] ? '✓' : ''
  }
  el.querySelectorAll('[data-sum]').forEach((n, j) => (n.textContent = marks.reduce((a, row) => a + (row[j] ? 1 : 0), 0)))
}
const REFLECT = [['balloon3', -10.8, 'ұғым'], ['balloon2', 0, 'мысал'], ['balloon1', 10.8, 'сұрақ']]

export const marksSlide = {
  id: 'marks', title: 'Бағалау · 3-2-1', steps: 4, flow: [[0], [1, 2, 3]], gap: 0.8,
  view: (k) => ({ wide: 36, tall: 21, y: 4.1, shiftX: 0, table: -7, grid: 0, lab: 76 }),
  cast: (k) => Object.fromEntries(REFLECT.slice(0, k).map(([id, x, unit], i) => [id, { x, y: -0.9 + [0.4, 0, -0.35][i], s: 0.9, yaw: 0.3 * (i - 1), label: { text: `${MARKS.reflection[i][0]} ${unit}`, note: MARKS.reflection[i][1] } }])),
  html: `<div class="sheetmarks" data-only="0">
    <p class="kicker">Бағалау</p>
    <h2>Критерийлер</h2>
    <div class="table">
      <span></span>${GROUPS.list.map((g) => `<em>${g.name}</em>`).join('')}
      ${MARKS.criteria.map((v, i) => `<span>${v}</span>${GROUPS.list.map((g, j) => `<button data-mark="${i}:${j}"></button>`).join('')}`).join('')}
      <span class="sum">барлығы</span>${GROUPS.list.map(() => '<b data-sum></b>').join('')}
    </div>
  </div>
  ${head('1,2,3', 'Кері байланыс', '3 · 2 · 1')}`,
  mount: (el) => {
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mark]')
      if (!b) return
      const [i, j] = b.dataset.mark.split(':').map(Number)
      marks[i][j] = !marks[i][j]
      b.blur()
      paintMarks(el)
    })
  },
  show: (el) => paintMarks(el),
}

// ── финал: всё возвращается в остров ───────────────────────────────────────────
const ORBIT = [['stump', -7.4, 7.2], ['drop', 7.8, 7.9], ['carpet', -8.2, -3.0], ['mine', 8.3, -2.4]]
export const finaleSlide = {
  id: 'finale', title: 'Қорытынды', steps: 3,
  view: (k) => (k < 2 ? { wide: 45, tall: 27, y: 1.1, shiftX: 0.215, table: -13, grid: 0 } : { wide: 40, tall: 26, y: 2.2, shiftX: 0, table: -15, grid: 0 }),
  cast: (k) => {
    const out = { island: { y: k < 2 ? -0.6 : -2.6, s: k === 0 ? 0.5 : k === 1 ? 0.78 : 0.82, ch: k > 0 ? { 2: 1 } : {}, dur: 4 } }
    // на втором щелчке четыре хозяйства слетаются обратно в остров
    for (const [i, [id, x, y]] of ORBIT.entries()) {
      if (k === 0) out[id] = { x, y, s: 0.36, yaw: yawFor(x), tilt: id === 'carpet' ? 0.2 : 0, delay: 0.2 + i * 0.15, enter: 'pop' }
      if (k === 1) out[id] = { x: 0, y: -0.6, s: 0.02, enter: 'pop' }
    }
    return out
  },
  html: `<div class="panel" data-only="0">
    <p class="kicker">Қорытынды</p>
    <h2>Бүгін білдік</h2>
    <ol class="sums">${END.lines.map((v) => `<li>${v}</li>`).join('')}</ol>
  </div>
  <div class="panel" data-only="1">
    <p class="kicker">Үй тапсырмасы</p>
    <h2>Үйге</h2>
    <p class="home">${END.homework}</p>
  </div>
  <div class="head thanks" data-only="2"><p class="kicker">Табиғатты ұтымды пайдаланайық</p><h2>${END.thanks}</h2></div>`,
}
