// Видео «как вести урок»: настоящий сайт проходится стрелкой, время урока считается покадрово.
// node rec.mjs <dist-slides> <fonts-dir> <out.mp4> [--probe]   (--probe: только кадры-пробы, без видео)
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const [dist, fonts, out, mode] = process.argv.slice(2)
const PROBE = mode === '--probe'
const HERE = dirname(fileURLToPath(import.meta.url))
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' }
const server = createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const file = p === '/wrap.html' ? join(HERE, 'wrap.html') : p.startsWith('/f/') ? join(fonts, p.slice(3)) : join(dist, p)
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' })
    res.end(body)
  } catch { res.writeHead(404); res.end() }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))

const profile = mkdtempSync(join(tmpdir(), 'rec-'))
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--user-data-dir=${profile}`, '--no-first-run', '--remote-debugging-port=0', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--disable-background-timer-throttling', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const portFile = join(profile, 'DevToolsActivePort')
for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100)
await sleep(300)
const port = readFileSync(portFile, 'utf8').split('\n')[0]
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r, { once: true }))
let id = 0
const wait = new Map(), logs = []
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data)
  if (m.id) { wait.get(m.id)?.(m); wait.delete(m.id) }
  else if (m.method === 'Runtime.exceptionThrown') logs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text)
  else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) logs.push(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 400))
})
const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (r.result?.exceptionDetails) throw new Error(`${expression} → ${r.result.exceptionDetails.exception?.description}`)
  return r.result?.result?.value
}
const call = (name, ...args) => ev(`W.${name}(${args.map((a) => JSON.stringify(a)).join(',')})`)

// в рамке со слайдами время идёт только по нашей команде: кадр, переходы CSS и часы таймера
const clockwork = `(() => {
  if (!location.pathname.endsWith('/slides.html')) return
  let vnow = 0, manual = false
  const queue = [], age = new Map()
  const raf = window.requestAnimationFrame.bind(window), now = performance.now.bind(performance)
  performance.now = () => (manual ? vnow : now())
  window.requestAnimationFrame = (cb) => (manual ? queue.push(cb) : raf((t) => (manual ? queue.push(cb) : cb(t))))
  window.__rec = {
    start() { vnow = now(); manual = true },
    step(ms) {
      vnow += ms
      for (const cb of queue.splice(0)) cb(vnow)
      document.body.offsetWidth
      for (const a of document.getAnimations()) {
        if (!age.has(a)) { age.set(a, 0); a.pause() } else age.set(a, age.get(a) + ms)
        const t = age.get(a)
        if (t >= a.effect.getComputedTiming().endTime) { a.finish(); age.delete(a) } else a.currentTime = t
      }
    },
  }
})()`

await send('Runtime.enable'); await send('Page.enable')
await send('Page.addScriptToEvaluateOnNewDocument', { source: clockwork })
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1.5, mobile: false })
await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/wrap.html` })
let ok = false
for (let i = 0; i < 900 && !ok; i++) { await sleep(100); ok = await ev('!!window.W && W.ready()').catch(() => false) }
if (!ok) throw new Error('слайды не загрузились')
await ev('document.fonts.ready.then(() => 1)')
await sleep(600)
await ev('W.rec().start()')
for (let i = 0; i < 90; i++) await ev('W.tick(1, 66)') // отыграть заставку загрузки и появление обложки

// ── кадры ──────────────────────────────────────────────────────────────────────
let frames = 0, ff = null, probes = 0
const sounds = []
if (!PROBE) {
  ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=1280:720:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', out], { stdio: ['pipe', 'inherit', 'inherit'] })
} else mkdirSync(out, { recursive: true })
const shot = async () => Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 })).result.data, 'base64')
const probe = async (name) => { if (PROBE) writeFileSync(join(out, `${String(probes++).padStart(2, '0')}-${name}.jpg`), await shot()) }

/** один кадр видео; sim — сколько секунд урока проходит за этот кадр */
async function frame(sim = 1 / 30) {
  const n = Math.max(1, Math.ceil(sim / 0.099))
  await call('tick', n, (sim * 1000) / n)
  frames++
  if (!PROBE && !ff.stdin.write(await shot())) await new Promise((r) => ff.stdin.once('drain', r))
}
const SPEED = 2.65
async function play(sim, speed = SPEED) {
  const n = Math.max(1, Math.round((sim / speed) * 30))
  for (let i = 0; i < n; i++) await frame(sim / n)
}
const hold = async (sec) => { for (let i = 0; i < Math.round(sec * 30); i++) await frame() }

