// Ход урока: что где стоит на каждом щелчке и что написано. Тексты на казахском.
import { GIS, GOALS, RESOURCES, TYPES, UNDER, FUTURES } from '../content.js'
import { LAYERS, HX, middle, spread, face } from './core.js'
import { SHEETS, SQUASH, relief } from './gis.js'
import { R as shore } from './island.js'
import { assessSlide, matrixSlide, groupsSlide, testSlide, marksSlide, finaleSlide } from './exercises.js'
import { FLAGS, height as mapHeight } from './goals.js'

const GAP = 13.75
const yawFor = (x, turn = 0) => Math.atan2(-x, 90) * 0.55 + turn

export const VIEW = {
  title: { wide: 40.5, tall: 24.8, y: -2.75, shiftX: 0.168, table: -15.6, grid: 0 },
  ask: { grid: 0.85 },
  row: { grid: 0 },
}

// ── обложка ────────────────────────────────────────────────────────────────────
const title = {
  id: 'title', title: 'Мұқаба', steps: 1, view: VIEW.title,
  cast: () => ({ island: { enter: 'drop' } }),
  html: `<div class="cover">
    <p class="kicker">Ашық сабақ · География</p>
    <h1><span>Табиғатты</span><span>пайдалану</span><span>түрлері</span></h1>
    <p class="sub">Табиғатты пайдалану түрлерінің<br><b>қоршаған ортаға әсерін бағалау</b></p>
    <dl><div><dt>Педагог</dt><dd>Онгарбаева А.С.</dd></div><div><dt>Топтар</dt><dd>БҚ2503 · БҚ2504 · БҚ2505</dd></div></dl>
    <p class="school">«Astana IT University» колледжі</p>
  </div>`,
}

export const ask = (kicker, question, up = 1, kind = '') => `<header class="ask ${kind}" data-up="${up}"><p>${kicker}</p><h1>${question}</h1></header>`

// ── миға шабуыл ────────────────────────────────────────────────────────────────
const FOUR = [
  ['stump', -1.49, 0.0, 0.08, 'Орман шаруашылығы', {}],
  ['drop', -0.5, 1.55, 0.0, 'Су шаруашылығы', {}],
  ['carpet', 0.52, -1.55, -0.2, 'Егіншілік', { tilt: 0.15, s: 1.08 }],
  ['mine', 1.5, 0.95, 0.02, 'Тау-кен өндіру', {}],
]
export const four = (extra = () => ({})) => Object.fromEntries(FOUR.map(([id, k, y, turn, text, more], i) => {
  const x = k * GAP
  return [id, { x, y, yaw: yawFor(x, turn), delay: 0.15 + i * 0.13, label: { num: i + 1, text }, ...more, ...extra(id, i) }]
}))

const storm = {
  id: 'storm', title: 'Миға шабуыл', steps: 2,
  view: (k) => (k ? VIEW.row : VIEW.ask),
  cast: (k) => (k ? four() : {}),
  html: ask('Миға шабуыл', 'Табиғатты пайдаланудың <em>қандай түрлерін</em> білесіңдер?'),
}

