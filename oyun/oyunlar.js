// The small games: memory under the leaves, the frog choir, sink or float, the way to mother duck, and a fish painted by the child.
// Also the play-time limit that a grown-up sets, and the breathing fish at bedtime.
// Nothing here can be lost: a wrong try shows more help, never a penalty.
import { hen, chick, pals, cross } from './art.js';
import { onWater } from './suda.js';
import { press } from './press.js';
import { lake as here } from './goller.js';
import { TASKS } from './gorevler.js';

const $ = q => document.querySelector(q), svg = (s, b = '0 0 100 100') => `<svg viewBox="${b}">${s}</svg>`;
const live = (a, b) => a + Math.random() * (b - a), int = (a, b) => Math.floor(live(a, b + 1)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const leaf = '<img class="pad" alt="" src="img/yapraksu.webp">';
const small = art => `<i class="face">${art}</i>`;
const SINKS = svg('<path d="M4 18q12-10 23 0t23 0 23 0 23 0" stroke="#35b6dd" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 30v38M34 54l16 16 16-16" stroke="#1583ad" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 90h88" stroke="#b9793f" stroke-width="10" stroke-linecap="round"/>');
const FLOATS = svg('<circle cx="50" cy="40" r="21" fill="#ffb545" stroke="#b8720a" stroke-width="5"/><path d="M4 58q12-10 23 0t23 0 23 0 23 0v34H4z" fill="#8fd6ee"/><path d="M4 58q12-10 23 0t23 0 23 0 23 0" stroke="#1583ad" stroke-width="7" fill="none" stroke-linecap="round"/>');

const clock = svg('<circle cx="50" cy="54" r="36" fill="#fff" stroke="#1583ad" stroke-width="8"/><path d="M50 32v23l15 9" stroke="#1583ad" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 8h24" stroke="#1583ad" stroke-width="9" stroke-linecap="round"/>');
const dice = svg('<rect x="10" y="10" width="38" height="38" rx="10" fill="#ff8fab"/><rect x="52" y="10" width="38" height="38" rx="10" fill="#ffd23d"/><rect x="10" y="52" width="38" height="38" rx="10" fill="#7ddc56"/><rect x="52" y="52" width="38" height="38" rx="10" fill="#4cc3ff"/><circle cx="29" cy="29" r="8" fill="#fff"/><path d="M71 20l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#fff"/><path d="M20 72h18M29 63v18" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M62 77q9-18 18-6" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>');

// Colours and patterns for the child's own fish, in the numbers the fish painter of game.js understands.
export const PAINT = [['#e8321c', [.82, .03, .01]], ['#ff8a1c', [.95, .27, .02]], ['#ffcb2e', [1, .66, .08]], ['#5cb83a', [.16, .48, .05]], ['#2f9fe0', [.05, .34, .78]], ['#8a55d6', [.30, .10, .66]], ['#ff7fb0', [.95, .24, .44]], ['#f7f7f2', [.86, .82, .74]]];
export const KINDS = [{ kind: 6, cov: [.4, 2] }, { kind: 1, cov: [.4, 2] }, { kind: 2, cov: [.4, 2] }, { kind: 0, cov: [.5, .6] }];
export function lookOf(o) { const [r, g, b] = PAINT[o.c][1], white = [.88, .84, .76], base = KINDS[o.k], dark = [r * .5, g * .5, b * .5], pale = [r * .7 + .28, g * .7 + .28, b * .7 + .26].map(v => Math.min(1, v));
  return { ...base, col: o.k === 3 ? [white, o.c === 7 ? [.86, .17, .022] : [r, g, b], [.016, .017, .02]] : [dark, o.k === 2 ? pale : [r, g, b], [r * .85, g * .85, b * .85]], shape: [1.12, 1.7, 1.25], L: 1.75 }; }

export const WHOSE = { yaz: 'kaplumbaga', hafiza: 'kedi', koro: 'kurbaga', batar: 'kunduz', yol: 'ordek', zipla: 'kurbaga', kopuk: 'kaplumbaga', besle: 'kunduz', harfyaz: 'baykus', harfkopuk: 'kedi', kelime: 'kurbaga', sekil: 'ayi', labirent: 'kunduz' };

export function games(api) {
  const { s, save, say, tone, plop, chime, confetti, later, show, hide, stage, picks, species, face, addStars, own } = api; let turn = 0;
  // Everything a round has planned is dropped as soon as its screen is closed or another one opens.
  const round = () => { const mine = ++turn; const alive = () => mine === turn && /oyun|ask/.test($('#quiz').className); return { alive, wait: (t, f) => later(t, () => { if (alive()) f(); }) }; };
  const bad = () => tone(300, 240, .18, .08, 'triangle');

  function open(w, done) { show((ON[w.type] ? 'suda ' : 'gol ') + 'oyun ' + ({ harfyaz: 'yaz ', sekil: 'yaz ', harfkopuk: 'kopuk ', kalkan: 'alone ', kollar: 'alone ' }[w.type] || '') + w.type, pals[w.who]); stage.removeAttribute('style'); stage.onpointerdown = stage.onpointermove = stage.onpointerup = stage.onpointercancel = null; const r = round(), miss = { n: 0 }, end = text => { chime(); confetti(30); say(text); r.wait(2.6, () => { w.miss = miss.n; done(); }); }; if (!ON[w.type]) lake(r); ({ hafiza, koro, yol, ...ON })[w.type](w, r, miss, end); }

  /* ---------- memory ---------- */
  function hafiza(w, r, miss, end) { const pairs = [3, 4, 6][w.lv], set = shuffle([0, 1, 2, 3, 5, 6, 7]).slice(0, pairs), cards = shuffle([...set, ...set]); let up = [], found = 0, busy = false, shut = null; stage.innerHTML = `<div class="ponds p${pairs}">${cards.map(() => `<button aria-label="Yaprak"><span></span>${leaf}</button>`).join('')}</div>`; const all = [...stage.querySelectorAll('button')]; all.forEach((b, i) => { b.firstChild.innerHTML = `<img alt="" src="${face[cards[i]]}">`; });
    say('Yaprakların altında balıklar saklanıyor. İki aynı balığı bul!');
    all.forEach((b, i) => { press(b, () => { if (!r.alive()) return; shut?.(); if (busy || b.classList.contains('up')) return; b.classList.remove('hint'); b.classList.add('up'); plop(live(420, 560), .18); up.push(i); if (up.length < 2) { if (miss.n > 2) all[cards.findIndex((c, j) => j !== i && c === cards[i])].classList.add('hint'); return; }
      busy = true; const [a, c] = up; up = []; all.forEach(x => x.classList.remove('hint'));
      if (cards[a] === cards[c]) { found++; tone(520, 780, .16, .1, 'triangle'); tone(660, 990, .18, .1, 'triangle', .16); all[a].classList.add('ok'); all[c].classList.add('ok'); if (found === pairs) r.wait(.5, () => end('Hepsini buldun! Aferin!')); else { say(`${species[cards[a]].name}!`); busy = false; } }
      else { miss.n++; const f = shut = () => { if (shut !== f) return; shut = null; all[a].classList.remove('up'); all[c].classList.remove('up'); plop(300, .1); busy = false; }; r.wait(1.7, f); } }); }); }

  /* ---------- the frog choir ---------- */
  const NOTE = [262, 330, 392, 523], croak = i => { const f = NOTE[i]; tone(f, f * 1.02, .42, .16, 'triangle'); tone(f * 2, f * 2.03, .30, .05, 'sine'); tone(f * .5, f * .46, .12, .10, 'square'); };
  function koro(w, r, miss, end) { const n = [3, 4, 4][w.lv], long = [3, 4, 5][w.lv], song = []; let at = 0, mine = false, len = 2; for (let i = 0; i < long; i++) { let k; do k = int(0, n - 1); while (i && k === song[i - 1] && Math.random() < .8); song.push(k); }
    stage.innerHTML = `<div class="choir">${Array.from({ length: n }, (_, i) => `<button class="f${i}" aria-label="Kurbağa ${i + 1}">${leaf}${small(pals.kurbaga)}</button>`).join('')}</div>`; const all = [...stage.querySelectorAll('button')];
    const sing = i => { croak(i); all[i].classList.remove('sing'); void all[i].offsetWidth; all[i].classList.add('sing'); };
    const play = wait => { mine = false; at = 0; all.forEach(b => b.classList.remove('hint')); stage.firstChild.classList.remove('go'); song.slice(0, len).forEach((k, i) => r.wait(wait + i * .72, () => sing(k))); r.wait(wait + len * .72 + .1, () => { mine = true; stage.firstChild.classList.add('go'); say('Şimdi sen yap!'); }); };
    all.forEach((b, i) => { b.onclick = () => { if (!r.alive() || !mine) return; sing(i); if (i === song[at]) { b.classList.remove('hint'); at++; if (at < len) return; mine = false; stage.firstChild.classList.remove('go'); r.wait(.7, () => { if (len === long) return end('Çok güzel çaldın! Aferin!'); len++; chime(); play(1.2); }); }
      else { miss.n++; mine = false; stage.firstChild.classList.remove('go'); r.wait(.6, () => { say('Bir daha dinleyelim.'); play(1.9); }); if (miss.n > 1) r.wait(1.9 + len * .72 + .8, () => { if (mine && at === 0) all[song[0]].classList.add('hint'); }); } }; });
    say('Kurbağaları dinle.'); play(2); }

  // The games on the pond itself; the others are laid out over the same live water.
  const { lake, ...ON } = onWater({ api: api.water, stage, picks, say, tone, plop, SINKS, FLOATS });

  /* ---------- the way to mother duck ---------- */
  // Rows of leaves with one gap each. The duckling swims after the finger and is held back softly by the leaves.
  function yol(w, r, miss, end) { const W = 300, H = [360, 400, 450][w.lv], rows = [2, 3, 4][w.lv], R = 27, D = 17, pads = [], gaps = []; let side = int(0, 1);
    for (let k = 0; k < rows; k++) { const y = H - 74 - k * (H - 186) / (rows - 1), gap = side ? live(W - 72, W - 46) : live(46, 72); side = 1 - side; gaps.push([gap, y]); for (let x = gap + 62; x < W + R; x += 45) pads.push([x, y + live(-4, 4), R]); for (let x = gap - 62; x > -R; x -= 45) pads.push([x, y + live(-4, 4), R]); }
    const home = [side ? W - 48 : 48, 48], start = [side ? 40 : W - 40, H - 30], d = { x: start[0], y: start[1], tx: start[0], ty: start[1], on: false, h: -90, idle: 0 }; let row = 0, won = false;
    stage.innerHTML = `<div class="maze" style="--h:${H}"><svg viewBox="0 0 ${W} ${H}"><path class="way" d="M${start}L${gaps.map(g => g.join(' ')).join('L')}L${home}"/><path class="wake" d=""/></svg>${pads.map(([x, y, q]) => `<i style="left:${(x - q) / W * 100}%;top:${(y - q) / H * 100}%;width:${2 * q / W * 100}%;rotate:${int(0, 360)}deg">${leaf}</i>`).join('')}<b class="mum" style="left:${home[0] / W * 100}%;top:${home[1] / H * 100}%">${hen}</b><b class="kid">${chick}</b></div>`;
    const box = stage.firstChild, kid = box.querySelector('.kid'), wake = box.querySelector('.wake'), way = box.querySelector('.way'), trail = [start]; const put = () => { kid.style.left = d.x / W * 100 + '%'; kid.style.top = d.y / H * 100 + '%'; kid.style.rotate = d.h + 90 + 'deg'; }; put();
    const aim = e => { const b = box.getBoundingClientRect(); d.tx = clamp((e.clientX - b.left) / b.width * W, D, W - D); d.ty = clamp((e.clientY - b.top) / b.height * H, D, H - D); };
    box.onpointerdown = e => { if (won) return; try { box.setPointerCapture(e.pointerId); } catch {} d.on = true; aim(e); tone(900, 1200, .08, .05, 'triangle'); }; box.onpointermove = e => { if (d.on) aim(e); }; box.onpointerup = box.onpointercancel = () => { d.on = false; };
    say('Yavru ördek annesini arıyor. Parmağınla yol göster!');
    api.each(dt => { if (!r.alive()) return false; if (won) return true; let moved = 0; if (d.on) for (let k = 0; k < 6; k++) { const dx = d.tx - d.x, dy = d.ty - d.y, l = Math.hypot(dx, dy); if (l < 1.5) break; const st = Math.min(l, 190 * dt / 6), ox = d.x, oy = d.y; d.x += dx / l * st; d.y += dy / l * st;
        for (let n = 0; n < 2; n++) for (const [x, y, q] of pads) { const a = d.x - x, b = d.y - y, m = Math.hypot(a, b) || 1, z = q + D - 3; if (m < z) { d.x = x + a / m * z; d.y = y + b / m * z; } } d.x = clamp(d.x, D, W - D); d.y = clamp(d.y, D, H - D); const v = Math.hypot(d.x - ox, d.y - oy); moved += v; if (v > .15) { let q = Math.atan2(d.y - oy, d.x - ox) * 57.3 - d.h; q = ((q + 540) % 360) - 180; d.h += q * .18; } }
      const l = trail[trail.length - 1]; if (Math.hypot(d.x - l[0], d.y - l[1]) > 7) { trail.push([d.x, d.y]); wake.setAttribute('d', 'M' + trail.map(p => p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join('L')); } if (moved > .3) { d.idle = 0; put(); } else d.idle += dt;
      while (row < rows && d.y < gaps[row][1] - 8) row++; if (d.idle > 6 && !way.classList.contains('on')) { way.classList.add('on'); miss.n++; }
      if (Math.hypot(d.x - home[0], d.y - home[1]) < 46) { won = true; box.classList.add('home'); end('Annesini buldu! Aferin!'); } return true; }); }

  /* ---------- a fish of her own ---------- */
  const paint = $('#paint'); paint.querySelector('.x').innerHTML = cross;
  const showOwn = () => { paint.querySelector('.fish').innerHTML = `<img alt="" src="${own.portrait(lookOf(s.own))}">`; paint.querySelectorAll('.cols button').forEach((b, i) => b.classList.toggle('now', i === s.own.c)); paint.querySelectorAll('.kinds button').forEach((b, i) => { b.classList.toggle('now', i === s.own.k); b.innerHTML = `<img alt="" src="${own.portrait(lookOf({ c: s.own.c, k: i }))}">`; }); };
  paint.querySelector('.cols').innerHTML = PAINT.map(([c], i) => `<button style="background:${c}" aria-label="Renk ${i + 1}"></button>`).join(''); paint.querySelector('.kinds').innerHTML = KINDS.map((_, i) => `<button aria-label="Desen ${i + 1}"></button>`).join('');
  [...paint.querySelectorAll('.cols button')].forEach((b, i) => { b.onclick = () => { s.own.c = i; tone(400 + i * 60, 600 + i * 60, .14, .1, 'triangle'); showOwn(); }; }); [...paint.querySelectorAll('.kinds button')].forEach((b, i) => { b.onclick = () => { s.own.k = i; plop(460 + i * 60, .2); showOwn(); }; });
  let was = null; const name = paint.querySelector('input'); function paintFish() { was = s.own ? { ...s.own } : null; s.own ||= { c: 4, k: 0, n: '' }; name.value = s.own.n || ''; showOwn(); away.style.display = was ? '' : 'none'; away.classList.remove('sure'); paint.classList.add('on'); say('Kendi balığını boya!'); }
  name.oninput = () => { s.own.n = name.value.slice(0, 12); }; name.onkeydown = e => { if (e.key === 'Enter') name.blur(); };
  paint.querySelector('.x').onclick = () => { plop(420, .15); name.blur(); s.own = was; paint.classList.remove('on'); };
  paint.querySelector('.ok').onclick = () => { name.blur(); s.own.n = name.value.trim().slice(0, 12); save(); paint.classList.remove('on'); own.release(lookOf(s.own)); chime(); confetti(40); say('Bu balık senin!'); };

  // Taking it out of the pond needs two taps on the bin. The bin is on the painting page and beside the fish when it is tapped.
  const BIN = svg('<path d="M24 32h52l-5 56H29z" fill="#e8321c"/><path d="M16 26h68M40 24v-9h20v9" fill="none" stroke="#e8321c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M41 44v30M59 44v30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'), BRUSH = svg('<path d="M88 12 50 56" stroke="#e0963a" stroke-width="14" stroke-linecap="round"/><path d="M50 46c10 2 14 10 10 20-6 16-26 22-46 18 12-6 10-14 14-24 4-9 12-16 22-14z" fill="#8a55d6"/>');
  function bin(b, gone) { b.innerHTML = BIN; let t = 0; b.onclick = e => { e.stopPropagation(); clearTimeout(t); if (!b.classList.contains('sure')) { b.classList.add('sure'); plop(420, .2); say('Balığın gitsin mi? Gitsin istiyorsan bir daha dokun!'); menuLeft = 7; t = setTimeout(() => b.classList.remove('sure'), 7000); return; }
    b.classList.remove('sure'); s.own = was = null; save(); own.remove(); plop(300, .3); say('Hoşça kal!'); gone(); }; }
  const menu = $('#ownmenu'), [edit, drop] = menu.children, away = paint.querySelector('.bin'); let menuLeft = 0, menuFish = null; edit.innerHTML = BRUSH; edit.onclick = e => { e.stopPropagation(); menuLeft = 0; paintFish(); };
  bin(drop, () => { menuLeft = 0; }); bin(away, () => { name.blur(); paint.classList.remove('on'); });
  for (const b of menu.children) b.onpointerdown = e => e.stopPropagation();
  function ownMenu(f) { const running = menuFish; menuLeft = 6; menuFish = f; drop.classList.remove('sure'); if (running) return; api.each(dt => { menuLeft -= dt; const on = menuLeft > 0 && !f.gone && f.vis && api.water.free(); if (!on) { menu.classList.remove('on'); menuFish = null; return false; }
    const [x, y] = api.water.toPx(f.x, f.y); menu.classList.add('on'); menu.style.transform = `translate(${clamp(x, 84, innerWidth - 84)}px,${clamp(y + 62, 90, innerHeight - 90)}px) translate(-50%,-50%)`; return true; }); }

  /* ---------- the shelf ---------- */
  const shelf = $('#shelf'), btn = $('#games'); btn.innerHTML = dice; btn.dataset.ad = s.lang === 'en' ? 'Games' : 'Oyunlar'; shelf.querySelector('.x').innerHTML = cross; shelf.querySelector('.x').onclick = () => { plop(420, .15); shelf.classList.remove('on'); };
  const WRITE = svg('<path d="M2 74q12-9 24 0t24 0 24 0 24 0v24H2z" fill="#5cc0df"/><path d="M62 14H34l-3 24c12-7 34-5 33 14-1 22-28 22-34 9" fill="none" stroke="#e8322a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 88q12-7 23 0t23 0 23 0 23 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>');
  const SHAPES = svg('<path d="M2 74q12-9 24 0t24 0 24 0 24 0v24H2z" fill="#5cc0df"/><circle cx="29" cy="30" r="18" fill="#ffe14a" stroke="#e0a800" stroke-width="5"/><path d="M71 12l20 36H51z" fill="#ff8a5c" stroke="#d2481a" stroke-width="5" stroke-linejoin="round"/><path d="M34 54h32v30H34z" fill="#7ddc56" stroke="#3f9a22" stroke-width="5" stroke-linejoin="round"/>');
  const MAZE = svg('<path d="M10 10h80v80H36M10 10v80h6M36 90V62h28M64 36H36M64 36v26M90 62" fill="none" stroke="#6d756c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray=".1 11"/>') + `<img alt="" src="${face[0]}">`;
  const CARD = [['sekil', 'Şekil çiz', SHAPES], ['labirent', 'Labirent', MAZE], ['yaz', 'Suya yaz', WRITE], ['batar', 'Batar mı, yüzer mi', '<img alt="" src="img/elma.webp"><img class="b2" alt="" src="img/anahtar.webp">'], ['hafiza', 'Hafıza', leaf + `<img alt="" src="${face[0]}">`], ['koro', 'Kurbağa korosu', pals.kurbaga], ['yol', 'Yolu bul', chick], ['zipla', 'Kurbağayı zıplat', '<img class="pad" alt="" src="img/yapraksu.webp"><img alt="" src="img/kurbaga.webp">'], ['kopuk', 'Köpük patlat', '<b class="bub">7</b>'], ['besle', 'Balıklara yem at', `<img alt="" src="${face[7]}"><i class="crumb"></i><i class="crumb"></i><i class="crumb"></i>`], ['harfyaz', 'Harf yaz', '<b class="abc">A</b>'], ['harfkopuk', 'Harf köpüğü', '<b class="bub">B</b>'], ['kelime', 'Kelime zıplat', '<b class="abc">ELMA</b>'], ['own', 'Kendi balığın', '']]; if (here) CARD.splice(0, CARD.length - 1, ...here.tasks.map(k => [k, ...TASKS[k]]));
  btn.onclick = () => { api.calmDown(); shelf.querySelector('.g').innerHTML = CARD.map(([k, n, a]) => `<button class="${k}" aria-label="${n}">${k === 'own' ? `<img alt="" src="${own.portrait(lookOf(s.own || { c: 4, k: 3 }))}"><u></u>` : a}</button>`).join('');
    [...shelf.querySelectorAll('.g button')].forEach((b, i) => { b.onclick = () => { shelf.classList.remove('on'); plop(600, .15); const type = CARD[i][0]; if (type === 'own') return paintFish(); const w = { type, who: here ? here.who : WHOSE[type], lv: clamp(s.lv[type] ?? (/^(yaz|kopuk|besle)$/.test(type) ? 1 : 0), 0, 2) }; open(w, () => { s.lv[type] = clamp(w.lv + (w.miss ? w.miss > 3 ? -1 : 0 : 1), 0, 2); addStars(1); save(); hide(); }); }; }); shelf.classList.add('on'); plop(600, .15); say('Hangi oyunu oynayalım?'); };

  /* ---------- play time ---------- */
  // Minutes a day, chosen by a grown-up. Choosing starts the day's count again.
  const LIMIT = [15, 20, 30, 0], box = $('#limit'), bed = $('#bed'), day = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }; s.limit ||= 0; let kept = 0, near = false, inBed = false, grace = 0;
  const today = () => { if (s.spentOn !== day()) { s.spentOn = day(); s.spent = 0; } return s.spent || 0; }, over = () => s.limit > 0 && today() >= s.limit * 60; box.querySelector('.x').innerHTML = cross; box.querySelector('.x').onclick = () => box.classList.remove('on');
  // A tap opens it; a sum that a small child cannot do yet keeps the choice with the grown-up.
  function lock() { const n = () => 3 + Math.floor(Math.random() * 7); let a = n(), b = n(); while (a * b < 12) b = n(); let typed = ''; box.classList.add('kilit', 'on'); const show = () => { box.querySelector('.sumq').textContent = `${a} × ${b} = ${typed || '?'}`; }; show();
    box.querySelector('.g').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button>${d}</button>`).join(''); [...box.querySelectorAll('.g button')].forEach(k => { k.onclick = () => { if (typed.length > 1) return; typed += k.textContent; show(); plop(500, .12); if (typed.length < 2) return; const right = +typed === a * b; setTimeout(() => { if (!box.classList.contains('kilit') || !box.classList.contains('on')) return; if (right) ask(); else { plop(220, .2); lock(); } }, 350); }; }); }
  // In the app a grown-up can look for a newer game; the app fetches it by itself anyway.
  let looking = 0;
  function newer() { const P = window.Telefon, b = box.querySelector('.yeni'), note = box.querySelector('small'); b.hidden = !P?.bak; if (!P?.bak) return; b.textContent = 'Yeni sürüm var mı?'; const TELL = { ayni: 'En yeni sürüm sende.', wifi: 'Yeni sürüm var. İndirmek için Wi-Fi gerekli.', kabuk: 'Yeni sürüm için yeni APK kurulmalı.' };
    b.onclick = () => { clearInterval(looking); note.textContent = 'Bakılıyor…'; P.bak(); let n = 0; looking = setInterval(() => { const [w, ...rest] = P.durum().split(' '); if (++n < 3) return; if (w === 'bakiyor') { if (n === 20) note.textContent = 'Bağlantı yavaş, biraz bekle…'; return; } if (w === 'iniyor') { note.textContent = `Sürüm ${rest[0]} iniyor…`; return; } clearInterval(looking);
      if (w === 'hazir') { note.textContent = `Sürüm ${rest[0]} indi.`; b.textContent = 'Yeni sürümü aç'; b.onclick = () => P.yenile(); } else note.textContent = TELL[w] || `Olmadı: ${rest.join(' ')}`; }, 400); }; }
  function ask() { box.classList.remove('kilit'); const nr = window.Telefon?.surum?.(); box.querySelector('small').textContent = nr ? `Oyun sürümü ${nr}${window.Telefon.uygulama ? ` · Uygulama ${Telefon.uygulama()}` : ''}` : ''; newer(); box.querySelector('.g').innerHTML = LIMIT.map(m => `<button class="${m === s.limit ? 'now' : ''}">${m ? `<b>${m}</b>dakika` : '<b>∞</b>sınırsız'}</button>`).join(''); [...box.querySelectorAll('.g button')].forEach((b, i) => { b.onclick = () => { s.limit = LIMIT[i]; s.spentOn = day(); s.spent = 0; near = false; save(); box.classList.remove('on'); wakeUp(); marks(); plop(600, .15); }; }); box.classList.add('on'); }
  const marks = () => document.querySelectorAll('.clock').forEach(c => { c.querySelector('em').textContent = s.limit || ''; });
  document.querySelectorAll('.clock').forEach(c => { c.innerHTML = clock + '<em></em>'; c.onpointerdown = e => e.stopPropagation(); c.onclick = e => { e.stopPropagation(); plop(600, .15); lock(); }; }); marks();
  // The game's clock beside the stars: minutes left today, or minutes played when there is no limit. A tap opens the choice.
  const dial = $('#time'); dial.innerHTML = '<i></i><b></b>'; dial.onpointerdown = e => e.stopPropagation(); dial.onclick = e => { e.stopPropagation(); plop(600, .15); lock(); }; let seen = '', at = 0;
  function showTime() { const en = s.lang === 'en', left = Math.max(0, s.limit * 60 - s.spent), part = s.limit ? left / s.limit / 60 : 1, txt = !s.limit ? `${Math.floor(s.spent / 60)} ${en ? 'min' : 'dk'}` : left > 0 && left < 60 ? `${Math.ceil(left)} ${en ? 'sec' : 'sn'}` : `${Math.ceil(left / 60)} ${en ? 'min' : 'dk'}`, st = $('#stars'), x = st.offsetLeft + st.offsetWidth + 8, key = [txt, part.toFixed(2), x].join();
    if (key === seen) return; seen = key; dial.lastChild.textContent = txt; dial.style.left = x + 'px'; dial.style.setProperty('--p', part * 360 + 'deg'); dial.className = 'on' + (s.limit ? left < 120 ? ' soon' : '' : ' open'); dial.setAttribute('aria-label', `Oyun saati: ${txt}`); }
  function toBed(quick) { if (inBed) return; inBed = true; hide(); turn++; for (const q of ['#shelf', '#paint', '#shop', '#album', '#seasons']) $(q).classList.remove('on'); api.calmDown(); save(); bed.className = 'on'; bed.querySelector('.who').innerHTML = pals.uyku; bed.querySelector('.fish').innerHTML = `<img alt="" src="${s.own ? own.portrait(lookOf(s.own)) : face[0]}">`; const n = quick ? 1 : 4, mine = ++turn, ok = f => () => { if (inBed && mine === turn) f(); };
    for (let i = 0; i < n; i++) { later(1.2 + i * 8, ok(() => { bed.classList.add('in'); say('Nefes al.'); })); later(5.2 + i * 8, ok(() => { bed.classList.remove('in'); say('Nefes ver.'); })); } later(2 + n * 8, ok(() => { bed.classList.add('dark'); say('İyi geceler!'); })); later(8 + n * 8, ok(() => { api.sleepNow(); })); }
  function wakeUp() { if (!inBed) return; inBed = false; turn++; bed.className = ''; api.wakeNow(); }
  function clockTick(dt, t, calmNow) { if (inBed) return; today(); s.spent += dt; if (t > at) { at = t + .5; showTime(); } if (t > kept) { kept = t + 10; save(); } if (!s.limit) return; const left = s.limit * 60 - s.spent; if (left < 90 && left > 0 && !near && calmNow) { near = true; say('Birazdan uyku vakti.'); } if (left > 0) { grace = 0; return; } grace += dt; if (calmNow || grace > 90) toBed(); }

  return { open, lake: () => lake(round()), clockTick, toBed, over, inBed: () => inBed, busy: () => !!document.querySelector('#shelf.on,#paint.on,#bed.on,#limit.on'), stop: () => { turn++; }, paintFish, greet: f => { say('Balığın seni çok seviyor!'); }, hold: f => { plop(620, .2); try { navigator.vibrate?.(30); } catch {} ownMenu(f); } };
}
