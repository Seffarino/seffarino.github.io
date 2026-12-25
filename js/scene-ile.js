'use strict';
/* L'accueil : une île à l'aube, un bâtiment par section */
const PART = []; /* particules communes à toutes les scènes */
function souffle(p) { if (PART.length < 420) PART.push({ vx: 0, vy: 0, g: 0, t: 0, s: 1, em: 0, o: 1, ...p, m: p.v }); }
function particules(g, dt, ou) {
  for (let i = PART.length - 1; i >= 0; i--) {
    const p = PART[i]; if (p.ou !== ou) continue;
    p.t += dt; if (p.t > p.v) { PART.splice(i, 1); continue; }
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.fond && p.y > p.fond) { p.y = p.fond; p.vy *= -.35; p.vx *= .6; }
    const k = p.t / p.v, s = p.s + (p.gr || 0) * k; g.o = p.o * (p.fum ? Math.sin(Math.PI * Math.min(1, k * 1.02 + .02)) : 1 - k * k);
    if (p.coeur) { g.r(p.x - 2, p.y - 2, 2, 2, p.c, p.em); g.r(p.x + 1, p.y - 2, 2, 2, p.c, p.em); g.r(p.x - 2, p.y - 1, 5, 2, p.c, p.em); g.r(p.x - 1, p.y + 1, 3, 1, p.c, p.em); g.r(p.x, p.y + 2, 1, 1, p.c, p.em); continue; }
    g.r(p.x - s / 2, p.y - s / 2, s, s, p.c, p.em);
  }
  g.o = 1;
}
function nuage(p, x, y, w, seed, [o, m, l]) {
  const R = hasard(seed), D = [], n = Math.round(w / 9);
  for (let i = 0; i <= n; i++) { const t = i / n, h = Math.sin(t * Math.PI); D.push([x + t * w, y - R() * 5 * h, 3 + h * (5 + R() * w * .07)]); }
  const c = [[0, 0, 0, o], [1, -2, 2, m], [2, -4, 5, l]];
  for (const [dx, dy, dr, k] of c) for (const [a, b, r] of D) if (r - dr > 1) p.dome(Math.round(a + dx), Math.round(b + dy), Math.round(r - dr), k, 1);
  p.r(x - 4, y, w + 8, 1, o, 1); p.r(x + w * .15, y + 2, w * .5, 1, o, .8);
}
function crete(p, x0, x1, base, amp, seed, c, l, h = 200, em = 0) {
  const R = hasard(seed), a = [R() * 9, R() * 9, R() * 9, R() * 9]; let av = 0;
  for (let x = x0; x < x1; x++) {
    const y = Math.round(base - amp * (.5 + .3 * Math.sin(x * .017 + a[0]) + .2 * Math.sin(x * .043 + a[1]) + .1 * Math.abs(Math.sin(x * .11 + a[2]) * 2) - .12 * Math.abs((x * .21 + a[3]) % 2 - 1)));
    p.r(x, y, 1, h, c, em); if (y <= av || R() < .3) p.r(x, y, 1, 1 + (R() < .4), l, em); av = y;
  }
}
const PIERRE = ['#6b5f6e', '#a08e90', '#d8bfae', '#ffe2c0'];

