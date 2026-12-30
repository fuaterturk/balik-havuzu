// The lakes one can choose on the home page: outline, fish, who asks, what lies about. 0 is our own pond, which game.js describes itself.
export const GOL = globalThis.GOL || 0;
const edge = (x, y) => Math.max(Math.abs(x) - 11.5, -15.4 - y);   // the end of the world, as a bank that nobody sees
const LAKES = {
  1: { ad: 'Deniz kıyısı', who: 'yengec', greet: 'Deniz kıyısına hoş geldin!', cam: [0, 2.2],
    pond: (x, y) => Math.max(y - 4.6 + .9 * Math.sin(x * .55 + .6) + .35 * Math.sin(x * 1.3), edge(x, y)),
    spots: [[-6.5, 9], [-1.2, 9], [5, 9]], leapers: [0], tasks: ['kabuk', 'kalkan', 'kapla', 'kollar'],
    species: [
      { name: 'Palyaço balığı', tex: 'palyaco', eats: [4, 0, 9, 11], stars: 1, L: 1.15, at: [-1.5, -.5, 3.4], n: 3, z: .3, up: 3 },
      { name: 'Kalkan', tex: 'kalkan', eats: [0, 4, 8], stars: 2, L: 1.95, at: [4.5, -2.5, 3], n: 2, z: .6, wave: .55, way: 3, up: 2 },
      { name: 'Vatoz', tex: 'vatoz', eats: [4, 8, 0], stars: 3, L: 2.7, at: [-5, -7, 3.4], n: 2, z: .55, wave: .5, way: 1, up: 2 },
      { name: 'Ahtapot', tex: 'ahtapot', eats: [8, 4, 7], stars: 3, L: 2.2, at: [3.5, -8.5, 3.2], n: 2, z: .5, wave: .7, way: 2, up: 2 },
      { name: 'Balon balığı', tex: 'balon', eats: [4, 9, 1], stars: 2, L: 1.25, at: [-5.5, -.5, 2.8], n: 2, z: .35, wave: .6, up: 2 },
      { name: 'Deniz kaplumbağası', tex: 'denizk', eats: [], stars: 0, L: 2.3, at: [1, -4.5, 5.5], n: 1, z: .25, wave: .25, way: 4, pet: true }],
    things: [['yildiz', 2.4, 2.5, .8, 'Bu bir denizyıldızı.', 1], ['yildiz', -5.4, 1.6, .65, 'Bu bir denizyıldızı.', 1], ['kabuk', -.2, 6.9, .6, 'Bu bir deniz kabuğu.'], ['salyan', 5.2, 6.4, .55, 'Bu bir deniz kabuğu.'], ['kabuk', -8.4, 7.4, .6, 'Bu bir deniz kabuğu.']] },
  3: { ad: 'Buzul denizi', who: 'penguen', greet: 'Buzul denizine hoş geldin!', cam: [0, 1.4],
    pond: (x, y) => Math.max(y - 5 + .7 * Math.sin(x * .6 + 1) + .3 * Math.sin(x * 1.5), edge(x, y)),
    // the floes that shaders.js draws: the bait goes round them
    floats: [[-2.3, .9, 1.5], [.75, -2.9, 1.7], [1.5, 2.1, .6], [-3, -2.2, .5], [-1.7, -4.6, .7], [1.55, .25, .36]],
    spots: [[-6, 8.4], [-.8, 7.6], [4.6, 8.2]], leapers: [0, 2], tasks: ['karsiya', 'fok', 'yavru', 'boylar'],
    species: [
      { name: 'Somon', eats: [3, 0, 4, 6], stars: 2, col: [[.24, .27, .30], [.72, .70, .68], [.62, .26, .20]], cov: [.4, 2], kind: 2, shape: [.95, 1.2, .95], L: 1.9, at: [2.6, -.8, 3.2], n: 3, z: .35 },
      { name: 'Morina', eats: [4, 0, 8], stars: 2, col: [[.20, .17, .07], [.62, .56, .36], [.40, .34, .16]], cov: [.4, 2], kind: 3, shape: [1.02, 1.1, 1.05], L: 2.1, at: [-5, -6.5, 3.4], n: 2, z: .5 },
      { name: 'Alabalık', eats: [3, 0, 6, 11], stars: 2, col: [[.36, .20, .09], [.74, .50, .28], [.80, .28, .08]], cov: [.4, 2], kind: 2, shape: [.92, 1.25, .9], L: 1.5, at: [5, 1.2, 2.8], n: 2, z: .3 },
      { name: 'Ringa', eats: [1, 4, 9], stars: 1, col: [[.05, .15, .27], [.62, .74, .80], [.22, .34, .42]], cov: [.4, 2], kind: 6, shape: [.78, 1.15, .8], L: 1.15, at: [-1.5, -1.5, 3.8], n: 4, z: .25 }],
    things: [] },
  5: { ad: 'Tropik göl', who: 'papagan', greet: 'Tropik göle hoş geldin!', cam: [0, 1.8],
    pond: (x, y) => Math.max(y - 5.6 - .9 * Math.sin(x * .5 + 2.2) + .25 * Math.sin(x * 1.4), 2.4 - Math.hypot(x - 2.6, y + 5.2), edge(x, y)),
    spots: [[-5.6, 9.4], [-.6, 9.2], [4.8, 9]], leapers: [0, 2], tasks: ['renkbul', 'nilufer', 'cicek'],
    species: [
      { name: 'Mavi balık', eats: [2, 1, 9], stars: 1, col: [[.008, .09, .62], [.02, .26, .90], [.03, .20, .85]], cov: [.4, 2], kind: 6, shape: [1.45, 2.6, 1.5], L: 1.35, at: [-1.4, 1.4, 3.2], n: 2, z: .3 },
      { name: 'Kırmızı balık', eats: [2, 0, 11], stars: 1, col: [[.70, .012, .008], [.90, .06, .012], [.88, .05, .02]], cov: [.4, 2], kind: 6, shape: [1.3, 1.9, 1.3], L: 1.5, at: [2, .2, 3], n: 2, z: .3 },
      { name: 'Sarı balık', eats: [1, 5, 10], stars: 2, col: [[.90, .52, .01], [1, .76, .04], [1, .62, .02]], cov: [.4, 2], kind: 6, shape: [1.75, 1.6, 1.7], L: 1.3, at: [-5, 2, 3], n: 2, z: .3 },
      { name: 'Yeşil balık', eats: [5, 1, 4], stars: 2, col: [[.02, .30, .04], [.10, .58, .10], [.06, .46, .08]], cov: [.4, 2], kind: 6, shape: [1.2, 1.4, 1.2], L: 1.6, at: [5.5, 1.6, 3], n: 2, z: .35 },
      { name: 'Mor balık', eats: [9, 2, 8], stars: 3, col: [[.20, .02, .42], [.44, .10, .74], [.50, .10, .72]], cov: [.4, 2], kind: 6, shape: [1.5, 3.1, 1.6], L: 1.45, at: [-3.5, -5.5, 3.2], n: 2, z: .35 }],
    things: [] },
};
export const lake = LAKES[GOL] || null;