// ── ГАЖ: местность расходится на карты; «+» вынимает одну карту и кладёт её перед классом ──
const SHEET_NOTES = ['биіктіктер мен ойпаттар', 'өзен, бөген, арық', 'орман, егістік, жайылым', 'жол, қала, бөгет, карьер']
const STACK = { y: -8.2, s: 0.86, yaw: -0.16, tilt: 0.1 }
const MAP = { x: 0, y: -0.9, z: 0, s: 1, yaw: -0.07, tilt: 0.5 }
const MAP_VIEW = { wide: 42, tall: 23, y: 0, el: 36, shiftX: 0.205, table: -13.5, grid: 0 }
/** Где лист i лежит внутри раскрытой стопки: оттуда карта и выезжает. */
const inStack = (i) => {
  const h = SHEETS[i] * STACK.s, lean = h * Math.sin(STACK.tilt)
  return { x: lean * Math.sin(STACK.yaw), y: STACK.y + h * Math.cos(STACK.tilt), z: lean * Math.cos(STACK.yaw), s: STACK.s, yaw: STACK.yaw - 1.25, tilt: STACK.tilt }
}
/** Подпись на карте: место задаётся на местности, высота берётся по рельефу или с листа. */
const onMap = (x, z, y = relief(x, z) + 0.2) => [x, y, z * SQUASH]
const CARDS = [
  { tone: '#a9713c', what: 'биіктіктер мен ойпаттар', use: 'Бұл қабаттан судың қайда ағатыны мен тік беткейлер көрінеді: сел мен көшкін қаупін бағалауға болады.',
    marks: [['таулар', onMap(-4.7, -6.3)], ['өзен аңғары', onMap(-0.85, 6.7)], ['қазаншұңқыр', onMap(4.95, 4.35)], ['жазық', onMap(-5.6, 4.3)]] },
  { tone: '#1789b8', what: 'өзендер, су қоймасы, көлдер, арықтар', use: 'Су тасқынын болжау мен су қорын есепке алу осы қабатқа сүйенеді.',
    marks: [['су қоймасы', onMap(-0.6, -4.2, 0.15)], ['өзен', onMap(-0.1, 4.7, 0.15)], ['арық', onMap(-4.5, 3.2, 0.2)], ['көл', onMap(-7.4, 0.2, 0.15)]] },
  { tone: '#4f8a2c', what: 'орман, егістік, жайылым', use: 'Ғарыштық суреттермен салыстырып, орман өртін, кесілген аумақтарды және тозған жерді табады.',
    marks: [['орман', onMap(-5.4, -2.2, 1.1)], ['бидай алқабы', onMap(-6.5, 3.6, 0.35)], ['жыртылған жер', onMap(-2.6, 6.3, 0.25)], ['бұталар', onMap(6.6, 0.3, 0.4)]] },
  { tone: '#c4532f', what: 'қала, жол, бөгет, карьер', use: 'Жаңа жол мен құрылысты жоспарлағанда және ластану көзінің елді мекенге қашықтығын өлшегенде керек.',
    marks: [['қала', onMap(5.4, -4.6, 1.5)], ['бөгет', onMap(-0.6, -2.3, 0.6)], ['карьер', onMap(4.95, 4.35, 0.2)], ['ауыл', onMap(-6.4, 1.4, 1.0)]] },
]
const gisSlide = {
  id: 'gis', title: 'ГАЖ', steps: 8, flow: [[0], [1, 2], [3]], gap: 2.6,
  view: (k) => (k > 3 ? MAP_VIEW : { wide: 52, tall: 32, y: 0, shiftX: 0.105, table: -15.4, grid: 0 }),
  cast: (k) => {
    if (k === 0) return {}
    if (k > 3) return { [`map${k - 4}`]: { ...MAP, from: inStack(k - 4), enter: 'slide' } }
    return { gis: { ...STACK, y: k === 1 ? -2.6 : STACK.y, s: k === 1 ? 1 : STACK.s, ch: k > 1 ? { 1: 1 } : {}, dur: 3.2 } }
  },
  pins: [
    ...GIS.layers.map((name, i) => ({
      obj: 'gis', at: [10.1, SHEETS[i] + (i ? 0 : -0.4), 2.2 * SQUASH], column: 0.79, only: '2,3', text: name, note: SHEET_NOTES[i], noteAt: 2,
    })),
    ...CARDS.flatMap((c, i) => c.marks.map(([text, at]) => ({ obj: `map${i}`, at, side: 'up plate', only: `${4 + i}`, text }))),
  ],
  spots: GIS.layers.map((name, i) => {
    const a = 2.62, d = shore(a) * 0.93
    return { obj: 'gis', at: [Math.cos(a) * d, i ? SHEETS[i] + 0.35 : 0.6, Math.sin(a) * d * SQUASH], on: 3, to: 4 + i, title: name }
  }),
  html: `${ask('Миға шабуыл', 'ГАЖ-дың маңызы неде? <em>Ол қайда</em> қолданылады?', 1, 'fade')}
  <div class="panel narrow" data-only="1,2,3">
    <p class="kicker">Геоақпараттық жүйе</p>
    <h2>ГАЖ</h2>
    <p class="res" data-at="2">${GIS.def}</p>
    <ul class="facts plain">${GIS.uses.map((v) => `<li data-at="3"><b>${v}</b></li>`).join('')}</ul>
  </div>
  <div class="veil" data-only="4,5,6,7"></div>
  ${CARDS.map((c, i) => `<div class="zoom tinted" data-only="${4 + i}" style="--tone:${c.tone}">
    <p class="kicker">ГАЖ қабаты · ${i + 1}/4</p>
    <i>${GIS.layers[i]}</i><b>${c.what}</b><small>${c.use}</small>
  </div>`).join('')}`,
}

