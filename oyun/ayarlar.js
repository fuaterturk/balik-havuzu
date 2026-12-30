// What a grown-up can set: sound, vibration, the daily play time, and looking for a newer game.
// The home page and the lakes share this file and the same saved notes.
import { cross } from './art.js';
const $ = q => document.querySelector(q), P = window.Telefon;
let notes = {};
/** Short vibration, unless it is switched off. */
export const buzz = p => { if (notes.titre === false) return; try { navigator.vibrate?.(p); } catch {} };
/** Loudness 0–1. The ear hears in ratios, so the middle of the slider is squared. */
export const loud = s => { const v = Math.min(1, Math.max(0, s.ses ?? 1)); return v * v; };
export const spell = m => m ? `${m} dakika` : 'Sınırsız';
const LIMIT = [15, 20, 30, 45, 60, 0], tick = '<i><svg viewBox="0 0 40 40"><path d="M8 21l8 9 16-20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
export const day = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

/** The choice of the play time. A sum that a small child cannot do yet keeps it with the grown-up. */
export function timeBox({ s, save, plop, chosen = () => {}, closed = () => {} }) {
  notes = s; const box = $('#limit'), g = box.querySelector('.g'), done = box.querySelector('.tamam'); let picked = false;
  const close = () => { box.classList.remove('on'); closed(picked); };
  box.querySelector('.x').innerHTML = cross; box.querySelector('.x').onclick = close; done.onclick = () => { plop(700, .15); close(); };
  function lock() { const n = () => 3 + Math.floor(Math.random() * 7); let a = n(), b = n(); while (a * b < 12) b = n(); let typed = ''; picked = false; box.classList.add('kilit', 'on'); const show = () => { box.querySelector('.sumq').textContent = `${a} × ${b} = ${typed || '?'}`; }; show();
    g.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button>${d}</button>`).join(''); [...g.children].forEach(k => { k.onclick = () => { if (typed.length > 1) return; typed += k.textContent; show(); plop(500, .12); if (typed.length < 2) return; const right = +typed === a * b; setTimeout(() => { if (!box.classList.contains('kilit') || !box.classList.contains('on')) return; if (right) ask(); else { plop(220, .2); lock(); } }, 350); }; }); }
  function ask() { box.classList.remove('kilit'); g.innerHTML = LIMIT.map(m => `<button aria-pressed="false">${m ? `<b>${m}</b>dakika` : '<b>∞</b>sınırsız'}${tick}</button>`).join('');
    const mark = () => { [...g.children].forEach((b, i) => { const on = LIMIT[i] === (s.limit || 0); b.classList.toggle('now', on); b.setAttribute('aria-pressed', on); }); box.querySelector('p').textContent = !picked ? `Şimdiki seçim: ${spell(s.limit).toLowerCase()}` : s.limit ? `Seçildi: bugün ${s.limit} dakika. Süre şimdi baştan başlıyor.` : 'Seçildi: süre sınırı yok.'; };
    [...g.children].forEach((b, i) => { b.onclick = () => { picked = true; s.limit = LIMIT[i]; s.spentOn = day(); s.spent = 0; save(); mark(); chosen(); plop(600, .15); }; }); mark(); box.classList.add('on'); }
  return { lock };
}

/** The settings page behind the wheel on the home page. */
export function settings() {
  const page = $('#ayar'), KEY = 'balik-havuzu', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, s = read(), save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
  notes = s;
  const plop = (f = 500, v = .2) => { try { const ac = globalThis.SES ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const t = ac.currentTime, o = ac.createOscillator(), e = ac.createGain(); o.frequency.setValueAtTime(f * .6, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + .14); e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(Math.max(.0001, v * loud(s)), t + .012); e.gain.exponentialRampToValueAtTime(.00005, t + .18); o.connect(e).connect(ac.destination); o.start(t); o.stop(t + .2); } catch {} };
  const vol = page.querySelector('#sesayar'), pct = page.querySelector('.yuzde'), sw = page.querySelector('.titre'), when = page.querySelector('.sure'), up = page.querySelector('.guncel'), look = up.querySelector('button'), note = up.querySelector('small');
  const show = () => { const v = Math.round((s.ses ?? 1) * 10); vol.value = v; vol.style.setProperty('--v', v * 10 + '%'); pct.textContent = v ? `%${v * 10}` : 'Kapalı'; sw.setAttribute('aria-checked', s.titre !== false); when.querySelector('small').textContent = spell(s.limit); };
  const time = timeBox({ s, save, plop, chosen: show });
  vol.oninput = () => { s.ses = vol.value / 10; save(); show(); }; vol.onchange = () => plop(620, .3);
  sw.onclick = () => { s.titre = s.titre === false; save(); show(); plop(600, .15); buzz(60); };
  when.querySelector('button').onclick = () => { plop(600, .15); time.lock(); };
  page.querySelector('.x').innerHTML = cross; page.querySelector('.x').onclick = () => { page.classList.remove('on'); plop(420, .15); };
  // In the app: is there a newer game? The app also looks by itself, once a day.
  let looking = 0; up.hidden = !P?.bak; const TELL = { ayni: 'En yeni sürüm sende.', wifi: 'Yeni sürüm var. İndirmek için Wi-Fi gerekli.', kabuk: 'Yeni sürüm için yeni APK kurulmalı.' };
  const search = () => { clearInterval(looking); note.textContent = 'Bakılıyor…'; P.bak(); let n = 0; looking = setInterval(() => { const [w, ...rest] = P.durum().split(' '); if (++n < 3) return; if (w === 'bakiyor') { if (n === 20) note.textContent = 'Bağlantı yavaş, biraz bekle…'; return; } if (w === 'iniyor') { note.textContent = `Sürüm ${rest[0]} iniyor…`; return; } clearInterval(looking);
    if (w === 'hazir') { note.textContent = `Sürüm ${rest[0]} indi.`; look.textContent = 'Yeni sürümü aç'; look.onclick = () => P.yenile(); } else note.textContent = TELL[w] || `Olmadı: ${rest.join(' ')}`; }, 400); };
  $('#cark').onclick = () => { show(); look.textContent = 'Güncelle'; look.onclick = search; note.textContent = P?.surum ? `Oyun sürümü ${P.surum()}${P.uygulama ? ` · Uygulama ${P.uygulama()}` : ''}` : ''; page.classList.add('on'); plop(600, .15); };
}
