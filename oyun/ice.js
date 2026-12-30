// The winter ice: a field of thickness over the whole pond. It shatters where it is hit or pushed, and after a while it freezes over from the edges inwards.
import * as T from './three.module.min.js';
export const N = 8, HOLD = 25;                       // cells per world unit; seconds before broken ice starts to freeze again
export function iceField(WX, WY, pond) {
  const W = WX * N, H = WY * N, th = new Float32Array(W * H).fill(1), at = new Float32Array(W * H), cr = new Float32Array(W * H), land = new Uint8Array(W * H), px = new Uint8Array(W * H * 4);
  const tex = new T.DataTexture(px, W, H); tex.minFilter = tex.magFilter = T.LinearFilter; const box = [W, H, 0, 0]; let clock = 0, dirty = true, water = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) land[j * W + i] = +(pond((i + .5) / N - WX / 2, (j + .5) / N - WY / 2) > -.05);
  const ci = x => Math.min(W - 1, Math.max(0, Math.floor((x + WX / 2) * N))), cj = y => Math.min(H - 1, Math.max(0, Math.floor((y + WY / 2) * N)));
  const around = (x, y, r, f) => { const a = ci(x - r), b = ci(x + r), c = cj(y - r), d = cj(y + r); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const X = (i + .5) / N - WX / 2 - x, Y = (j + .5) / N - WY / 2 - y; f(j * W + i, X, Y, Math.hypot(X, Y), i, j); } };
  const grow = (i, j) => { box[0] = Math.min(box[0], i); box[1] = Math.min(box[1], j); box[2] = Math.max(box[2], i); box[3] = Math.max(box[3], j); };
  const open = (x, y) => th[cj(y) * W + ci(x)] < .45;
  const clear = (x, y, r = .3) => { if (!open(x, y)) return false; for (let k = 0; k < 8; k++) if (!open(x + r * Math.cos(k * .785), y + r * Math.sin(k * .785))) return false; return true; };
  return {
    tex, open, clear, any: () => water > 0,
    reset() { th.fill(1); cr.fill(0); box.splice(0, 4, W, H, 0, 0); water = 0; dirty = true; },
    crack(x, y, r, v = 1) { around(x, y, r, (k, X, Y, d, i, j) => { const q = v * Math.min(1, 1.6 * (1 - d / r)); if (q > cr[k]) { cr[k] = q; grow(i, j); } }); dirty = true; },
    // poly: [angle, radius] corners. Returns how many cells of solid ice were broken.
    smash(x, y, poly, now) { let n = 0; const m = poly.length, R = Math.max(...poly.map(p => p[1])); around(x, y, R + .1, (k, X, Y, d, i, j) => { const a = (Math.atan2(Y, X) + 6.28319) % 6.28319; let q = poly.findIndex(p => p[0] > a); const B = poly[(q + m) % m], A = poly[(q < 0 ? m - 1 : q + m - 1) % m]; const ax = A[1] * Math.cos(A[0]), ay = A[1] * Math.sin(A[0]), bx = B[1] * Math.cos(B[0]), by = B[1] * Math.sin(B[0]);
      if ((bx - ax) * (Y - ay) - (by - ay) * (X - ax) > 0) { if (th[k] > .45 && !land[k]) n++; if (th[k] >= .45) water++; th[k] = 0; at[k] = now; grow(i, j); } });
      // crumbs and thin bridges left in the open water go too
      for (let q = 0; q < 5; q++) { const gone = []; around(x, y, R + .7, (k, X, Y, d, i, j) => { if (th[k] < .45 || !i || !j || i > W - 2 || j > H - 2) return; let o = 0; for (const e of [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1]) o += th[k + e] < .1; if (o > 4) gone.push([k, i, j]); }); if (!gone.length) break; for (const [k, i, j] of gone) { th[k] = 0; at[k] = now; grow(i, j); } }
      dirty = true; return n; },
    keep(x, y, r, now) { around(x, y, r, (k, X, Y, d) => { if (d < r && th[k] < .45) { th[k] = 0; at[k] = now; } }); },
    // the closest roomy piece of open water, or null
    spot(x, y, dx = 99, dy = 99, r = .45) { let b = null, bd = 1e9; for (let j = box[1]; j <= box[3]; j += 2) for (let i = box[0]; i <= box[2]; i += 2) { const k = j * W + i; if (th[k] >= .45 || land[k]) continue; const X = (i + .5) / N - WX / 2, Y = (j + .5) / N - WY / 2, d = Math.hypot(X - x, Y - y); if (d < bd && Math.abs(X - x) < dx && Math.abs(Y - y) < dy && pond(X, Y) < -.35 && clear(X, Y, r)) { bd = d; b = [X, Y]; } } return b; },
    step(dt, now) { clock += dt; if (clock > .2) { clock = 0; const [a, b, c, d] = box; let left = 0; box.splice(0, 4, W, H, 0, 0); const add = [];
      for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) { const k = j * W + i; if (cr[k] > 0) { cr[k] = Math.max(0, cr[k] - .03); dirty = true; } if (th[k] < 1) { if (now - at[k] > HOLD) { const near = th[k] > 0 || land[k] || i < 1 || j < 1 || i > W - 2 || j > H - 2 || th[k - 1] > .5 || th[k + 1] > .5 || th[k - W] > .5 || th[k + W] > .5; if (near) { add.push(k, .02 + Math.random() * .07); dirty = true; } } if (th[k] < .45) left++; } else if (i && j && i < W - 1 && j < H - 1 && !land[k] && (th[k - 1] < .1) + (th[k + 1] < .1) + (th[k - W] < .1) + (th[k + W] < .1) > 2) { th[k] = 0; at[k] = now; left++; dirty = true; }   /* splinters left standing in open water */ if (th[k] < 1 || cr[k] > 0) grow(i, j); }
      for (let q = 0; q < add.length; q += 2) th[add[q]] = Math.min(1, th[add[q]] + add[q + 1]); water = left; }
      if (dirty) { dirty = false; for (let k = 0; k < th.length; k++) { px[k * 4] = th[k] * 255; px[k * 4 + 1] = cr[k] * 255; } tex.needsUpdate = true; } } };
}