// ── цели урока: тропа по раскладной карте ──────────────────────────────────────
const AIM_NAMES = ['Түсінік', 'Бағалау әдістері', 'Экологиялық мәдениет']
const goalsSlide = {
  id: 'goals', title: 'Мақсат', steps: 5, flow: [[0, 1, 2, 3], [4]], gap: { 1: 1.8, 2: 2.8, 3: 2.8 },
  view: { wide: 39, tall: 19, y: 0.9, shiftX: 0.212, table: -7.5, grid: 0 },
  cast: (k) => ({ goals: { y: -0.7, tilt: 0.33, yaw: -0.14, ch: { 1: +(k >= 1), 2: +(k >= 2), 3: +(k >= 3) } } }),
  pins: FLAGS.map(([x, z], i) => ({ obj: 'goals', at: [x, mapHeight(x, z) + 2.65, z], from: i + 1, side: 'up', text: AIM_NAMES[i] })),
  html: `<div class="panel swap">
    <div data-only="0,1,2,3">
      <p class="kicker">Бүгінгі сабақ</p>
      <h2>Мақсаты</h2>
      <ol class="aims">${GOALS.goals.map((v, i) => `<li data-at="${i + 1}"><i>${i + 1}</i><b>${v}</b></li>`).join('')}</ol>
    </div>
    <div data-only="4">
      <p class="kicker">Сабақ соңында білім алушы</p>
      <h2>Нәтижесі</h2>
      <ul class="facts plain">${GOALS.results.map((v) => `<li><b>${v}</b></li>`).join('')}</ul>
    </div>
  </div>`,
}

// ── ресурсы: три судьбы ────────────────────────────────────────────────────────
const resourcesSlide = {
  id: 'resources', title: 'Ресурстар', steps: 5, flow: [[0], [1, 2, 3, 4]], gap: { 2: 1.9, 3: 2.8, 4: 2.8 },
  view: { wide: 36, tall: 20, y: 2.5, shiftX: 0, table: -7, grid: 0 },
  cast: (k) => (k === 0 ? {} : {
    sunwind: { x: -12, ch: { 1: +(k >= 2) }, delay: 0.1 },
    dome: { x: 0, ch: { 1: +(k >= 3) }, delay: 0.3 },
    hourglass: { x: 12, ch: { 1: +(k >= 4) }, dur: 7, delay: 0.5 },
  }),
  html: `${ask('Ойланайық', RESOURCES.q.replace('таусыла ма?', '<em>таусыла ма?</em>'))}
  <div class="trio">${RESOURCES.groups.map((g, i) => `<div class="t${i + 1}" data-at="${i + 2}"><h3>${g.title}</h3><p>${g.text}</p></div>`).join('')}</div>`,
}

