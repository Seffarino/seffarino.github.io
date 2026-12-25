'use strict';
/* Les cinq créations 3D, modélisées en facettes et rendues en pixels.
   Au repos elles sont en argile ; choisies, une ligne de balayage les met en couleur. */
class Forme {
  constructor() { this.f = []; this.pile = []; }
  pt(p) { for (let i = this.pile.length - 1; i >= 0; i--) { const [dx, dy, dz, c, s, k] = this.pile[i], x = p[0] * k, y = p[1] * k, z = p[2] * k; p = [x * c + z * s + dx, y + dy, -x * s + z * c + dz]; } return p; }
  face(pts, c, em = 0) { this.f.push({ p: pts.map(p => this.pt(p)), c, em }); return this; }
  /* dessine dans un repère déplacé et tourné */
  dans(x, y, z, rot, fn, k = 1) { this.pile.push([x, y, z, Math.cos(rot), Math.sin(rot), k]); fn(this); this.pile.pop(); return this; }
  prisme(x, y, z, r0, r1, h, n, c, { a = 0, haut = 1, em = 0, plat = 1, teinte } = {}) {
    const P = (r, Y) => Array.from({ length: n }, (_, i) => { const q = a + i / n * Math.PI * 2; return [x + Math.cos(q) * r, Y, z + Math.sin(q) * r * plat]; }), b = P(r0, y), t = P(r1, y + h);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.face(r1 > .01 ? [b[i], b[j], t[j], t[i]] : [b[i], b[j], [x, y + h, z]], teinte ? teinte(i) : c, em); }
    if (haut && r1 > .01) this.face(t, c, em); return this;
  }
  boite(x, y, z, w, h, d, c, em = 0) {
    const a = x - w / 2, b = x + w / 2, e = z - d / 2, f = z + d / 2, t = y + h;
    this.face([[a, y, f], [b, y, f], [b, t, f], [a, t, f]], c, em); this.face([[b, y, e], [a, y, e], [a, t, e], [b, t, e]], c, em);
    this.face([[a, y, e], [a, y, f], [a, t, f], [a, t, e]], c, em); this.face([[b, y, f], [b, y, e], [b, t, e], [b, t, f]], c, em); this.face([[a, t, f], [b, t, f], [b, t, e], [a, t, e]], c, em); return this;
  }
  /* toit à deux pentes, faîtage selon x ou z */
  toit(x, y, z, w, h, d, c, mur, sens = 'z') {
    const A = sens === 'z' ? (u, v, s) => [x + u * w / 2, y + v * h, z + s * d / 2] : (u, v, s) => [x + s * w / 2, y + v * h, z + u * d / 2];
    this.face([A(-1, 0, 1), A(0, 1, 1), A(0, 1, -1), A(-1, 0, -1)], c); this.face([A(1, 0, 1), A(0, 1, 1), A(0, 1, -1), A(1, 0, -1)], c);
    this.face([A(-1, 0, 1), A(1, 0, 1), A(0, 1, 1)], mur); this.face([A(-1, 0, -1), A(1, 0, -1), A(0, 1, -1)], mur); return this;
  }
  /* panneau plat tourné vers l'avant (+z) */
  pan(x, y, z, w, h, c, em = 0) { return this.face([[x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]], c, em); }
  /* tige entre deux points */
  os(a, b, r0, r1, c, n = 5, em = 0) {
    const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d) || 1, u = d.map(v => v / L), h = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
    let e = [u[1] * h[2] - u[2] * h[1], u[2] * h[0] - u[0] * h[2], u[0] * h[1] - u[1] * h[0]]; const l = Math.hypot(...e); e = e.map(v => v / l);
    const g = [u[1] * e[2] - u[2] * e[1], u[2] * e[0] - u[0] * e[2], u[0] * e[1] - u[1] * e[0]];
    const P = (o, r) => Array.from({ length: n }, (_, i) => { const q = i / n * Math.PI * 2; return o.map((v, k) => v + (e[k] * Math.cos(q) + g[k] * Math.sin(q)) * r); }), A = P(a, r0), B = P(b, r1);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.face([A[i], A[j], B[j], B[i]], c, em); } this.face(A, c, em); this.face(B, c, em); return this;
  }
  boule(x, y, z, r, c, { n = 8, m = 5, ky = 1, em = 0, teinte } = {}) {
    const P = (i, j) => { const a = i / n * 6.2832, b = (j / m - .5) * Math.PI; return [x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(b) * r * ky, z + Math.sin(a) * Math.cos(b) * r]; };
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) this.face([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], teinte ? teinte(i, j) : c, em); return this;
  }
  tour(profil, n, c, teinte) { for (let i = 0; i + 1 < profil.length; i++) { const [r0, y0] = profil[i], [r1, y1] = profil[i + 1]; this.prisme(0, y0, 0, r0, r1, y1 - y0, n, c, { haut: i + 2 === profil.length, teinte: teinte && (k => teinte(k, i)) }); } return this; }
}