function batLabo() {
  return couche(120, 110, p => {
    const Y = 100, V = ['#1d5a5c', '#2f8a82', '#5cc4a8', '#b8f2d8'];
    /* cuve extérieure + tuyaux */
    p.cyl(38, Y - 46, 15, 44, ['#174a4e', '#2f8a82', '#6fe0c0', '#3a9d92', '#1d5a5c'], .55); for (let i = 0; i < 4; i++) p.r(37, Y - 46 + i * 13, 17, 2, '#4a5a68'); p.dome(45, Y - 47, 7, '#5d6f7c'); p.r(42, Y - 53, 4, 1, '#a9b9bd'); p.r(45, Y - 60, 1, 7, '#5d6f7c');
    p.ligne(30, Y - 40, 38, Y - 40, '#5d6f7c', 3); p.r(30, Y - 42, 8, 1, '#a9b9bd');
    /* serre */
    p.dome(-8, Y - 14, 40, '#24565a'); p.dome(-8, Y - 14, 38, V[1], .35);
    p.dome(-10, Y - 14, 32, '#3da895', .5); p.dome(-12, Y - 14, 22, V[2], .55); p.dome(-12, Y - 14, 11, V[3], .6);
    /* plantes et cuves en silhouette */
    for (const [x, h] of [[-32, 13], [-22, 20], [4, 18], [16, 12]]) { p.r(x, Y - 14 - h, 6, h, '#1d5a5c'); p.r(x + 1, Y - 13 - h, 3, h - 3, '#d6fff0', .8); p.r(x - 1, Y - 16 - h, 8, 2, '#24464c'); }
    for (const [x, y, r] of [[-38, 5, 4], [-14, 6, 5], [-9, 9, 4], [25, 5, 4]]) p.dome(x, Y - 14 - y + 5, r, '#1c4a44');
    /* armature */
    for (const k of [-.92, -.55, -.12, .35, .75]) for (let d = 0; d < 40; d++) { const q = Math.sqrt(1600 - d * d); p.r(-8 + q * k, Y - 14 - d, 1, 1, '#dff5e6', .25); }
    for (const d of [12, 25, 35]) { const q = Math.sqrt(1600 - d * d); p.r(-8 - q, Y - 14 - d, q * 2, 1, '#cfeadd', .2); }
    for (let d = 0; d < 40; d++) { const q = Math.sqrt(1600 - d * d); p.r(-8 + q - 1, Y - 14 - d, 2, 1, '#ffd9b0', .5); p.r(-8 - q, Y - 14 - d, 1, 1, '#1d4348'); }
    p.r(-11, Y - 57, 7, 4, '#4a5a68'); p.r(-11, Y - 57, 7, 1, '#ffd9b0'); p.r(-8, Y - 66, 1, 9, '#5d6f7c'); p.r(-9, Y - 67, 3, 2, '#ff7a5c', 1);
    /* socle */
    p.boite(-52, Y - 14, 90, 14, ['#51495c', '#8c7d86', '#e9cdb4']); for (let x = -50; x < 36; x += 11) p.r(x, Y - 12, 1, 12, '#6b5f6e'); p.r(-52, Y - 5, 90, 1, '#6b5f6e');
    p.r(-18, Y - 19, 20, 19, '#4a5a68'); p.r(-18, Y - 19, 20, 1, '#ffd9b0'); p.r(-16, Y - 17, 16, 17, '#bff7de', .85); p.r(-9, Y - 17, 2, 17, '#4a5a68'); p.r(-16, Y - 9, 16, 1, '#7fd8bd', .7);
    p.boite(12, Y - 11, 17, 8, ['#174a4e', '#1d5a5c', '#5cc4a8']); p.txt(15, Y - 10, 'LAB', '#d6fff0', 1);
  });
}
function batUsine() {
  return couche(140, 130, p => {
    const Y = 120, B = ['#5c2b30', '#8f4038', '#b85a44', '#e98f62'];
    /* cheminées */
    for (const [x, h] of [[-48, 92], [-30, 78]]) { p.cyl(x, Y - h, 12, h, [B[0], B[1], B[1], B[2], B[3], B[2]]); for (let k = 0; k < 3; k++) p.r(x, Y - h + 5 + k * 9, 12, 4, k & 1 ? '#c98f74' : '#ead6c0'); p.r(x - 1, Y - h - 2, 14, 3, '#4a3038'); p.r(x + 6, Y - h - 2, 7, 1, '#ffd9b0'); p.r(x + 5, Y - h - 3, 2, 1, '#ff7a5c', 1); }
    /* halle */
    p.r(-56, Y - 40, 112, 40, B[1]);
    for (let y = 0; y < 40; y += 3) for (let x = -56 + (y % 2) * 3; x < 54; x += 6) { const c = (x * 7 + y * 13) % 11; if (c < 4) p.r(x, Y - 40 + y, 5, 2, c < 1 ? B[2] : c < 2 ? B[0] : '#9c4a3e'); }
    /* toits en dents de scie */
    for (let i = 0; i < 4; i++) { const x = -56 + i * 28; p.poly([[x, Y - 40], [x, Y - 58], [x + 28, Y - 40]], '#4a3038'); p.poly([[x, Y - 42], [x, Y - 56], [x + 9, Y - 50], [x + 9, Y - 42]], '#ffb765', .9); p.r(x + 4, Y - 54, 1, 12, '#4a3038'); p.r(x, Y - 48, 9, 1, '#4a3038'); p.ligne(x, Y - 59, x + 28, Y - 41, '#ffd9b0'); p.ligne(x, Y - 58, x + 27, Y - 41, '#a2585a'); }
    p.r(-58, Y - 41, 116, 3, '#4a3038'); p.r(-58, Y - 41, 116, 1, '#d08a72');
    /* fenêtres arquées */
    for (const x of [-46, -26, 32]) { p.dome(x + 6, Y - 26, 7, '#4a3038'); p.r(x - 1, Y - 26, 15, 17, '#4a3038'); p.dome(x + 6, Y - 26, 5, '#ffd27a', 1); p.r(x + 1, Y - 26, 11, 15, '#ff9d4d', .95); p.r(x + 1, Y - 26, 11, 5, '#ffd27a', 1); p.r(x + 6, Y - 32, 1, 21, '#4a3038'); p.r(x + 1, Y - 20, 11, 1, '#4a3038'); }
    /* grande porte */
    p.r(-6, Y - 32, 32, 32, '#4a3038'); p.r(-4, Y - 30, 28, 30, '#ffb765', .9); p.r(-4, Y - 30, 28, 7, '#e0604a', .8); for (let i = 0; i < 3; i++) p.r(-4, Y - 29 + i * 2, 28, 1, '#7c3330'); p.r(-1, Y - 12, 9, 12, '#7c3330'); p.r(10, Y - 16, 8, 16, '#a3453a'); p.r(8, Y - 5, 14, 5, '#7c3330'); p.disc(18, Y - 18, 3, '#7c3330');
    p.r(-6, Y - 33, 32, 1, '#ffd9b0');
    for (let i = 0; i < 8; i++) p.r(-6 + i * 4, Y - 2, 2, 2, '#ffd573');
    p.r(56, Y - 24, 10, 24, B[0]); p.r(54, Y - 26, 14, 3, '#4a3038'); p.r(54, Y - 26, 14, 1, '#ffd9b0'); p.r(65, Y - 23, 1, 23, B[3]);
  });
}
function batObs() {
  return couche(100, 140, p => {
    const Y = 130, S = PIERRE;
    for (let y = 0; y < 72; y++) { const w = 17 + Math.round(y / 72 * 7) + (y > 64 ? 3 : 0); p.r(-w, Y - 72 + y, w * 2, 1, S[1]); p.r(-w, Y - 72 + y, w * .5, 1, S[0]); p.r(w * .2, Y - 72 + y, w * .6, 1, S[2]); p.r(w - 2, Y - 72 + y, 2, 1, S[3]); }
    const R = hasard(5); for (let i = 0; i < 70; i++) { const y = R() * 70, x = (R() - .5) * 32; p.r(x, Y - 70 + y, 4, 1, R() < .5 ? S[0] : S[2]); }
    for (const y of [54, 30]) { p.dome(1, Y - y, 4, '#4a3f50'); p.r(-3, Y - y, 9, 9, '#4a3f50'); p.dome(1, Y - y, 2, '#ffe6a6', 1); p.r(-1, Y - y, 5, 8, '#ffd27a', 1); p.r(1, Y - y - 3, 1, 11, '#4a3f50'); }
    p.dome(0, Y - 12, 7, '#4a3f50'); p.r(-7, Y - 12, 15, 12, '#4a3f50'); p.dome(0, Y - 12, 5, '#8a5a43'); p.r(-5, Y - 12, 11, 12, '#8a5a43'); p.r(0, Y - 16, 1, 16, '#5d3a34'); p.r(2, Y - 7, 1, 2, '#ffd573', .8);
    /* bannières */
    for (const x of [-14, 9]) { p.r(x, Y - 66, 6, 24, '#c24a52'); p.r(x, Y - 66, 2, 24, '#8f3044'); p.poly([[x, Y - 42], [x + 6, Y - 42], [x + 3, Y - 38]], '#8f3044'); p.disc(x + 3, Y - 57, 1, '#ffd573', .4); }
    /* balcon */
    p.r(-24, Y - 76, 48, 5, S[0]); p.r(-24, Y - 76, 48, 1, S[3]); p.r(-22, Y - 72, 44, 1, '#4a3f50'); for (let x = -23; x < 24; x += 4) p.r(x, Y - 82, 1, 6, S[2]); p.r(-24, Y - 83, 48, 1, S[3]);
    /* coupole cuivre */
    const C = ['#1f5558', '#35847a', '#62b89a', '#ffe2b8'];
    p.dome(0, Y - 76, 22, C[0]); p.dome(1, Y - 76, 20, C[1]); p.dome(5, Y - 77, 14, C[2]); for (let d = 0; d < 22; d++) p.r(Math.sqrt(484 - d * d) - 1, Y - 76 - d, 2, 1, C[3]);
    for (const k of [-.6, -.15, .7]) for (let d = 0; d < 21; d++) p.r(Math.sqrt(484 - d * d) * k, Y - 76 - d, 1, 1, C[0]);
    p.poly([[3, Y - 76], [3, Y - 98], [12, Y - 95], [15, Y - 76]], '#2a2038'); p.poly([[5, Y - 76], [5, Y - 95], [10, Y - 93], [13, Y - 76]], '#ffcf8a', .8);
    for (let i = 0; i < 3; i++) p.ligne(5, Y - 84 + i, 25, Y - 104 + i, ['#ffe2a6', '#d9a441', '#8a5f2a'][i], 2); p.ligne(22, Y - 107, 28, Y - 101, '#8a5f2a', 3); p.ligne(22, Y - 107, 26, Y - 103, '#ffe2a6');
    p.r(-1, Y - 103, 1, 6, '#8a5f2a'); p.disc(-1, Y - 104, 1, '#ffd573', .6);
  });
}
function batMaison() {
  return couche(80, 80, p => {
    const Y = 70, W = ['#54343a', '#8a5a4a', '#b97e5c', '#f0b483'];
    p.r(12, Y - 50, 7, 16, '#6b5f6e'); p.r(11, Y - 52, 9, 3, '#a08e90'); p.r(17, Y - 50, 2, 14, '#ffd9b0');
    p.r(-22, Y - 24, 44, 24, W[1]); for (let y = 0; y < 24; y += 4) { p.r(-22, Y - 24 + y, 44, 1, W[0]); p.r(-22, Y - 23 + y, 44, 1, W[2]); } p.r(20, Y - 24, 2, 24, W[3]);
    p.poly([[-29, Y - 22], [-8, Y - 44], [10, Y - 44], [29, Y - 22]], '#1f4f58'); p.poly([[2, Y - 23], [-2, Y - 43], [10, Y - 43], [28, Y - 23]], '#2f7a78'); for (let i = 0; i < 4; i++) p.r(-24 + i * 4, Y - 26 - i * 5, 48 - i * 9, 1, '#17404a'); p.ligne(10, Y - 45, 29, Y - 23, '#ffd9b0'); p.r(-29, Y - 22, 58, 2, '#17404a'); p.r(2, Y - 22, 27, 1, '#ffd9b0');
    p.r(-18, Y - 18, 16, 12, '#54343a'); p.r(-17, Y - 17, 14, 10, '#ffd27a', 1); p.r(-10, Y - 17, 1, 10, '#54343a'); p.r(-17, Y - 12, 14, 1, '#54343a'); p.r(-19, Y - 6, 18, 2, W[3]); for (let i = 0; i < 5; i++) p.r(-18 + i * 4, Y - 8, 2, 2, i & 1 ? '#e0604a' : '#ff9aa0');
    p.r(4, Y - 17, 10, 17, '#54343a'); p.r(5, Y - 16, 8, 16, '#c24a52'); p.r(11, Y - 9, 1, 2, '#ffd573', 1); p.r(15, Y - 15, 2, 3, '#ffe6a6', 1);
  });
}