// ── түрлері: определение → планета → страна → өңір → ауыл → доступ ─────────────
const LEVELS = [['globe', -13.9, 0.9, 'Жаһандық', 'бүкіл Жер шары'], ['kz', -4.7, 0.2, 'Ұлттық', 'Қазақстан'], ['region', 4.8, 0.7, 'Өңірлік', 'облыс, алқап'], ['village', 14.1, 0.7, 'Жергілікті', 'ауыл, аудан']]
// место на предыдущем объекте, из которого вылетает следующий
const SEEDS = [null, [0, 2.2, 2.7], [1.0, 0.3, -1.0], [1.95, 0.6, -2.0]]
const chain = (level) => Object.fromEntries(LEVELS.slice(0, level + 1).map(([id, x, y, text, note], i) => {
  const s = i === level ? 1.08 : 0.86
  const from = i ? { x: LEVELS[i - 1][1] + SEEDS[i][0] * 0.86, y: LEVELS[i - 1][2] + SEEDS[i][1] * 0.86, z: SEEDS[i][2] * 0.86, s: 0.08 } : null
  return [id, { x, y, s, from, enter: i ? 'pop' : 'rise', dur: 1.4, label: { num: i + 1, text, note } }]
}))
const smallFour = () => Object.fromEntries(['stump', 'drop', 'carpet', 'mine'].map((id, i) => {
  const x = (i - 1.5) * 12.4
  return [id, { x, y: [-2.6, -1.2, -3.1, -1.7][i], s: 0.6, yaw: yawFor(x, [0.08, 0, -0.2, 0.02][i]), tilt: i === 2 ? 0.15 : 0, delay: 0.1 + i * 0.1 }]
}))
const types = {
  id: 'types', title: 'Түрлері', steps: 8, flow: [[0], [1, 2], [3, 4, 5, 6], [7]], gap: { 2: 3.2, 4: 2.2, 5: 2.2, 6: 2.2 },
  view: (k) => (k < 3 ? { wide: 54, tall: 30, y: 4.9, shiftX: 0, table: -8, grid: 0 } : k < 7 ? { wide: 40.5, tall: 22, y: 1.5, shiftX: 0, table: -7, grid: 0, lab: 74 } : { wide: 22.5, tall: 16.4, y: 0.9, shiftX: 0, table: -6, grid: 0 }),
  cast: (k) => (k === 0 ? {} : k < 3 ? smallFour() : k < 7 ? chain(k - 3) : { access: { y: 0.1, tilt: 0.12 } }),
  html: `${ask('Миға шабуыл', 'Табиғатты пайдалану <em>дегеніміз не?</em>', 1, 'fade')}
  <div class="defn" data-only="1,2">
    <p class="kicker">Анықтама</p>
    <blockquote>${TYPES.def}</blockquote>
    <div class="rows">${TYPES.rows.slice(0, 2).map(([k, v]) => `<div data-at="2"><i>${k}</i><b>${v}</b></div>`).join('')}</div>
  </div>
  <div class="head" data-only="3,4,5,6"><p class="kicker">Табиғатты пайдалану түрлері</p><h2>Аумақтық: кең ауқымнан жақынға</h2></div>
  <div class="head" data-only="7"><p class="kicker">Пайдалану құқығы бойынша</p><h2>Кімге және қалай рұқсат?</h2></div>
  <div class="duo" data-only="7">${TYPES.access.map(([k, v], i) => `<div class="t${i + 1}"><h3>${k}</h3><p>${v}</p></div>`).join('')}</div>`,
}

// ── четыре хозяйства крупно ────────────────────────────────────────────────────
// Состояния: 0 — весь объект, 1 — пайдасы крупно, 2 — зияны крупно,
// 3 — общий вид с тремя пунктами и крестиками, 4 — ұтымды жол крупно (только по крестику).

/** Крупный план: камера смотрит в точку at объекта, цветным остаётся эллипсоид r вокруг неё. */
function lens(obj, pose, whole, { at, r, wide, el = 33, az = 0, lift = [0, 0, 0] }) {
  const t = pose.tilt ?? 0, a = pose.yaw ?? 0
  const y = at[1] * Math.cos(t) - at[2] * Math.sin(t), z = at[1] * Math.sin(t) + at[2] * Math.cos(t)
  return {
    wide, tall: wide * 0.5, el, az, shiftX: whole.shiftX ?? 0.2, table: whole.table, grid: 0,
    x: at[0] * Math.cos(a) + z * Math.sin(a) + lift[0], y: y + lift[1], z: -at[0] * Math.sin(a) + z * Math.cos(a) + lift[2],
    focus: { obj, at, r },
  }
}

