// The litter basket: a landing net at the end of a long pole. The finger leads it over the water, what it touches it scoops up,
// and at the end every piece goes into its own bin.
const COUNT = ['Bir!', 'İki!', 'Üç!', 'Dört!', 'Beş!'], $ = q => document.querySelector(q);
export function basket({ cam, view, toPx, toWorld, pond, slope, bound, ripple, splash, plop, tone, chime, say, frozen, onIce, smash, finger, fish, scare, started, free, hush, litter, sort, toss }) {
  const btn = $('#scoop'), el = $('#basket'), bag = $('#basket .bag'), arrow = $('#basket .to'), pole = $('#handle'); const n = { on: false, x: 0, y: 0, vx: 0, vy: 0, dip: 0, got: [], end: 0, broke: 0, wave: 0, idle: 0, shy: 0, told: 0 };
  const left = () => litter().filter(o => !o.gone);
  const nearest = () => left().sort((a, b) => Math.hypot(a.x - n.x, a.y - n.y) - Math.hypot(b.x - n.x, b.y - n.y))[0];
  function start(t) { hush(); let x = cam.x, y = cam.y - view.y * .12; for (let i = 0; i < 50 && pond(x, y) > -.7; i++) { const [a, b, d] = slope(x, y); x -= a * (d + .9) * .5; y -= b * (d + .9) * .5; }
    Object.assign(n, { on: true, x, y, vx: 0, vy: 0, dip: 1, got: [], end: 0, idle: 0, told: 0 }); bag.innerHTML = ''; for (const e of [btn, el, pole]) e.classList.add('on'); btn.classList.remove('call', 'look'); plop(300, .35); splash(x, y, 2); say('Sepetle çöpleri toplayalım!'); }
  function stop() { n.on = false; n.end = 0; for (const e of [btn, el, pole]) e.classList.remove('on'); }
  // Any catch is enough, there is no need to collect everything. The child sorts two pieces, the rest goes to the bins by itself.
  function finish() { const got = n.got; n.got = []; stop(); if (!got.length) return plop(700, .15); got.splice(2).forEach(toss); const next = () => { const o = got.shift(); if (o) sort(o, next, got.length); }; next(); }
  btn.onclick = () => { if (!n.on) { if (free() && left().length) start(); } else if (n.got.length && !n.end) { n.end = .6; say('Şimdi çöpleri ayıralım!'); } else if (!n.got.length) finish(); };
  function scoop(o) { const i = n.got.push(o) - 1; o.gone = true; n.idle = 0; n.dip = 1; const [bx, by] = toPx(n.x, n.y), [x, y] = toPx(o.x, o.y), e = document.createElement('i'), a = i * 2.4 + .6, r = i ? 21 : 0; e.innerHTML = o.k.art; e.style.cssText = `left:${50 + Math.cos(a) * r}%;top:${50 + Math.sin(a) * r}%;rotate:${i * 67}deg`; bag.append(e); e.animate([{ transform: `translate(${x - bx}px,${y - by}px) scale(1.7)` }, { transform: `translate(${(x - bx) * .4}px,${(y - by) * .4 - 46}px) scale(2)`, offset: .5 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' });
    splash(o.x, o.y, 2.2); ripple(o.x, o.y, .4, -.06); plop(300, .4); tone(520 * 1.12 ** i, 780 * 1.12 ** i, .2, .14, 'triangle', .3);
    if (left().length) say(COUNT[i] || ''); else { say(`${COUNT[i] || ''} Hepsini topladın!`); chime(); n.end = 1.8; } }
  function step(dt, t) {
    const seen = started() && (n.on || free() && left().length > 0); if (seen !== n.seen) { n.seen = seen; btn.style.display = seen ? 'grid' : 'none'; if (seen && !n.on && left().length > (n.had || 0)) { btn.classList.remove('look'); void btn.offsetWidth; btn.classList.add('look'); } n.had = left().length; } if (!n.on) return; const f = finger(), k = Math.exp(-dt * 2.6);
    if (f && !n.end) { const [x, y] = toWorld(f.x, f.y), dx = x - n.x, dy = y - n.y, d = Math.hypot(dx, dy), v = Math.min(d * 5, 9), e = Math.min(1, dt * 12); if (d > .05) { n.vx += (dx / d * v - n.vx) * e; n.vy += (dy / d * v - n.vy) * e; } } else { n.vx *= k; n.vy *= k; }
    n.x += n.vx * dt; n.y += n.vy * dt; const [gx, gy, s] = slope(n.x, n.y); if (s > -.35) { n.x -= gx * (s + .35); n.y -= gy * (s + .35); }
    const v = Math.hypot(n.vx, n.vy); if ((n.wave += v * dt) > .3) { n.wave = 0; if (!onIce(n.x, n.y)) ripple(n.x, n.y, .34, -.025); }
    if (frozen() && v > .3 && t > n.broke) { const x = n.x + n.vx / v * .7, y = n.y + n.vy / v * .7; if (onIce(x, y) && pond(x, y) < -.15) { n.broke = t + .28; smash(x, y, .8, 2); } }   // the basket makes its own way through the ice
    // The net is not for fish: they dart away from it, and the narrator points to the rod. Without any litter for a while it puts itself away.
    if (!n.end && t > n.shy && fish.some(f => !f.gone && Math.hypot(f.x - n.x, f.y - n.y) < 1.1)) { n.shy = t + .6; scare(n.x, n.y, 1.6); if (t > n.told) { n.told = t + 14; say('Bu sepet çöpler için. Balıkları oltayla tutalım!'); $('#rod').classList.add('call'); } }
    if (!n.end && (n.idle += dt) > (n.got.length ? 8 : 30)) return finish();
    const e = 1 - Math.exp(-dt * 2.4); cam.x += (n.x - cam.x) * e; cam.y += (n.y - view.y * -.06 - cam.y) * e; bound(); n.dip = Math.max(0, n.dip - dt * 2.4);
    if (!n.end) for (const o of left()) if (Math.hypot(o.x - n.x, o.y - n.y) < 1.35 && !onIce(o.x, o.y)) { scoop(o); break; }
    const W = innerWidth, H = innerHeight, u = W / view.x, S = 2.3 * u, [x, y] = toPx(n.x, n.y), bx = W * 1.03, by = H + 30, a = Math.atan2(by - y, bx - x), q = 1 - .10 * Math.sin(n.dip * 3.14), bob = Math.sin(t * 2.1) * 1.6;
    el.style.width = el.style.height = S + 'px'; el.style.transform = `translate(${x - S / 2}px,${y - S / 2 + bob}px) scale(${q})`; el.firstElementChild.style.rotate = a - .908 + 'rad';
    const X = x + Math.cos(a) * S * .41, Y = y + bob + Math.sin(a) * S * .41, nx = -Math.sin(a), ny = Math.cos(a), w0 = 4.6, w1 = 8; const quad = (m, c, p = 0, q = 1) => { const at = (z, o) => { const w = w0 + (w1 - w0) * z; return `${X + (bx - X) * z + nx * o * w} ${Y + (by - Y) * z + ny * o * w}`; }; return `M${at(p, c - m)}L${at(p, c + m)}L${at(q, c + m)}L${at(q, c - m)}Z`; };
    pole.children[0].setAttribute('d', quad(1, 0)); pole.children[1].setAttribute('d', quad(1, 0)); pole.children[2].setAttribute('d', quad(.2, .4)); pole.children[3].setAttribute('d', quad(1.32, 0, .30, .46) + quad(1.32, 0, .74, 1)); pole.children[4].setAttribute('d', quad(.2, .55, .30, .46) + quad(.2, .55, .74, 1));
    const o = !n.end && nearest(); let show = false; if (o) { const dx = o.x - n.x, dy = o.y - n.y; show = Math.hypot(dx, dy) > 1.5; arrow.style.rotate = Math.atan2(-dy, dx) + 'rad'; } arrow.style.opacity = +show;
    if (n.end && (n.end -= dt) <= 0) finish(); }
  return { get on() { return n.on; }, state: n, step, hint: () => { if (n.on) return; say('Sepetle çöpleri toplayalım!'); btn.classList.remove('look'); void btn.offsetWidth; btn.classList.add('look'); }, call: v => btn.classList.toggle('call', n.on ? n.got.length > 0 && !n.end : v) };
}
