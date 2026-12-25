'use strict';
/* Clins d'œil dessinés à la main : le murloc, Cthulhu, la lame ondulée, l'astrolabe de Tolède le compteur de divergence et le livre de Jugurtha */

/* ---------- Le murloc ---------- */
const Murloc = (() => {
  const buf = new Pix(64, 66), B = ['#17505e', '#2a8286', '#57c4a4', '#b4f0cc'], N = ['#a8372a', '#f0743c', '#ffc06a'], V = '#dbe7ae';
  /* bouche : 0 fermée, 1 grande ouverte. bras : agitation */
  function pose(p, t, bouche, bras) {
    const k = Math.sin(t * 19) * bras, h = Math.round(1 + bouche * 6);
    /* jambes et pieds palmés */
    for (const s of [-1, 1]) { p.ligne(s * 4, 15, s * 7, 22 + s * k * .8, B[1], 4); p.r(s * 7 - 4 + s, 23 + s * k * .8, 8, 2, B[2]); for (let i = 0; i < 3; i++) p.r(s * 7 - 3 + s + i * 3, 25 + s * k * .8, 1, 1, B[3]); }
    /* bras levés, mains palmées */
    for (const s of [-1, 1]) { const x = s * 19, y = -5 + s * k * 2.4; p.ligne(s * 8, 6, s * 15, 5, B[1], 4); p.ligne(s * 15, 5, x, y, B[1], 3); p.disc(x, y - 2, 3, B[2]); for (const i of [-3, 0, 3]) { p.ligne(x + i * .4, y - 4, x + i, y - 8, B[2], 1); p.r(x + i, y - 9, 1, 1, B[3]); } p.r(x - 2, y - 5, 5, 1, '#3fa492'); }
    /* corps */
    p.oval(0, 9, 9, 9, B[0]); p.oval(1, 9, 8, 8, B[1]); p.oval(0, 10, 6, 7, V); for (const y of [6, 10, 14]) p.r(-4, y, 9, 1, '#b8c987'); p.r(5, 4, 2, 7, B[2]);
    /* crête et nageoires */
    p.poly([[-9, -12], [-7, -22], [-4, -16], [-1, -27], [2, -16], [6, -23], [9, -12]], N[1]); p.poly([[-9, -12], [-7, -20], [-5, -13]], N[0]); for (const [x, y] of [[-6, -20], [0, -25], [6, -21]]) p.ligne(x, y + 3, x * .7, -13, N[2], 1);
    for (const s of [-1, 1]) { p.poly([[s * 11, -8], [s * 20, -13 + k * .6], [s * 17, -5], [s * 20, 0 + k * .5], [s * 11, 0]], N[1]); p.ligne(s * 12, -5, s * 18, -11 + k * .6, N[2]); p.ligne(s * 12, -3, s * 18, -1 + k * .5, N[0]); }
    /* tête de grenouille */
    p.oval(0, -4, 14, 10, B[0]); p.oval(0, -5, 13, 9, B[1]); p.oval(1, -8, 10, 5, B[2]); p.oval(3, -11, 5, 1, B[3]); for (const [x, y] of [[-9, -3], [9, -2], [-11, -6], [6, -6]]) p.r(x, y, 2, 1, B[0]);
    /* gueule */
    p.oval(0, 1, 10, h, '#3f0f1c'); if (h > 2) { p.oval(0, h > 4 ? 4 : 2, 6, Math.max(1, h - 4), '#d9566a'); for (let i = -7; i <= 7; i += 3) { p.poly([[i - 1, 1 - h + Math.abs(i) * .28], [i + 2, 1 - h + Math.abs(i) * .28], [i, 4 - h + Math.abs(i) * .28]], '#fffbe6'); if (Math.abs(i) < 6) p.r(i, h - 1, 1, 2, '#fffbe6'); } } else for (let i = -7; i <= 7; i += 3) p.r(i, 0, 1, 2, '#fffbe6');
    /* gros yeux jaunes */
    for (const s of [-1, 1]) { p.disc(s * 7, -10, 5, B[0]); p.disc(s * 7, -11, 4, '#ffd83a', .55); p.disc(s * 7 + 1, -12, 2, '#fff29a', .7); p.r(s * 7 - (bouche > .5 ? 0 : 1), -13, bouche > .5 ? 1 : 2, 5, '#1c0f16'); p.r(s * 7 + 1, -13, 1, 1, '#ffffff', 1); }
  }
  return { dessine(g, { x, y, t, bouche = 0, bras = 1, dir = 1 }) { buf.vide(); buf.ox = 32; buf.oy = 34; pose(buf, t, bouche, bras); contour(g, buf, x - 32, y - 34, dir < 0, '#0a1f2a'); } };
})();