const closeUp = ({ key, id, no, name, res, rows, notes, whole, near, pose, states, marks, slow = 5 }) => {
  const plain = name.replace('<br>', ' ')
  const KINDS = [[1, 'plus', 'Пайдасы'], [2, 'minus', 'Зияны'], [4, 'way', 'Ұтымды жол']]
  return {
    id: `c-${key}`, title: plain, steps: 5, flow: [[0, 1], [2], [3]], gap: 1.9,
    view: (k) => near[k] ?? whole,
    cast: (k) => ({ [id]: { ...pose, ch: states[Math.min(k, 3)], dur: k === 2 ? slow : 2.8 } }),
    spots: KINDS.map(([to, , title], i) => ({ obj: id, at: marks[i], on: 3, to, title })),
    html: `<div class="veil" data-only="1,2,4"></div>
    <div class="panel" data-only="0,3">
      <p class="kicker">Табиғатты пайдалану · ${no}/4</p>
      <h2>${name}</h2>
      <p class="res">${res}</p>
      <ul class="three">
        <li class="plus" data-at="1"><i>Пайдасы</i><b>${rows[0]}</b></li>
        <li class="minus" data-at="2"><i>Зияны</i><b>${rows[1]}</b></li>
        <li class="way" data-at="3"><i>Ұтымды жол</i><b>${rows[2]}</b></li>
      </ul>
    </div>
    ${KINDS.map(([at, side, label], i) => `<div class="zoom ${side}" data-only="${at}">
      <p class="kicker">${plain}</p>
      <i>${label}</i><b>${rows[i]}</b><small>${notes[i]}</small>
    </div>`).join('')}`,
  }
}

// ── орман ──
const FOREST = { pose: { yaw: -0.1 }, whole: { wide: 25.5, tall: 16.4, y: -0.9, table: -8.6, shiftX: 0.2, grid: 0 } }
const forestAt = (o) => lens('stump', FOREST.pose, FOREST.whole, o)
const forest = closeUp({
  key: 'stump', id: 'stump', no: 1, name: 'Орман<br>шаруашылығы', res: 'Ресурс: орман — қалпына келетін', ...FOREST,
  rows: ['сүрек, таза ауа, топырақ пен суды қорғау', 'шамадан тыс кесу мен өрт: эрозия күшейеді, жануарлардың мекені азаяды', 'қайта отырғызу, санитарлық кесу'],
  notes: ['Кесілген ағаш тақтайға айналады: одан үй мен жиһаз жасалады, қағаз өндіріледі.', 'Орман жанып, шамадан тыс кесілгенде аңдар мекенінен айырылады, ал жаңбыр топырақты шайып әкетеді.', 'Кесілген жерге жас көшет отырғызылады, ал қураған және ауру ағаштар таңдап кесіледі.'],
  // 1 — заготовка, 2 — вырубка, 3 — посадки, 4 — беда, которую можно исправить (пожар, эрозия)
  states: [{}, { 1: 1 }, { 1: 1, 2: 1, 4: 1 }, { 2: 1, 3: 1 }],
  near: {
    1: forestAt({ at: [1.1, 0.35, 1.35], r: [2.6, 2.0, 2.4], wide: 8, el: 37, az: -5 }),
    2: forestAt({ at: [-0.6, 0.35, -1.1], r: [3.6, 2.8, 2.7], wide: 10.8, el: 39, az: -10, lift: [0, 0.2, 0] }),
    4: forestAt({ at: [-2.15, 0.35, 0.3], r: [2.7, 2.0, 2.6], wide: 8.6, el: 40, az: -4 }),
  },
  marks: [[1.5, 0.9, 0.4], [0.1, 1.5, -2.2], [-2.3, 1.0, 0.2]],
})

