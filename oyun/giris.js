// The home page: four round pictures. A tap chooses the lake; only then is the game built, because water, bank and fish differ from lake to lake.
import { settings } from './ayarlar.js';
const $ = q => document.querySelector(q), box = $('#gollar'), P = window.Telefon;
{ const nr = P?.surum?.(); if (nr) { const e = document.createElement('small'); e.id = 'nr'; e.textContent = `Sürüm ${nr}`; $('#start').append(e); } }
settings();
let chosen = false;
[...box.children].forEach(b => { b.onclick = () => { if (chosen) return; chosen = true; globalThis.GOL = +b.dataset.gol; try { globalThis.SES ||= new (window.AudioContext || window.webkitAudioContext)(); } catch {}
  b.classList.add('now'); $('#start').classList.add('sec'); requestAnimationFrame(() => setTimeout(() => import('./game.js').catch(e => { console.error(e); $('#bar').outerHTML = '<p style="color:#fff;margin:0 24px">Oyun açılamadı. Uygulamayı kapatıp yeniden aç.</p>'; }), 260)); }; });
// The app asks whether a new version works. Usually the running game answers; this answers for a home page on which nobody chooses.
setTimeout(() => { if (!chosen) P?.hazir?.(); }, 15000);
