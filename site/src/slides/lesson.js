// Ход урока: что где стоит на каждом щелчке и что написано. Тексты на казахском.
import { GIS, GOALS, RESOURCES, TYPES, UNDER, FUTURES } from '../content.js'
import { LAYERS, HX, middle, spread } from './core.js'
import { SHEETS, SQUASH } from './gis.js'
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

// ── ГАЖ: местность расходится на карты ─────────────────────────────────────────
const SHEET_NOTES = ['биіктіктер мен ойпаттар', 'өзен, бөген, арық', 'орман, егістік, жайылым', 'жол, қала, бөгет, карьер']
const gisSlide = {
  id: 'gis', title: 'ГАЖ', steps: 4,
  view: { wide: 52, tall: 32, y: 0, shiftX: 0.105, table: -15.4, grid: 0 },
  cast: (k) => (k === 0 ? {} : { gis: { y: k === 1 ? -2.6 : -8.2, s: k === 1 ? 1 : 0.86, yaw: -0.16, tilt: 0.1, ch: k > 1 ? { 1: 1 } : {}, dur: 3.2 } }),
  pins: GIS.layers.map((name, i) => ({
    obj: 'gis', at: [10.1, SHEETS[i] + (i ? 0 : -0.4), 2.2 * SQUASH], column: 0.79, from: 2, text: name, note: SHEET_NOTES[i], noteAt: 2,
  })),
  html: `${ask('Миға шабуыл', 'ГАЖ-дың маңызы неде? <em>Ол қайда</em> қолданылады?', 1, 'fade')}
  <div class="panel narrow" data-at="1">
    <p class="kicker">Геоақпараттық жүйе</p>
    <h2>ГАЖ</h2>
    <p class="res" data-at="2">${GIS.def}</p>
    <ul class="facts plain">${GIS.uses.map((v) => `<li data-at="3"><b>${v}</b></li>`).join('')}</ul>
  </div>`,
}

// ── цели урока: тропа по раскладной карте ──────────────────────────────────────
const AIM_NAMES = ['Түсінік', 'Бағалау әдістері', 'Экологиялық мәдениет']
const goalsSlide = {
  id: 'goals', title: 'Мақсат', steps: 5,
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
  id: 'resources', title: 'Ресурстар', steps: 5,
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
  id: 'types', title: 'Түрлері', steps: 8,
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
const closeUp = ({ id, no, name, res, rows, view, pose, states }) => ({
  id: `c-${id}`, title: name.replace('<br>', ' '), steps: 4,
  view: { shiftX: 0.2, grid: 0, ...view },
  cast: (k) => ({ [id]: { ...pose, ch: states[k] } }),
  html: `<div class="panel">
    <p class="kicker">Табиғатты пайдалану · ${no}/4</p>
    <h2>${name}</h2>
    <p class="res">${res}</p>
    <ul class="three">
      <li class="plus" data-at="1"><i>Пайдасы</i><b>${rows[0]}</b></li>
      <li class="minus" data-at="2"><i>Зияны</i><b>${rows[1]}</b></li>
      <li class="way" data-at="3"><i>Ұтымды жол</i><b>${rows[2]}</b></li>
    </ul>
  </div>`,
})

const forest = closeUp({
  id: 'stump', no: 1, name: 'Орман<br>шаруашылығы', res: 'Ресурс: орман — қалпына келетін',
  rows: ['сүрек, таза ауа, топырақ пен суды қорғау', 'шамадан тыс кесу мен өрт: эрозия күшейеді, жануарлардың мекені азаяды', 'қайта отырғызу, санитарлық кесу'],
  view: { wide: 25.5, tall: 16.4, y: -0.9, table: -8.6 },
  pose: { yaw: -0.1 },
  // 1 — заготовка, 2 — вырубка, 3 — посадки, 4 — беда, которую можно исправить (пожар, эрозия)
  states: [{}, { 1: 1 }, { 1: 1, 2: 1, 4: 1 }, { 2: 1, 3: 1 }],
})

const water = closeUp({
  id: 'drop', no: 2, name: 'Су<br>шаруашылығы', res: 'Ресурс: су — қалпына келетін',
  rows: ['электр энергиясы, егістікті суару, су қоры', 'жерді су басады, балықтың жолы кесіледі, төменгі ағыста су азаяды', 'балық өткелі, суды үнемдеп пайдалану'],
  view: { wide: 24.6, tall: 17.4, y: -2.55, table: -12.2 },
  pose: { tilt: 0.17 },
  states: [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 3: 1 }],
})

const farm = closeUp({
  id: 'carpet', no: 3, name: 'Егіншілік', res: 'Ресурс: топырақ пен су; топырақ өте баяу қалпына келеді',
  rows: ['азық-түлік, мал азығы, жұмыс орны', 'топырақ эрозиясы мен тұздануы, тыңайтқыш пен улы химикаттар', 'ауыспалы егіс, тамшылатып суару'],
  view: { wide: 25, tall: 14.6, y: -0.2, table: -8.2 },
  pose: { tilt: 0.2, yaw: -0.24 },
  states: [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 3: 1 }],
})

const quarry = closeUp({
  id: 'mine', no: 4, name: 'Тау-кен<br>өндіру', res: 'Ресурс: көмір, кен — қалпына келмейтін',
  rows: ['отын мен шикізат, жұмыс орны', 'жер бедері бұзылады, шаң көтеріледі, жер асты суының деңгейі төмендейді', 'жерді қалпына келтіру (рекультивация), шаңды басу'],
  view: { wide: 25.5, tall: 17, y: -1.9, table: -11 },
  pose: { yaw: -0.08 },
  states: [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 3: 1 }],
})

// ── жер қойнауы: колода пластов ────────────────────────────────────────────────
const subsoil = {
  id: 'core', title: 'Жер қойнауы', steps: 4,
  view: { wide: 31, tall: 15.4, y: -2.4, shiftX: 0.115, table: -10.4, grid: 0 },
  cast: (k) => ({ core: { yaw: -0.2, ch: [{}, { 1: 1 }, { 1: 1, 2: 1 }, { 1: 1, 2: 1 }][k] } }),
  pins: LAYERS.map(([name], i) => ({
    obj: 'core', at: [HX - 0.1, middle(i) + spread(i), 1.7], column: 0.815, from: 1, text: name,
    note: i === 2 ? 'жер асты суы' : i === 3 ? 'мұнай мен газ' : i === 7 ? 'кен' : null, noteAt: i === 2 ? 1 : 2,
  })),
  html: `<div class="panel">
    <p class="kicker">Жер қойнауын пайдалану</p>
    <h2>Жер қойнауы</h2>
    <p class="res">${UNDER.text}</p>
    <ul class="facts">${UNDER.facts.map(([k, v]) => `<li data-at="3"><i>${k}</i><b>${v}</b></li>`).join('')}</ul>
  </div>`,
}

// ── ұтымды және ұтымсыз: остров раздваивается ──────────────────────────────────
const fate = (side, at, head, text, items) => `<div class="fate ${side}" data-at="${at}">
    <h3>${head}</h3><p>${text}</p><ul>${items.map((v) => `<li>${v}</li>`).join('')}</ul>
  </div>`
const futures = {
  id: 'futures', title: 'Ұтымды және ұтымсыз', steps: 4,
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
