// All pictures drawn for the friends, the shop and the litter. Plain SVG, no photos.
const svg = (s, b = '0 0 100 100') => `<svg viewBox="${b}">${s}</svg>`;
const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#231a16"/><circle cx="${x + r * .35}" cy="${y - r * .4}" r="${r * .36}" fill="#fff"/>`;

/* The girl of the game: a cartoon drawing */
const curl = (x, y, r, c = '#4a2c20') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .5} ${y + r * .15}a${r * .5} ${r * .5} 0 1 1 ${r * .75} ${r * .4}" fill="none" stroke="#7a4d36" stroke-width="2.6" stroke-linecap="round"/>`;
const daisy = (x, y, r, c = '#fff', m = '#f3b61f') => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - r * .62}" rx="${r * .36}" ry="${r * .55}" fill="${c}" stroke="#0002" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .32}" fill="${m}"/>`;
const arm = up => up ? '<path d="M50 178Q18 160 16 116" stroke="#e4e0d6" stroke-width="27"/><path d="M50 178Q18 160 16 116" stroke="#fbfaf5" stroke-width="22"/><circle cx="15" cy="104" r="12" fill="#f6c9a8" stroke="none"/><path d="M150 178Q182 160 184 116" stroke="#e4e0d6" stroke-width="27"/><path d="M150 178Q182 160 184 116" stroke="#fbfaf5" stroke-width="22"/><circle cx="185" cy="104" r="12" fill="#f6c9a8" stroke="none"/>' : '';
export const girl = (up = true) => svg(`
  ${[[52, 92, 19], [45, 116, 18], [50, 139, 16], [148, 92, 19], [155, 116, 18], [150, 139, 16], [62, 154, 12], [138, 154, 12]].map(a => curl(...a, '#3f251b')).join('')}
  <g fill="none" stroke-linecap="round">${arm(up)}</g>
  <path d="M46 232Q42 166 78 158h44q36 8 32 74z" fill="#fbfaf5" stroke="#e4e0d6" stroke-width="3"/>
  <path d="M86 140h28v18q-14 14-28 0z" fill="#ecb995"/><path d="M80 158q20 18 40 0" fill="none" stroke="#e4e0d6" stroke-width="5" stroke-linecap="round"/>
  <path d="M74 214q8-18 18-20M126 214q-6-16-16-20" stroke="#4f9d45" stroke-width="4" fill="none" stroke-linecap="round"/>${daisy(82, 200, 12, '#b9a0e8', '#6d4fb0')}${daisy(101, 192, 12)}${daisy(120, 202, 12, '#ffd84a', '#d08a10')}
  <circle cx="54" cy="104" r="8" fill="#f1bf9c"/><circle cx="146" cy="104" r="8" fill="#f1bf9c"/><circle cx="53" cy="115" r="3" fill="#8fd0ee"/><circle cx="147" cy="115" r="3" fill="#8fd0ee"/>
  <path d="M56 92C56 56 76 44 100 44s44 12 44 48c0 34-20 55-44 55S56 126 56 92z" fill="#f8cfb0"/>
  <ellipse cx="70" cy="117" rx="9" ry="6" fill="#f3a08f" opacity=".6"/><ellipse cx="130" cy="117" rx="9" ry="6" fill="#f3a08f" opacity=".6"/>
  <ellipse cx="80" cy="99" rx="8" ry="9.500" fill="#fff"/><ellipse cx="120" cy="99" rx="8" ry="9.500" fill="#fff"/>${eye(81, 100, 6.4)}${eye(119, 100, 6.4)}
  <path d="M69 85q10-7 20-1M111 84q10-6 20 1" fill="none" stroke="#4a2c20" stroke-width="4" stroke-linecap="round"/><path d="M97 110q3 4 7 0" fill="none" stroke="#d99a7a" stroke-width="3" stroke-linecap="round"/>
  <path d="M84 121q16 16 32 0q-2 15-16 15t-16-15z" fill="#a83a42"/><path d="M86 122q14 9 28 0l-2 4q-12 5-24 0z" fill="#fff"/>
  ${[[60, 76, 15], [66, 58, 17], [84, 46, 18], [104, 43, 18], [124, 50, 18], [138, 66, 16], [143, 82, 12], [78, 64, 12], [97, 60, 12], [117, 63, 11], [56, 88, 10]].map(a => curl(...a)).join('')}
  <g stroke="#3d2f78" stroke-width="3" stroke-linejoin="round"><path d="M98 32Q74 8 66 20q-4 14 4 26 14 2 28-14z" fill="#6a54b8"/><path d="M102 32q24-24 32-12 4 14-4 26-14 2-28-14z" fill="#6a54b8"/><rect x="92" y="24" width="16" height="17" rx="7" fill="#8570d0"/></g>`, '0 0 200 232');

/* friends: rendered in 3D (see balik-oyunu-3d); a full picture for the bank and a face for the badge */
const pic = n => `<img alt="" draggable="false" src="img/${n}.webp">`;
export const whole = Object.fromEntries(['ordek', 'kurbaga', 'kedi', 'kaplumbaga', 'baykus', 'kunduz', 'ayi', 'yengec', 'penguen', 'papagan'].map(n => [n, pic(n)]));
export const pals = { ...Object.fromEntries(Object.keys(whole).map(n => [n, pic(n + '-yuz')])),
  uyku: svg('<path d="M64 10A42 42 0 1 0 90 70 34 34 0 0 1 64 10z" fill="#ffe07a" stroke="#e0a81c" stroke-width="4" stroke-linejoin="round"/><path d="M30 52q6 6 13 1M54 62q6 6 13 1" stroke="#a87410" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M68 28h16L70 44h16" fill="none" stroke="#6f7fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>') };