// ── су ──
const WATER = { pose: { tilt: 0.17 }, whole: { wide: 24.6, tall: 17.4, y: -2.55, table: -12.2, shiftX: 0.2, grid: 0 } }
const waterAt = (o) => lens('drop', WATER.pose, WATER.whole, o)
const water = closeUp({
  key: 'drop', id: 'drop', no: 2, name: 'Су<br>шаруашылығы', res: 'Ресурс: су — қалпына келетін', ...WATER,
  rows: ['электр энергиясы, егістікті суару, су қоры', 'жерді су басады, балықтың жолы кесіледі, төменгі ағыста су азаяды', 'балық өткелі, суды үнемдеп пайдалану'],
  notes: ['Бөгеттен құлаған су турбинаны айналдырады, ал ток сым арқылы елге тарайды.', 'Бөгет үстіндегі үйлерді су басады, ал төменде өзен тартылып, балық жоғары өте алмайды.', 'Балық баспалдақпен жоғары көтеріледі, ал егістікте су әр өсімдіктің түбіне тамшылап барады.'],
  // 1 — энергия и полив, 2 — беда, 3 — рыбоход и капельный полив, 5 — станция раскрыта
  states: [{}, { 1: 1, 5: 1 }, { 1: 1, 2: 1 }, { 1: 1, 3: 1 }],
  near: {
    1: waterAt({ at: [2.1, 0.35, 0.45], r: [2.1, 1.6, 1.9], wide: 6.6, el: 37, az: -4 }),
    2: waterAt({ at: [1.05, 0.2, -0.3], r: [3.45, 2.4, 3.9], wide: 11.4, el: 43, az: -8 }),
    4: waterAt({ at: [-1.7, 0.2, 1.65], r: [1.95, 1.6, 2.7], wide: 7.5, el: 43, az: 12 }),
  },
  marks: [[2.15, 1.0, 0.85], [0.35, -0.1, 1.9], [-1.65, 0.8, 0.9]],
})

// ── егіншілік ──
const FARM = { pose: { tilt: 0.2, yaw: -0.24 }, whole: { wide: 25, tall: 14.6, y: -0.2, table: -8.2, shiftX: 0.2, grid: 0 } }
const farmAt = (o) => lens('carpet', FARM.pose, FARM.whole, o)
const farm = closeUp({
  key: 'carpet', id: 'carpet', no: 3, name: 'Егіншілік', res: 'Ресурс: топырақ пен су; топырақ өте баяу қалпына келеді', ...FARM,
  rows: ['азық-түлік, мал азығы, жұмыс орны', 'топырақ эрозиясы мен тұздануы, тыңайтқыш пен улы химикаттар', 'ауыспалы егіс, тамшылатып суару'],
  notes: ['Комбайн астықты жинап, бірден тіркемеге төгеді: бұл — нан да, малға азық та.', 'Жел мен су құнарлы қабатты ұшырып-шайып әкетеді, жерге тұз шығады, химикаттар арыққа түседі.', 'Дақылдар жыл сайын орын ауыстырады, ал су тікелей тамырға тамшылап беріледі.'],
  states: [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 3: 1 }],
  near: {
    1: farmAt({ at: [-3.0, 0.6, 1.9], r: [2.85, 1.9, 1.95], wide: 8.2, el: 39, az: -8 }),
    2: farmAt({ at: [-2.15, 0.15, -1.2], r: [3.75, 1.8, 2.5], wide: 10.8, el: 45, az: -6 }),
    4: farmAt({ at: [-0.5, 0.35, 0.15], r: [4.4, 2.2, 3.8], wide: 12.6, el: 46, az: -2 }),
  },
  marks: [[-2.9, 1.5, 1.8], [-4.35, 0.7, -1.95], [1.3, 0.9, 1.8]],
})