/* ---------- Ce qui dort derrière ---------- */
/* k : 0 au fond, 1 dressé. oeil : ouverture des yeux */
function cthulhu(g, x, y, t, k, oeil) {
  const C = '#06222d', D = '#0c3a45', E = '#17616a', Y = y + (1 - k) * 120;
  /* ailes */
  for (const s of [-1, 1]) { g.poly([[x + s * 34, Y + 26], [x + s * 74, Y - 40 + Math.sin(t * .8) * 4], [x + s * 88, Y - 10], [x + s * 108, Y - 22 + Math.sin(t * .8) * 4], [x + s * 112, Y + 16], [x + s * 134, Y + 14], [x + s * 116, Y + 70], [x + s * 40, Y + 70]], D, .1); for (const [a, b] of [[74, -40], [108, -22], [134, 14]]) g.ligne(x + s * 38, Y + 40, x + s * a, Y + b + Math.sin(t * .8) * (a < 130 ? 4 : 0), C, 2); }
  g.oval(x, Y + 70, 62, 40, C, .05); g.oval(x, Y + 2, 40, 36, C, .05); g.oval(x, Y - 6, 36, 27, D, .1); g.oval(x + 2, Y - 14, 28, 15, '#12505a', .12); g.oval(x + 6, Y - 21, 16, 5, E, .2);
  for (const [a, b] of [[-20, -20], [-12, -26], [14, -24], [22, -14]]) g.disc(x + a, Y + b, 2, C, .05);
  /* arcades, yeux */
  for (const s of [-1, 1]) {
    if (oeil > .05) { const h = Math.max(1, Math.round(5 * oeil)); g.oval(x + s * 16, Y - 1, 9, h, '#ff9d2e', 1); g.oval(x + s * 16, Y - 1, 6, Math.max(1, h - 1), '#ffe066', 1); g.r(x + s * 16 - 1, Y - 1 - h, 2, h * 2 + 1, '#3a0f08'); g.add(x + s * 16 - 15, Y - 9, 30, 17, '#ff8a2a', .16 * oeil); }
    g.ligne(x + s * 5, Y - 1, x + s * 28, Y - 12, C, 5);
  }
  /* tentacules */
  for (let i = 0; i < 9; i++) { const u = (i - 4) * 7.4; let a = x + u, b = Y + 14; const L = 13 - Math.abs(i - 4) * .6; for (let j = 0; j < L; j++) { const q = j / L, w = Math.sin(t * 1.6 + i * 1.3 + j * .42) * (2 + q * 5); const X = x + u * (1 + q * .55) + w, Z = Y + 14 + j * 5; g.ligne(a, b, X, Z, i & 1 ? D : '#0a2f3a', Math.max(1, Math.round(7 * (1 - q * .8))), .1); if (j % 2 && q < .8) g.r(X - 1, Z, 2, 1, E, .25); a = X; b = Z; } }
}

