// A small finger slides while it presses, and then the browser sends no click. So a button of a game answers as soon as it is touched;
// the click only counts when it comes from a keyboard or a script.
export const press = (b, f) => { b.onpointerdown = e => { if (e.button) return; f(e); }; b.onclick = e => { if (!e?.detail) f(e); }; };