// ── тау-кен: приближения подобраны в мировых координатах ──
const MINE_WHOLE = { wide: 25.5, tall: 17, y: -1.9, table: -11, shiftX: 0.2, grid: 0 }
const quarry = closeUp({
  key: 'mine', id: 'mine', no: 4, name: 'Тау-кен<br>өндіру', res: 'Ресурс: көмір, кен — қалпына келмейтін', whole: MINE_WHOLE, pose: { yaw: -0.08 }, slow: 5.5,
  rows: ['отын мен шикізат, жұмыс орны', 'жер бедері бұзылады, шаң көтеріледі, жер асты суының деңгейі төмендейді', 'жерді қалпына келтіру (рекультивация), шаңды басу'],
  notes: ['Кеншілер тереңнен көмір мен кенді қазып, жер бетіне шығарады.', 'Қызыл үзік сызық — жер асты суының бұрынғы деңгейі.', 'Карьер орны көлге айналады, жағалауға ағаш отырғызылады, су себетін көлік шаңды басады.'],
  states: [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 3: 1 }],
  near: {
    1: { wide: 9.8, tall: 4.9, x: 0.55, y: -2.62, z: 2.7, el: 7, shiftX: 0.2, table: -11, grid: 0, focus: { obj: 'mine', at: [0.6, -2.65, 2.6], r: [3.35, 2.1, 1.9] } },
    2: { wide: 10.8, tall: 6.4, x: 2.55, y: -0.85, z: 0.6, el: 34, az: -11, shiftX: 0.2, table: -11, grid: 0, focus: { obj: 'mine', at: [2.8, -0.85, 0.5], r: [2.9, 2.6, 3.7] } },
    4: { wide: 11, tall: 6.2, x: 2.1, y: -0.55, z: -0.3, el: 37, shiftX: 0.2, table: -11, grid: 0, focus: { obj: 'mine', at: [2.1, -0.6, -0.2], r: [3.5, 2.4, 3.4] } },
  },
  marks: [[-0.15, -2.35, 2.8], [3.85, -1.3, 2.8], [2.0, -0.55, -1.0]],
})

// ── жер қойнауы: колода пластов; «+» подводит камеру к ископаемому, и там идёт работа ──
const CORE = { pose: { yaw: -0.2 }, whole: { wide: 31, tall: 15.4, y: -2.4, shiftX: 0.115, table: -10.4, grid: 0 } }
const coreAt = (o) => lens('core', CORE.pose, { shiftX: 0.205, table: -10.4 }, o)
const DEPTHS = [
  { name: 'Жер асты суы', tone: '#1789b8', what: 'ауыз су мен суару көзі', use: 'Шамадан тыс сорылса, су деңгейі төмендеп (қызыл сызық), құдықтар тартылады. Сорылатын мөлшерді бақылау керек.',
    view: coreAt({ at: [-0.9, 0.86, 2.8], r: [2.35, 2.45, 1.95], wide: 9.1, el: 15, az: -6 }), spot: [-1.95, face(2, -1.95).y + 0.05, 2.9] },
  { name: 'Мұнай мен газ', tone: '#c67d12', what: 'отын және химия өнеркәсібінің шикізаты', use: 'Төгілген мұнай топырақ пен суды ластайды, ал ілеспе газды жағу ауаны бүлдіреді. Газды да пайдаға асыру керек.',
    view: coreAt({ at: [1.35, 0.55, 2.8], r: [2.2, 3.35, 1.85], wide: 11.4, el: 15, az: -6 }), spot: [1.15, face(3, 1.15).y, 3.05] },
  { name: 'Көмір', tone: '#3a353d', what: 'электр, жылу және металл балқыту отыны', use: 'Қазылған қуыстар опырылып, жер шөгуі мүмкін, ал көмір жанғанда түтін мен көмірқышқыл газы шығады.',
    view: coreAt({ at: [-0.9, -2.8, 2.95], r: [2.25, 1.15, 1.3], wide: 6.8, el: 17, az: -7 }), spot: [-1.9, face(4, -1.9).y + 0.2, 2.95] },
  { name: 'Кен', tone: '#c4532f', what: 'темір, мыс, алтын және басқа металдар', use: 'Бос жыныс үйінділері жерді алып жатады, ауыр металдар суға өтуі мүмкін. Кенді толық пайдаланып, металды қайта өңдеу керек.',
    view: coreAt({ at: [0.25, -6.6, 2.95], r: [2.1, 1.05, 1.3], wide: 6.8, el: 17, az: -7 }), spot: [0.1, face(7, 0.1).y + 0.3, 2.95] },
]
const subsoil = {
  id: 'core', title: 'Жер қойнауы', steps: 8, flow: [[0], [1, 2, 3]], gap: 2.4,
  view: (k) => (k > 3 ? DEPTHS[k - 4].view : CORE.whole),
  cast: (k) => ({ core: { ...CORE.pose, ch: k > 3 ? { 1: 1, 2: 1, [k - 1]: 1 } : [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 2: 1 }][k], dur: k > 3 ? 2.4 : undefined } }),
  pins: LAYERS.map(([name], i) => ({
    obj: 'core', at: [HX - 0.1, middle(i) + spread(i), 1.7], column: 0.815, only: '1,2,3', text: name,
    note: i === 2 ? 'жер асты суы' : i === 3 ? 'мұнай мен газ' : i === 7 ? 'кен' : null, noteAt: i === 2 ? 1 : 2,
  })),
  spots: DEPTHS.map((d, i) => ({ obj: 'core', at: d.spot, on: 3, to: 4 + i, title: d.name })),
  html: `<div class="panel" data-only="0,1,2,3">
    <p class="kicker">Жер қойнауын пайдалану</p>
    <h2>Жер қойнауы</h2>
    <p class="res">${UNDER.text}</p>
    <ul class="facts">${UNDER.facts.map(([k, v]) => `<li data-at="3"><i>${k}</i><b>${v}</b></li>`).join('')}</ul>
  </div>
  <div class="veil" data-only="4,5,6,7"></div>
  ${DEPTHS.map((d, i) => `<div class="zoom tinted" data-only="${4 + i}" style="--tone:${d.tone}">
    <p class="kicker">Жер қойнауы · ${i + 1}/4</p>
    <i>${d.name}</i><b>${d.what}</b><small>${d.use}</small>
  </div>`).join('')}`,
}

