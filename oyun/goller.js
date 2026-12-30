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
};
export const lake = LAKES[GOL] || null;
