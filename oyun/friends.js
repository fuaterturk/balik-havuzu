// The friends on the bank: small wishes, puzzles, weather, litter, decorations and the baby fish.
import { press } from './press.js';
import { girl, pals, whole, wide, sign, decor, litter, bins, gift, heart, cross, chest, chestOpen, hen, chick, book, years } from './art.js';
import { games, WHOSE } from './oyunlar.js';
import { GOL, lake } from './goller.js';

const $ = q => document.querySelector(q), PER_DAY = 5;
const live = (a, b) => a + Math.random() * (b - a), int = (a, b) => Math.floor(live(a, b + 1)), one = a => a[int(0, a.length - 1)], clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const num = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki'], cap = s => s[0].toLocaleUpperCase('tr') + s.slice(1);
const COLORS = [{ n: 'kırmızı', sp: [0], c: '#e8321c', d: '#97160a' }, { n: 'yeşil', sp: [1, 4], c: '#7f9a35', d: '#4a5e17' }, { n: 'sarı', sp: [7], c: '#ffcb2e', d: '#c98a00' }, { n: 'kahverengi', sp: [6], c: '#8a5426', d: '#54300f' }, { n: 'siyah', sp: [5], c: '#3b3f45', d: '#15171a' }];
const colorOf = ['kırmızı', 'yeşil', 'gümüş', 'turuncu beyaz', 'yeşil', 'siyah', 'kahverengi', 'sarı'], BIG = [4, 5, 6], SMALL = [0, 1, 7];
const WHO = { say: 'ordek', kac: 'ordek', renk: 'kurbaga', boy: 'ayi', oruntu: 'kaplumbaga', ses: 'baykus', topla: 'kunduz', ...WHOSE }, HELLO = { ordek: 'Vak vak!', kurbaga: 'Vırak vırak!', kedi: 'Miyav!', kaplumbaga: 'Merhaba!', baykus: 'Huu huu!', kunduz: 'Merhaba!', ayi: 'Homur homur!', yengec: 'Merhaba!', penguen: 'Gaak gaak!', papagan: 'Cırak cırak!' }, NAME = { ordek: 'Ördek', kurbaga: 'Kurbağa', kedi: 'Kedi', kaplumbaga: 'Kaplumbağa', baykus: 'Baykuş', kunduz: 'Kunduz', ayi: 'Ayı' };
const CATCH = ['say', 'renk', 'boy'], PUZZLE = ['kac', 'harfyaz', 'zipla', 'batar', 'kelime', 'yaz', 'topla', 'harfkopuk', 'besle', 'hafiza', 'oruntu', 'ses', 'kopuk', 'koro', 'yol', 'sekil', 'labirent'];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

// Names on the screen follow the chosen language.
let lang = 'tr'; const EN = { Ördek: 'Duck', Kurbağa: 'Frog', Kedi: 'Cat', Kaplumbağa: 'Turtle', Baykuş: 'Owl', Kunduz: 'Beaver', Ayı: 'Bear', 'Kırmızı balık': 'Red fish', Levrek: 'Perch', Alabalık: 'Trout', Koi: 'Koi', Turna: 'Pike', 'Yayın balığı': 'Catfish', Sazan: 'Carp', 'Altın balık': 'Goldfish', 'Palyaço balığı': 'Clownfish', Kalkan: 'Flatfish', Vatoz: 'Ray', Ahtapot: 'Octopus', 'Balon balığı': 'Puffer fish' };
export const setLang = l => { lang = l; }, label = t => lang === 'en' ? EN[t] || t : t;