// ── ұтымды және ұтымсыз: остров раздваивается ──────────────────────────────────
const fate = (side, at, head, text, items) => `<div class="fate ${side}" data-at="${at}">
    <h3>${head}</h3><p>${text}</p><ul>${items.map((v) => `<li>${v}</li>`).join('')}</ul>
  </div>`
const futures = {
  id: 'futures', title: 'Ұтымды және ұтымсыз', steps: 4, flow: [[0], [1, 2], [3]], gap: 4.5,
  view: (k) => ({ wide: 42, tall: 27, y: k === 0 ? 2.6 : k < 3 ? -6.4 : -2.8, shiftX: 0, table: k === 0 ? -16 : -48, grid: 0 }),
  cast: (k) => {
    if (k === 0) return { island: { y: -3.4, s: 0.74 } }
    const x = k < 3 ? 10.4 : 14.2, s = k < 3 ? 0.56 : 0.4
    return {
      twin: { x: -x, y: -0.4, s, ch: { 1: 1 }, enter: 'pop', dur: 3.4 },
      island: { x, y: -0.4, s, ch: k > 1 ? { 2: 1 } : {}, dur: 3.4 },
    }
  },
  html: `<header class="ask" data-up="0"><p>Табиғатты пайдалану</p><h1>Аумақ қазір осындай. Оны әрі қарай <em>қалай пайдаланамыз?</em></h1></header>
  <div class="fates" data-only="1,2">
    ${fate('bad', 1, 'Ұтымсыз', FUTURES.bad.text, FUTURES.bad.items)}
    ${fate('good', 2, 'Ұтымды', FUTURES.good.text, FUTURES.good.items)}
  </div>
  <div class="creed" data-at="3">
    <p class="kicker">Ұтымды пайдалану қағидалары</p>
    <ol>${FUTURES.principles.map((v) => `<li>${v}</li>`).join('')}</ol>
    <blockquote>${FUTURES.odum}</blockquote>
  </div>`,
}

export const SLIDES = [title, storm, gisSlide, goalsSlide, resourcesSlide, types, forest, water, farm, quarry, subsoil, futures, assessSlide, matrixSlide, groupsSlide, testSlide, marksSlide, finaleSlide]