let presses = 0
async function arrow() {
  await call('press')
  sounds.push([frames / 30, 'key'])
  await frame(); await frame()
  await call('next')
}
async function pointAndClick(sel, dur = 0.6) {
  const p = await call('locate', sel)
  if (!p) throw new Error(`нет элемента ${sel}`)
  await call('move', p[0], p[1], dur)
  await hold(dur + 0.08)
  const q = (await call('locate', sel)) ?? p
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: q[0], y: q[1] })
  await call('click')
  sounds.push([frames / 30, 'mouse'])
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: q[0], y: q[1], button: 'left', clickCount: 1 })
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: q[0], y: q[1], button: 'left', clickCount: 1 })
}

/** показать «+»: щёлкнуть мышью, посмотреть и вернуться стрелкой */
async function plus(title, shown, main) {
  await call('caption', 'Қаласаңыз: «+» белгісін тышқанмен басыңыз', 'міндетті емес — қосымша мүмкіндік')
  await call('park', 1010, 590)
  await hold(0.5)
  await pointAndClick(`.sheet.on .spot[title="${title}"] i`, 0.8) // центр самого кружка «+», а не нулевой кнопки
  await call('caption', main, 'қайту: →, Esc немесе ✕')
  await play(shown, 2.1)
  await probe(`плюс-${title.split(' ')[0]}`)
  await hold(0.9)
  await call('hide')
  await arrow()
  await play(2.2)
}

const KINDS = ['пайдасы', 'зияны', 'ұтымды жол']
/** хозяйство крупно: целиком → пайдасы → зияны → общий вид с ұтымды жол (четыре щелчка) */
const farm = (id, name, sims) => ({
  id,
  steps: [
    { s: sims[0], main: `${name}: нысан түгел көрінеді`, sub: 'сұраңыз: «Бұл бізге не береді?»', chips: KINDS, on: -1 },
    { s: sims[1], main: '→ басу: камера пайдасына жақындайды', chips: KINDS, on: 0 },
    { s: sims[2], main: '→ басу: зияны жақыннан', chips: KINDS, on: 1 },
    { s: sims[3], main: '→ басу: камера алыстайды, ұтымды жол', chips: KINDS, on: 2 },
  ],
})
const quiz = Array.from({ length: 10 }, (_, k) => ({
  s: k < 2 ? 2.3 : 1.35, hold: k < 2 ? 0.45 : 0.1,
  main: 'Тест: → — дұрыс жауап боялады, тағы → — келесі сұрақ', sub: `сұрақ ${Math.floor(k / 2) + 1} / 5${k % 2 ? ' · жауап' : ''}`,
}))

/** слайдтар тізімі: оң жақ жоғарыдағы батырма */
async function navDemo() {
  await call('caption', 'Асықсаңыз: оң жақ жоғарыдағы батырма — слайдтар тізімі', 'M пернесі де ашады · иконкасы бар тізімнен кез келген слайдқа өтуге болады')
  await call('park', 900, 260)
  await hold(0.5)
  await pointAndClick('#count', 0.9)
  await hold(1.0)
  await probe('тізім')
  await pointAndClick('#menu button[data-i="14"]', 1.0)
  await call('caption', 'Мысалы, бірден «Тест» слайдына өттік', 'артқа қайту да дәл солай')
  await play(2.6, 2.1)
  await probe('тізім-тест')
  await hold(0.5)
  await pointAndClick('#count', 0.8)
  await hold(0.7)
  await pointAndClick('#menu button[data-i="0"]', 0.9)
  await play(2.4, 2.1)
  await call('hide')
}