/* ---------- Modèles (socle à y = 0, rayon 30 au plus) ---------- */
const MODELES = [
  /* Orvane, Les Conques : maisons suspendues, linge, ascenseur doré, quai */
  t => {
    const f = new Forme(), S = '#5f7f92', s2 = '#4d6a7e', B = '#8a5a3a', b2 = '#6e4630', R = '#cc4a3c', K = '#f0e0c4', V = '#ffcf7a';
    f.prisme(0, 0, 0, 30, 30, 3, 14, '#7d8590'); f.prisme(0, 3, 0, 29, 29, .4, 14, '#2f7484'); f.boite(-3, 3, -5, 40, 2, 30, '#8f96a0');
    f.boite(-1, 5, -11, 34, 52, 14, S); f.boite(-1, 57, -11, 37, 2, 17, s2);
    for (const x of [-18, 16]) { f.boite(x, 5, -9, 6, 58, 12, s2); f.prisme(x, 63, -9, 5, 0, 10, 4, '#3d5568', { a: .785 }); }
    for (const x of [-9, 8]) { f.pan(x, 5, -3.7, 11, 11, '#22303c'); f.face([[x - 5.5, 16, -3.7], [x + 5.5, 16, -3.7], [x, 22, -3.7]], '#22303c'); f.pan(x, 6, -3.5, 6, 7, V, .9); }
    /* jardins de l'évêché */
    f.boite(-1, 59, -11, 30, 1.4, 12, '#5b9b54'); for (const [x, z] of [[-11, -9], [-3, -13], [5, -8], [11, -13]]) { f.prisme(x, 60, z, .8, .8, 4, 4, b2); f.boule(x, 66, z, 3.4, '#4f9a58', { n: 6, m: 4 }); f.boite(x + 2, 66, z + 2, 1.6, 1.6, 1.6, '#ffd84a', .5); }
    /* maisons en encorbellement */
    for (const [x, y, w, h, d] of [[-10, 25, 13, 11, 10], [9, 24, 12, 10, 8], [-9, 41, 12, 10, 8], [10, 39, 13, 11, 11]]) {
      f.boite(x, y, -4 + d / 2, w, h, d, B); f.boite(x, y - 1.4, -4 + d / 2, w + 2, 1.6, d + 2, b2); f.toit(x, y + h, -4 + d / 2, w + 3, 5, d + 2, '#5a3540', B, 'x');
      f.pan(x - 2.6, y + 4, -3.8 + d, 3, 4, V, 1); f.pan(x + 2.8, y + 4, -3.8 + d, 3, 4, V, 1); f.os([x - w / 2, y - 7, -4], [x - w / 2 + 1, y - 1, d - 5], .8, .8, b2, 4); f.os([x + w / 2, y - 7, -4], [x + w / 2 - 1, y - 1, d - 5], .8, .8, b2, 4);
    }
    /* linge aux fenêtres */
    for (const [x, y, z, n] of [[-15, 24, 7.5, 5], [4, 22.5, 5.4, 5], [-14, 40, 5.4, 4], [4.5, 37.5, 8.6, 5]]) for (let i = 0; i < n; i++) f.pan(x + i * 2.7, y - 3.4 - (i & 1), z + Math.sin(t * 2 + i) * .5, 1.9, 3.6 + (i & 1), [R, K, '#7fae9f', K, R][i]);
    /* escalier et étals */
    for (let i = 0; i < 8; i++) f.boite(19 - i * .4, 5 + i * 2.6, 6 - i * 1.6, 7, 1.2, 2.6, B);
    for (const [x, c] of [[-13, R], [-2, K]]) { f.boite(x, 5, 6, 8, 3.4, 4, B); f.face([[x - 5, 12, 3], [x + 5, 12, 3], [x + 5, 9.6, 10], [x - 5, 9.6, 10]], c); f.pan(x, 8.5, 8.1, 5, 1, V, .8); }
    /* ponton et tonneaux */
    f.boite(8, 3.6, 19, 26, 1.6, 7, '#b98a5c'); for (const x of [-3, 6, 15, 20]) f.boite(x, 1, 22, 1.4, 6, 1.4, b2); f.prisme(-8, 5, 13, 2, 2, 4, 6, b2);
    /* cabestan et ascenseur doré */
    const y = 13 + 22 * (.5 - .5 * Math.cos(t * .7)); f.prisme(6, 5, 12, 2.4, 2, 5, 6, b2); f.dans(6, 9, 12, t * 1.4, q => { q.boite(0, 0, 0, 12, .9, .9, B); q.boite(0, 0, 0, .9, .9, 12, B); });
    f.os([1, y + 9, 12], [1, 66, 6], .35, .35, '#d9b87a', 4); f.os([1, 66, 6], [1, 64, -6], .8, .8, b2, 4); f.prisme(1, y, 12, 3.6, 3.6, 1, 6, '#e0a834', { em: .25 }); f.prisme(1, y + 1, 12, 2.9, 2.9, 5, 6, '#b8433a', { em: .15 }); f.prisme(1, y + 6, 12, 3.8, .6, 4, 6, '#ffcf55', { em: .35 });
    return f.f;
  },
  /* Cité gothique : île en terrasses, remparts, cathédrale */
  () => {
    const f = new Forme(), P = '#b39a80', p2 = '#947c68', T = '#c2513c', A = '#4a6186', M = '#ecd9b8', V = '#ffd27a';
    f.prisme(0, 0, 0, 30, 30, 2, 16, '#3f8296'); f.prisme(0, 2, 0, 29.5, 29.5, .3, 16, '#58a3b0');
    f.prisme(0, 2, 0, 26, 24.5, 8, 14, p2); f.prisme(0, 10, 0, 25.4, 25.4, 2, 14, P); f.prisme(0, 11.8, 0, 23.6, 23.6, .3, 14, '#7f9a5c');
    f.prisme(0, 12, 0, 17.5, 16.5, 9, 12, p2); f.prisme(0, 21, 0, 17.4, 17.4, 2, 12, P); f.prisme(0, 22.8, 0, 15.8, 15.8, .3, 12, '#c9b48e');
    for (let i = 0; i < 7; i++) f.dans(0, 0, 0, i / 7 * 6.283 + .2, q => { q.prisme(24.6, 3, 0, 3, 2.7, 13, 7, P); q.prisme(24.6, 16, 0, 3.7, 0, 7, 7, A); q.boite(27.2, 10, 0, .5, 2.6, 1.4, V, 1); });
    for (let i = 0; i < 11; i++) f.dans(0, 0, 0, i / 11 * 6.283 + .05, q => q.dans(20.4, 12, 0, 1.571, m => { const h = 5 + (i * 7 % 3) * 1.4; m.boite(0, 0, 0, 5, h, 4.6, i % 3 ? M : '#d9b088'); m.toit(0, h, 0, 6, 4, 5.4, i % 4 ? T : A, M); m.pan(0, 2.4, 2.5, 1.5, 2, V, 1); }));
    for (let i = 0; i < 6; i++) f.dans(0, 0, 0, i / 6 * 6.283 + .5, q => q.dans(13, 23, 0, 1.571, m => { m.boite(0, 0, 0, 5, 6, 4, M); m.toit(0, 6, 0, 6, 4, 5, i & 1 ? T : A, M); m.pan(0, 3, 2.2, 1.6, 2, V, 1); }));
    f.dans(0, 23, 0, .5, q => {
      q.boite(0, 0, -2, 8, 15, 20, M); q.toit(0, 15, -2, 9, 7, 20, A, M); q.boite(0, 0, -3, 17, 11, 6, M); q.toit(0, 11, -3, 17, 5, 7, A, M, 'x');
      for (const s of [-1, 1]) { q.boite(s * 5, 0, 9, 5.6, 26, 5.6, '#f4e6cc'); q.boite(s * 5, 26, 9, 6.6, 1.4, 6.6, P); for (const a of [-1, 1]) q.prisme(s * 5 + a * 2.4, 27, 11.4, .9, 0, 4, 4, M); q.pan(s * 5, 14, 12, 1.8, 7, '#5a4a6a'); for (let i = 0; i < 4; i++) q.os([s * 9.5, 0, -9 + i * 4], [s * 4, 12, -9 + i * 4], .8, .6, P, 4); for (let i = 0; i < 4; i++) q.boite(s * 4.1, 5, -9.5 + i * 4, .5, 6, 1.5, '#6fa8ff', .8); }
      q.boite(0, 0, 9, 5, 17, 5, '#f4e6cc'); q.prisme(0, 0, 0, 0, 0, 0, 3, M); q.pan(0, 1, 11.8, 2.6, 5, '#4a3340'); q.dans(0, 12, 11.8, 0, r => r.face(Array.from({ length: 8 }, (_, i) => [Math.cos(i * .785) * 2.2, Math.sin(i * .785) * 2.2, 0]), '#ff7a8a', 1)); q.prisme(0, 20, -3, 1.7, 0, 17, 6, A);
    });
    f.boite(27, 2.4, 9, 5, 1.6, 2, '#8a5a3a'); f.os([27, 3, 9], [27, 9, 9], .3, .3, '#54343a', 4); return f.f;
  },
  /* Le Lanternier : veilleur encapuchonné, bronze et vert-de-gris */
  t => {
    const f = new Forme(), B = '#8a4426', b2 = '#6a301e', V = '#57b89a', G = '#ffd27a', pat = (i, j) => (i * 7 + j * 5) % 11 === 0 ? V : (i + j) % 5 ? B : b2;
    f.prisme(0, 0, 0, 25, 25, 4, 16, '#3c3a46'); f.prisme(0, 4, 0, 21, 21, 4, 16, '#2a2833'); f.prisme(0, 8, 0, 23.5, 23.5, 2.6, 16, '#4b4957'); for (let i = 0; i < 6; i++) f.dans(0, 0, 0, i * 1.05 + .4, q => q.os([21, 4.6, 0], [20.9, 7.6, 3], .3, .3, '#cfc8d6', 3));
    f.dans(-2, 10.6, 0, 0, q => {
      q.tour([[15, 0], [14.6, 2], [12, 13], [9.4, 23], [9.8, 25], [10.6, 31], [8.8, 37], [4, 41]], 12, B, pat); q.prisme(0, 22.4, 0, 10.2, 10.2, 1.8, 12, '#b9854a');
      for (const s of [-1, 1]) q.boule(s * 5, 1.2, 13, 3, B, { n: 6, m: 4, ky: .6, teinte: (i, j) => j > 2 ? V : B });
      q.boule(0, 45, -.6, 8, B, { n: 10, m: 6, teinte: pat }); q.prisme(-1, 51, -2.6, 3.4, 0, 7, 7, B); q.boule(0, 44.4, 3.2, 5.6, '#2c1712', { n: 8, m: 5 }); q.boule(0, 45, 5.6, 3.6, B, { n: 8, m: 4 }); q.os([0, 45, 8], [0, 43.6, 11.6], 1.3, .9, '#e8a860', 5); q.os([0, 42.6, 8], [0, 32, 11], 3.2, .5, '#a5603a', 6); for (const s of [-1, 1]) q.boite(s * 1.9, 46, 9, 1, .9, .8, G, .9);
      q.boule(-9.4, 33, 1, 4.4, B, { n: 7, m: 4 }); q.boule(9.4, 33, 1, 4.4, B, { n: 7, m: 4 }); q.os([-9.6, 33, 1], [-9, 25, 6], 3.8, 3, B, 6); q.os([-9, 25, 6], [-1, 26.6, 11], 3, 2.2, B, 6); q.boule(0, 26.8, 11.4, 2, V, { n: 6, m: 4 });
      q.os([9.6, 33, 1], [13, 27, 6], 3.8, 3, B, 6); q.os([13, 27, 6], [18.6, 30, 8], 3, 2.2, B, 6); q.boule(19.4, 30.4, 8, 2.3, V, { n: 6, m: 4 });
    });
    f.os([17.4, 10.6, 8], [17.4, 66, 8], 1, .9, '#7a3a22', 5); let a = [17.4, 66, 8]; for (let i = 1; i <= 6; i++) { const q = i / 6 * 3.3, b = [21 - Math.cos(q) * 3.6, 66 + Math.sin(q) * 4.4, 8]; f.os(a, b, .9, .9, '#7a3a22', 4); a = b; }
    const o = Math.sin(t * 1.3) * 1.2, x = 24.4 + o; f.os(a, [x, 59, 8], .3, .3, '#b9854a', 3); f.prisme(x, 57, 8, 3.2, .8, 2.6, 4, '#7a3a22', { a: .785 }); f.prisme(x, 50, 8, 2.5, 2.5, 7, 4, G, { a: .785, em: 1 }); f.prisme(x, 48.8, 8, 3.2, 3.2, 1.2, 4, '#7a3a22', { a: .785 }); return f.f;
  },
  /* Sainte-Échelle : trois strates, comme un théâtre de papier */
  t => {
    const f = new Forme(), W = '#f3ead8', w2 = '#d6c8b4', A = '#3f5c9c', C = '#c79a6a', c2 = '#5a3a2c', N = '#57473f', n2 = '#3e322e', G = '#ffd27a';
    f.boite(0, 0, 0, 56, 3, 20, '#2c2522'); for (const y of [23, 44]) { f.boite(0, y, 0, 56, 2.4, 20, y > 30 ? w2 : '#55504e'); }
    for (const x of [-25, -9, 9, 25]) { f.boite(x, 3, -5, 2.6, 20, 2.6, '#4a4644'); f.boite(x, 25.4, -5, 2.6, 19, 2.6, '#4a4644'); }
    /* bas-fonds */
    [[-18, 13, 9], [-6, 10, 10], [5, 15, 8], [16, 12, 11]].forEach(([x, h, w], i) => { f.boite(x, 3, 1, w, h, 7, i & 1 ? n2 : N); f.boite(x + 1, 3 + h, 1, w + 2, 1, 8, c2); f.pan(x - 2, 6, 4.7, 1.8, 2, G, 1); if (i & 1) f.pan(x + 2, 9.5, 4.7, 1.8, 2, '#ff9d4d', 1); });
    /* le Bourg */
    [[-20, 8], [-12, 10], [2, 9], [10, 11], [18, 8]].forEach(([x, h], i) => { f.boite(x, 25.4, 2, 7, h, 7, C); f.toit(x, 25.4 + h, 2, 8, 6, 7.6, '#4a3340', C); for (const s of [-2.6, 0, 2.6]) f.pan(x + s, 28.6, 5.7, .8, h - 3.4, c2); f.pan(x, 25.4, 5.7, 7, 3, '#8b8079'); f.pan(x - 1.3, 31, 5.8, 1.6, 2.4, i & 1 ? G : '#5c7ba8', i & 1); f.pan(x + 1.4, 31, 5.8, 1.6, 2.4, G, 1); if (i % 2) f.pan(x, 27.6, 6.4, 6, 1.6, '#e0823c', .5); });
    /* les Hauteurs */
    for (const [x, w, h] of [[-21, 7, 15], [-11, 8, 12], [11, 8, 12], [21, 7, 14]]) { f.boite(x, 46.4, 0, w, h, 8, W); f.prisme(x, 46.4 + h, 0, w * .76, w * .3, 5, 4, A, { a: .785 }); for (const s of [-1, 1]) f.prisme(x + s * w / 2, 44.4 + h, 4, .9, 0, 6, 4, w2); f.pan(x, 52, 4.2, 2, 5, '#6f86e0', .7); f.pan(x, 46.4, 4.2, 2.4, 4, '#7a2f38'); }
    f.boite(0, 46.4, 1, 13, 17, 10, W); f.toit(0, 63.4, 1, 14, 7, 10, A, W); for (const s of [-1, 1]) { f.boite(s * 7.4, 46.4, 2, 4, 21, 5, W); f.prisme(s * 7.4, 67.4, 2, 2.8, 0, 11, 4, w2, { a: .785 }); f.pan(s * 7.4, 57, 4.7, 1.4, 5, '#ff8f7a', .8); }
    f.dans(0, 58, 6.3, 0, q => { q.face(Array.from({ length: 10 }, (_, i) => [Math.cos(i * .628) * 3.7, Math.sin(i * .628) * 3.7, 0]), '#e0604a', .9); q.face(Array.from({ length: 8 }, (_, i) => [Math.cos(i * .785) * 1.8, Math.sin(i * .785) * 1.8, .2]), '#8fc0ff', 1); }); f.pan(0, 46.4, 6.3, 4, 6, '#7a2f38');
    /* ascenseurs */
    const y = 5 + 36 * (.5 - .5 * Math.cos(t * .8)), z = 5 + 36 * (.5 + .5 * Math.cos(t * .8)); for (const [x, Y] of [[-27, y], [27, z]]) { f.os([x, 3, 8], [x, 47, 8], .3, .3, '#8b8079', 3); f.boite(x, Y, 8, 3.4, 4, 3.4, '#e0a834', .5); }
    return f.f;
  },
  /* Vespera : le duel du chevalier et du mage */
  t => {
    const f = new Forme(), q = t % 3.4 / 3.4, coup = (a, b) => { const k = clamp((q - a) / (b - a)); return k < .55 ? ease(k / .55) : 1 - ease((k - .55) / .45); };
    f.prisme(0, 0, 0, 29, 29, 3, 20, '#a9b8c4'); f.prisme(0, 3, 0, 27, 27, .5, 20, '#dfe7ea'); f.prisme(0, 3.5, 0, 18, 18, .2, 20, '#c3d0d8'); f.prisme(0, 3.7, 0, 16.6, 16.6, .2, 20, '#e6edf0');
    const A = coup(.08, .42), B = coup(.55, .9), corps = (sens, att, def, acc, arme) => f.dans(-sens * 13, 4, 0, sens > 0 ? 0 : Math.PI, m => {
      const b = '#efeef0', x = att * 6 - def * 2, bob = Math.sin(t * 2.4 + sens) * .4, H = [x, 21 - att * 2 + bob, 0], E = [x + 1 + att * 3 - def, 36 - att * 2 + bob, 0], T = [E[0] + 1, 43 - att * 2 + bob, 0];
      const jambe = (px, pz) => { const g = [(H[0] + px) / 2 + 3, 11 - att, pz * 1.2]; m.os([H[0], H[1], pz], g, 2.6, 2, b, 6); m.os(g, [px, 1.6, pz * 1.4], 2, 1.4, b, 6); m.boite(px + 1.6, 0, pz * 1.4, 6, 2, 2.8, '#2b3444'); };
      jambe(8 + att * 5, 2.6); jambe(-7, -2.6); m.os(H, E, 3.6, 5, b, 7); m.os([H[0], H[1] - .5, 0], [H[0], H[1] + 1.6, 0], 4, 4, acc, 7); m.boule(E[0], E[1] + 1, 5.2, 3.2, acc, { n: 7, m: 4 }); m.boule(E[0], E[1] + 1, -5.2, 3.2, acc, { n: 7, m: 4 });
      m.boule(...T, 3.9, b, { n: 8, m: 5, ky: 1.15 }); m.boite(T[0] + 2.4, T[1] + .4, 0, 3, 1.3, 6.4, '#1c2431'); if (sens > 0) m.boite(T[0] - .4, T[1] + 4, 0, 7, 1.8, 1.4, acc); else m.prisme(T[0], T[1] + 1.8, 0, 4.4, 4.4, 1, 8, acc);
      const a = lerp(lerp(1.25, 2.3, Math.min(1, att * 2)), -.15, clamp(att * 2 - 1)) + def * .5, M = [E[0] + 8 + att * 5, E[1] - 5 + def * 6 + (att < .5 ? att * 10 : (1 - att) * 10), 0], u = [Math.cos(a), Math.sin(a), 0], p = (k, z = 0) => [M[0] + u[0] * k, M[1] + u[1] * k, z];
      for (const s of [-1, 1]) { const c = [(E[0] + M[0]) / 2 - 1, (E[1] + M[1]) / 2 - 3, s * 5]; m.os([E[0], E[1], s * 5], c, 2, 1.7, b, 5); m.os(c, p(s, s * .8), 1.7, 1.4, b, 5); }
      if (arme) { m.os(p(-4), p(1), .8, .8, '#2b3444', 5); m.os(p(1, -3.4), p(1, 3.4), .8, .8, acc, 4); m.os(p(1), p(25), 1.1, .4, '#c9d8e6', 4, att > .4 ? .8 : .1); }
      else { m.os(p(-13), p(17), .8, .8, '#20242e', 5); m.boule(...p(20), 3.4, '#ff6a3c', { n: 7, m: 5, em: .7 + .3 * att }); }
    });
    corps(1, A, B, '#1f93a5', 1); corps(-1, B, A, '#e0492e', 0);
    const k = Math.max(A > .93 ? 1 : 0, B > .93 ? 1 : 0); if (k) for (let i = 0; i < 7; i++) { const a = i * .9 + t * 9; f.os([Math.cos(a) * 2, 34 + Math.sin(a) * 2, 2], [Math.cos(a) * 8, 34 + Math.sin(a) * 8, 2], .7, .1, '#fff2b0', 3, 1); }
    return f.f;
  }
];