/* ---------- La lame ondulée : clin d'œil à Legacy of Kain ---------- */
const Lame = {
  x: -112, y: 178,
  fond: null,
  construit() {
    /* niche gothique dans le soubassement */
    this.fond = couche(30, 70, p => {
      const P = ['#40364a', '#6a5a68', '#8f7c80', '#bda592', '#ecd3ae']; ogive(p, 0, 24, 11, P[0]); p.r(-12, 24, 24, 42, P[0]); ogive(p, 0, 24, 10, P[3]); p.r(-11, 24, 22, 41, P[3]); ogive(p, 0, 25, 8, '#191322'); p.r(-9, 25, 18, 39, '#191322'); p.r(-11, 24, 1, 41, P[4]); p.r(-12, 63, 24, 4, P[2]); p.r(-12, 63, 24, 1, P[4]);
      for (let y = 28; y < 62; y += 7) p.r(-8, y, 16, 1, '#241b30');
    });
  },
  /* a : temps depuis le clic */
  dessine(g, t, a) {
    if (!this.fond) this.construit(); const { x, y } = this, f = a < 6 ? ease(clamp(a * 3)) * clamp((6 - a) * .8) : 0, o = Math.round(Math.sin(t * 1.6) * 1), top = y - 26 + o, S = ['#4c566e', '#93a1ba', '#e9f3ff'];
    g.b(this.fond, x - 15, y - 36);
    if (f) for (let i = 0; i < 24; i++) { const q = (i * .31 + t * 1.5) % 1, X = x + Math.sin(i * 7.7 + t * 3) * (4 + q * 5), Y = top + 34 - q * 46; g.o = f * (1 - q) * .8; const r = 3 * (1 - q) + 1; g.r(X - r / 2, Y, r, r + 2, q < .35 ? '#e4fbff' : q < .65 ? '#66d4ff' : '#2a7de0', 1); } g.o = 1;
    /* lame en flamme : elle serpente */
    for (let i = 0; i < 35; i++) { const w = Math.round(Math.sin(i * .62) * 1.7 * clamp(i / 6)), l = i < 3 ? 1 : i < 6 ? 2 : 3, X = x + w - (l >> 1), Y = top + i; g.r(X, Y, l, 1, f > .5 ? '#9fe8ff' : S[1], f); if (l > 1) { g.r(X, Y, 1, 1, f > .5 ? '#ffffff' : S[2], f || .15); if (l > 2) g.r(X + 2, Y, 1, 1, f > .5 ? '#3fa8ff' : S[0], f); } }
    /* garde en griffes, crâne, fusée */
    const G = top + 35, O = ['#6b5140', '#c9b48f', '#f7ecd0']; g.ligne(x - 7, G - 5, x - 5, G, O[1], 1); g.ligne(x + 7, G - 5, x + 5, G, O[1], 1); g.r(x - 7, G - 6, 1, 2, O[2]); g.r(x + 7, G - 6, 1, 2, O[2]); g.r(x - 6, G, 13, 2, O[1]); g.r(x - 6, G, 13, 1, O[2]);
    g.r(x - 2, G - 2, 5, 5, O[1]); g.r(x - 2, G - 2, 5, 1, O[2]); g.r(x - 1, G, 1, 2, f ? '#7fe4ff' : '#2a1a20', f); g.r(x + 1, G, 1, 2, f ? '#7fe4ff' : '#2a1a20', f); g.r(x - 1, G + 3, 3, 1, O[0]);
    for (let i = 0; i < 8; i++) g.r(x - 1, G + 4 + i, 3, 1, i & 1 ? '#5c2430' : '#8a3a44'); g.r(x - 2, G + 12, 5, 2, O[1]); g.r(x - 2, G + 12, 5, 1, O[2]);
    if (f) g.add(x - 14, top - 8, 28, 56, '#2a8cff', .16 * f);
  }
};

/* ---------- L'astrolabe de Tolède ---------- */
const Astrolabe = {
  x: 54, y: 150,
  dessine(g, x, y, t, a) {
    const L = ['#7a4f24', '#c98f3a', '#ffdf94'], v = a < 7 ? ease(clamp(a / 5)) * 12.566 : 0, A = .6 + Math.sin(t * .5) * .05 + v, f = a < 7 ? ease(clamp(a * 1.6)) * clamp((7 - a) * .9) : 0;
    /* étoile à huit branches : deux carrés qui tournent, comme sur les zelliges */
    if (f > .02) {
      for (const [r, s, c] of [[34, 1, '#ffd27a'], [24, -1, '#7df0cf'], [44, .6, '#ff9d7a']]) for (const q of [0, .785]) { const z = t * .4 * s + q, P = [0, 1, 2, 3].map(i => [x + Math.cos(z + i * 1.571) * r * f, y + Math.sin(z + i * 1.571) * r * f]); g.o = f * .85; P.forEach((p, i) => g.ligne(...p, ...P[(i + 1) % 4], c, 1, 1)); }
      for (let i = 0; i < 16; i++) { const z = i * .3927 - t * .4, r = 50 * f; g.o = f * (.5 + .5 * Math.sin(t * 4 + i)); g.r(x + Math.cos(z) * r, y + Math.sin(z) * r, 2, 2, '#fff6d8', 1); } g.o = 1; g.add(x - 40 * f, y - 40 * f, 80 * f, 80 * f, '#ffb04d', .07 * f);
    }
    g.r(x, y - 19, 1, 5, L[0]); g.anneau(x, y - 14, 2, 1, L[2]); g.poly([[x - 4, y - 9], [x, y - 13], [x + 5, y - 9]], L[1]);
    g.disc(x, y, 10, L[0]); g.disc(x, y, 9, L[1]); g.disc(x - 1, y - 1, 7, '#e2ab50'); g.anneau(x, y, 9, 8, L[2]); for (let i = 0; i < 12; i++) g.r(x + Math.cos(i * .5236) * 8.4, y + Math.sin(i * .5236) * 8.4, 1, 1, L[0]);
    /* l'araignée ajourée, puis l'alidade */
    g.disc(x, y, 6, '#8a5a2a'); g.anneau(x + 1, y - 1, 3, 2, L[2], f * .8); for (let i = 0; i < 5; i++) { const z = A * .6 + i * 1.2566; g.ligne(x + Math.cos(z) * 2, y + Math.sin(z) * 2, x + Math.cos(z) * 5, y + Math.sin(z) * 5, L[2], 1, f * .8); }
    g.ligne(x - Math.cos(A) * 9, y - Math.sin(A) * 9, x + Math.cos(A) * 9, y + Math.sin(A) * 9, '#fff0c0', 1, .2 + f * .8); g.r(x - 1, y - 1, 2, 2, L[0]);
  }
};

