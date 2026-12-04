// Листы урока: что показывать на каждом шаге и что писать на панели.
import { PLACES, place, STORM, GIS, GOALS, RESOURCES, TYPES, UNDER, FUTURES, METHODS, MATRIX, GROUPS, QUIZ, MARKS, END } from './content.js'
import { layerPoints } from './world/cut.js'

export const REST = -3.5, DRAW = 170, REAL = -170

export const HOME = { target: [0, 1.4, 0], az: 0.3, el: 0.315, dist: 74, fov: 40, sx: 0.1, sy: 0.015 }
const WIDE = { target: [0, 0.6, 0], az: 0.27, el: 0.44, dist: 86, fov: 38, sx: 0.18, sy: -0.02 }
const HIGH = { target: [1, 0, 2], az: 0.1, el: 0.56, dist: 80, fov: 36, sx: 0.16, sy: -0.03 }
const GISVIEW = { target: [0, 13, 0], az: 0.5, el: 0.47, dist: 132, fov: 34, sx: 0.165, sy: -0.01 }
const cutPose = (z, sx = 0.05) => ({ target: [1, -2.6, z], az: 0.05, el: 0.215, dist: 64, fov: 36, sx, sy: -0.015 })
const CUT_X = -15.5

const $ = (id) => document.getElementById(id)
const items = (list, from, cls = '') => list.map((t, i) => `<li class="r ${cls}" data-s="${from + i}">${t}</li>`).join('')
const bullets = (list) => list.map((t) => `<li>${t}</li>`).join('')
const pin = (key, text, extra = {}) => ({ id: key, text, style: 'chip', ...place(key).chip, place: key, ...extra })
const placeChips = () => PLACES.map((p) => pin(p.key, p.title, { click: true }))

// подписи пластов: столбик слева, выноски к стенке
function layerChips(z, base, only) {
  const at = layerPoints(z, CUT_X)
  const list = []
  if (!only) {
    UNDER.layers.forEach(([key, text], i) => list.push({ id: `l-${key}`, layer: key, text, style: 'chip', at: at[key], column: 0.2, side: -1, dx: 0, dy: 0, delay: base + i * 0.28 }))
  }
  const finds = only ?? UNDER.finds
  finds.forEach(([key, text], i) => list.push({ id: `f-${key}`, layer: key, text, style: 'chip', tone: 'find', at: at[key], dx: key === 'ore' ? 3.4 : 5.2, dy: key === 'ore' ? 5.4 : 4.2, side: 1, delay: base + 2.3 + i * 0.35 }))
  return list
}

// ── состояние упражнений: живёт, пока открыт урок ──────────────────────────────
const matrix = { object: 'quarry', scores: Object.fromEntries(MATRIX.objects.map(([k]) => [k, MATRIX.parts.map(() => null)])) }
const quiz = { done: QUIZ.map(() => false), last: null }
const board = MARKS.criteria.map(() => [false, false, false])
const timer = { left: GROUPS.minutes * 60, on: false }

function level(key) {
  const row = matrix.scores[key]
  const total = row.reduce((a, b) => a + (b ?? 0), 0)
  const filled = row.filter((v) => v !== null).length
  const [, name, cls] = MATRIX.levels.find(([top]) => total <= top)
  return { total, filled, name, cls }
}
const LEVEL_COLOR = { low: [0.05, 0.8, 0.42], mid: [1.1, 0.66, 0.08], high: [1.2, 0.24, 0.12] }

const clock = () => `${String(Math.floor(timer.left / 60)).padStart(2, '0')}:${String(Math.floor(timer.left % 60)).padStart(2, '0')}`