/** критерийлер кестесі: 5 критерий × 20 балл = 100 */
async function marksDemo() {
  await call('caption', 'Бағалау: 5 критерий × 20 балл = 100 балл', '«−» және «+» — 1 балл · санды басу — 5 баллға секіру')
  await call('park', 900, 520)
  const clicks = [[0, 0, '.val', 3], [0, 0, '[data-d="1"]', 2], [1, 0, '.val', 4], [0, 1, '.val', 2], [1, 1, '.val', 3], [2, 1, '.val', 1], [0, 2, '.val', 4], [1, 2, '.val', 3]]
  for (const [i, j, what, n] of clicks) {
    for (let r = 0; r < n; r++) { await pointAndClick(`.sheet.on [data-cell="${i}:${j}"] ${what}`, r ? 0.18 : 0.5); await play(0.35, 2) }
  }
  await call('caption', 'Төменде әр топтың қосындысы шығады (100-ден)', '20 балл толса, сан жасыл болады')
  await play(1.6, 2)
  await probe('баллы-100')
  await hold(0.6)
  await call('hide')
}

const LESSON = [
  { id: 'title', steps: [{ s: 2.2, hold: 1.1, main: 'Бастау үшін → пернесін басыңыз', sub: 'мұқаба ашық тұрады, сынып орнына отырады', act: navDemo }] },
  { id: 'storm', steps: [{ s: 2.2, hold: 0.7, main: 'Алдымен сұрақ шығады — сынып жауап берсін', sub: 'асықпаңыз: экран сізді күтіп тұрады' }, { s: 3.2, main: '→ басу: төрт жауап пайда болады' }] },
  { id: 'gis', steps: [{ s: 2.0, main: 'ГАЖ: алдымен тағы сұрақ' }, { s: 3.0, main: '→ басу: бір аумақтың тұтас картасы' }, { s: 5.0, main: '→ басу: карта төрт қабатқа ажырайды, анықтама' }, { s: 3.2, main: '→ басу: қолданылу салалары, қабаттарда «+» шығады' }],
    after: () => plus('Жер бедері', 4.2, '«+» басылды: қабат шығып келіп, карта болып бұрылады') },
  { id: 'goals', steps: [{ s: 3.0, main: 'Мақсат: жиналмалы карта, жол басталады' }, { s: 3.4, main: '→ басу: 1-мақсат — түсінік' }, { s: 3.4, main: '→ басу: 2-мақсат — бағалау әдістері' }, { s: 3.4, main: '→ басу: 3-мақсат — экологиялық мәдениет' }, { s: 2.2, main: '→ басу: күтілетін нәтижелер' }] },
  { id: 'resources', steps: [{ s: 2.0, main: 'Ресурстар: сұрақ' }, { s: 3.0, main: '→ басу: үш нысан' }, { s: 3.6, main: '→ басу: сарқылмайтын — күн мен жел' }, { s: 3.8, main: '→ басу: қалпына келетін — орман' }, { s: 5.6, main: '→ басу: қалпына келмейтін — көмір' }] },
  { id: 'types', steps: [{ s: 2.0, main: 'Табиғатты пайдалану түрлері: сұрақ' }, { s: 3.0, main: '→ басу: анықтама' }, { s: 3.4, main: '→ басу: салалық және ресурстық' }, { s: 3.4, main: '→ басу: Жер шары — жаһандық' }, { s: 3.2, main: '→ басу: Қазақстан — ұлттық' }, { s: 3.2, main: '→ басу: өңір — өңірлік' }, { s: 3.2, main: '→ басу: ауыл — жергілікті' }, { s: 2.4, main: '→ басу: жалпы және арнайы пайдалану' }] },
  { ...farm('c-stump', 'Орман шаруашылығы', [2.2, 4.4, 4.6, 4.0]), after: () => plus('Ұтымды жол', 4.2, '«+» басылды: ұтымды жол жақыннан') },
  farm('c-drop', 'Су шаруашылығы', [2.2, 4.0, 4.4, 3.8]),
  farm('c-carpet', 'Егіншілік', [2.2, 4.0, 4.4, 3.8]),
  farm('c-mine', 'Тау-кен өндіру', [2.2, 4.4, 5.6, 4.2]),
  { id: 'core', steps: [{ s: 2.7, main: 'Жер қойнауы: тұтас жер кесіндісі' }, { s: 3.6, main: '→ басу: қабаттар ажырайды, атаулары шығады' }, { s: 3.4, main: '→ басу: жер асты суы, мұнай мен газ, кен' }, { s: 3.2, main: '→ басу: төрт дерек, қабаттарда «+» шығады' }],
    after: () => plus('Мұнай мен газ', 4.2, '«+» басылды: мұнай мен газ қалай алынатыны жақыннан') },
  { id: 'futures', steps: [{ s: 2.0, main: 'Ұтымды және ұтымсыз: сұрақ' }, { s: 3.8, main: '→ басу: арал екіге бөлінеді, сол жақта — ұтымсыз' }, { s: 3.4, main: '→ басу: оң жақта — ұтымды' }, { s: 2.2, main: '→ басу: бес қағида' }] },
  { id: 'assess', steps: [{ s: 2.0, main: 'Әсерді бағалау: сұрақ' }, { s: 2.6, main: '→ басу: анықтама' }, { s: 3.6, main: '→ басу: тікелей әсер' }, { s: 4.0, main: '→ басу: жанама әсер' }, { s: 4.0, main: '→ басу: жинақталған әсер' }, { s: 3.0, main: '→ басу: бағалау әдістері' }, { s: 3.8, main: '→ басу: бағалау кезеңдері' }] },
  { id: 'groups', steps: [{ s: 2.8, main: 'Топтық жұмыс: үш топ, төрт тапсырма' }, { s: 3.0, hold: 0.7, main: '→ басу: 10 минуттық таймер басталады', sub: 'тоқтату және қайта бастау батырмалары бар' }] },
  { id: 'test', steps: quiz },
  { id: 'marks', steps: [{ s: 2.2, main: 'Бағалау: критерийлер кестесі', act: marksDemo }, { s: 3.0, main: '→ басу: 3-2-1 кері байланысы, бірінші шар' }, { s: 3.0, main: '→ басу: екінші шар' }, { s: 3.0, main: '→ басу: үшінші шар' }] },
  { id: 'finale', steps: [{ s: 2.6, main: 'Қорытынды: бес қорытынды' }, { s: 4.4, hold: 0.6, main: '→ басу: нысандар аралға қайтады, үй тапсырмасы' }, { s: 3.4, hold: 1.0, main: '→ басу: «Назарларыңызға рақмет!»', sub: 'сабақ аяқталды' }] },
]