/* ---------- Le compteur de divergence : clin d'œil à Steins;Gate ---------- */
const Divergence = {
  x: -195, y: 131, CH: ['6999996', '2622227', '691248f', 'e11611e', '999f111', 'f88e11e', '688e996', 'f112244', '6996996', '6997116'],
  /* a : temps depuis le clic. ok : on a déjà changé de ligne d'univers */
  dessine(g, x, y, t, a, ok) {
    const V = a < 1e6 || ok ? '1.048596' : '0.571024', R = hasard(Math.floor(t * 22)), W = ['#2e1f22', '#6b4433', '#b07a50'];
    g.o = .35; g.r(x - 29, y - 16, 58, 16, '#0a1a20'); g.o = 1; g.boite(x - 30, y, 61, 7, W); g.r(x - 29, y + 3, 59, 1, W[0]); g.r(x - 28, y + 5, 3, 1, '#7df0cf', 1); for (const k of [19, 24]) g.disc(x + k, y + 4, 1, '#ffdf94'); g.cable(x - 30, y + 5, x - 44, y + 7, 4, '#1c2028');
    let X = x - 25; for (let i = 0; i < 8; i++) {
      if (V[i] === '.') { g.r(X, y - 3, 2, 2, '#ffb45c', 1); X += 3; continue; }
      const fige = a > .7 + i * .16, n = a < 1e6 && !fige ? Math.floor(R() * 10) : +V[i], vif = a < 1e6 && fige && a < 1.2 + i * .16, c = this.CH[n];
      g.o = .86; g.r(X - 1, y - 13, 6, 13, '#24120e'); g.r(X, y - 14, 4, 1, '#24120e'); g.o = 1; g.r(X - 1, y - 12, 1, 11, '#8a6a5c', .12); g.r(X + 4, y - 12, 1, 11, '#4a2f28'); g.r(X - 1, y - 1, 6, 1, '#1c2028'); g.r(X + 2, y - 16, 1, 2, '#d6f5ee', .2);
      g.add(X - 1, y - 12, 6, 11, '#ff5a14', vif ? .45 : .12); for (let j = 0; j < 7; j++) { const b = parseInt(c[j], 16); for (let k = 0; k < 4; k++) if (b >> (3 - k) & 1) g.r(X + k, y - 10 + j, 1, 1, vif ? '#fff2cc' : '#ff9a3c', 1); }
      X += 7;
    }
  },
  /* le monde glisse d'une ligne à l'autre : l'image se découpe en bandes et perd ses couleurs */
  decale(g, P, a) {
    if (a > 2.3) return; const k = clamp((a - .25) * 3) * clamp((2.1 - a) * 3); P.sat = lerp(P.sat || 1, .12, clamp(a * 4) * clamp((2.3 - a) * 2.5)); if (k <= 0 || calme) return;
    const T = this.tmp || (this.tmp = document.createElement('canvas')), C = T.getContext('2d'), R = hasard(Math.floor(a * 18) * 31 + 7), B = []; for (let y = 0; y < g.h;) { const h = 5 + Math.floor(R() * 26); B.push([y, Math.min(h, g.h - y), R() < .5 ? Math.round((R() - .5) * 46 * k) : 0]); y += h; }
    for (const [c, s] of [[g.A, g.a], [g.E, g.e]]) { if (T.width !== g.w || T.height !== g.h) { T.width = g.w; T.height = g.h; } C.clearRect(0, 0, g.w, g.h); C.drawImage(s, 0, 0); c.globalAlpha = 1; for (const [y, h, d] of B) if (d) { c.clearRect(0, y, g.w, h); c.drawImage(T, 0, y, g.w, h, d, y, g.w, h); c.drawImage(T, 0, y, g.w, h, d - Math.sign(d) * g.w, y, g.w, h); } }
  }
};

