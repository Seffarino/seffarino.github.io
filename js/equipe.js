'use strict';
/* L'équipe de Final Fantasy IX, dessinée à la main : hommage de fan. Bibi est dans perso.js (mage).
   Origine : les pieds. Tout le monde regarde vers la droite. */
const Equipe = (() => {
  const W = 96, H = 108, X0 = 48, Y0 = 100, buf = new Pix(W, H);
  const P = ['#b5714f', '#eab084', '#ffd6ad'], AC = ['#3f4656', '#737e92', '#aab6c6', '#eef5fb'], CUIR = ['#4a2f28', '#7a4c36', '#b07a50'];
  /* un membre en deux segments, avec son ombre */
  const membre = (g, pts, w, d, b) => { for (let i = 0; i + 1 < pts.length; i++) g.ligne(...pts[i], ...pts[i + 1], d, w); for (let i = 0; i + 1 < pts.length; i++) g.ligne(pts[i][0] + .5, pts[i][1] - .5, pts[i + 1][0] + .5, pts[i + 1][1] - .5, b, w - 1); };
  const cligne = (t, k) => (t + k) % 3.9 < .13;
  /* yeux : x des deux yeux, y du haut */
  const yeux = (g, a, b, y, c, ferme) => { for (const x of [a, b]) if (ferme) g.r(x, y + 1, 2, 1, P[0]); else { g.r(x, y, 2, 3, '#1a1216'); g.r(x, y + 1, 2, 2, c); g.r(x, y, 1, 1, '#ffffff', .4); } };

  /* ---------- Djidane ---------- */
  const T_DJIDANE = motif([
    '......hhhhh.........',
    '....hhiiihhhh.......',
    '...hiiiihhiiihh.....',
    '..hiiihhiihhhiihh...',
    '..hiihhiiihhhhiiih..',
    '.ohihhhiihmhhhhiih..',
    '.ohihhihhmmmhhhhihh.',
    '.ohhhhhhmmmmmhhhhih.',
    '.ohhhhhmmmmmmmhhohh.',
    '.oohhhmmmmmmmmmhoh..',
    '.oohhsmmmmmmmmmhoh..',
    '..oohsmmmmmmmmmhh...',
    '..oohssmmmmmmmlho...',
    '...ohhssmmmrrmlho...',
    '...oh.sssmmmmmho....',
    '...o....sssss.......'
  ], { o: '#9c6a26', h: '#dda743', i: '#ffe28c', m: P[1], l: P[2], s: P[0], r: '#b0584a' });
  function djidane(g, t, j) {
    const s = Math.round(Math.sin(t * 2.3) * .6), B = ['#2b4f80', '#4478b4', '#7fb0dc'], C = ['#2c4a50', '#47747a'], q = Math.sin(t * 2.6) * 2;
    /* la queue */
    let a = [-5, -17]; for (const p of [[-10, -14], [-15, -16], [-18, -22 + q], [-16, -28 + q], [-12, -29 + q]]) { g.ligne(...a, ...p, '#9c6a26', 3); g.ligne(a[0], a[1] - .6, p[0], p[1] - .6, '#e8b858', 2); a = p; }
    /* catogan */
    membre(g, [[-6, -34], [-10, -28], [-11, -20 + s]], 4, '#9c6a26', '#dda743'); g.r(-8, -33, 4, 2, '#3a66a0');
    for (const [x, c] of [[-3, 0], [3, 1]]) { membre(g, [[x, -17], [x + (c ? 1 : -1), -7]], 6, C[0], C[1]); g.r(x - 4 + c, -8, 7, 2, '#efe6d2'); g.r(x - 4 + c, -6, 8, 6, CUIR[1]); g.r(x - 4 + c, -6, 2, 6, CUIR[0]); g.r(x - 4 + c, -1, 9, 1, CUIR[0]); }
    /* bras arrière */
    const br = (x, dx, haut) => { const k = haut ? [[x, -28 - s], [x + dx, -31], [x + dx * 1.7, -40 - Math.sin(t * 9) * 1.5]] : [[x, -28 - s], [x + dx * .7, -23], [x + dx * .5, -17]]; membre(g, k, 4, '#c9bfae', '#fbf4e4'); const [X, Y] = k[2]; g.r(X - 3, Y - (haut ? 0 : 1), 6, 3, '#ffffff'); g.r(X - 2, Y + (haut ? -4 : 2), 4, 4, P[1]); if (haut) { g.ligne(X + 1, Y - 5, X + dx * .5, Y - 14, AC[2], 2); g.r(X - 1, Y - 6, 5, 1, '#c98f3a'); } };
    br(5, 6, j);
    g.r(-6, -30 - s, 13, 14 + s, B[1]); g.r(-6, -30 - s, 3, 14 + s, B[0]); g.r(5, -29 - s, 1, 11, B[2]); g.r(-1, -30 - s, 5, 13 + s, '#fbf4e4'); g.r(-1, -30 - s, 1, 13 + s, '#c9bfae'); g.r(0, -29 - s, 3, 5, '#ffffff'); g.r(-1, -30 - s, 5, 2, B[2]);
    g.r(-7, -18, 15, 3, CUIR[1]); g.r(-7, -18, 15, 1, CUIR[2]); g.r(1, -18, 3, 3, '#ffdf94'); g.r(-8, -16, 4, 5, CUIR[1]); g.r(-8, -16, 4, 1, CUIR[2]);
    br(-6, -6, j); g.b(T_DJIDANE, -9, -46 - s); yeux(g, -2, 4, -36 - s, '#3f93b8', cligne(t, 0)); g.r(-3, -38 - s, 3, 1, '#9c6a26'); g.r(4, -38 - s, 3, 1, '#9c6a26');
  }

  /* ---------- Grenat ---------- */
  const T_GRENAT = motif([
    '.....nnnnnn.........',
    '...nnnbbbnnnn.......',
    '..nnbbbnnnnnnnn.....',
    '..nbbnnnnnbbnnnn....',
    '.nnbnnnnnnnnbnnnn...',
    '.nnnnnnnmnnnnnnnn...',
    '.nnnnnnmmmnnnnnnn...',
    '.nnnnnmmmmmmnnnnn...',
    '.nnnnmmmmmmmmmnnn...',
    '.nnnnmmmmmmmmmnnn...',
    '.nnnsmmmmmmmmmnn....',
    '.nnnsmmmmmmmmmnn....',
    '.nnnssmmmmmmmlnn....',
    '.nnnnssmmmrmmlnn....',
    '.nnnn.sssmmmmnn.....',
    '.nnnn...ssss.n......'
  ], { n: '#231a28', b: '#5a4a6e', m: '#f3bd98', l: '#ffe0c2', s: '#b87a5e', r: '#c4485a' });
  function grenat(g, t, j) {
    const s = Math.round(Math.sin(t * 2.1 + 1) * .6), O = ['#a8481c', '#e2712a', '#ffa45c'], h = Math.sin(t * 1.7);
    /* longs cheveux noirs */
    g.poly([[-9, -40], [2, -40], [0, -14], [-6 + h, -9], [-12 + h, -12]], '#231a28'); g.ligne(-7, -36, -9 + h, -14, '#5a4a6e'); g.r(-10, -22, 9, 2, '#e8dcc6');
    for (const x of [-3, 3]) { membre(g, [[x, -17], [x, -6]], 5, O[0], O[1]); g.r(x - 3, -6, 6, 6, '#f1e6d2'); g.r(x - 3, -6, 2, 6, '#b9a892'); g.r(x - 3, -1, 8, 1, CUIR[1]); }
    const br = (x, dx) => { const k = j ? [[x, -27 - s], [x + dx, -30], [x + dx * 1.3, -38 - Math.sin(t * 9 + 1) * 1.5]] : [[x, -27 - s], [x + dx * .7, -22], [x + dx * .3, -17]]; membre(g, k, 4, '#cfc3b2', '#fffaf0'); g.disc(x + dx * .3, -27 - s, 3, '#fffaf0'); g.r(k[2][0] - 2, k[2][1] - (j ? 4 : 0), 4, 4, '#a83a42'); };
    br(5, 5); g.r(-5, -30 - s, 11, 6, '#fffaf0'); g.r(-5, -26 - s, 11, 11 + s, O[1]); g.r(-5, -26 - s, 3, 11 + s, O[0]); g.r(4, -25 - s, 1, 8, O[2]); g.r(-4, -30 - s, 2, 5, O[1]); g.r(4, -30 - s, 2, 5, O[1]); g.r(-5, -18, 11, 2, CUIR[1]); g.r(1, -18, 2, 2, '#ffdf94');
    g.r(1, -27 - s, 2, 3, '#7df0cf', 1); br(-5, -5); g.b(T_GRENAT, -9, -46 - s); yeux(g, -2, 4, -36 - s, '#5a3426', cligne(t, 1.3));
  }

  /* ---------- Steiner ---------- */
  /* rage : il saute sur place dans un bruit de casseroles */
  function steiner(g, t, j, rage) {
    const f = t * 17, s = Math.round(Math.sin(t * 1.9 + 2) * .7), b = rage ? Math.round(Math.abs(Math.sin(f)) * 5 * rage) : 0, lev = k => rage ? Math.max(0, Math.sin(f + k)) * 7 * rage : 0, Y = -b;
    /* épée large dans le dos */
    const e = rage ? Math.sin(f) * 3 : 0; if (!j) { g.poly([[-12, Y - 20], [-8, Y - 17], [-19 + e, Y - 62], [-23 + e, Y - 66], [-24 + e, Y - 61]], AC[2]); g.ligne(-10, Y - 19, -22 + e, Y - 62, AC[3]); }
    /* jambières */
    for (const [x, k] of [[-6, 0], [6, 3.14]]) { const u = Y * .4 - lev(k); g.r(x - 4, u - 14, 8, 12, AC[1]); g.r(x - 4, u - 14, 2, 12, AC[0]); g.r(x + 2, u - 13, 1, 10, AC[3]); g.disc(x, u - 11, 3, AC[2]); g.r(x - 1, u - 13, 2, 1, AC[3]); g.poly([[x - 5, u], [x - 4, u - 4], [x + 4, u - 4], [x + 9, u]], AC[2]); g.r(x - 5, u - 1, 13, 1, AC[0]); g.r(x + 1, u - 4, 4, 1, AC[3]); }
    /* bras arrière */
    const br = (x, d, k) => { const m = rage ? [[x, Y - 31], [x + d * 7, Y - 33 - Math.sin(f + k) * 6], [x + d * 8, Y - 42 - Math.sin(f + k) * 8]] : j ? [[x, Y - 31], [x + d * 5, Y - 35], [x + d * 6, Y - 45 - Math.sin(t * 8 + 2) * 1.5]] : [[x, Y - 31], [x + d * 3, Y - 24], [x + d * 2, Y - 18]]; membre(g, m, 6, AC[0], AC[1]); const [X, Z] = m[2]; g.disc(X, Z, 3, AC[2]); g.r(X - 2, Z - 2, 3, 1, AC[3]); if (j && d > 0 && !rage) { g.r(X - 4, Z - 5, 9, 2, '#c98f3a'); g.poly([[X - 2, Z - 5], [X + 3, Z - 5], [X + 3, Z - 30], [X + 1, Z - 34], [X - 2, Z - 30]], AC[2]); g.r(X, Z - 30, 1, 25, AC[3]); } };
    br(11, 1, 0);
    /* tassettes, tonneau d'acier */
    g.poly([[-11, Y - 21], [11, Y - 21], [14, Y - 11], [-14, Y - 11]], AC[1]); for (const x of [-8, 0, 8]) g.r(x - 1, Y - 20, 1, 9, AC[0]); g.r(-13, Y - 12, 27, 1, AC[3]); g.r(-11, Y - 21, 22, 2, CUIR[1]); g.r(-1, Y - 21, 4, 2, '#ffdf94');
    g.oval(0, Y - 29 - s * .5, 13, 10, AC[0]); g.oval(1, Y - 29 - s * .5, 12, 9, AC[1]); g.oval(3, Y - 31 - s * .5, 8, 6, AC[2]); g.oval(5, Y - 33 - s * .5, 4, 2, AC[3]); g.r(1, Y - 37, 1, 16, AC[0]); g.r(-10, Y - 26, 21, 1, AC[0]); for (const x of [-9, -5, 6, 10]) g.r(x, Y - 24, 1, 1, AC[3]); g.r(-8, Y - 31, 3, 1, '#a87858'); g.r(5, Y - 23, 4, 1, '#a87858');
    br(-11, -1, 2.2); for (const x of [-12, 12]) { g.disc(x, Y - 34, 5, AC[0]); g.disc(x + .6, Y - 35, 4, AC[2]); g.r(x - 1, Y - 38, 4, 1, AC[3]); g.r(x, Y - 32, 1, 1, AC[0]); }
    /* tête : heaume, gros sourcils, gros nez, mâchoire carrée */
    const h = Y - 40 - s, R = rage ? ['#8a3a30', '#d06a50', '#f09a78'] : ['#7e4c38', '#b97a56', '#dba27a']; g.r(-7, h - 1, 15, 4, AC[1]); g.r(-7, h - 1, 15, 1, AC[3]);
    g.r(-6, h - 12, 14, 12, R[1]); g.r(-6, h - 12, 3, 12, R[0]); g.r(5, h - 9, 2, 5, R[2]); g.r(-4, h - 1, 11, 1, R[0]);
    g.r(-2, h - 9, 2, 2, '#fff8ee'); g.r(5, h - 9, 2, 2, '#fff8ee'); g.r(-1, h - 9, 1, 2, '#1a1216'); g.r(6, h - 9, 1, 2, '#1a1216'); g.ligne(-4, h - 12, 1, h - 10, '#2a1a16', 2); g.ligne(8, h - 12, 4, h - 10, '#2a1a16', 2);
    g.r(1, h - 9, 4, 5, R[2]); g.r(1, h - 5, 4, 1, R[0]); if (rage || j) { g.r(-1, h - 4, 7, 3, '#4a1218'); g.r(0, h - 4, 5, 1, '#fff8ee'); } else g.r(-1, h - 3, 6, 1, '#5a2a22'); for (const x of [-3, -1, 1, 3, 5]) g.r(x, h - 1, 1, 1, '#5a3a30');
    g.dome(1, h - 11, 9, AC[0]); g.dome(1, h - 12, 8, AC[1]); g.dome(3, h - 14, 5, AC[2]); g.r(3, h - 19, 3, 1, AC[3]); g.r(-9, h - 12, 21, 2, AC[2]); g.r(-9, h - 12, 21, 1, AC[3]); g.r(-8, h - 11, 3, 9, AC[1]); g.r(-8, h - 11, 1, 9, AC[0]); g.poly([[-1, h - 20], [2, h - 27], [4, h - 20]], AC[2]); g.r(1, h - 25, 1, 5, AC[3]); for (const x of [-5, 0, 5]) g.r(x, h - 14, 1, 1, AC[0]);
  }

  /* ---------- Freyja ---------- */
  function freyja(g, t, j) {
    const s = Math.round(Math.sin(t * 1.8 + 3) * .6), R = ['#6e1e2a', '#b0343c', '#e4685c'], v = Math.sin(t * 3) * 2, F = ['#8d8796', '#cfc9d2', '#f6f2f4'];
    /* queue et son nœud */
    let a = [-6, -14]; for (const p of [[-13, -8], [-20, -8 + v * .4], [-25, -14 + v]]) { g.ligne(...a, ...p, F[0], 2); a = p; } g.poly([[-22, -13 + v], [-29, -17 + v], [-28, -9 + v]], '#a45ac0'); g.poly([[-24, -12 + v], [-18, -17 + v], [-19, -9 + v]], '#c98ae0');
    /* lance */
    const LX = j ? 17 : 14, LY = j ? -14 - Math.sin(t * 9 + 3) * 2 : 0; g.ligne(LX, LY - 2, LX, LY - 58, '#7a5a34', 2); g.ligne(LX, LY - 2, LX, LY - 58, '#c9a05c'); g.poly([[LX - 4, LY - 56], [LX + 1, LY - 72], [LX + 6, LY - 56], [LX + 1, LY - 60]], AC[2]); g.ligne(LX + 1, LY - 71, LX + 1, LY - 58, AC[3]); g.r(LX - 3, LY - 57, 8, 2, '#c98f3a');
    /* jambes, long manteau */
    for (const x of [-3, 4]) { g.r(x - 2, -8, 4, 7, F[1]); g.r(x - 2, -8, 1, 7, F[0]); g.r(x - 3, -2, 8, 2, F[1]); }
    g.poly([[-6, -34], [7, -34], [10, -8], [12, -6], [-13 + v * .5, -6], [-10, -14]], R[1]); g.poly([[-6, -34], [-3, -34], [-5, -6], [-13 + v * .5, -6], [-10, -14]], R[0]); g.poly([[3, -24], [6, -24], [8, -6], [2, -6]], '#e8d6b0'); g.r(-12, -7, 24, 1, '#ffdf94'); g.r(-7, -21, 15, 2, '#c98f3a'); g.r(1, -21, 3, 2, '#fff2c0');
    membre(g, [[7, -31 - s], [11, -26], [LX, j ? LY - 22 : -25]], 4, R[0], R[1]); g.r(LX - 2, (j ? LY - 22 : -25) - 2, 5, 4, F[2]);
    membre(g, j ? [[-6, -31 - s], [-11, -33], [-13, -41]] : [[-6, -31 - s], [-9, -25], [-7, -19]], 4, R[0], R[2]); g.r(j ? -15 : -9, j ? -45 : -19, 4, 4, F[2]);
    /* museau, cheveux d'argent, grand chapeau */
    const h = -34 - s; g.r(-8, h - 8, 5, 14, F[1]); g.r(-8, h - 8, 1, 14, F[0]); g.oval(1, h - 5, 7, 6, F[1]); g.oval(3, h - 3, 6, 4, F[2]); g.poly([[5, h - 8], [14, h - 3], [13, h], [5, h + 1]], F[2]); g.r(13, h - 3, 2, 2, '#e07a8a'); g.r(7, h, 5, 1, F[0]); g.r(3, h - 6, 2, 2, '#3a8a6a'); g.r(3, h - 7, 3, 1, '#2a1a26');
    g.poly([[-15, h - 5], [-10, h - 10], [12, h - 12], [20, h - 9], [12, h - 7], [-6, h - 6]], R[1]); g.poly([[-8, h - 9], [-4, h - 19], [4, h - 21], [10, h - 11]], R[1]); g.poly([[-8, h - 9], [-4, h - 19], [-1, h - 19], [-3, h - 9]], R[0]); g.ligne(4, h - 20, 9, h - 12, R[2]); g.r(-8, h - 11, 18, 2, '#ffdf94'); g.poly([[-6, h - 12], [-18, h - 20], [-13, h - 9]], '#f6e9d0'); g.ligne(-8, h - 12, -16, h - 18, '#c9b493');
  }

  /* ---------- Kweena ---------- */
  function kweena(g, t, j) {
    const s = Math.round(Math.sin(t * 2.4 + 4) * .8), C = ['#c99a8c', '#f6d9c8', '#fff3ea'], l = Math.sin(t * 2.4) * 2;
    /* fourchette géante */
    const F = j ? -12 - Math.sin(t * 9) * 2 : 0; g.ligne(16, F - 2, 16, F - 44, '#8a93a6', 2); g.ligne(16, F - 2, 16, F - 44, '#eef5fb'); g.r(11, F - 46, 12, 3, '#c3cbd8'); for (const x of [11, 16, 21]) { g.r(x, F - 56, 2, 11, '#c3cbd8'); g.r(x, F - 56, 1, 11, '#ffffff'); }
    for (const x of [-6, 5]) { g.r(x - 3, -5, 8, 5, '#d98a3a'); g.r(x - 3, -5, 8, 1, '#ffc06a'); }
    g.oval(0, -14, 14, 11, '#a8486a'); g.oval(1, -15, 13, 10, '#e07a96'); g.poly([[-6, -24], [9, -24], [12, -5], [-7, -5]], '#fffaf0'); g.poly([[-6, -24], [-4, -24], [-5, -5], [-7, -5]], '#d6c8b8'); for (let x = -6; x < 12; x += 4) g.r(x, -5, 2, 2, '#ffd573'); g.r(-13, -18, 27, 2, '#ffd573'); g.disc(3, -11, 2, '#7dbd78');
    membre(g, [[11, -21], [15, -18], [16, j ? F - 20 : -20]], 4, C[0], C[1]); g.disc(16, j ? F - 20 : -20, 2, C[2]); membre(g, j ? [[-11, -21], [-16, -24], [-17, -31]] : [[-11, -21], [-15, -16], [-13, -11]], 4, C[0], C[1]); g.disc(j ? -17 : -13, j ? -32 : -10, 2, C[2]);
    /* tête ronde, langue pendante, toque */
    const h = -28 - s; g.oval(0, h - 3, 12, 9, C[0]); g.oval(1, h - 4, 11, 8, C[1]); g.oval(4, h - 7, 6, 3, C[2]); for (const x of [-3, 6]) { g.r(x, h - 7, 2, 3, '#22161c'); g.r(x, h - 7, 1, 1, '#ffffff', .4); } g.r(-6, h - 3, 3, 2, '#f0a090'); g.r(9, h - 3, 3, 2, '#f0a090');
    g.r(-3, h - 1, 11, 2, '#5a1a26'); g.poly([[-1, h], [6, h], [7 + l * .5, h + 9], [3 + l, h + 13], [-1 + l * .5, h + 9]], '#d9405a'); g.ligne(2, h + 1, 3 + l * .8, h + 10, '#ff8a96');
    g.r(-9, h - 13, 20, 4, '#e9ddd0'); g.r(-9, h - 13, 20, 1, '#ffffff'); for (const [x, y, r] of [[-7, -18, 5], [8, -18, 5], [0, -20, 6]]) { g.disc(x, h + y + 1, r, '#d6c8b8'); g.disc(x + 1, h + y, r - 1, '#fffaf0'); }
  }

  /* ---------- Eiko ---------- */
  const T_EIKO = motif([
    '......vvvv........',
    '....vvwwwvvvv.....',
    '...vwwwvvvwwvv....',
    '..uvwvvvvvvvvvv...',
    '..uvvvvmvvvvvvvv..',
    '.uuvvvmmmvvmvvvv..',
    '.uuvvmmmmmmmmvvv..',
    '.uuvmmmmmmmmmmvv..',
    '.uuvmmmmmmmmmmv...',
    '.uuvsmmmmmmmmmv...',
    '..uvssmmmrrmmlv...',
    '..uv.sssmmmmmv....',
    '......ssssss......'
  ], { u: '#3a2c78', v: '#6a56b8', w: '#a898ec', m: '#f6c29c', l: '#ffe2c6', s: '#bd7f62', r: '#c4485a' });
  function eiko(g, t, j) {
    const s = Math.round(Math.sin(t * 2.7 + 5) * .6), a = Math.sin(t * (j ? 16 : 3)) * 2;
    /* petites ailes */
    for (const [d, c] of [[-1, '#ffffff'], [-1, '#d8dcf0']]) g.poly([[-4, -16], [-13 + (c === '#ffffff' ? 0 : 3), -21 + a], [-12, -15 + a * .5], [-9, -11]], c);
    for (const x of [-3, 2]) { g.r(x - 1, -7, 4, 6, '#f6c29c'); g.r(x - 1, -7, 1, 6, '#bd7f62'); g.r(x - 2, -3, 6, 3, '#d9574a'); g.r(x - 2, -3, 6, 1, '#ff9a7a'); }
    g.poly([[-4, -18], [5, -18], [8, -6], [-7, -6]], '#f0b93c'); g.poly([[-4, -18], [-2, -18], [-4, -6], [-7, -6]], '#b47c22'); g.r(-7, -7, 15, 1, '#fff2c0'); g.r(-4, -18, 9, 5, '#3aa89a'); g.r(-4, -18, 2, 5, '#1f6e68');
    for (const d of [1, -1]) { const x = d * 5, m = j ? [[x, -16], [x + d * 4, -19], [x + d * 5, -26 - a * .5]] : [[x, -16], [x + d * 3, -13], [x + d * 3, -9]]; membre(g, m, 3, '#1f6e68', '#3aa89a'); g.r(m[2][0] - 1, m[2][1] - (j ? 3 : 0), 3, 3, '#f6c29c'); }
    /* gros nœud jaune, corne */
    const h = -30 - s; for (const d of [-1, 1]) { g.poly([[-3, h + 2], [-3 + d * 11, h - 4 + a * .4], [-3 + d * 10, h + 5]], '#c98f1c'); g.poly([[-3, h + 1], [-3 + d * 10, h - 4 + a * .4], [-3 + d * 9, h + 3]], '#ffd84a'); }
    g.b(T_EIKO, -8, h); yeux(g, -2, 4, h + 7, '#2f9a7a', cligne(t, 2.4)); g.r(-5, h - 1, 4, 4, '#fff2a0'); g.poly([[0, h + 6], [2, h - 2], [4, h + 6]], '#fff6e6'); g.r(2, h, 1, 6, '#d9c4a4');
  }

  /* ---------- Tarask ---------- */
  function tarask(g, t, j) {
    const s = Math.round(Math.sin(t * 1.5 + 6) * .7), B = ['#4a6a80', '#7ea2b4', '#b8d4dc'], K = ['#4a5030', '#7a8248', '#aab070'], M = ['#7e2418', '#c8442a', '#f28246'], u = Math.sin(t * 1.9);
    for (const [x, c] of [[-4, 0], [5, 1]]) { membre(g, [[x, -23], [x + (c ? 2 : -2), -12], [x + (c ? 1 : -1), -4]], 7, '#8a7a5c', '#cbb98e'); g.r(x - 4 + c, -5, 9, 5, CUIR[1]); g.r(x - 4 + c, -5, 9, 1, CUIR[2]); g.r(x - 4 + c, -1, 11, 1, CUIR[0]); }
    const br = (x, d, haut) => { const m = haut ? [[x, -40 - s], [x + d * 6, -43], [x + d * 7, -53 - Math.sin(t * 7) * 1.5]] : [[x, -40 - s], [x + d * 5, -32], [x + d * 3, -24]]; membre(g, m, 5, B[0], B[1]); const [X, Y] = m[2]; g.r(X - 3, Y - 2, 6, 5, CUIR[1]); g.r(X - 3, Y - 2, 6, 1, CUIR[2]); if (d > 0) for (const i of [-2, 0, 2]) g.ligne(X + i, Y + (haut ? -3 : 3), X + i + d * 2, Y + (haut ? -11 : 10), AC[3]); else g.r(X - 2, Y + (haut ? -5 : 2), 4, 4, B[1]); };
    br(8, 1, j); g.poly([[-9, -44 - s], [10, -44 - s], [7, -23], [-6, -23]], B[1]); g.r(1, -41, 1, 14, B[0]); g.r(-3, -33, 9, 1, B[0]); g.r(3, -40, 4, 1, B[2]); g.poly([[-9, -44 - s], [-2, -44 - s], [-3, -22], [-9, -20]], K[1]); g.poly([[-9, -44 - s], [-6, -44 - s], [-7, -21], [-9, -20]], K[0]); g.poly([[5, -44 - s], [10, -44 - s], [9, -21], [6, -22]], K[2]); g.r(-7, -25, 15, 3, '#d8c08a'); g.r(-7, -25, 15, 1, '#fff2c8'); g.poly([[-7, -24], [-3, -24], [-7 + u, -13], [-10 + u, -14]], '#d8c08a');
    br(-8, -1, 0);
    /* tignasse rouge qui cache les yeux */
    const h = -46 - s; g.r(-3, h, 8, 3, B[0]); g.r(-5, h - 11, 13, 12, B[1]); g.r(-5, h - 11, 3, 12, B[0]); g.r(3, h - 3, 4, 1, '#2a3a48'); g.poly([[7, h - 6], [10, h - 3], [7, h - 2]], B[2]);
    for (const [x0, y0, x1, y1, w] of [[-4, -10, -14, 8, 5], [-6, -12, -17, -1, 5], [-5, -14, -16, -9, 5], [0, -15, -9, -20, 5], [3, -15, 3, -22, 5], [6, -14, 12, -18, 4], [7, -12, 14, -9, 4], [-4, -9, -9, 13, 4]]) { g.ligne(x0, h + y0, x1 + u * .6, h + y1, M[0], w); g.ligne(x0 + .5, h + y0 - .5, x1 + u * .6 + .5, h + y1 - .5, M[1], w - 1); g.ligne(x0 + 1, h + y0 - 1, lerp(x0, x1, .7) + u * .4, h + lerp(y0, y1, .7) - 1, M[2]); }
    g.dome(1, h - 9, 8, M[1]); g.r(-6, h - 10, 15, 4, M[1]); for (const x of [-5, -1, 3, 7]) g.poly([[x - 1, h - 7], [x + 3, h - 7], [x + 1, h - 2]], M[x & 2 ? 1 : 2]); g.r(-7, h - 12, 16, 2, K[2]); g.r(-7, h - 11, 16, 1, K[0]);
  }

  const D = { djidane, grenat, steiner, freyja, kweena, eiko, tarask };
  return {
    /* ordre du salut : [clé, nom, hauteur] */
    TOUS: [['djidane', 'Djidane', 47], ['grenat', 'Grenat', 47], ['steiner', 'Steiner', 68], ['eiko', 'Eiko', 37], ['freyja', 'Freyja', 57], ['kweena', 'Kweena', 55], ['tarask', 'Tarask', 70]],
    dessine(g, qui, { x, y, t, joie = 0, rage = 0, dir = 1, ombre }) {
      if (ombre) { g.o = .32; g.oval(x, y, 13, 2, '#0a0a12'); g.o = 1; }
      buf.vide(); buf.ox = X0; buf.oy = Y0; D[qui](buf, t, joie, rage); contour(g, buf, x - X0, y - Y0, dir < 0, '#17131f');
    }
  };
})();