/* ---------- Rendu ---------- */
const Maquettes = (() => {
  const W = 72, H = 104, BASE = 90, n = W * H, prof = new Float32Array(n), ARG = ['#3f3847', '#625867', '#857984', '#a99c9e', '#cabdb4'], SOMBRE = '#1c1430', CLAIR = '#fff0cf', cache = {};
  const pac = c => { const [r, g, b] = rgb(c); return (255 << 24 | b << 16 | g << 8 | r) >>> 0; }, NOIR = pac('#000000'), SCAN = pac('#8df5d2'), BORD = pac('#17131f'), lueurs = {};
  const rampe = c => cache[c] || (cache[c] = [mix(c, SOMBRE, .66), mix(c, SOMBRE, .4), mix(c, SOMBRE, .14), mix(c, CLAIR, .1), mix(c, CLAIR, .3)].map(pac)), argile = ARG.map(pac);
  const lueur = (c, e) => { const [r, g, b] = lueurs[c] || (lueurs[c] = rgb(c)); return (255 << 24 | b * e << 16 | g * e << 8 | r * e) >>> 0; };
  const SF = Math.sin(.34), CF = Math.cos(.34), LX = -.48, LY = .7, LZ = .53;
  const etats = MODELES.map(() => { const p = new Pix(W, H); return { p, a: p.A.createImageData(W, H), e: p.E.createImageData(W, H), k: 0, t: 0, tour: 0, elan: 0, vu: 0 }; });

  function trace(o, faces, ang, seuil) {
    const A = new Uint32Array(o.a.data.buffer), E = new Uint32Array(o.e.data.buffer); A.fill(0); E.fill(0); prof.fill(-1e9);
    const c = Math.cos(ang), s = Math.sin(ang);
    for (const f of faces) {
      const P = f.p.map(([x, y, z]) => { const X = x * c + z * s, Z = -x * s + z * c; return [W / 2 + X, BASE - y * CF + Z * SF, Z * CF + y * SF, y, X, Z]; }), [p, q, r] = P;
      const ux = q[4] - p[4], uy = q[3] - p[3], uz = q[5] - p[5], vx = r[4] - p[4], vy = r[3] - p[3], vz = r[5] - p[5];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz); if (l < 1e-6) continue; const sg = (ny * SF + nz * CF) < 0 ? -1 / l : 1 / l; nx *= sg; ny *= sg; nz *= sg;
      const v = clamp(.3 + .74 * Math.max(0, nx * LX + ny * LY + nz * LZ) + .1 * ny, 0, .999), i = Math.floor(v * 5), R = rampe(f.c), col = f.em > .5 ? R[3] : R[i], arg = argile[i];
      const lum = f.em ? lueur(f.c, f.em) : 0;
      for (let k = 1; k + 1 < P.length; k++) {
        const a = P[0], b = P[k], d = P[k + 1], den = (b[1] - d[1]) * (a[0] - d[0]) + (d[0] - b[0]) * (a[1] - d[1]); if (Math.abs(den) < 1e-6) continue;
        const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], d[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], d[0]))), y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], d[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], d[1])));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const X = x + .5 - d[0], Y = y + .5 - d[1], w0 = ((b[1] - d[1]) * X + (d[0] - b[0]) * Y) / den, w1 = ((d[1] - a[1]) * X + (a[0] - d[0]) * Y) / den, w2 = 1 - w0 - w1; if (w0 < -.001 || w1 < -.001 || w2 < -.001) continue;
          const z = w0 * a[2] + w1 * b[2] + w2 * d[2], j = y * W + x; if (z <= prof[j]) continue; prof[j] = z;
          const h = w0 * a[3] + w1 * b[3] + w2 * d[3], e = seuil - h;
          if (e > 0) { const g = e < 1.3 && seuil < 84; A[j] = g ? SCAN : col; E[j] = g ? SCAN : lum || NOIR; } else { A[j] = arg; E[j] = NOIR; }
        }
      }
    }
    /* contour sombre, d'un pixel */
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const j = y * W + x; if (prof[j] < -1e8 && (prof[j - 1] > -1e8 || prof[j + 1] > -1e8 || prof[j - W] > -1e8 || prof[j + W] > -1e8)) { A[j] = BORD; E[j] = NOIR; } }
    o.p.A.putImageData(o.a, 0, 0); o.p.E.putImageData(o.e, 0, 0);
  }
  return {
    W, H, BASE, etats,
    /* le visiteur la fait tourner à la main, elle garde son élan */
    tourne(i, d) { const o = etats[i]; o.tour += d; o.elan = clamp(d * 26, -9, 9); },
    /* x, y : centre du plateau. actif : maquette choisie */
    dessine(g, i, x, y, t, dt, actif, image) {
      const o = etats[i]; if (o.elan) { o.tour += o.elan * dt; o.elan *= Math.exp(-dt * 1.9); if (Math.abs(o.elan) < .05) o.elan = 0; }
      o.k = clamp(o.k + (actif ? dt / 1.3 : -dt / .7)); o.t += dt * (actif ? 1 : .35);
      /* animée « par deux » quand elle est choisie, bien plus lentement au repos */
      if (!o.vu || (image + i * 2) % (actif || o.k > 0 ? 2 : 10) === 0) { o.vu = 1; trace(o, MODELES[i](o.t), (i === 0 ? Math.sin(o.t * .45) * .85 : i === 3 ? Math.sin(o.t * .6) * .62 : i === 4 ? Math.sin(o.t * .35) * .55 : o.t * .5 + i) + o.tour, ease(o.k) * 86 - .01); }
      g.b(o.p, x - W / 2, y - BASE);
    }
  };
})();