export function friends(api) {
  const { saved, save, species, face, fish, baby, say, tone, plop, chime, confetti, cam, view, toPx, toWorld, wetSpot, pond, splash, ripple, rod, lure, addStars, stars, starSvg, putAway, wish, baitPic } = api;
  const s = saved; s.lv ||= { say: 0, kac: 1, topla: 1, oruntu: 0, ses: 0, renk: 0, boy: 0 }; s.lv.yaz ??= 1; s.lv.zipla ??= 1; s.lv.kopuk ??= 1; s.lv.besle ??= 1; s.nth ||= 0; s.done ||= 0; s.decor ||= []; s.fed ||= 0; s.litter ??= 0; s.catches ||= 0; s.murk ??= .1; s.album ||= {}; s.knows = Math.max(6, s.knows || 0); s.all ??= stars() + s.decor.reduce((n, d) => n + decor[d.k].cost, 0);
  const pal = $('#pal'), palFace = $('#pal .f'), bubble = $('#pal .b'), quiz = $('#quiz'), stage = $('#stage'), picks = $('#picks'), who = $('#who'), shop = $('#shop'), giftBtn = $('#gift'), layer = $('#decor'), guest = $('#guest'), balloon = $('#balloon');
  const mood = { night: 0, eve: 0, rain: 0, murk: 0 }; let q = null, next = 0, T = 0, asleep = false, lines = [], started = false, drops = 0;
  const book0 = 'album' + (GOL || ''), deco = 'decor' + (GOL || ''); s[book0] ||= {}; s[deco] ||= [];   // every lake has its own fish book and decorations
  const later = (sec, f) => lines.push([T + sec, f]);

  // The season is chosen with the button next to the flag; until then it follows the real month.
  const SEASON = [[0, 'Kış geldi! Göl dondu!'], [3, 'İlkbahar geldi!'], [6, 'Yaz geldi!'], [9, 'Sonbahar geldi!']]; s.mev = 2;   // every start is summer; the season button changes it
  function newDay() { if (s.v !== 3) { s.v = 3; s.day = ''; } if (s.day === today()) return; s.day = today(); s.done = 0; s.litter = clamp(s.litter, 3, 5); s.murk = Math.min(s.murk, .1); s.foul = false; save(); }
  newDay();

  /* ---------- one wish ---------- */
  const here = f => !f.baby && !f.gone && !f.leaving;
  const top = type => type === 'say' ? 4 : 2;
  function make(type) {
    const lv = clamp(s.lv[type] | 0, 0, top(type)), w = { type, who: lake ? lake.who : WHO[type], lv, miss: 0, got: 0, need: 1 };
    if (type === 'say') { if (s.done) { w.need = 3 + lv; w.any = true; } else { w.need = 3; w.color = COLORS[0]; } }
    if (type === 'renk') { const can = COLORS.filter(c => fish.some(f => here(f) && c.sp.includes(f.sp))); w.color = lv || s.nth > 1 ? one(can) : COLORS[0]; w.need = Math.min(2 + lv, fish.filter(f => here(f) && w.color.sp.includes(f.sp)).length) || 1; }
    if (type === 'say' || type === 'renk') { w.total = w.need; w.sp = w.color?.sp; w.text = () => w.got ? `${cap(num[w.got])} tane tuttun. ${cap(num[w.need - w.got])} tane daha tut!` : `Bana ${num[w.total]} tane ${w.color ? w.color.n + ' ' : ''}balık tut!`; }
    if (type === 'boy') { w.big = Math.random() < .6; if (!fish.some(f => here(f) && (w.big ? BIG : SMALL).includes(f.sp))) w.big = !w.big; w.sp = w.big ? BIG : SMALL; w.who = w.big ? 'ayi' : 'kedi'; w.text = () => w.big ? 'Bana büyük bir balık tut! Kocaman!' : 'Bana küçük bir balık tut! Minicik!'; }
    if (type === 'tut') { const can = species.map((_, i) => i).filter(i => fish.some(f => here(f) && f.sp === i)), i = s.nth < 2 ? can[0] : one(can); w.pic = i; w.sp = [i]; w.need = w.total = int(1, Math.min(1 + lv, fish.filter(f => here(f) && f.sp === i).length)); w.text = () => w.got ? `${cap(num[w.got])} tane tuttun. ${cap(num[w.need - w.got])} tane daha tut!` : `Bana ${num[w.total]} ${low(species[i].name)} tut!`; }
    if (PUZZLE.includes(type) || lake?.tasks.includes(type)) { w.puzzle = true; w.text = () => 'Bana yardım eder misin?'; }
    if (type === 'temiz') { w.puzzle = w.clean = true; w.who = lake ? lake.who : one(Object.keys(NAME)); w.text = () => 'Balıklar üzgün. Suyu temizleyelim mi?'; }
    return w; }
  const low = t => t[0].toLocaleLowerCase('tr') + t.slice(1);
  function pickType() { const i = s.done; s.nth++; if (lake) return i % 2 ? lake.tasks[(s.nth >> 1) % lake.tasks.length] : 'tut'; if (!i) return 'say'; if (i % 2 === 0) return CATCH[(s.nth >> 1) % 3 | 0]; return PUZZLE[((s.nth >> 1) + PUZZLE.length - 1) % PUZZLE.length]; }
  const ask = () => { return `${HELLO[q.who]} ${q.text()}`; };
  function arrive() { q = make(pickType()); come(); tone(520, 780, .16, .1, 'triangle'); tone(660, 990, .18, .1, 'triangle', .16); later(1.3, () => talk(ask())); save(); }
  function drawBubble() {
    if (!q) return; let h = '';
    if (q.total) { const c = q.color || { c: '#ff9838', d: '#b85c0a' }, fishy = q.pic >= 0 ? `<img alt="" src="${face[q.pic]}">` : ''; h = `<b>${q.total}</b><span class="pips" style="--k:${Math.min(q.total, 4)}">${Array.from({ length: q.total }, (_, i) => fishy ? i < q.got ? fishy : `<i>${fishy}</i>` : i < q.got ? sign(c.c, c.d) : q.color ? `<i>${sign(c.c, c.d)}</i>` : sign('#dfe7ea', '#aebcc2')).join('')}</span>`; }
    else if (q.clean) h = `<b>${s.litter}</b><span class="one">${litter[1].art}</span>`;
    else if (q.type === 'boy') h = `<span class="two">${sign(q.big ? '#4cb4dc' : '#dfe7ea', q.big ? '#176f92' : '#aebcc2', 64)}${sign(q.big ? '#dfe7ea' : '#4cb4dc', q.big ? '#aebcc2' : '#176f92', 28)}</span>`;
    else h = '<b class="ask">?</b>';
    bubble.innerHTML = balloon.innerHTML = h; bubble.style.display = 'flex'; }
  /* ---------- the friend walks to the water ---------- */
  // Feet of the friend: the first place on the south shore of each piece of land.
  const spots = (lake?.spots || [[-3.5, 13.5], [.6, -2.6], [-9.2, 3.2]]).map(([x, y]) => { while (pond(x, y) > .30 && y > -15) y -= .05; return [x, y]; });
  const g = { x: 0, y: 0, in: 0, on: false, talk: 0 }; let glide = null;
  // Where the camera rests so that the whole friend is in sight; on a wide screen the friend sits to the left.
  const aim = ([x, y]) => [x + (view.x > view.y ? 2.6 : .9), y - Math.min(2.8, view.y / 2 - (wide[q.who] || 2) * .9)];
  function come() { const near = spots.map(p => { const [x, y] = aim(p); return [p, Math.hypot(x - cam.x, y - cam.y)]; }).sort((a, b) => a[1] - b[1])[0]; [g.x, g.y] = near[0]; g.on = true; g.in = 0; g.who = q.who; $('#hand').classList.remove('on'); guest.innerHTML = whole[q.who]; palFace.innerHTML = pals[q.who]; pal.className = 'on new'; drawBubble(); look(); awake(); }
  const look = () => { if (!lure.on && !api.knocking() && (rod.state === 'off' || rod.state === 'pick')) glide = [...aim([g.x, g.y]), T + 2.6]; };
  const talk = x => { g.talk = T + (lang === 'en' ? 6 : 3.2); say(x, q?.who, true); };
  function visitor(dt, t) {
    if (glide) { if (api.busy() || t > glide[2] || lure.on || net.on || rod.state === 'cast' || rod.state === 'hook') glide = null; else { const e = 1 - Math.exp(-dt * 2.6); cam.x += (glide[0] - cam.x) * e; cam.y += (glide[1] - cam.y) * e; api.bound(); } }
    g.in = clamp(g.in + (g.on ? dt / 1.2 : -dt / .9), 0, 1); const k = g.in * g.in * (3 - 2 * g.in), show = g.in > 0 && started, u = innerWidth / view.x, w = (wide[g.who] || 2) * u, [px, py] = toPx(g.x, g.y + (1 - k) * 1.5), seen = show && px > -w * .2 && px < innerWidth + w * .2 && py > w * .25 && py < innerHeight + w * .5;
    guest.style.display = show && px > -w && px < innerWidth + w && py > -w && py < innerHeight + w ? 'block' : 'none'; const walk = Math.sin(Math.min(1, g.in) * 25) * (g.in < 1 ? 1 : 0), chat = g.talk > t ? Math.sin(t * 15) : 0;
    guest.style.width = guest.style.height = w + 'px'; guest.style.opacity = clamp(g.in * 3, 0, 1); guest.style.transform = `translate(${px - w / 2}px,${py - w * .86 - Math.abs(walk) * 7 - Math.max(0, chat) * 4}px) rotate(${walk * 3.4 + chat * 1.1}deg) scale(${1 + .006 * Math.sin(t * 2)},${1 + .014 * Math.sin(t * 2) + chat * .012})`;
    const open = seen && g.on && g.in === 1 && q && !q.ready && rod.state !== 'show' && !quiz.classList.contains('on'); balloon.classList.toggle('on', !!open); if (open) { const b = balloon.offsetWidth; balloon.style.transform = `translate(${clamp(px + w * .27, 8, innerWidth - b - 8)}px,${clamp(py - w * .80, innerHeight < 560 ? 10 : 64, innerHeight - (innerHeight < 560 ? 90 : 200))}px)`; }
    pal.classList.toggle('near', !!seen && rod.state !== 'show' && !asleep); }

  const wants = f => here(f) && !!q && !q.puzzle && !q.ready && (q.any || q.sp.includes(f.sp));
  // The wished fish swims in from beyond the edge of the screen, so that the child never has to search for long.
  function bring() {
    if (!q || q.puzzle || q.any || q.ready) return; const mine = fish.filter(f => wants(f)); if (mine.some(f => Math.hypot(f.x - cam.x, f.y - cam.y) < 6)) return; const f = mine.find(f => !f.vis); if (!f) return;
    for (let i = 0; i < 60; i++) { const a = live(0, 6.28), x = cam.x + Math.cos(a) * (view.x / 2 + 2.4), y = cam.y + Math.sin(a) * (view.y / 2 + 2.4); if (pond(x, y) > -1.1) continue; f.place(x, y, a + 3.14); break; }
    f.home0 ||= f.at; f.at = [cam.x, cam.y, 2.6]; f.wt = 0; f.rest = 0; }
  function goHome() { for (const f of fish) if (f.home0 && !(!lake && f.sp === 5 && mood.toNight)) { f.at = f.home0; f.home0 = null; } }


  // Called when a fish is in the child's hands; returns what to say about it.
  function caught(f) {
    if (f.own) return 'Yaşasın! Bu balık senin!';   // it does not count for a wish or for the fish book
    s.catches++; s[book0][f.sp] = (s[book0][f.sp] || 0) + 1; const n = species[f.sp].name; save(); if (!q || q.puzzle || q.ready) return `Yaşasın! ${n}!`;
    if (q.total && wants(f)) { q.got++; drawBubble(); pal.classList.add('hop'); if (q.got >= q.need) q.ready = true; return `Yaşasın! ${n}! ${cap(num[q.got])}!${q.ready ? ' Hepsi tamam!' : ''}`; }
    if (q.sp.includes(f.sp)) { q.ready = true; pal.classList.add('hop'); return `Yaşasın! ${q.big ? 'Büyük' : 'Küçük'} balık!`; }
    q.miss++; if (q.pic >= 0) return `${n}! Biz ${low(species[q.pic].name)} arıyoruz.`; return q.color ? `${n}! Bu balık ${colorOf[f.sp]}. ${NAME[q.who]} ${q.color.n} balık arıyor.` : `${n}! ${NAME[q.who]} daha ${q.big ? 'büyük' : 'küçük'} bir balık arıyor.`; }
  function freed() { if (q?.ready) later(.9, () => finish()); }

  /* ---------- puzzles ---------- */
  const show = (cls, badge) => { play.stop(); rod.state !== 'show' && rod.state !== 'off' && putAway(); if (lure.on) api.ladybug(false); quiz.className = 'on ' + cls; document.body.classList.add('suda'); api.nearAgain(); who.innerHTML = badge; stage.innerHTML = picks.innerHTML = ''; $('#shut').style.display = cls === 'thanks' || cls === 'bin' ? 'none' : 'grid'; };
  const hide = () => { play.stop(); quiz.className = ''; document.body.classList.remove('suda'); }; const loops = [];
  const play = games({ s, save, say, tone, plop, chime, confetti, later, show, hide, stage, picks, species, face, addStars, own: api.own, sleepNow: api.sleepNow, wakeNow: api.wakeNow, each: f => loops.push(f), water: { lang: () => lang, face, cam, view, toPx, toWorld, pond, splash, ripple, chime, confetti, frozen: api.frozen, suda: api.suda, bound: api.bound, each: f => loops.push(f), free: () => rod.state === 'off' && !net.on && !document.querySelector('#quiz.on,#shelf.on,#paint.on,#shop.on,#album.on,#seasons.on,#bed.on,#limit.on') }, calmDown: () => { if (lure.on) api.ladybug(false); if (rod.state === 'pick') putAway(); } });
  $('#shut').innerHTML = cross; $('#shut').onclick = () => { plop(420, .15); hide(); };
  const three = (n, lo, hi) => { const set = new Set([n]); while (set.size < 3) { const k = clamp(n + int(-2, 2), lo, hi); set.add(k); } return [...set].sort((a, b) => a - b); };
  // Touch and count. After a wrong answer, or once every fish has its number, the numbers go away and the count starts again at one.
  function count(el) { let k = 0; const all = [...el.querySelectorAll('.c')]; const again = () => { k = 0; for (const c of all) { delete c.dataset.n; c.querySelector('i')?.remove(); } };
    all.forEach(c => { press(c, () => { if (q?.solved) return; if (k === all.length) again(); if (c.dataset.n) return; el.classList.remove('again'); c.dataset.n = ++k; c.insertAdjacentHTML('beforeend', `<i>${k}</i>`); tone(330 * 1.09 ** k, 420 * 1.09 ** k, .16, .13, 'triangle'); say(cap(num[k]), q?.who); }); });
    return () => { again(); el.classList.add('again'); }; }
  function answers(list, right, html, wrongSay, rightSay, wrong) { let bad = 0;
    picks.innerHTML = list.map(() => '<button></button>').join(''); [...picks.children].forEach((b, i) => { b.innerHTML = html(list[i]); press(b, () => { if (q.solved) return;
      if (list[i] === right) { q.solved = true; b.classList.add('yes'); chime(); confetti(24); say(rightSay, q.who); q.miss = bad; later(2.4, () => finish()); }
      else { bad++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tone(300, 240, .18, .08, 'triangle'); say(wrongSay(list[i]), q.who); wrong?.(); if (bad > 1) picks.children[list.indexOf(right)].classList.add('hint'); } }); }); }
  const little = sp => `<img alt="" src="${face[sp]}">`;
  function puzzle() {
    if (WHOSE[q.type] || lake) return play.open(q, () => finish());
    show(q.type === 'ses' ? 'ask gol' : 'ask gol alone', pals[q.who]); play.lake(); stage.classList.remove('again'); const lv = q.lv, t = q.type; q.solved = false;
    if (t === 'kac') { const [lo, hi] = [[1, 5], [0, 10], [0, 10]][lv], n = q.n ??= int(lo, hi), sp = q.pic ??= one([0, 1, 3, 6, 7]); stage.innerHTML = `<div class="shoal">${`<span class="c">${little(sp)}</span>`.repeat(n)}</div>`; const again = count(stage);
      say('Burada kaç balık var? Dokunarak say.', q.who, true); answers(three(n, 0, 10), n, k => `<b>${k}</b>`, k => n ? `Bu ${num[k]}. Balıklara dokunarak bir daha sayalım.` : `Bu ${num[k]}. Bak, hiç balık yok!`, `${cap(num[n])}! Aferin!`, again); }
    if (t === 'topla') { const sum = q.n ||= int(...[[2, 5], [3, 8], [5, 10]][lv]), a = q.a ||= int(1, sum - 1), b = sum - a, g = (n, sp) => `<div class="heap">${`<span class="c">${little(sp)}</span>`.repeat(n)}</div>`; stage.innerHTML = `<div class="sum">${g(a, 0)}<b>+</b>${g(b, 7)}</div>`; const again = count(stage);
      say(`${cap(num[a])} balığım vardı. ${cap(num[b])} balık daha geldi. Şimdi kaç balığım oldu?`, q.who, true); answers(three(sum, 0, 10), sum, k => `<b>${k}</b>`, k => `Bu ${num[k]}. Balıklara dokunarak hepsini sayalım.`, `${cap(num[a])} artı ${num[b]}, ${num[sum]} eder! Aferin!`, again); }
    if (t === 'oruntu') { const [A, B, C] = q.trio ||= shuffle([0, 5, 7, 3, 1]).slice(0, 3), rule = [[A, B], [A, A, B], [A, B, C]][lv], row = Array.from({ length: [5, 5, 5][lv] }, (_, i) => rule[i % rule.length]), right = rule[row.length % rule.length]; stage.innerHTML = `<div class="row">${row.map(k => `<span>${little(k)}</span>`).join('')}<span class="q">?</span></div>`;
      say(`Balıklar sıraya girdi. Sırada hangisi var?`, q.who, true); answers(shuffle([A, B, C]), right, little, k => `Bu ${species[k].name}. Sıraya baştan bakalım.`, `Evet! ${species[right].name}! Aferin!`); }
    if (t === 'ses') { const pool = [...Object.keys(NAME).map(k => [label(NAME[k]), pals[k]]), ...[1, 2, 4, 5, 6].map(k => [label(species[k].name), little(k)])], right = q.word ||= s.lv.ses ? one(pool) : pool[0], opt = q.opt ||= shuffle([right, ...shuffle(pool.filter(p => p[0][0] !== right[0][0])).filter((p, i, l) => l.findIndex(o => o[0][0] === p[0][0]) === i).slice(0, 2)]), L = right[0][0]; stage.innerHTML = `<b class="letter">${L}</b>`;
      say(`${L} harfi! Hangisi ${L} ile başlar? ${opt.map(o => o[0]).join('? ')}?`, q.who); answers(opt, right, o => o[1] + `<small>${o[0]}</small>`, o => `Bu ${o[0]}. ${o[0][0]} ile başlar. Biz ${L} arıyoruz.`, `${right[0]}! ${L} ile başlar. Aferin!`); } }

  /* ---------- thank you ---------- */
  function finish() {
    if (!q) return; const w = q; q = null; if (!w.clean) s.done++; const last = !w.clean && s.done >= PER_DAY; if (!w.clean) s.lv[w.type] = clamp((s.lv[w.type] | 0) + (w.miss === 0 ? 1 : w.miss > 2 ? -1 : 0), 0, top(w.type)); save(); goHome();
    pal.className = ''; show('thanks', ''); stage.innerHTML = `<div class="pair"><div>${girl()}</div><div>${whole[w.who]}</div></div><div class="won">${starSvg.repeat(3)}</div>`; chime(); confetti(60);
    const thanks = last ? `Teşekkürler! Uykumuz geldi. Yarın yine gel, görüşürüz!` : `Teşekkürler! ${one(['Harikasın!', 'Çok mutlu oldum!', 'Sen çok iyi bir balıkçısın!'])}`; later(.45, () => say(thanks, w.who));
    [...stage.querySelectorAll('.won svg')].forEach((e, i) => later(.6 + i * .4, () => { e.classList.add('on'); tone(660 * 1.19 ** i, 990 * 1.19 ** i, .3, .15, 'triangle'); addStars(1); }));
    later(last ? 5.5 : 3.6, () => { hide(); g.on = false; setSky(true); if (last) sleep(); else if (w.back) later(1.2, () => { if (q) return; q = w.back; come(); talk(ask()); }); else next = T + 12; giftBtn.classList.toggle('call', stars() >= decor[0].cost); }); }
  function sleep() { asleep = true; sky = 2; skyT = 0; setSky(true); palFace.innerHTML = pals.uyku; bubble.style.display = 'none'; pal.className = 'on'; }

  let hold = 0; pal.addEventListener('pointerdown', () => { hold = T; }); pal.onclick = guest.onclick = balloon.onclick = () => { awake();
    if (rod.state === 'show' || rod.state === 'hook' || rod.state === 'cast') return; pal.classList.remove('new');
    if (asleep) { if (T - hold > 2.5) { asleep = false; s.done = 0; sky = skyT = 0; save(); pal.className = ''; setSky(true); next = T + 4; } else say(`Şşş, dostların uyuyor. Yarın görüşürüz!`); return; }
    if (!q || !g.on || q.ready) return; if (q.clean) { talk(ask()); toLitter(); } else if (q.puzzle) puzzle(); else { look(); talk(ask()); bring(); } };

  /* ---------- sky ---------- */
// Day, rain and evening follow each other, two minutes each. There is no night: it was too dark for the child. In the morning the friends are awake again.
  const SKY = ['gun', 'yagmur', 'aksam'], LAST = 120; let sky = 0, skyT = 0;
  function skyStep(dt) { if ((skyT += dt) < LAST) return; skyT = 0; sky = (sky + 1) % SKY.length; setSky(quiet()); if (!sky && asleep) { asleep = false; s.done = 0; save(); pal.className = ''; next = T + 5; } }
  function setSky(tell) { const was = mood.name; mood.name = SKY[sky]; mood.toNight = mood.name === 'gece'; mood.toEve = mood.name === 'aksam'; mood.toRain = mood.name === 'yagmur'; for (const e of [layer, guest]) e.classList.toggle('night', mood.toNight);
    const cat = !lake && fish.find(f => f.sp === 5); if (!cat) ; else if (mood.toNight) { if (here(cat)) { cat.home0 ||= cat.at; cat.at = [-3, 5.5, 3.5]; } } else if (cat.home0) { cat.at = cat.home0; cat.home0 = null; }
    if (tell && was !== mood.name) later(1.2, () => say({ gun: 'Günaydın! Güneş doğdu.', yagmur: api.frozen() ? 'Kar yağıyor! Lapa lapa.' : 'Yağmur yağıyor! Şıp şıp şıp.', aksam: 'Akşam oldu. Güneş batıyor.', gece: lake ? 'Gece oldu.' : 'Gece oldu. Yayın balığı gece uyanır!' }[mood.name])); }

  /* ---------- litter ---------- */
  // The day's litter floats in the pond where it can be seen; only the basket collects it (or a lucky hook); a tap just points at the basket.
  let net = null, trash = [], drift = 170, warned = s.murk > .5; const free = () => !net?.on && (rod.state === 'off' || rod.state === 'pick'), quiet = () => free() && !lure.on && !yearBox.classList.contains('on') && !quiz.className && !shop.classList.contains('on') && !album.classList.contains('on') && !play.busy();
  function float(i, far) { const day = new Date().getDate(), k = litter[(day * 2 + i) % litter.length], a = i * 2.3 + day; let [x, y] = wetSpot((lake ? 0 : -2.6) + Math.cos(a) * 2.9, (lake ? -1 : 4.6) + Math.sin(a) * 3.2); if (far) for (let n = 0; n < 30 && Math.abs(x - cam.x) < view.x / 2 + 1 && Math.abs(y - cam.y) < view.y / 2 + 1; n++) [x, y] = wetSpot(live(-8, 6), lake ? live(-9, 3) : live(-2, 11));
    const e = document.createElement('div'); e.className = 'dec lit'; e.innerHTML = k.art; layer.prepend(e); const o = { k, d: { x, y }, x, y, e, ph: live(0, 9), a: live(0, 6.28), lit: true }; e.onclick = () => { if (!free() || quiz.className) return; plop(420, .25); splash(o.x, o.y, 1); awake(); net.hint(); }; trash.push(o); }
  const scatter = () => { trash.forEach(o => o.e.remove()); trash = []; for (let i = 0; i < s.litter; i++) float(i); };
  scatter();
  const asJunk = o => ({ junk: { ...o.k, from: o }, L: 1.1, x: 0, y: 0, mesh: {}, shade: {}, take() { o.gone = true; }, leave() { o.gone = false; } });
  const junk = () => { const near = trash.filter(o => !o.gone).sort((a, b) => Math.hypot(a.x - rod.cx, a.y - rod.cy) - Math.hypot(b.x - rod.cx, b.y - rod.cy))[0]; if (s.foul && near) { say('Su çok kirli. Önce çöpleri toplayalım!'); return asJunk(near); }
    if (s.catches > 4 && s.chest !== today() && Math.random() < .12) return { junk: { chest: true, art: chest }, L: 1.8, x: 0, y: 0, mesh: {}, shade: {}, take() {}, leave() {} };
    return s.catches > 0 && Math.random() < .35 && near && Math.hypot(near.x - rod.cx, near.y - rod.cy) < 5 ? asJunk(near) : null; };
  const toLitter = () => { const o = trash.filter(o => !o.gone).sort((a, b) => Math.hypot(a.x - cam.x, a.y - cam.y) - Math.hypot(b.x - cam.x, b.y - cam.y))[0]; if (o && free()) { later(2.2, () => { if (free()) glide = [o.x, o.y, T + 2.6]; }); } };

  // Every piece goes into the bin with its own kind: plastic, metal, or the rest.
  // One piece away already lets the fish come back; each further piece keeps the water clean for longer.
  function binned(o) { trash = trash.filter(x => x !== o); o?.e.remove(); s.litter = trash.length; s.murk = Math.min(s.murk * s.litter / (s.litter + 1), .6); s.foul = false; warned = s.murk > .5; save(); addStars(1); if (q?.clean) drawBubble(); }
  function junkShow(j, done, more = 0) { if (j.chest) return chestShow(done); show('bin', girl()); stage.innerHTML = `<button class="junk" aria-label="${j.name}">${j.art}</button>`; picks.innerHTML = bins.map(b => `<button class="bin" aria-label="${b.tell}">${b.art}<em>${b.tag}</em></button>`).join(''); say(`Aa! ${j.name}! Bu balık değil. Hangi kutuya atalım?`); let gone = false; const right = picks.children[j.kind];
    const go = () => { gone = true; const a = stage.firstChild.getBoundingClientRect(), b = right.getBoundingClientRect(); right.classList.remove('hint'); stage.firstChild.style.translate = `${b.left + b.width / 2 - a.left - a.width / 2}px ${b.top - a.top - a.height * .3}px`; stage.firstChild.style.scale = '.15'; stage.firstChild.style.rotate = '300deg'; binned(j.from);
      later(.5, () => { plop(240, .3); chime(); confetti(20); say(`${bins[j.kind].yes} ${more ? '' : s.litter ? 'Su temizleniyor.' : 'Su pırıl pırıl oldu. Balıklar çok mutlu!'}`.trim()); }); later(more ? 2 : s.litter ? 3 : 4.4, () => { hide(); done(); if (q?.clean && !more) { q.ready = true; later(.5, finish); } }); };
    stage.firstChild.onclick = () => { if (gone) return; right.classList.add('hint'); say(bins[j.kind].tell); };
    [...picks.children].forEach((b, i) => { b.onclick = () => { if (gone) return; if (i === j.kind) return go(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tone(300, 240, .18, .08, 'triangle'); right.classList.add('hint'); say(bins[j.kind].tell); }; }); }

  net = api.makeBasket({ cam, view, toPx, toWorld, pond, bound: api.bound, ripple, splash, plop, tone, chime, say, frozen: api.frozen, onIce: api.onIce, started: () => started, free: () => free() && !quiz.className,
    hush: () => { if (rod.state !== 'off') putAway(); if (lure.on) api.ladybug(false); $('#hand').classList.remove('on'); }, litter: () => trash, sort: (o, done, more) => junkShow({ ...o.k, from: o }, done, more), toss: binned });

  /* ---------- the water gets dirty while litter floats in it ---------- */
  // About ten minutes of play from clean to foul. The fish are never hurt: they swim away and come back to clean water.
  let check = 0, kept = 0, news = false;
  function dirt(dt, t) {
    s.murk = clamp(s.murk + (s.litter ? dt / 660 * Math.min(1, s.litter / 3) : -dt / 6), 0, 1); if (t > kept) { kept = t + 10; save(); }
    if ((drift -= dt) < 0) { drift = 170; if (s.litter < 5 && !s.foul && !asleep) { float(trash.length + int(0, 4), true); s.litter = trash.length; save(); awake(); } }
    if (s.murk > .5 && !warned && quiet() && g.talk < t) { warned = true; say('Su kirleniyor. Çöpleri toplayalım!'); }
    if (s.murk >= .9 && s.litter && !s.foul) { s.foul = true; save(); awake(); }
    layer.classList.toggle('dirty', !!s.foul);
    if (s.foul && !asleep && quiet() && !q?.clean && !q?.ready) { const back = q; q = make('temiz'); if (back) { q.who = back.who; q.back = back; } come(); tone(420, 320, .3, .1, 'triangle'); later(1.3, () => { if (q?.clean) talk(ask()); }); }
    if (t < check) return; check = t + (s.litter ? 2.5 : .6); const all = fish.filter(f => !f.baby), away = all.filter(f => f.gone || f.leaving), want = s.litter ? clamp(Math.round((s.murk - .3) / .6 * 9), 0, 9) : 0;
    if (away.length < want) { const f = shuffle(all.filter(f => here(f) && f !== rod.fish && f.mind !== 1 && !wants(f))).sort((a, b) => (a.sp === 0) - (b.sp === 0))[0]; if (f) { let best = [0, 0], bd = -1; for (let i = 0; i < 40; i++) { const a = live(0, 6.28), x = f.x + Math.cos(a) * 9, y = f.y + Math.sin(a) * 9; if (pond(x, y) > -1) continue; const d = Math.max(Math.abs(x - cam.x) - view.x / 2, Math.abs(y - cam.y) - view.y / 2); if (d > bd) { bd = d; best = [x, y]; } } f.homeA = f.home0 || f.at; f.home0 = null; f.leaving = t + 14; f.at = [...best, .5]; f.wt = 0; news = true; } }
    else if (!s.litter && s.murk < .3 && away.length) { const f = away[0]; if (f.gone) for (let i = 0; i < 60; i++) { const a = live(0, 6.28), x = cam.x + Math.cos(a) * (view.x / 2 + 2.4), y = cam.y + Math.sin(a) * (view.y / 2 + 2.4); if (pond(x, y) > -1.1 && i < 59) continue; if (pond(x, y) > -1.1) f.place(f.homeA[0], f.homeA[1], a); else f.place(x, y, a + 3.14); break; } f.gone = false; f.leaving = 0; f.at = f.homeA; f.scare = t + 1.6; f.wt = t + 2.4; f.rest = t + 6; if (away.length === 1 && news) { news = false; later(1, () => { if (quiet() && !q?.ready) say('Balıklar geri geldi!'); }); } }
    for (const f of away) if (f.leaving && (!f.vis || t > f.leaving)) { f.leaving = 0; f.gone = true; f.place(900, 900, 0); } }

  /* ---------- the duck family: now and then it swims across ---------- */
  const flock = { on: false, next: live(80, 140), kids: [] };
  const edge = (from, out) => { let best = wetSpot(cam.x, cam.y), bd = -1; for (let i = 0; i < 70; i++) { const a = live(0, 6.28), x = cam.x + Math.cos(a) * (view.x / 2 + out), y = cam.y + Math.sin(a) * (view.y / 2 + out); if (pond(x, y) > -1.1) continue; const d = from ? Math.hypot(x - from[0], y - from[1]) : live(1, 2); if (d > bd) { bd = d; best = [x, y]; } } return best; };
  const bird = (cls, art) => { const e = document.createElement('div'); e.className = 'dec duck ' + cls; e.innerHTML = art; layer.append(e); return e; };
  function callDucks() { if (flock.on) return; const [x, y] = edge(null, 2), n = int(3, 6); Object.assign(flock, { on: true, x, y, v: .8, goal: edge([x, y], 2.6), end: T + 45, trail: [], count: 0, met: false }); flock.h = Math.atan2(flock.goal[1] - y, flock.goal[0] - x); for (let i = 0; i < 90; i++) flock.trail.push([x - Math.cos(flock.h) * i * .08, y - Math.sin(flock.h) * i * .08]);
    flock.e = bird('hen', hen); flock.e.onclick = () => { plop(500, .15); say('Vak vak!', 'ordek'); };
    flock.kids = Array.from({ length: n }, () => { const k = { e: bird('chick', chick), h: flock.h, ph: live(0, 9) }; k.e.onclick = () => { if (k.n) return; k.n = ++flock.count; k.e.insertAdjacentHTML('beforeend', `<b>${k.n}</b>`); tone(330 * 1.09 ** k.n, 420 * 1.09 ** k.n, .16, .13, 'triangle'); if (k.n === n) { chime(); confetti(24); addStars(1); say(`${cap(num[n])}! Aferin!`, 'ordek'); } else say(cap(num[k.n]), 'ordek'); }; return k; }); }
  function tapLitter(x, y) { if (!free() || lure.on || quiz.className) return false; const o = trash.find(o => !o.gone && Math.hypot(o.x - x, o.y - y) < .7); if (o) o.e.onclick(); return !!o; }
  function ducks(dt, t) { const f = flock;
    if (!f.on) { if ((f.next -= dt) < 0 && free() && s.murk < .7) callDucks(); return; }
    const goal = f.goal, d = Math.hypot(goal[0] - f.x, goal[1] - f.y); let dx = (goal[0] - f.x) / (d || 1), dy = (goal[1] - f.y) / (d || 1); const ax = f.x + Math.cos(f.h) * 1.1, ay = f.y + Math.sin(f.h) * 1.1, p = pond(ax, ay); if (p > -1) { const k = (p + 1) * 2.2; dx -= (pond(ax + .1, ay) - p) * 10 * k; dy -= (pond(ax, ay + .1) - p) * 10 * k; }
    if (lure.on && rod.state !== 'off') { const lx = f.x - lure.x, ly = f.y - lure.y, l = Math.hypot(lx, ly) || 1; if (l < 5) { dx += lx / l * (5 - l) * 1.6; dy += ly / l * (5 - l) * 1.6; } }   // they keep clear of the rod
    let dh = Math.atan2(dy, dx) - f.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); f.h += clamp(dh * 3, -1.3, 1.3) * dt; f.v += ((t > f.end ? 1.25 : .8) - f.v) * Math.min(1, dt * 2); f.x += Math.cos(f.h) * f.v * dt; f.y += Math.sin(f.h) * f.v * dt; if (pond(f.x, f.y) > -.4) [f.x, f.y] = wetSpot(f.x, f.y).map((v, i) => [f.x, f.y][i] + (v - [f.x, f.y][i]) * Math.min(1, dt * 2));
    if (Math.hypot(f.x - f.trail[0][0], f.y - f.trail[0][1]) > .08) { f.trail.unshift([f.x, f.y]); if (f.trail.length > 110) f.trail.pop(); }
    let seen = put(f.e, f.x, f.y, f.h + (api.frozen() ? Math.sin(t * 9) * .13 : 0), 1.9, t); if (Math.random() < dt * 9 * f.v) ripple(f.x, f.y, .2, -.03); f.kids.forEach((k, i) => { const q = f.trail[Math.min(f.trail.length - 1, 15 + i * 10)], r = f.trail[Math.min(f.trail.length - 1, 12 + i * 10)], w = Math.sin(t * 2.3 + k.ph) * .1; let e = Math.atan2(r[1] - q[1], r[0] - q[0]) - k.h; e = Math.atan2(Math.sin(e), Math.cos(e)); k.h += e * Math.min(1, dt * 5); seen = put(k.e, q[0] - Math.sin(k.h) * w, q[1] + Math.cos(k.h) * w, k.h + Math.sin(t * (api.frozen() ? 11 : 6) + k.ph) * (api.frozen() ? .2 : .06), .95, t + k.ph) || seen; if (Math.random() < dt * 3 * f.v) ripple(q[0], q[1], .12, -.018); });
    if (seen && !f.met && quiet() && (!q || g.in === 1) && g.talk < t) { f.met = true; say('Bak, ördekler geldi! Yavruları sayalım mı?'); }
    if (d < 1.2) f.goal = edge([f.x, f.y], t > f.end ? 5 : 2.6); if (!seen && (t > f.end || (f.met && d < 1.2))) away(); }
  // Everything that floats, as circles: the bait and the ladybug swim round it.
  const floats = () => [...els, ...trash].filter(o => !o.gone && pond(o.x, o.y) < .2).map(o => [o.x, o.y, o.k.size * .34]).concat(flock.on ? [[flock.x, flock.y, .62], ...flock.kids.map((k, i) => [...flock.trail[Math.min(flock.trail.length - 1, 15 + i * 10)], .3])] : []);
  const away = () => { flock.on = false; flock.next = live(200, 320); flock.e.remove(); flock.kids.forEach(k => k.e.remove()); flock.kids = []; };
  function put(e, x, y, h, size, t) { const u = innerWidth / view.x, w = size * u, [a, b] = toPx(x, y), on = a > -w && a < innerWidth + w && b > -w && b < innerHeight + w, r = Math.PI / 2 - h; e.style.display = on ? 'block' : 'none'; if (on) { e.style.width = e.style.height = w + 'px'; e.style.setProperty('--r', -r + 'rad'); e.style.transform = `translate(${a - w / 2}px,${b - w / 2 + Math.sin(t * 2.4) * 1.2}px) rotate(${r}rad)`; } return on; }

  /* ---------- baits: a new one is learned as more stars are won ---------- */
  const NEED = [0, 0, 0, 0, 0, 0, 10, 20, 32, 46, 62, 80], BAIT = ['Solucan', 'Mısır', 'Ekmek', 'Çekirge', 'Karides', 'Peynir', 'Sinek', 'Tırtıl', 'Salyangoz', 'Bezelye', 'Çilek', 'Karınca']; let fresh = -1;
  const newBait = () => { fresh = -1; if (s.knows >= BAIT.length || s.all < NEED[s.knows]) return ''; fresh = s.knows++; save(); return `Yeni bir yem! ${BAIT[fresh]}! `; };
  // At most six at a time, always with one that the wished fish likes.
  function baits() { const all = Array.from({ length: s.knows }, (_, i) => i); if (all.length < 7) return all; const must = new Set(fresh >= 0 ? [fresh] : []); if (q?.sp) must.add(species[q.sp[0]].eats[0]); for (let i = 0, r = s.nth + (s.catches >> 2); must.size < 6; i++) must.add(all[(i + r) % all.length]); return [...must]; }

  /* ---------- treasure chest ---------- */
  function chestShow(done) { s.chest = today(); save(); show('bin', girl()); stage.innerHTML = `<button class="junk chest" aria-label="Sandığı aç">${chest}</button>`; say('Aa! Bir hazine sandığı! Dokun ve aç!'); chime(); const box = stage.firstChild; let open = false;
    box.onclick = () => { if (open) return; open = true; const i = int(0, decor.length - 1), full = s[deco].length >= 30; box.classList.add('open'); box.innerHTML = chestOpen + (full ? `<span>${starSvg}</span>` : `<span>${decor[i].art}</span>`); chime(); confetti(60); addStars(full ? 5 : 2);
      if (!full) { const [x, y] = wetSpot(cam.x + live(-1.5, 1.5), cam.y + live(-1, 2)), d = { k: i, x, y }; s[deco].push(d); addDecor(d); say(`${decor[i].name}! Bu süs senin! Parmağınla istediğin yere taşı.`); } else say(`Yaşasın!`); save(); later(5, () => { hide(); done(); }); }; }

  /* ---------- choosing the season ---------- */
  const yearBtn = $('#year'), yearBox = $('#seasons'); yearBtn.innerHTML = years[s.mev]; yearBox.querySelector('.x').innerHTML = cross; yearBox.querySelector('.x').onclick = () => { plop(420, .15); yearBox.classList.remove('on'); };
  yearBox.querySelector('.g').innerHTML = years.map((y, i) => `<button class="s${i}" aria-label="${['Kış', 'İlkbahar', 'Yaz', 'Sonbahar'][i]}">${y}</button>`).join('');
  [...yearBox.querySelectorAll('.g button')].forEach((b, i) => { b.onclick = () => { const same = i === s.mev; s.mev = i; save(); yearBtn.innerHTML = years[i]; yearBox.classList.remove('on'); if (!same) api.season(SEASON[i][0]); tone(520, 780, .16, .1, 'triangle'); tone(660, 990, .18, .1, 'triangle', .16); say(SEASON[i][1]); }; });
  yearBtn.onclick = () => { if (lure.on) api.ladybug(false); [...yearBox.querySelectorAll('.g button')].forEach((b, i) => b.classList.toggle('now', i === s.mev)); yearBox.classList.add('on'); plop(600, .15); };

  /* ---------- the fish book: opens only when the child taps it ---------- */
  const album = $('#album'), bookBtn = $('#book'); bookBtn.innerHTML = book; album.querySelector('.x').innerHTML = cross; album.querySelector('.x').onclick = () => { plop(420, .15); album.classList.remove('on'); };
  function layBook() { album.querySelector('.g').innerHTML = species.filter(x => !x.pet).map((x, i) => `<button class="${s[book0][i] ? '' : 'none'}" aria-label="${x.name}"><img alt="" src="${face[i]}">${s[book0][i] ? `<span>${label(x.name)}</span><i>${s[book0][i]}</i>` : '<span>?</span>'}</button>`).join('');
    [...album.querySelectorAll('.g button')].forEach((b, i) => { b.onclick = () => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); if (s[book0][i]) { tone(520, 780, .16, .1, 'triangle'); say(`${species[i].name}!`, '', 'two'); } else { tone(300, 260, .16, .07, 'triangle'); say('Bu balığı daha tutmadın.'); } }; }); }
  bookBtn.onclick = () => { if (lure.on) api.ladybug(false); layBook(); album.classList.add('on'); plop(600, .15); };

  /* ---------- decorations ---------- */
  giftBtn.innerHTML = gift; const els = [];
  function addDecor(d) { const k = decor[d.k], e = document.createElement('div'); e.className = 'dec' + (k.lamp ? ' lamp' : ''); e.innerHTML = k.art; layer.append(e); const o = { d, k, e, x: d.x, y: d.y, ph: live(0, 9), a: live(-.5, .5) }; els.push(o); let id = null;
// Held, it follows the finger; let go over the gift box it leaves the pond and its stars come back.
    let sx = 0, sy = 0, over = false; const overBox = v => { const b = giftBtn.getBoundingClientRect(); return b.width > 0 && Math.hypot(v.clientX - b.x - b.width / 2, v.clientY - b.y - b.height / 2) < b.width * .5 + 24; };
    e.addEventListener('pointerdown', v => { if (rod.state !== 'off' && rod.state !== 'pick') return; id = v.pointerId; sx = v.clientX; sy = v.clientY; over = false; e.setPointerCapture(id); e.classList.add('held'); giftBtn.classList.remove('call'); giftBtn.classList.add('back'); plop(620, .15); });
    e.addEventListener('pointermove', v => { if (v.pointerId !== id) return; const [x, y] = toWorld(v.clientX, v.clientY); o.x = x; o.y = y; if (pond(x, y) < -.3) { d.x = x; d.y = y; } const now = overBox(v); if (now && !over) tone(520, 780, .14, .1, 'triangle'); over = now; giftBtn.classList.toggle('over', over); e.classList.toggle('small', over); });
    const up = v => { if (v.pointerId !== id) return; id = null; e.classList.remove('held', 'small'); giftBtn.classList.remove('back', 'over'); if (v.type === 'pointerup' && over) return takeBack(o);
      o.x = d.x; o.y = d.y; splash(d.x, d.y, 1.4); plop(380, .2); save(); if (Math.hypot(v.clientX - sx, v.clientY - sy) < 10) { say('Geri almak için hediye kutusuna götür.'); giftBtn.classList.remove('look'); void giftBtn.offsetWidth; giftBtn.classList.add('look'); } }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); return o; }
  // The fish play with what floats there: they push the ball, follow the boat and the birds, and swim round the flower and the lantern.
  let gameAt = 5; function toys(dt, t) {
    for (const o of els) { if (!o.vx && !o.vy || o.e.classList.contains('held')) continue; const d = o.d, x = d.x + o.vx * dt, y = d.y + o.vy * dt, hit = api.suda.leaves.find(l => Math.hypot(l[0] - x, l[1] - y) < l[2] + .4 && Math.hypot(l[0] - x, l[1] - y) < Math.hypot(l[0] - d.x, l[1] - d.y)); if (pond(x, y) > -.9 || hit) { const a = hit ? Math.atan2(d.y - hit[1], d.x - hit[0]) : Math.atan2(pond(d.x, d.y - .1) - pond(d.x, d.y + .1), pond(d.x - .1, d.y) - pond(d.x + .1, d.y)), v = Math.hypot(o.vx, o.vy) * .6; o.vx = Math.cos(a) * v; o.vy = Math.sin(a) * v; } else { d.x = x; d.y = y; } o.roll = (o.roll || 0) + Math.hypot(o.vx, o.vy) * dt * 1.6; const e = Math.exp(-dt * .8); o.vx *= e; o.vy *= e; if (Math.hypot(o.vx, o.vy) < .02) o.vx = o.vy = 0; }
    if ((gameAt -= dt) > 0) return; gameAt = 3; if (lure.on || rod.state !== 'off' || fish.filter(f => f.toy).length > 2) return; const near = els.filter(o => Math.abs(o.x - cam.x) < view.x / 2 + 1 && Math.abs(o.y - cam.y) < view.y / 2 + 1); if (!near.length) return; const o = one(near), f = fish.filter(f => !f.gone && !f.leaving && !f.toy && !f.air && f.mind !== 1 && Math.hypot(f.x - o.x, f.y - o.y) < 6).sort((a, b) => (b.own ? 9 : 0) - (a.own ? 9 : 0) + Math.random() * 6 - 3)[0]; if (f) f.toy = { o, end: t + live(12, 20), way: o.k.ball ? 'push' : o.k.swims ? 'follow' : 'round', wait: 0 }; }
  function takeBack(o) { o.out = true;  els.splice(els.indexOf(o), 1); s[deco].splice(s[deco].indexOf(o.d), 1); o.e.remove(); s.all = (s.all || 0) - o.k.cost; addStars(o.k.cost); chime(); say('Kutuya girdi!'); }
  s[deco].forEach(addDecor);
  // Things that lie on the shore or on the ground; a tap names them.
  const things = (lake?.things || []).map(([img, x, y, size, tell, wet]) => { const e = document.createElement('button'); e.className = 'dec thing' + (wet ? ' wet' : ''); e.innerHTML = `<img alt="" src="img/${img}.webp">`; e.setAttribute('aria-label', tell); layer.prepend(e); e.onclick = () => { if (!free() || quiz.className) return; plop(520, .2); if (wet) splash(x, y, .8); say(tell); }; return { e, x, y, size, a: x * 7 % 3 }; });
  $('#shop .g').innerHTML = decor.map(d => `<button aria-label="${d.name}">${d.art}<span>${starSvg}<b>${d.cost}</b></span></button>`).join(''); $('#shop .x').innerHTML = cross; $('#shop .x').onclick = () => { plop(420, .15); shop.classList.remove('on'); };
  giftBtn.onclick = () => { giftBtn.classList.remove('call'); if (lure.on) api.ladybug(false); [...$('#shop .g').children].forEach((b, i) => b.classList.toggle('poor', stars() < decor[i].cost)); shop.classList.add('on'); plop(600, .15); say(`${stars() > 40 ? 'Bir sürü' : cap(num[stars()] || String(stars()))} yıldızın var. Havuza ne koyalım?`); };
  [...$('#shop .g').children].forEach((b, i) => { b.onclick = () => { const k = decor[i]; if (stars() < k.cost) { say(`${k.name} için ${num[k.cost]} yıldız lazım. Biraz daha balık tutalım!`); return; } if (s[deco].length >= 30) { say('Havuz doldu!'); return; }
    addStars(-k.cost); shop.classList.remove('on'); const [x, y] = wetSpot(cam.x + live(-2, 2), cam.y + live(-1.5, 2)), d = { k: i, x, y }; s[deco].push(d); save(); addDecor(d); splash(x, y, 2.5); chime(); say(`${k.name}! Parmağınla istediğin yere taşı.`); }; });

  /* ---------- the baby fish ---------- */
  const grow = () => { baby.L = .62 + .1 * Math.min(s.fed, 8); baby.u.uL.value = baby.L; }; grow(); let hungry = 0;
  function feed() { const hot = s.ate !== today(); const [x, y] = toPx(baby.x, baby.y), h = document.createElement('div'); h.className = 'heart'; h.innerHTML = heart; h.style.left = x + 'px'; h.style.top = y + 'px'; h.onanimationend = () => h.remove(); layer.after(h); plop(760, .2); splash(baby.x, baby.y, .8);
    if (hot) { s.ate = today(); s.fed++; save(); grow(); chime(); say(`Ham ham! Yavru balık doydu. Her gün beslersen büyür!`); } else say(one(['Yavru balık seni çok seviyor!', 'Yavru balık tok. Yarın yine besle!'])); }

  // Her own painted fish: a heart, and the name that was written for it.
  function greet(f) { const [x, y] = toPx(f.x, f.y), h = document.createElement('div'); h.className = 'heart own'; h.innerHTML = heart; if (s.own?.n) { const b = document.createElement('b'); b.textContent = s.own.n; h.append(b); } h.style.left = x + 'px'; h.style.top = y + 'px'; h.onanimationend = () => h.remove(); layer.after(h); plop(760, .2); splash(f.x, f.y, .8); play.greet(f); }

  /* ---------- every frame ---------- */
  const lamps = Array.from({ length: 6 }, () => [0, 0, 0]);
  /* ---------- a clear view: the buttons leave when nobody uses them ---------- */
  const SHOWN = 6, menu = $('#menu'), OPEN = '#quiz.on,#shelf.on,#paint.on,#shop.on,#album.on,#seasons.on,#bed.on,#limit.on'; let idle = 0, wasOff = true, since = 0;
  const awake = () => { idle = 0; if (document.body.classList.contains('sade')) { document.body.classList.remove('sade'); since = performance.now(); } };
  menu.onclick = () => { awake(); plop(600, .15); };
  addEventListener('pointerdown', e => { if (e.target.closest?.('#stars,#time,#ev,#lang,#year,#book,#games,#gift,#snd,#scoop,#rod,#bug,#pal,#tray')) idle = 0; }, true);
  // The big games button comes up where the finger still is: the same tap must not open it.
  addEventListener('click', e => { if (e.detail && performance.now() - since < 350 && e.target.closest?.('#games')) { e.stopPropagation(); e.preventDefault(); } }, true);
  function clearView(dt) {
    const off = rod.state === 'off'; if (off && !wasOff) awake(); wasOff = off; if (quiz.className || rod.state === 'pick' || rod.state === 'show' || document.querySelector(OPEN)) { awake(); return; }
    idle += dt; if (idle > SHOWN) document.body.classList.add('sade'); menu.classList.toggle('call', idle > 25 && idle % 25 < 4); }
  function tick(dt, t) {
    T = t; for (const f of [...loops]) if (!f(dt)) loops.splice(loops.indexOf(f), 1); for (const l of lines.filter(l => l[0] <= t)) { lines.splice(lines.indexOf(l), 1); l[1](); }
    const e = 1 - Math.exp(-dt * .7); mood.night += ((mood.toNight ? 1 : 0) - mood.night) * e; mood.eve += ((mood.toEve ? 1 : 0) - mood.eve) * e; mood.rain += ((mood.toRain ? 1 : 0) - mood.rain) * e; mood.murk += (s.murk - mood.murk) * e;
    if (mood.rain > .1 && !api.frozen()) { drops += dt * 70 * mood.rain; while (drops > 1) { drops--; ripple(cam.x + live(-.5, .5) * view.x, cam.y + live(-.5, .5) * view.y, .07, -.035); } }
    const u = innerWidth / view.x; let n = 0; for (const l of lamps) l[2] = 0;
    for (const o of [...els, ...trash]) { const k = o.k; if (o.gone) { o.e.style.display = 'none'; continue; } if (k.swims && !o.e.classList.contains('held')) { const a = t * .22 * k.swims + o.ph; o.x = o.d.x + Math.cos(a) * .5; o.y = o.d.y + Math.sin(a) * .5; o.a = -a + (o.roll || 0); if (Math.random() < dt * .8) ripple(o.x, o.y, .16, -.02); }
      const [x, y] = toPx(o.x, o.y), w = k.size * u, on = x > -w && x < innerWidth + w && y > -w && y < innerHeight + w; o.e.style.display = on ? 'block' : 'none'; if (!on) continue; if (k.lamp && n < 6) lamps[n++] = [o.x, o.y, 1];
      o.e.style.width = o.e.style.height = w + 'px'; o.e.style.transform = `translate(${x - w / 2}px,${y - w / 2 + Math.sin(t * 1.4 + o.ph) * 1.5}px) rotate(${o.a + Math.sin(t * .8 + o.ph) * .06}rad)`; }
    for (const o of things) { const [x, y] = toPx(o.x, o.y), w = o.size * u, on = x > -w && x < innerWidth + w && y > -w && y < innerHeight + w; o.e.style.display = on ? 'block' : 'none'; if (on) { o.e.style.width = o.e.style.height = w + 'px'; o.e.style.transform = `translate(${x - w / 2}px,${y - w / 2}px) rotate(${o.a}rad)`; } }
    if (started) { dirt(dt, t); if (!lake) ducks(dt, t); }
    visitor(dt, t); net.step(dt, t); net.call((s.foul || !!q?.clean) && quiet()); $('#rod').style.visibility = $('#bug').style.visibility = net.on ? 'hidden' : ''; layer.classList.toggle('busy', lure.on || net.on || rod.state === 'cast' || rod.state === 'hook'); yearBtn.style.display = started && !lake && rod.state === 'off' && !lure.on && !net.on ? 'grid' : 'none'; $('#ev').style.display = started && (rod.state === 'off' || rod.state === 'pick') ? 'grid' : 'none'; $('#games').style.display = bookBtn.style.display = giftBtn.style.display = started && rod.state === 'off' && !lure.on && !net.on ? 'grid' : 'none';
    if (!started) return; clearView(dt); play.clockTick(dt, t, quiet() && !q?.ready && g.talk < t); if (play.inBed()) return; skyStep(dt); toys(dt, t); if (s.day !== today()) { newDay(); scatter(); g.on = false; asleep = false; q = null; pal.className = ''; next = t + 6; setSky(); }
    if (t > hungry) { hungry = t + 18; if (s.ate !== today() && baby.vis && rod.state === 'off') wish(baby, baitPic[2]); }
    if (!q && !asleep && t > next && !quiz.classList.contains('on') && !shop.classList.contains('on') && !album.classList.contains('on') && !yearBox.classList.contains('on') && !play.busy() && !s.foul && (rod.state === 'off' || rod.state === 'pick')) arrive(); }
  function begin() { started = true; next = T + 5; hungry = T + 9; if (s.done >= PER_DAY) { s.done = 0; save(); } if (play.over()) return play.toBed(true); say(lake ? `Merhaba! ${lake.greet}` : `Merhaba! Havuzuna hoş geldin!${s.mev ? '' : ' Göl dondu!'}`); }
  setSky(); mood.murk = s.murk; mood.night = +!!mood.toNight; mood.eve = +!!mood.toEve;
  layBook(); $('#cheer').innerHTML = girl();
  return { awake, floats, basket: net, tapLitter, litter: () => trash, asker: () => q && !q.puzzle && !q.ready ? q.who : null, month: () => lake ? 6 : SEASON[s.mev][0], foul: () => !!s.foul, appetite: () => 1 - .7 * s.murk, open: i => i < s.knows, baits, fresh: () => fresh, newBait, flock, callDucks, dirt, relang: () => { if (q) q.word = q.opt = null; }, begin, tick, play, greet, hold: play.hold, caught, freed, wants, picky: () => !!q && !q.puzzle && !q.any && !q.ready, bring, junk, junkShow, feed, mood, lamps, state: () => ({ q, s, asleep, T }), test: (type, lv) => { if (lv !== undefined) s.lv[type] = lv; q = make(type); come(); }, setSky, sky: i => { sky = i; skyT = 0; setSky(); }, skyNow: () => [mood.name, skyT], skyLeft: v => { skyT = LAST - v; }, toys: () => els, finish };
}