function batAtelier() {
  return couche(70, 124, p => {
    const Y = 114, S = ['#5b5266', '#8f8290', '#c9b5a8', '#ffe2c0'], fl = (x, y, w, h) => { p.poly([[x - w, y], [x + 1, y - h], [x + w + 1, y]], '#35588a'); p.poly([[x, y], [x + 1, y - h], [x + w + 1, y]], '#5b86bd'); p.ligne(x + 1, y - h, x + w, y, '#ffd9b0'); p.r(x, y - h - 4, 1, 5, '#ffe6a6', .5); };
    p.r(-17, Y - 50, 34, 50, S[1]); p.poly([[-19, Y - 50], [0, Y - 74], [19, Y - 50]], '#35588a'); p.poly([[-14, Y - 50], [0, Y - 68], [14, Y - 50]], S[1]); p.ligne(0, Y - 75, 19, Y - 51, '#ffd9b0');
    for (const s of [-1, 1]) { const x = s * 20; p.r(x - 6, Y - 62, 12, 62, S[1]); p.r(x - 6, Y - 62, 4, 62, S[0]); p.r(x + 2, Y - 62, 4, 62, S[2]); p.r(x + 5, Y - 62, 1, 62, S[3]); for (const y of [62, 42, 20]) p.r(x - 7, Y - y, 14, 2, S[2]); fl(x, Y - 62, 7, 30); ogive(p, x, Y - 50, 2, '#ffe6a6', 1); p.r(x - 2, Y - 50, 5, 7, '#ffd27a', 1); ogive(p, x, Y - 30, 2, '#ffe6a6', 1); p.r(x - 2, Y - 30, 5, 8, '#ff9d7a', 1); }
    p.disc(0, Y - 42, 9, S[0]); for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const r = Math.hypot(x, y); if (r > 8.2) continue; const a = Math.floor((Math.atan2(y, x) + 3.1416) / .7855); p.r(x, Y - 42 + y, 1, 1, r < 2 ? '#fff0b8' : r < 5 ? (a & 1 ? '#ff7a6a' : '#7ab0ff') : (a & 1 ? '#6fe0c0' : '#ffc95e'), 1); } p.anneau(0, Y - 42, 5, 4, S[0]);
    p.r(-17, Y - 29, 34, 2, S[2]); ogive(p, 0, Y - 15, 8, S[0]); p.r(-8, Y - 15, 17, 15, S[0]); ogive(p, 0, Y - 14, 6, '#ffcf8a', .9); p.r(-6, Y - 14, 13, 14, '#ffb765', .85); p.r(0, Y - 22, 1, 22, S[0]); p.r(-28, Y - 3, 57, 3, S[0]); p.r(-28, Y - 3, 57, 1, S[3]);
  });
}