// width of each picture in pond units
export const wide = { ordek: 2.5, kurbaga: 2.3, kedi: 2.7, kaplumbaga: 2.8, baykus: 2.7, kunduz: 2.8, ayi: 3.7, yengec: 2.7, penguen: 2.9, papagan: 2.6 };

/* a plain fish sign, tinted */
export const sign = (c, d, w = 100) => `<svg viewBox="0 0 100 60" style="width:${w}%"><path d="M8 30C22 8 52 4 70 24L94 8q-7 22 0 44L70 36C52 56 22 52 8 30z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><circle cx="26" cy="26" r="4.500" fill="#fff"/><circle cx="25" cy="26" r="2.400" fill="#111"/></svg>`;

/* things for the pond, rendered from above; size in pond units */
export const decor = [
  { name: 'Nilüfer', cost: 5, size: 1.2, art: pic('lotus') }, { name: 'Yavru ördek', cost: 6, size: 1.1, swims: .5, art: pic('duckling') },
  { name: 'Kâğıt tekne', cost: 7, size: 1.35, swims: .3, art: pic('boat') }, { name: 'Fener', cost: 8, size: 1.05, lamp: 1, art: pic('lantern') },
  { name: 'Top', cost: 9, size: .95, swims: .4, ball: 1, art: pic('balltoy') }, { name: 'Kuğu', cost: 10, size: 2, swims: .35, art: pic('swan') }];
export const litter = [{ name: 'Eski bir bot', kind: 2, size: 1.5, art: pic('boot') }, { name: 'Plastik bir şişe', kind: 0, size: 1.3, art: pic('bottle') }, { name: 'Bir poşet', kind: 0, size: 1.5, art: pic('bag') }, { name: 'Teneke bir kutu', kind: 1, size: 1, art: pic('can') }, { name: 'Eski bir lastik', kind: 2, size: 2, art: pic('tyre') }];
// one bin for each kind of litter: picture, what is on its label, what is said for a right and for a wrong choice
export const bins = [{ art: pic('sari'), tag: pic('bottle'), yes: 'Plastik!', tell: 'Plastik sarı kutuya gider.' }, { art: pic('gri'), tag: pic('can'), yes: 'Metal!', tell: 'Metal gri kutuya gider.' }, { art: pic('siyah'), tag: pic('boot'), yes: 'Bu geri dönüşmez!', tell: 'Bu siyah kutuya gider.' }];
/* season pictures: winter, spring, summer, autumn */
const petals = (n, f, c, d) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 50 50)">${f}</g>`).join('');
export const years = [
  svg(`<g fill="none" stroke="#4aa8dc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${petals(6, '<path d="M50 50V9M39 17l11 11 11-11M42 33l8 7 8-7"/>')}</g>`),
  svg(`<g stroke="#d9638f" stroke-width="3" stroke-linejoin="round">${petals(5, '<path d="M50 48C32 34 34 12 45 9l5 6 5-6c11 3 13 25-5 39z" fill="#ffb3cd"/>')}</g><circle cx="50" cy="50" r="10" fill="#ffd23d" stroke="#d99c10" stroke-width="3"/>`),
  svg(`<g stroke="#f09a12" stroke-width="8" stroke-linecap="round">${petals(8, '<path d="M50 15V6"/>')}</g><circle cx="50" cy="50" r="25" fill="#ffd23d" stroke="#f09a12" stroke-width="5"/>`),
  svg('<path d="M50 6l9 17 13-6-3 20 19-3-7 15 13 11-22 8 3 11-20-3-1 18h-8l-1-18-20 3 3-11L6 60l13-11-7-15 19 3-3-20 13 6z" fill="#f0762a" stroke="#a8430e" stroke-width="4" stroke-linejoin="round"/><path d="M50 76V34M50 62 32 48M50 62l18-14" stroke="#a8430e" stroke-width="3.500" fill="none" stroke-linecap="round"/>')];
export const chest = pic('chest'), chestOpen = pic('chestopen'), hen = pic('hen'), chick = pic('duckling');
export const book = svg('<path d="M50 24Q32 12 8 18v62q24-6 42 6 18-12 42-6V18Q68 12 50 24z" fill="#fff" stroke="#1583ad" stroke-width="6" stroke-linejoin="round"/><path d="M50 24v62" stroke="#1583ad" stroke-width="5"/><path d="M16 46q8-11 17-3l7-6v18l-7-6q-9 8-17-3z" fill="#ff9838"/><path d="M60 46q8-11 17-3l7-6v18l-7-6q-9 8-17-3z" fill="#4cb4dc"/>');
export const gift = svg('<rect x="14" y="42" width="72" height="48" rx="6" fill="#ff6f91" stroke="#c23c62" stroke-width="4"/><rect x="8" y="30" width="84" height="18" rx="5" fill="#ff8fab" stroke="#c23c62" stroke-width="4"/><path d="M50 30v60" stroke="#ffd23d" stroke-width="11"/><path d="M50 30Q26 26 28 13 40 4 50 30 60 4 72 13 74 26 50 30z" fill="#ffd23d" stroke="#d99c10" stroke-width="4" stroke-linejoin="round"/>');
export const heart = svg('<path d="M50 88C10 58 8 34 20 22q16-13 30 8 14-21 30-8c12 12 10 36-30 66z" fill="#ff5b7f" stroke="#c23c62" stroke-width="4"/>');
export const cross = svg('<path d="M26 26l48 48M74 26 26 74" stroke="#5a6b74" stroke-width="14" stroke-linecap="round"/>');