// вступление
await call('caption', LESSON[0].steps[0].main, LESSON[0].steps[0].sub)
await call('count', 0)
await call('card', 'intro', 1, true)
await hold(1.1)
await call('bigPress'); sounds.push([frames / 30, 'key'])
await hold(0.8)
await call('bigPress'); sounds.push([frames / 30, 'key'])
await hold(1.0)
await probe('заставка')
await call('card', 'intro', 0)
await hold(0.5)

let first = true
const wrong = []
const started = Date.now()
for (const slide of LESSON) {
  for (const [k, b] of slide.steps.entries()) {
    await call('caption', b.main, b.sub ?? '', b.chips ?? null, b.on ?? -1)
    if (!first) { await arrow(); presses++; await call('count', presses) }
    first = false
    await play(b.s)
    const [sl, , pr] = JSON.parse(await call('state'))
    if (sl !== slide.id || pr !== k) wrong.push(`ждал ${slide.id}/${k}, получил ${sl}/${pr}`)
    await probe(`${slide.id}-${k}`)
    await hold(b.hold ?? 0.28)
    if (b.act) await b.act()
  }
  if (slide.after) await slide.after()
  console.log(slide.id, (frames / 30).toFixed(1), 'с видео,', Math.round((Date.now() - started) / 1000), 'с работы')
}

// концовка
await call('caption', 'Болды! Бәрі бір ғана → пернесімен', '')
await call('card', 'outro', 1)
await hold(1.2)
await probe('концовка')
await hold(3.4)

console.log('кадров', frames, '=', (frames / 30).toFixed(1), 'с; щелчков', presses)
console.log(wrong.length ? 'НЕ ТЕ СОСТОЯНИЯ:\n' + wrong.join('\n') : 'все состояния совпали')
console.log(logs.length ? 'logs:\n' + [...new Set(logs)].slice(0, 10).join('\n') : 'no console errors')
if (ff) { ff.stdin.end(); await new Promise((r) => ff.on('close', r)) }
writeFileSync(join(PROBE ? out : dirname(out), 'sounds.json'), JSON.stringify({ length: frames / 30, sounds }))
ws.close(); chrome.kill(); server.close(); await sleep(400)
try { rmSync(profile, { recursive: true, force: true }) } catch {}
process.exit(0)