// ── сами листы ─────────────────────────────────────────────────────────────────
const SLIDES = [
  {
    id: 'cover', name: 'Мұқаба', steps: 1,
    scene: () => ({ pose: HOME, beam: REST, labels: placeChips(), cover: true }),
  },
  {
    id: 'storm', name: 'Миға шабуыл', steps: 4,
    html: () => `
      <h2>Миға шабуыл</h2>
      <p class="ask">${STORM.q1}</p>
      <ul class="tags">${STORM.a1.map(([, t], i) => `<li class="r" data-s="1" style="--d:${i * 0.35}s">${t}</li>`).join('')}</ul>
      <p class="ask r" data-s="2">${STORM.q2}</p>
      <ul class="tags bad">${STORM.a2.map(([, t], i) => `<li class="r" data-s="3" style="--d:${i * 0.35}s">${t}</li>`).join('')}</ul>`,
    scene: (s) => {
      const list = s === 1 ? STORM.a1 : s === 3 ? STORM.a2 : []
      return {
        pose: WIDE, beam: DRAW,
        spots: list.map(([k]) => k), stagger: 0.35,
        labels: list.map(([k, t], i) => pin(k, t, { id: `${s}-${k}`, tone: s === 3 ? 'bad' : '', delay: 0.3 + i * 0.35 })),
        bad: s === 3 ? 0.62 : 0,
      }
    },
  },
  {
    id: 'gis', name: 'Өткен тақырып', steps: 3,
    html: () => `
      <h2>ГАЖ — геоақпараттық жүйе</h2>
      <p class="ask">${GIS.q}</p>
      <ol class="num">${GIS.layers.map((t, i) => `<li class="r" data-s="1" style="--d:${0.2 + i * 0.4}s">${t}</li>`).join('')}</ol>
      <p class="def r" data-s="2">${GIS.def}</p>
      <ul class="dots r" data-s="2" style="--d:.35s">${bullets(GIS.uses)}</ul>`,
    scene: (s) => ({ pose: GISVIEW, beam: DRAW, gis: s >= 1 ? 4 : 0 }),
  },
  {
    id: 'goals', name: 'Сабақтың мақсаты', steps: 2,
    html: () => `
      <h2>Бүгін не үйренеміз?</h2>
      <h4>Сабақтың мақсаты</h4>
      <ol class="num">${GOALS.goals.map((t, i) => `<li class="r" data-s="0" style="--d:${i * 0.3}s">${t}</li>`).join('')}</ol>
      <h4 class="r" data-s="1">Күтілетін нәтижелер</h4>
      <ul class="dots">${GOALS.results.map((t, i) => `<li class="r" data-s="1" style="--d:${0.15 + i * 0.2}s">${t}</li>`).join('')}</ul>`,
    scene: () => ({ pose: { ...WIDE, az: -0.16, el: 0.37, sx: 0.19 }, beam: REST, spin: 0.012 }),
  },
  {
    id: 'resources', name: 'Табиғи ресурстар', steps: 4,
    html: () => `
      <h2>Табиғи ресурстардың жіктелуі</h2>
      <p class="ask">${RESOURCES.q}</p>
      ${RESOURCES.groups.map((g, i) => `<div class="box r k${i}" data-s="${i + 1}"><b>${g.title}</b><span>${g.text}</span></div>`).join('')}`,
    scene: (s) => {
      if (s === 3) {
        // в этом ракурсе крайняя линза руды за кадром: показываем среднюю
        const tune = { coal: { column: undefined, dx: -3.2, dy: 5.6, side: -1, tone: 'find' }, ore: { fixX: [-4.5, -15.6], dx: -4, dy: 4.4, side: -1 } }
        const labels = layerChips(9.2, 0.4, [['coal', 'Көмір'], ...UNDER.finds]).map((l) => ({ ...l, ...tune[l.layer] }))
        return { pose: cutPose(9.2, 0.17), poseKey: 'cut-res', dur: 3, beam: REAL, cut: 9.2, labels }
      }
      const keys = s === 0 ? [] : RESOURCES.groups[s - 1].places
      return {
        pose: s === 1 ? { target: [3.6, 3, -9], az: 0.36, el: 0.34, dist: 58, fov: 38, sx: 0.18, sy: -0.02 } : WIDE,
        beam: DRAW, spots: keys, stagger: 0.25,
        labels: keys.map((k, i) => pin(k, k === 'wind' ? 'Жел' : k === 'forest' ? 'Орман' : k === 'water' ? 'Тұщы су' : k === 'farm' ? 'Топырақ' : 'Жайылым', { id: `r-${k}`, delay: 0.5 + i * 0.25 })),
      }
    },
  },
  {
    id: 'types', name: 'Пайдалану түрлері', steps: 3 + PLACES.length,
    html: () => `
      <h2>Табиғатты пайдалану түрлері</h2>
      <p class="def">${TYPES.def}</p>
      <table class="r" data-s="1">${TYPES.rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>
      <div class="pair r" data-s="2">${TYPES.access.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      <p class="hint r" data-s="2">Аумақтан нысанды басыңыз немесе → арқылы бірінен соң бірін қараңыз</p>`,
    scene: (s) => (s < 3 ? { pose: WIDE, beam: REST, labels: placeChips() } : { card: PLACES[s - 3].key }),
  },
  {
    id: 'underground', name: 'Жер қойнауы', steps: 4, slim: true,
    html: () => `
      <h2>Жер қойнауы</h2>
      <p>${UNDER.text}</p>`,
    scene: (s, deck) => {
      const z = deck.knife ?? [9.2, 9.2, 1.2, -9.8][s]
      return {
        pose: cutPose(z, s === 1 ? -0.07 : 0.05), poseKey: `cut-${s === 1 ? 'card' : 'wide'}`, dur: 3,
        beam: s === 1 ? -9 : REST, cut: z, knife: true,
        labels: layerChips(z, 0.2).map((l) => (s === 1 && l.layer === 'ore' ? { ...l, fixX: [33, -16.5], dx: 2.4, dy: 2.2 } : l)),
        facts: s === 1,
      }
    },
  },
  {
    id: 'futures', name: 'Ұтымды және ұтымсыз', steps: 4,
    html: () => `
      <h2>Бір аумақ — екі болашақ</h2>
      <div class="switch"><button data-go="0">Қазір</button><button data-go="1" class="no">Ұтымсыз</button><button data-go="2" class="yes">Ұтымды</button></div>
      <p class="ask" data-only="0">${FUTURES.now}</p>
      <div data-only="1"><p class="def no">${FUTURES.bad.text}</p><ul class="dots no">${FUTURES.bad.items.map((t, i) => `<li style="--d:${0.2 + i * 0.22}s">${t}</li>`).join('')}</ul></div>
      <div data-only="2"><p class="def yes">${FUTURES.good.text}</p><ul class="dots yes">${FUTURES.good.items.map((t, i) => `<li style="--d:${0.2 + i * 0.22}s">${t}</li>`).join('')}</ul></div>
      <div data-only="3"><h4>Қорғау мен ұтымды пайдаланудың қағидалары</h4><ul class="dots yes">${FUTURES.principles.map((t, i) => `<li style="--d:${i * 0.18}s">${t}</li>`).join('')}</ul><p class="note">${FUTURES.odum}</p></div>`,
    scene: (s) => ({ pose: HIGH, beam: REAL, bad: s === 1 ? 1 : 0, good: s >= 2 ? 1 : 0 }),
  },
  {
    id: 'methods', name: 'Әсерді бағалау', steps: 6,
    html: () => `
      <h2>Әсерді қалай бағалаймыз?</h2>
      <div data-upto="3">
        <p class="def">${METHODS.def}<i>${METHODS.law}</i></p>
        ${METHODS.impacts.map((m, i) => `<div class="box r k2" data-s="${i + 1}"><b>${m.title}</b><span>${m.text}</span></div>`).join('')}
      </div>
      <div data-only="4"><h4>Бағалау тәсілдері</h4>${METHODS.ways.map(([a, b], i) => `<div class="box k1" style="--d:${i * 0.2}s"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      <div data-only="5"><h4>Бағалаудың сатылары</h4><ol class="num">${METHODS.stages.map((t, i) => `<li style="--d:${i * 0.18}s">${t}</li>`).join('')}</ol><p class="note">${METHODS.gate}</p></div>`,
    scene: (s) => {
      const upto = Math.min(s, 3)
      const keys = s >= 1 && s <= 3 ? [...new Set(METHODS.impacts.slice(0, upto).flatMap((m) => m.places))] : []
      const names = { quarry: 'Тікелей', farm: 'Жанама', water: 'Жинақталған', city: 'Жинақталған' }
      return {
        pose: { target: [3, 0, 2], az: 0.2, el: 0.52, dist: 76, fov: 36, sx: 0.18, sy: -0.03 },
        beam: s <= 3 ? DRAW : REST, spots: keys,
        labels: keys.map((k) => pin(k, names[k], { id: `m-${k}`, tone: 'bad', delay: 0.5 })),
        bad: s >= 1 && s <= 3 ? 0.6 : 0,
      }
    },
  },
  {
    id: 'matrix', name: 'Бағалау кестесі', steps: 1,
    html: () => '<h2>Бағалау кестесі</h2><div id="matrix"></div>',
    paint: () => {
      const el = $('matrix')
      if (!el) return
      const l = level(matrix.object)
      el.innerHTML = `
        <p class="hint">${MATRIX.hint}</p>
        <div class="tabs">${MATRIX.objects.map(([k, t]) => `<button data-obj="${k}" class="${k === matrix.object ? 'on' : ''}">${t}</button>`).join('')}</div>
        <div class="grid">${MATRIX.parts.map((name, i) => `<span>${name}</span><div>${[0, 1, 2, 3].map((v) => `<button data-score="${i}:${v}" class="${matrix.scores[matrix.object][i] === v ? 'on v' + v : ''}">${v}</button>`).join('')}</div>`).join('')}</div>
        <div class="total ${l.filled ? l.cls : ''}"><span>Қосынды: <b>${l.total}</b> / 18</span><em>${l.filled ? `әсер деңгейі: ${l.name}` : 'балл қойыңыз'}</em></div>
        <p class="note">0–5 — төмен · 6–11 — орташа · 12–18 — жоғары</p>`
    },
    scene: () => {
      const p = place(matrix.object)
      const l = level(matrix.object)
      return {
        pose: { ...p.view, dist: p.view.dist * 1.34, fov: 34, sx: 0.2, sy: -0.02 }, poseKey: `matrix-${matrix.object}`,
        beam: DRAW, spots: [matrix.object], spin: 0.02,
        ring: { place: matrix.object, color: l.filled ? LEVEL_COLOR[l.cls] : undefined },
      }
    },
  },
  {
    id: 'groups', name: 'Топтық тапсырма', steps: 1,
    html: () => `
      <h2>Топтық тапсырма</h2>
      <div class="teams">${GROUPS.list.map((g) => `<div><b>${g.name}</b><span>${g.what}</span></div>`).join('')}</div>
      <ol class="num">${GROUPS.tasks.map((t) => `<li>${t}</li>`).join('')}</ol>
      <div class="timer"><b id="time">${clock()}</b><button data-timer="run">${timer.on ? 'Тоқтату' : 'Бастау'}</button><button data-timer="reset">Қайта</button></div>`,
    scene: () => ({
      pose: { ...HIGH, sx: 0.17 }, beam: DRAW, spots: GROUPS.list.flatMap((g) => g.places),
      labels: GROUPS.list.map((g) => pin(g.places[0], `${g.name} · ${g.what}`, { id: `g-${g.places[0]}`, delay: 0.5 })),
    }),
  },
  {
    id: 'quiz', name: 'Бекіту', steps: QUIZ.length,
    html: () => '<h2>Аумақтан тап</h2><div id="quiz"></div>',
    paint: (deck) => {
      const el = $('quiz')
      if (!el) return
      const s = deck.step
      const last = quiz.last?.q === s ? quiz.last : null
      const solved = quiz.done[s]
      el.innerHTML = `
        <p class="kicker">Сұрақ ${s + 1} / ${QUIZ.length}</p>
        <p class="ask">${QUIZ[s].q}</p>
        <p class="verdict ${solved ? 'yes' : last ? 'no' : ''}">${solved ? `Дұрыс! Бұл — ${place(QUIZ[s].a).title.toLowerCase()}.` : last ? `Бұл — ${place(last.key).title.toLowerCase()}. Тағы ойланыңдар.` : 'Жауабын аумақтан басыңыз.'}</p>
        <div class="score">${quiz.done.map((d, i) => `<i class="${d ? 'on' : ''} ${i === s ? 'now' : ''}"></i>`).join('')}</div>`
    },
    scene: (s) => ({
      pose: { ...HIGH, el: 0.6, sx: 0.17 }, beam: REAL, quiet: true,
      ring: quiz.done[s] ? { place: QUIZ[s].a } : null,
      labels: quiz.done[s] ? [pin(QUIZ[s].a, place(QUIZ[s].a).title, { id: `q-${s}`, tone: 'good' })] : [],
    }),
  },
  {
    id: 'marks', name: 'Бағалау', steps: 2,
    html: () => `
      <div data-only="0"><h2>Бағалау критерийлері</h2><div id="board"></div></div>
      <div data-only="1"><h2>Рефлексия: 3 — 2 — 1</h2>${MARKS.reflection.map(([n, t], i) => `<div class="big" style="--d:${i * 0.3}s"><b>${n}</b><span>${t}</span></div>`).join('')}</div>`,
    paint: () => {
      const el = $('board')
      if (!el) return
      el.innerHTML = `<table class="board"><tr><th>Критерий</th><th>1-топ</th><th>2-топ</th><th>3-топ</th></tr>${MARKS.criteria.map((c, i) => `<tr><td>${c}</td>${board[i].map((on, g) => `<td><button data-mark="${i}:${g}" class="${on ? 'on' : ''}">✓</button></td>`).join('')}</tr>`).join('')}<tr class="sum"><td>Барлығы</td>${[0, 1, 2].map((g) => `<td>${board.filter((r) => r[g]).length}</td>`).join('')}</tr></table>`
    },
    scene: () => ({ pose: { ...WIDE, az: 0.45, sx: 0.2 }, beam: REST, spin: 0.01 }),
  },
  {
    id: 'end', name: 'Қорытынды', steps: 2,
    html: () => `
      <h2>Қорытынды</h2>
      <ul class="dots yes">${END.lines.map((t, i) => `<li class="r" data-s="0" style="--d:${i * 0.25}s">${t}</li>`).join('')}</ul>
      <div class="home r" data-s="1"><b>Үй тапсырмасы</b><span>${END.homework}</span></div>
      <p class="thanks r" data-s="1" style="--d:.5s">${END.thanks}</p>`,
    scene: (s) => ({ pose: { ...HOME, az: -0.12, sx: 0.19 }, beam: s ? REAL : REST, stamp: true, passed: s === 1, good: s === 1 ? 1 : 0, spin: 0.008 }),
  },
]

export const slideIndex = (id) => SLIDES.findIndex((s) => s.id === id)

export function createDeck(stage) {
  const deck = { index: 0, step: 0, peek: null, knife: null }
  let shown = -1

  function card(key, facts) {
    const el = $('card')
    const id = facts ? 'facts' : key
    if (!id) { el.hidden = true; el.dataset.id = ''; return }
    if (el.dataset.id === id) return
    el.dataset.id = id
    const p = facts ? { title: 'Жер қойнауы', text: 'Қиықта қабаттар жоғарыдан төмен қарай жатыр.', facts: UNDER.facts } : place(key)
    const n = facts ? null : PLACES.indexOf(p) + 1
    el.innerHTML = `
      <button class="x" data-do="close" aria-label="Жабу">✕</button>
      <p class="kicker">Табиғатты пайдалану${n ? ` · ${n} / ${PLACES.length}` : ''}</p>
      <h3>${p.title}</h3>
      <p class="text">${p.text}</p>
      <dl>${p.facts.map(([a, b]) => `<div class="${a === 'Оң әсері' ? 'plus' : a === 'Теріс әсері' ? 'minus' : ''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <nav><button data-do="prev" aria-label="Алдыңғы">‹</button><button data-do="close" class="back">Аумаққа оралу</button><button data-do="next" aria-label="Келесі">›</button></nav>`
    el.hidden = false
    el.style.animation = 'none'
    void el.offsetWidth
    el.style.animation = ''
  }

  function render() {
    const slide = SLIDES[deck.index]
    const s = deck.step
    const panel = $('panel')
    let fresh = false
    if (shown !== deck.index) {
      shown = deck.index
      fresh = true
      panel.className = `panel ${slide.slim ? 'slim' : ''} s-${slide.id}`
      panel.innerHTML = slide.html ? `<p class="kicker">${String(deck.index + 1).padStart(2, '0')} · ${slide.name}</p>${slide.html()}` : ''
    }
    const apply = () => {
      for (const el of panel.querySelectorAll('[data-s]')) el.classList.toggle('on', s >= Number(el.dataset.s))
      for (const el of panel.querySelectorAll('[data-only]')) el.classList.toggle('gone', s !== Number(el.dataset.only))
      for (const el of panel.querySelectorAll('[data-upto]')) el.classList.toggle('gone', s > Number(el.dataset.upto))
      for (const el of panel.querySelectorAll('[data-go]')) el.classList.toggle('on', s === Number(el.dataset.go))
    }
    // новому листу даём один кадр, чтобы строки выезжали, а не появлялись разом
    if (fresh) { void panel.offsetWidth; requestAnimationFrame(apply); if (stage.still) apply() }
    else apply()
    slide.paint?.(deck)

    let scene = slide.scene(s, deck)
    const peek = deck.peek ?? scene.card
    if (peek) {
      const p = place(peek)
      scene = {
        ...scene, pose: { ...p.view, fov: 30, dist: p.view.dist * 1.08, sx: -0.15, sy: 0 }, poseKey: `card-${peek}`, dur: 1.7,
        beam: DRAW, spots: [peek], labels: [], card: peek, spin: 0.03, ring: null, cut: null, knife: false, facts: false, gis: 0,
      }
    }
    panel.hidden = !slide.html || !!scene.card
    card(scene.card, scene.facts)
    const root = document.documentElement
    root.classList.toggle('on-cover', !!scene.cover)
    root.classList.toggle('with-stamp', !!(scene.cover || scene.stamp))
    root.classList.toggle('inspect', !!scene.card)
    root.classList.toggle('passed', !!scene.passed)
    $('seal').textContent = scene.passed ? 'өтті' : 'күтуде'
    $('sheet').textContent = deck.index + 1
    $('page').innerHTML = `Парақ <b>${deck.index + 1}</b> / ${SLIDES.length}`
    for (const [i, b] of [...$('ticks').children].entries()) b.classList.toggle('on', i === deck.index)
    $('knife').hidden = !scene.knife
    if (scene.knife) {
      $('kz').value = scene.cut
      for (const b of $('knife').querySelectorAll('[data-z]')) b.classList.toggle('on', Math.abs(Number(b.dataset.z) - scene.cut) < 0.15)
    }
    stage.apply({ key: `${slide.id}:${s}`, ...scene })
    deck.scene = scene
  }

  deck.goto = (index, step = 0) => {
    deck.index = Math.max(0, Math.min(SLIDES.length - 1, index))
    deck.step = Math.max(0, Math.min(SLIDES[deck.index].steps - 1, step))
    deck.peek = null
    deck.knife = null
    render()
  }
  deck.next = () => {
    if (deck.peek) { deck.peek = null; return render() }
    if (deck.step < SLIDES[deck.index].steps - 1) deck.goto(deck.index, deck.step + 1)
    else if (deck.index < SLIDES.length - 1) deck.goto(deck.index + 1)
  }
  deck.prev = () => {
    if (deck.peek) { deck.peek = null; return render() }
    if (deck.step > 0) deck.goto(deck.index, deck.step - 1)
    else if (deck.index > 0) deck.goto(deck.index - 1, SLIDES[deck.index - 1].steps - 1)
  }
  deck.close = () => {
    if (deck.peek) deck.peek = null
    else if (SLIDES[deck.index].id === 'types' && deck.step >= 3) deck.step = 2
    else if (deck.scene?.facts) deck.step = 2
    else return
    render()
  }
  deck.slide = () => SLIDES[deck.index].id

  /** Нажали на хозяйство в долине. */
  deck.pick = (key) => {
    const id = deck.slide()
    if (!key || key === 'underground') {
      if (key && id === 'types') deck.goto(slideIndex('underground'))
      return
    }
    if (!place(key) || deck.scene?.cut != null) return
    if (id === 'cover' || id === 'types') return deck.goto(slideIndex('types'), 3 + PLACES.indexOf(place(key)))
    if (id === 'quiz') {
      if (!quiz.done[deck.step]) {
        if (key === QUIZ[deck.step].a) quiz.done[deck.step] = true
        else quiz.last = { q: deck.step, key }
      }
    } else if (id === 'matrix') {
      if (!matrix.scores[key]) return
      matrix.object = key
    } else deck.peek = deck.peek === key ? null : key
    render()
  }

  deck.moveKnife = (z) => {
    deck.knife = Math.max(-12, Math.min(18, z))
    render()
  }

  deck.tick = (dt) => {
    if (!timer.on) return
    timer.left = Math.max(0, timer.left - dt)
    if (!timer.left) timer.on = false
    const el = $('time')
    if (el) {
      el.textContent = clock()
      el.classList.toggle('over', !timer.left)
    }
  }

  // ── кнопки на панелях ──
  $('panel').addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    b.blur()
    const d = b.dataset
    if (d.go !== undefined) return deck.goto(deck.index, Number(d.go))
    if (d.obj) matrix.object = d.obj
    if (d.score) {
      const [i, v] = d.score.split(':').map(Number)
      matrix.scores[matrix.object][i] = v
    }
    if (d.mark) {
      const [i, g] = d.mark.split(':').map(Number)
      board[i][g] = !board[i][g]
    }
    if (d.timer) {
      if (d.timer === 'reset') Object.assign(timer, { left: GROUPS.minutes * 60, on: false })
      else {
        if (!timer.left) timer.left = GROUPS.minutes * 60
        timer.on = !timer.on
      }
      $('time').textContent = clock()
      $('time').classList.remove('over')
      $('panel').querySelector('[data-timer="run"]').textContent = timer.on ? 'Тоқтату' : 'Бастау'
      return
    }
    render()
  })
  $('card').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-do]')
    if (!b) return
    b.blur()
    if (b.dataset.do === 'close') deck.close()
    else if (b.dataset.do === 'next') deck.next()
    else deck.prev()
  })
  $('ticks').innerHTML = SLIDES.map((s, i) => `<button title="${i + 1}. ${s.name}" data-i="${i}" aria-label="${s.name}"></button>`).join('')
  $('ticks').addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    b.blur()
    deck.goto(Number(b.dataset.i))
  })
  $('knife').querySelector('.presets').innerHTML = UNDER.presets.map(([t, z]) => `<button data-z="${z}">${t}</button>`).join('')
  $('knife').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-z]')
    if (!b) return
    b.blur()
    deck.moveKnife(Number(b.dataset.z))
  })
  $('kz').addEventListener('input', (e) => deck.moveKnife(Number(e.target.value)))
  $('kz').addEventListener('change', (e) => e.target.blur())

  return deck
}