/* ---------- Le livre de Jugurtha, roi des Numides ---------- */
/* cavalier numide : petit cheval monté sans bride, bouclier rond, javelot levé */
function numide(g, x, y, f, k = 0) {
  const C = [['#8a5a3a', '#c98a56', '#efb884'], ['#5a4038', '#8a6450', '#b98c70'], ['#b8a48c', '#e6d6bc', '#fff6e2']][k % 3], b = Math.round(Math.abs(Math.sin(f)) * 3), Y = y - b, a = Math.sin(f) * 6, c = Math.cos(f) * 6;
  for (const [X, d, q] of [[-6, a, 0], [6, -c, 0], [-8, a * .7 + 2, 1], [8, -c * .8 + 2, 1]]) { g.ligne(x + X, Y - 7, x + X + d * .5, Y - 4, C[q], 2); g.ligne(x + X + d * .5, Y - 4, x + X + d, y - 1 - Math.max(0, d) * .3, C[q], 1); }
  g.ligne(x - 9, Y - 12, x - 15, Y - 12 + Math.sin(f) * 2, C[0], 2); g.oval(x, Y - 10, 10, 4, C[1]); g.r(x - 7, Y - 14, 13, 1, C[2]); g.ligne(x + 7, Y - 12, x + 12, Y - 19, C[1], 4); g.ligne(x + 6, Y - 14, x + 10, Y - 21, C[0], 1); g.r(x + 11, Y - 21, 6, 3, C[1]); g.r(x + 15, Y - 19, 3, 2, C[1]); g.r(x + 12, Y - 23, 1, 2, C[1]); g.r(x + 14, Y - 20, 1, 1, '#1a1216');
  /* cavalier : tunique claire, cheveux noirs */
  g.r(x - 3, Y - 21, 6, 8, '#fff6e2'); g.r(x - 3, Y - 21, 2, 8, '#d6c2a0'); g.r(x - 3, Y - 16, 6, 1, '#b8322c'); g.ligne(x, Y - 13, x + 3, Y - 8, '#8a5638', 2); g.r(x - 2, Y - 26, 5, 5, '#9c6242'); g.r(x - 3, Y - 28, 6, 3, '#1f1618'); g.r(x - 3, Y - 26, 2, 3, '#1f1618'); g.r(x - 3, Y - 26, 6, 1, '#ffdf94');
  g.ligne(x - 2, Y - 20, x - 6, Y - 27, '#9c6242', 2); g.ligne(x - 16, Y - 27, x + 9, Y - 31, '#f6e2b8', 1); g.r(x + 9, Y - 32, 3, 2, '#eef5fb'); g.disc(x + 3, Y - 17, 3, '#7a3a2a'); g.disc(x + 3, Y - 17, 2, '#c98f3a'); g.r(x + 3, Y - 17, 1, 1, '#fff0c0');
}
const Jugurtha = {
  x: -147, y: 131,
  dessine(g, x, y, t, a, lu) {
    /* sur l'étagère : un grand livre rouge à ferrures dorées, un peu sorti du rang */
    const ouvert = a < 8 ? ease(clamp(a / .7)) * ease(clamp((8 - a) / .7)) : 0, Z = Math.round(Math.sin(t * 1.4) * .6);
    if (ouvert < .05) { g.r(x - 5, y - 13, 11, 27, '#24141f'); g.boite(x - 4, y - 14 + (lu ? 0 : Z), 9, 28, ['#5c1420', '#b8322c', '#f0785a']); for (const d of [3, 7, 21, 24]) g.r(x - 4, y - 14 + d + (lu ? 0 : Z), 9, 1, '#ffdf94', .35); g.disc(x, y - 1 + (lu ? 0 : Z), 2, '#ffdf94', .4); return; }
    g.r(x - 4, y - 14, 9, 28, '#1a0e16');
    /* il s'ouvre au milieu de la pièce */
    const k = ouvert, X = Math.round(lerp(x, x + 58, k)), Y = Math.round(lerp(y, y - 34, k) + Math.sin(t * 2) * 1.5), w = Math.round(52 * k), h = Math.round(lerp(28, 62, k)), y0 = Y - (h >> 1), P = ['#8f6f48', '#c4a673', '#dcc394'];
    g.add(X - w - 10, y0 - 10, w * 2 + 20, h + 20, '#ffb04d', .05 * k); g.r(X - w - 3, y0 - 3, w * 2 + 7, h + 7, '#17131f'); g.r(X - w - 2, y0 - 2, w * 2 + 5, h + 5, '#8f2028'); g.r(X - w - 2, y0 - 2, w * 2 + 5, 1, '#e0604a');
    g.r(X - w, y0, w * 2 + 1, h, P[1]); g.r(X - w, y0, w * 2 + 1, 1, P[2]); g.r(X - w, y0 + h - 2, w * 2 + 1, 2, P[0]); for (let i = 0; i < 6; i++) { g.o = .3 - i * .05; g.r(X - i, y0, 1, h, '#7a4a2c'); g.r(X + i, y0, 1, h, '#7a4a2c'); } g.o = 1; if (k < .92) return;
    /* page de gauche : la monnaie du roi */
    const m = X - 27; g.txt(m - 15, y0 + 5, 'JUGURTHA', '#7a1420'); g.disc(m, y0 + 29, 15, '#8a5a1a'); g.disc(m, y0 + 28, 14, '#b57a22'); g.anneau(m, y0 + 28, 14, 13, '#e8b84a'); for (let i = 0; i < 20; i++) g.r(m + Math.cos(i * .314) * 11.5, y0 + 28 + Math.sin(i * .314) * 11.5, 1, 1, '#8a5a1a');
    g.poly([[m - 5, y0 + 21], [m + 1, y0 + 18], [m + 5, y0 + 22], [m + 8, y0 + 28], [m + 5, y0 + 29], [m + 5, y0 + 34], [m + 1, y0 + 36], [m + 2, y0 + 40], [m - 6, y0 + 40], [m - 5, y0 + 33]], '#f0cf78'); g.poly([[m - 8, y0 + 22], [m - 4, y0 + 17], [m + 3, y0 + 17], [m + 5, y0 + 22], [m - 2, y0 + 23], [m - 4, y0 + 32], [m - 8, y0 + 30]], '#7a4a14'); g.ligne(m - 7, y0 + 23, m + 5, y0 + 20, '#ffe9a8'); g.r(m + 3, y0 + 25, 2, 1, '#8a5a1a'); g.poly([[m, y0 + 32], [m + 5, y0 + 31], [m + 4, y0 + 37], [m, y0 + 37]], '#7a4a14');
    g.txt(m - 21, y0 + 49, 'ROI NUMIDE', '#4a2820');
    /* page de droite : la charge */
    const r = X + 5; g.r(r, y0 + 6, 43, 36, '#c98a50'); g.disc(r + 32, y0 + 15, 5, '#d9482c'); g.poly([[r, y0 + 32], [r + 10, y0 + 24], [r + 20, y0 + 30], [r + 32, y0 + 22], [r + 43, y0 + 29], [r + 43, y0 + 42], [r, y0 + 42]], '#9c5f34'); g.r(r, y0 + 38, 43, 4, '#7a4426'); for (const c of [g.A, g.E]) { c.save(); c.beginPath(); c.rect(Math.round(r + g.ox), Math.round(y0 + 1 + g.oy), 43, 41); c.clip(); } numide(g, r + 20, y0 + 40, t * 13, 2); g.A.restore(); g.E.restore(); g.txt(r + 1, y0 + 49, '-112/-105', '#7a1420');
    /* les cavaliers jaillissent du livre et traversent la bibliothèque */
    if (a > 1.3) for (let i = 0; i < 9; i++) { const q = a - 1.3 - i * .32; if (q < 0) continue; const Vx = 92 + i * 13 % 34, gx = X + 34 + q * Vx, sol = 226 + (i * 7 % 3) * 6, gy = Math.min(sol, y0 + 40 - Math.sin(Math.min(1, q / .8) * Math.PI) * 14 + Math.pow(q, 2) * 190); g.o = clamp(q * 6) * clamp((3.6 - q) * 2); if (g.o > 0) { numide(g, gx, gy, t * 14 + i * 1.3, i); if (gy === sol && Math.random() < .35) souffle({ ou: 'obs', x: gx - 12, y: sol, vx: -14, vy: -8 - Math.random() * 10, v: .9, s: 2, gr: 5, c: '#f0c890', o: .45, fum: 1, em: .2 }); } g.o = 1; }
  }
};