const Ile = {
  prepare(VW, VH) {
    if (this.k === VW + 'x' + VH) return; this.k = VW + 'x' + VH;
    this.bat = this.bat || [batMaison(), batLabo(), batAtelier(), batUsine(), batObs()];
    const e = clamp((VW - 20) / 460, .7, 1.12), Ho = VH - 108, Li = VH - 68; this.Ho = Ho; this.Li = Li; this.VH = VH; this.e = e;
    this.place = [[-206 * e, -6], [-126 * e, 0], [-37 * e, 0], [64 * e, 0], [178 * e, -9]].map(([x, d]) => ({ x: Math.round(x), y: VH - 88 + d }));
    this.sol = { x: 104 * e, y: Ho - 26 };
    const L = 760;
    this.ciel = couche(L, VH, p => {
      p.grad(-L / 2, 0, L, Ho, ['#2a4f73', '#3f7390', '#79a5a6', '#d8c3a4', '#fbc694', '#ffd9a0'], .9, 4);
      const R = hasard(3); for (let i = 0; i < 46; i++) { const y = R() * Ho * .42; p.o = .3 + R() * .6; p.r(-L / 2 + R() * L, y, 1, 1, '#fff4dc', 1); } p.o = 1;
      const s = this.sol; p.o = .16; p.disc(s.x, s.y, 74, '#ffe9b8', 1); p.disc(s.x, s.y, 52, '#ffe9b8', 1); p.o = 1; p.disc(s.x, s.y, 29, '#ffe3a8', 1); p.disc(s.x, s.y, 27, '#fff6d8', 1);
      for (const [y, a, b] of [[8, 18, 44], [15, 10, 30], [20, 20, 22]]) p.r(s.x - a, s.y + y, b, 1, '#ffd9a0', 1);
    });
    const T1 = ['#a57f8f', '#dba08f', '#ffd6ac'], T2 = ['#8c7f97', '#c99a97', '#ffc9a0'], T3 = ['#54718a', '#7d94a0', '#c9b9b0'];
    this.nuL = couche(1100, VH, p => { [[-500, 40, 120, 4], [-250, 22, 150, 9], [-40, 52, 90, 5], [180, 30, 160, 12], [400, 46, 110, 2]].forEach(([x, y, w, s]) => nuage(p, x, Ho - y, w, s, T1)); for (let i = 0; i < 6; i++) nuage(p, -520 + i * 190, Ho - 104 - (i % 3) * 22, 74 + (i % 2) * 40, 20 + i, T2); });
    this.nuH = couche(1100, VH, p => { for (let i = 0; i < 9; i++) nuage(p, -540 + i * 130, Ho - 172 - (i * 53 % 90), 60 + (i * 37 % 70), 40 + i, T3); if (VH > 380) for (let i = 0; i < 9; i++) nuage(p, -540 + i * 120, Ho - 300 - (i * 61 % 160), 60 + (i * 37 % 60), 60 + i, T3); });
    this.mont = couche(L, VH, p => { crete(p, -L / 2, L / 2, Ho + 2, 46, 8, '#7f93a2', '#e6b79c', 60, .35); crete(p, -L / 2, L / 2, Ho + 4, 24, 21, '#577a8c', '#c9a08f', 40, .25); });
    this.mer = couche(L, VH, p => {
      p.grad(-L / 2, Ho, L, Li - Ho + 1, ['#f2bd94', '#a9a39c', '#5b8794', '#3a6a7e'], .35, 4); p.r(-L / 2, Ho, L, 1, '#ffe3b4', .8);
      p.grad(-L / 2, Li, L, VH - Li, ['#35647a', '#22495f', '#173346'], 0, 4); p.miroir(-L / 2, Li, L, VH - Li);
    });
    /* roche de l'île */
    this.roc = couche(L, VH, p => {
      const G = 232 * e, pl = this.place, M = pl[0].x - 27, O = M - 17, haut = x => { let y = VH - 88; if (x > pl[4].x - 34) y -= 9; if (x < pl[0].x + 34) y -= 6; return y + Math.round((x < 0 ? Math.pow(clamp((M - x) / (M - O)), 2) : Math.pow(clamp(x / G), 14)) * 18 + (Math.abs(x - pl[0].x) < 27 ? 0 : Math.sin(x * .3) * .6)); };
      const R = hasard(77);
      for (let x = O; x < G; x++) {
        const y = haut(x); p.r(x, y, 1, Li - y + 1, '#4b4a5c');
        const f = Math.sin(x * .21) + Math.sin(x * .083 + 2) * .8; if (f > .5) p.r(x, y + 4, 1, Li - y - 3, '#6d6472'); if (f > 1.1) p.r(x, y + 5, 1, Li - y - 7, '#a8877f'); if (f < -.7) p.r(x, y + 5, 1, Li - y - 4, '#34374a');
        p.r(x, y, 1, 4 + R() * 3, '#3f7a5e'); p.r(x, y, 1, 2, '#6fa566'); if (R() < .55) p.r(x, y - 1, 1, 1, '#d8c86f', .15); if (R() < .07) p.r(x, y - 2, 1, 2, '#ff9a8a', .2);
      }
      for (let i = 0; i < 60; i++) p.r(O + R() * (G - O - 6), Li - 3 - R() * 9, 2 + R() * 5, 1, R() < .5 ? '#34374a' : '#8d7478'); p.r(O, Li - 1, G - O, 2, '#2b3044');
      /* soubassement de pierre sous la maison */
      { const b = pl[0]; p.boite(b.x - 25, b.y + 1, 50, 5, ['#4b4a5c', '#8d7478', '#d8bfae']); for (let i = 0; i < 6; i++) p.r(b.x - 24 + i * 8 + (i & 1), b.y + 2, 1, 4, '#4b4a5c'); }
      for (let x = O - 6; x < G + 6; x += 3 + R() * 6) { p.o = .3 + R() * .4; p.r(x, Li, 2 + R() * 5, 1, '#e9d6c4', .25); p.o = 1; }
      /* ponton */
      const jx = -30 * e; for (let i = 0; i < 5; i++) p.r(jx - 28 + i * 9, Li - 5, 2, 12, '#3a2c34'); p.r(jx - 32, Li - 7, 46, 3, '#8a5a4a'); p.r(jx - 32, Li - 7, 46, 1, '#f0b483'); p.r(jx - 31, Li - 16, 1, 9, '#54343a'); p.r(jx - 32, Li - 18, 3, 3, '#ffe6a6', 1);
      p.poly([[jx + 20, Li - 4], [jx + 44, Li - 4], [jx + 40, Li + 2], [jx + 24, Li + 2]], '#c24a52'); p.r(jx + 20, Li - 5, 24, 1, '#ffd9b0'); p.r(jx + 30, Li - 20, 1, 16, '#54343a'); p.poly([[jx + 31, Li - 20], [jx + 31, Li - 7], [jx + 40, Li - 7]], '#f4ead8');
      /* arbres */
      for (const [x, h] of [[-173, 20], [-80, 24], [-73, 16], [0, 18], [141, 24], [148, 16], [212, 17]]) { const X = x * e, y = haut(X) + 1; p.r(X, y - 6, 2, 6, '#3a2c34'); for (let k = 0; k < 4; k++) { const w = 8 - k * 1.7, yy = y - 5 - k * h / 5; p.poly([[X - w, yy], [X + 1, yy - h / 3], [X + 2 + w, yy]], '#23554f'); p.poly([[X + 1, yy], [X + 1, yy - h / 3], [X + 2 + w, yy]], '#4a8462'); p.r(X + w * .5, yy - 1, w * .5, 1, '#f0b98a', .2); } }
    });
    /* colline du premier plan */
    this.haut = x => { const t = (x + VW / 2) / VW; return VH - 6 - 40 * Math.pow(1 - clamp(t * 1.25), 1.5) - 8 * Math.pow(clamp(t - .72) * 3.4, 2); };
    this.colline = couche(VW + 48, VH, p => { /* déborde de 24 px de chaque côté : la vue glisse avec la souris */
      const R = hasard(31);
      for (let x = -Math.floor(VW / 2) - 24; x <= VW / 2 + 24; x++) { const y = this.haut(x); p.r(x, y, 1, 60, '#173a40'); p.r(x, y, 1, 3, '#2c6654'); p.r(x, y + 3 + R() * 6, 1, 3, '#1f4d4a'); }
      for (let i = 0; i < (VW + 48) * 1.1; i++) { const x = (R() - .5) * (VW + 48), y = this.haut(x), h = 2 + R() * 6; p.ligne(x, y + 2, x + (R() - .3) * 4, y - h, R() < .35 ? '#86b06a' : R() < .5 ? '#2c6654' : '#1f4d4a'); if (R() < .3) p.r(x + 1, y - h, 1, 1, '#ffd9a0', .3); }
      for (let i = 0; i < 29; i++) { const x = (R() - .5) * (VW + 48), y = this.haut(x) - 5 - R() * 5; p.r(x, y, 1, 7, '#2c6654'); const c = ['#ff8f7a', '#ffd573', '#f4ead8', '#ff9aa0'][i & 3]; p.r(x - 1, y, 3, 1, c, .15); p.r(x, y - 1, 1, 3, c, .15); p.r(x, y, 1, 1, '#ffe9b8', .4); }
    });
  },
  /* repères des bâtiments, pour les boutons */
  reperes() { return this.place.map((b, i) => ({ x: b.x, y: b.y - [54, 72, 104, 100, 112][i] })); },
  dessine(g, t, dt, s, P) {
    const VW = g.w, VH = g.h; this.prepare(VW, VH);
    const m = s.souris * 5, cx = VW / 2, d = p => (cx - p.w / 2);
    g.b(this.ciel, d(this.ciel) - m * .15, 0);
    g.b(this.nuH, d(this.nuH) + Math.sin(t * .012) * 60 - m * .3, 0); g.b(this.nuL, d(this.nuL) + Math.sin(t * .02 + 1) * 34 - m * .4, 0);
    const nx = ((t * 8 + 270) % (VW + 130)) - VW / 2 - 65, ny = this.Ho - 122; this.navire = { x: nx, y: ny + 26 }; g.ox = cx - m * .45; if (!Fin.actif) Navire.dessine(g, nx, ny, t); g.ox = 0;
    g.b(this.mont, d(this.mont) - m * .5, 0); g.b(this.mer, d(this.mer), 0);
    g.ox = cx - m * .6; Surprises.ile(g, t);
    /* scintillement du soleil */
    for (let i = 0; i < 70; i++) { const q = (i * 37 % 100) / 100, y = this.Ho + 2 + q * q * (VH - this.Ho - 6), w = 6 + (y - this.Ho) * .42, k = Math.sin(t * (1.4 + i % 5 * .3) + i * 2.1); if (k > .1) { g.o = k * .8; g.r(this.sol.x + Math.sin(i * 12.9) * w, y, 2 + (i % 4) + (y - this.Ho) * .04, 1, '#ffe6b0', 1); } } g.o = 1;
    /* voilier et oiseaux */
    const vx = ((t * 3 + 330) % 640) - 320, vy = this.Ho + 5; g.r(vx - 4, vy, 10, 2, '#54343a'); g.poly([[vx + 1, vy], [vx + 1, vy - 12], [vx + 8, vy]], '#fff0d8', .5); g.poly([[vx, vy], [vx, vy - 9], [vx - 4, vy]], '#e9b79c', .3);
    for (let i = 0; i < 5; i++) { const x = ((t * 9 + i * 13) % 700) - 350, y = this.Ho - 88 + Math.abs(i - 2) * 6 + Math.sin(t * .6 + i) * 3, w = Math.sin(t * 7 + i * 1.7) > 0 ? -1 : 1; g.r(x, y, 1, 1, '#3a4a60'); g.r(x - 2, y + w, 2, 1, '#3a4a60'); g.r(x + 1, y + w, 2, 1, '#3a4a60'); }
    g.ox = 0; const D = cx - m; g.b(this.roc, d(this.roc) - m, 0);
    g.ox = D;
    this.bat.forEach((b, i) => { const p = this.place[i], pied = [70, 100, 114, 120, 130][i]; g.b(b, p.x - b.w / 2, p.y - pied + 2); });
    /* fumées */
    const us = this.place[3], ma = this.place[0];
    if (Math.random() < dt * 9) souffle({ ou: 'ile', x: us.x - 42 + (Math.random() < .5 ? 0 : 18) + Math.random() * 3, y: us.y - (Math.random() < .5 ? 94 : 80), vx: -5 - Math.random() * 4, vy: -11, v: 5, s: 4, gr: 12, c: Math.random() < .5 ? '#f3c3a4' : '#c99a97', o: .5, fum: 1, em: .3 });
    if (Math.random() < dt * 3) souffle({ ou: 'ile', x: ma.x + 15, y: ma.y - 52, vx: -3, vy: -7, v: 4, s: 2, gr: 6, c: '#e6c9b8', o: .5, fum: 1, em: .3 });
    particules(g, dt, 'ile');
    /* guirlande */
    const pl = this.place; for (let i = 0; i < 4; i++) { const a = pl[i], b = pl[i + 1], x0 = a.x + [22, 38, 26, 62][i], x1 = b.x - [52, 26, 56, 20][i], y0 = a.y - [20, 34, 40, 22][i], y1 = b.y - [14, 40, 38, 50][i]; if (x1 > x0 + 6) { g.cable(x0, y0, x1, y1, 7, '#4a3f50'); for (let k = 1; k < 5; k++) { const q = k / 5; g.r(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q * Math.PI) * 7 + 1, 2, 2, '#ffe6a6', .7 + .3 * Math.sin(t * 2 + k)); } } }
    Surprises.poissonSaute(g, t);
    if (Fin.actif) { g.ox = cx; Fin.aQuai(g, t); }
    /* premier plan : le personnage regarde l'île */
    g.ox = 0; g.b(this.colline, -24 - m * 1.6, 0); g.ox = cx - m * 1.6;
    const px = -166 * this.e, py = this.haut(px) + 3; this.px = px; if (Fin.actif) { Fin.aTerre(g, t); particules(g, dt, 'ile2'); } else { Perso.dessine(g, { x: px, y: py - Surprises.saut('moi'), t, vue: Surprises.age('moi') < 3 ? 'cote' : 'dos', dir: 1, mug: 1, phase: 0, sansOmbre: 1 }); const mx = px + 30; this.malo = { x: mx, y: this.haut(mx) - 12 }; Malo.dessine(g, { x: mx, y: this.haut(mx) + 3, t, pose: 'assis', vif: Surprises.vif() }); Surprises.brille(g, t); Surprises.cavalcade(g, t, 0, x => this.haut(x) + 6);
    if (Math.random() < dt * 5) souffle({ ou: 'ile2', x: px + 13, y: py - 38, vx: 1, vy: -7, v: 1.6, s: 1, gr: 2, c: '#fff4e2', o: .6, fum: 1, em: .3 }); particules(g, dt, 'ile2'); }
    g.ox = 0;
    /* lumière */
    const L = P.lum, X = x => cx - m + x, v = s.survol;
    L.push({ x: X(this.sol.x), y: this.sol.y + 20, r: VW * .75, c: [.62, .42, .26] });
    const B = [[0, -14, 46, [1, .6, .25]], [-6, -34, 74, [.3, .95, .75]], [0, -42, 62, [.9, .72, .95]], [6, -22, 76, [1.1, .5, .2]], [2, -44, 60, [1, .68, .3]]];
    B.forEach(([x, y, r, c], i) => { const k = (v === i ? 2.1 : .75) * (1 + .04 * Math.sin(t * 5 + i)); L.push({ x: X(pl[i].x + x), y: pl[i].y + y, r: r * (v === i ? 1.25 : 1), c: c.map(q => q * k) }); });
    Object.assign(P, { amb: [.66, .64, .72], em: 1, seuil: .8, halo: .5, sol: this.Li, reflet: .62, refletH: 74, onde: 1.1, rayon: [cx - m * .5 + this.sol.x, this.sol.y], rayonC: [.34, .24, .14], vignette: .42, sat: 1.06 });
  }
};
