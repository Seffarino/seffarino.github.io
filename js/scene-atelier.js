'use strict';
/* L'atelier gothique : cinq maquettes 3D sur leurs socles, devant une mer de nuages */

/* arc brisé : demi-largeur w, naissance en y */
function ogive(p, x, y, w, c, em) { for (let d = 0; d < w * 1.732; d++) { const k = Math.round(Math.sqrt(Math.max(0, 4 * w * w - d * d)) - w); if (k > 0) p.r(x - k, y - d - 1, 2 * k + 1, 1, c, em); } }

/* Navire volant : coque de bois, rotors et fanions */
const Navire = (() => {
  let s = null;
  const B = ['#4a2c30', '#7d4a3a', '#b0704a', '#e2a868'];
  const construit = () => couche(84, 60, p => {
    p.poly([[-34, 30], [30, 30], [24, 42], [10, 49], [-16, 49], [-28, 41]], B[1]); p.poly([[-31, 37], [27, 37], [24, 42], [10, 49], [-16, 49], [-28, 41]], B[0]); for (let i = 0; i < 3; i++) p.ligne(-31 + i * 2, 33 + i * 3, 28 - i * 2, 33 + i * 3, i ? B[1] : B[2]); p.r(-35, 29, 66, 2, B[3]);
    p.poly([[30, 30], [40, 25], [30, 36]], B[2]); p.r(-36, 18, 20, 12, B[1]); p.r(-37, 16, 22, 3, B[3]); p.r(-33, 10, 13, 7, B[2]); p.poly([[-35, 10], [-26, 3], [-18, 10]], '#35588a'); p.ligne(-26, 3, -18, 10, '#7fa3d8'); for (const x of [-33, -28, -23]) p.r(x, 21, 3, 5, '#ffd884', 1); p.r(-29, 12, 3, 4, '#ffd884', 1);
    for (let i = 0; i < 5; i++) p.r(-8 + i * 7, 34, 2, 2, '#ffd884', 1); p.r(-7, 6, 2, 24, B[0]); p.r(13, 10, 2, 20, B[0]); p.r(-7, 6, 1, 24, B[2]); p.r(13, 10, 1, 20, B[2]); p.poly([[-5, 8], [9, 12], [-5, 24]], '#f4e6cc'); p.poly([[-5, 16], [2, 18], [-5, 24]], '#d8bd9c'); p.poly([[15, 12], [27, 17], [15, 26]], '#c8433c'); p.r(-10, 49, 6, 4, B[1]); p.r(4, 49, 6, 4, B[1]);
  });
  return {
    dessine(g, x, y, t, o = 1) {
      s = s || construit(); y += Math.sin(t * .9) * 2; g.b(s, x - 42, y, o); g.o = o;
      for (const [a, b, w] of [[-6, 5, 13], [14, 9, 11]]) { const k = Math.cos(t * 17 + a) * w; g.r(x + a - Math.abs(k), y + b, Math.abs(k) * 2 + 1, 1, '#fff2d6', .3); g.r(x + a - w, y + b - 1, w * 2 + 1, 1, '#e8d8c0'); g.r(x + a - 1, y + b - 2, 3, 2, '#e2a868'); }
      for (const [a, b] of [[-26, 2], [-6, 3]]) for (let i = 0; i < 6; i++) g.r(x + a - i, y + b - 3 + Math.sin(t * 5 + i * .8) * 1, 1, 3, '#d9463c');
      const r = Math.sin(t * 21) * 5; g.r(x - 39, y + 36 - Math.abs(r), 1, Math.abs(r) * 2 + 1, '#fff2d6', .3); g.o = 1;
    }
  };
})();

const Atelier = {
  par: .92, socles: [-150, -75, 0, 75, 150], objets: [-150, -75, 0, 75, 150], stand: -186, zone: [64, 122, 84], recul: 38, pan: .62, baies: [-187, -112, -37, 38, 113, 188],
  construit() {
    this.e = couche(620, 200, p => {
      p.grad(-310, 0, 620, 200, ['#3f86bd', '#77b4d6', '#bfe0e2', '#f7e6c2'], .72, 4); p.o = .22; p.disc(118, 40, 34, '#fff6d8', 1); p.o = 1; p.disc(118, 40, 13, '#fffbe6', 1);
      for (const [x, h, w] of [[-262, 70, 9], [-206, 52, 7], [-190, 86, 10], [-84, 58, 8], [-20, 78, 9], [-4, 60, 7], [92, 66, 9], [170, 90, 11], [190, 62, 7], [262, 72, 9]]) { p.r(x - w, 150 - h * .6, w * 2, 90, '#9cc3d2', .6); p.poly([[x - w, 150 - h * .6], [x, 150 - h * 1.35], [x + w, 150 - h * .6]], '#9cc3d2', .6); p.r(x + w - 3, 150 - h * .6, 3, 90, '#cfe0dc', .6); p.r(x - 1, 150 - h * .4, 2, 5, '#ffe9b0', .9); }
      [[-300, 60, 120, 3], [-120, 44, 90, 8], [30, 66, 130, 5], [180, 38, 110, 12]].forEach(([x, y, w, s]) => nuage(p, x, y, w, s, ['#8fbcd4', '#d5e8ea', '#ffffff']));
      [[-330, 128, 190, 4], [-190, 134, 170, 9], [-60, 126, 190, 2], [90, 134, 200, 7], [230, 128, 160, 11]].forEach(([x, y, w, s]) => nuage(p, x, y, w, s, ['#a9c6d6', '#e9ecdf', '#fffaf0'])); p.r(-310, 134, 620, 70, '#e2e6dc', .7);
      p.E.globalAlpha = .56; p.E.fillStyle = '#000'; p.E.fillRect(0, 0, 620, 200);
    });
    this.fond = couche(760, 270, p => {
      const P = ['#40364a', '#6a5a68', '#8f7c80', '#bda592', '#ecd3ae'], R = hasard(21);
      p.r(-380, 0, 760, 212, P[1]);
      for (let y = 0; y < 212; y += 11) for (let x = -392 + (y / 11 % 2) * 12; x < 380; x += 24) { const k = R(); p.r(x, y, 23, 10, k < .2 ? '#5f505f' : k < .8 ? P[1] : '#77666f'); p.r(x, y, 23, 1, P[2]); p.r(x, y + 10, 24, 1, P[0]); p.r(x + 23, y, 1, 10, P[0]); }
      p.r(-380, 0, 760, 9, P[0]);
      const VIT = ['#d9483f', '#2f66b8', '#f0b84a', '#2f9c8c', '#8a4fa0'];
      for (const x of this.baies) {
        ogive(p, x, 68, 31, P[0]); p.r(x - 31, 68, 63, 76, P[0]); ogive(p, x, 68, 29, P[3]); p.r(x - 29, 68, 59, 74, P[3]); ogive(p, x, 68, 27, P[2]); p.r(x - 27, 68, 55, 74, P[2]); ogive(p, x, 68, 24, P[0]); p.r(x - 24, 68, 49, 72, P[0]);
        p.trou(q => { ogive(q, x, 68, 23, '#000'); q.r(x - 23, 68, 47, 70, '#000'); });
        /* vitrail du haut */
        p.o = .82; for (let d = 0; d < 40; d++) { const k = Math.round(Math.sqrt(4 * 23 * 23 - d * d) - 23), y = 67 - d; if (k > 0) for (let i = -k; i <= k; i++) { const a = Math.atan2(y - 54, i), r = Math.hypot(i, y - 54), c = r < 3 ? '#ffe6a0' : r < 10 ? VIT[Math.floor((a + 3.1416) / .7855) % 2 ? 0 : 1] : VIT[(Math.floor((i + 40) / 6) + Math.floor(y / 6)) % 5]; p.r(x + i, y, 1, 1, c, .5); } } p.o = 1;
        p.anneau(x, 54, 11, 9, P[0]); p.r(x - 23, 67, 47, 2, P[2]); p.r(x - 23, 67, 47, 1, P[4]);
        p.r(x - 1, 69, 3, 69, P[2]); p.r(x - 1, 69, 1, 69, P[4]); for (const s of [-1, 1]) for (let y = 70; y < 138; y += 6) { p.o = .8; p.r(x + (s < 0 ? -23 : 20), y, 3, 5, VIT[(y / 2 + s + 5) % 5 | 0], .7); p.o = 1; }
        for (const y of [92, 115]) p.r(x - 20, y, 40, 1, '#4b4152'); p.r(x - 32, 138, 65, 5, P[3]); p.r(x - 32, 138, 65, 1, P[4]); p.r(x - 32, 143, 65, 2, P[0]);
      }
      /* soubassement et arcatures */
      p.r(-380, 145, 760, 67, '#5a4b5c'); p.r(-380, 145, 760, 3, P[3]); p.r(-380, 145, 760, 1, P[4]); for (let x = -370; x < 380; x += 25) { ogive(p, x, 172, 9, P[0]); p.r(x - 9, 172, 19, 34, P[0]); ogive(p, x, 173, 7, '#4c3f50'); p.r(x - 7, 173, 15, 32, '#4c3f50'); p.r(x + 11, 160, 3, 46, P[2]); p.r(x + 11, 160, 1, 46, P[3]); }
      /* colonnes et nervures */
      for (const x of [-225, ...this.socles, 225]) {
        for (const s of [-1, 1]) { let a = x, b = 60; for (let i = 1; i <= 12; i++) { const q = i / 12, X = x + s * 38 * q, Y = 60 - Math.sin(q * 1.571) * 56; p.ligne(a, b, X, Y, P[0], 7); a = X; b = Y; } a = x; b = 60; for (let i = 1; i <= 24; i++) { const q = i / 24, X = x + s * 38 * q, Y = 60 - Math.sin(q * 1.571) * 56; p.ligne(a, b, X, Y, P[2], 4); p.ligne(a, b - 1, X, Y - 1, P[4], 1); a = X; b = Y; } }
        p.cyl(x - 6, 60, 13, 152, [P[0], P[2], P[3], P[4], P[3], P[2], P[1], P[0]]); p.cyl(x - 9, 54, 19, 7, [P[1], P[3], P[4], P[3], P[2]]); p.r(x - 10, 52, 21, 2, P[4]); p.r(x - 9, 61, 19, 1, P[0]); p.r(x - 8, 204, 17, 8, P[2]); p.r(x - 8, 204, 17, 1, P[4]);
      }
      /* bannières au mur des extrémités */
      for (const [x, c] of [[-262, ['#7a2634', '#b83c42', '#e8776a']], [262, ['#22406e', '#35609c', '#79a3d8']]]) { p.r(x - 15, 26, 31, 2, LAITON[1]); p.r(x - 13, 28, 26, 48, c[1]); p.r(x - 13, 28, 5, 48, c[0]); p.r(x + 9, 28, 2, 48, c[2]); p.poly([[x - 13, 76], [x + 13, 76], [x, 87]], c[1]); p.r(x - 6, 40, 12, 12, LAITON[2]); p.r(x - 5, 41, 10, 10, c[0]); p.poly([[x - 4, 46], [x, 42], [x + 4, 46], [x, 50]], LAITON[2]); }
    });
    this.mil = couche(640, 270, p => {
      planchers(p, ['#75636f', '#4a3e52', '#292233'], 52); for (const y of [220, 231, 246]) p.r(-320, y, 640, 1, '#3a3044');
      p.poly([[-320, 226], [320, 226], [320, 250], [-320, 250]], '#74283a'); p.r(-320, 226, 640, 2, '#e0a848'); p.r(-320, 247, 640, 3, '#e0a848'); p.r(-320, 229, 640, 1, '#b84a4c'); for (let x = -314; x < 320; x += 24) p.poly([[x, 238], [x + 6, 233], [x + 12, 238], [x + 6, 243]], '#c25a50');
      /* socles */
      this.socles.forEach((x, i) => {
        const S = ['#4a3e52', '#8f7c80', '#ecd3ae']; p.boite(x - 26, 205, 52, 9, S); p.boite(x - 21, 190, 42, 16, S); p.boite(x - 25, 185, 50, 6, S); p.r(x - 17, 193, 34, 9, '#40364a'); p.r(x - 16, 194, 32, 7, '#2a2234'); const n = ['I', 'II', 'III', 'IV', 'V'][i]; p.txt(x - n.length * 2 + 1, 195, n, '#ffd27a', .8); p.oval(x, 184, 28, 4, '#3a3046'); p.oval(x, 183, 27, 3, '#c98f3a'); p.oval(x, 183, 25, 2, '#5a4b5c');
      });
      /* à gauche : table d'animation, planches épinglées */
      p.boite(-306, 92, 84, 44, BOIS); p.r(-303, 95, 78, 38, '#c9a57a'); for (let i = 0; i < 8; i++) { const x = -300 + i % 4 * 19, y = 98 + (i >> 2) * 18; p.r(x, y, 16, 14, '#fff8ea'); p.r(x, y + 13, 16, 1, '#a9875e'); const a = i * .785, s = Math.sin(a) * 4, c = '#3a4a78', o = y + 5; p.r(x + 7, o - 3, 3, 3, c); p.ligne(x + 8, o, x + 8, o + 3, c); p.ligne(x + 8, o + 3, x + 8 + s, o + 7, c); p.ligne(x + 8, o + 3, x + 8 - s, o + 7, c); p.ligne(x + 8, o + 1, x + 8 - s * .8, o + 3, c); p.ligne(x + 8, o + 1, x + 8 + s * .8, o + 3, c); p.r(x + 7, y - 1, 2, 2, '#d9463c'); }
      p.r(-304, 172, 96, 6, '#c08560'); p.r(-304, 172, 96, 1, '#ffd0a0'); p.r(-304, 177, 96, 2, BOIS[0]); for (const x of [-300, -218]) p.r(x, 178, 5, 34, BOIS[1]); p.r(-300, 198, 86, 4, BOIS[0]); p.boite(-292, 184, 34, 14, ['#7a2a3c', '#a5474a', '#e98a7a']); p.r(-250, 190, 26, 8, '#f4ead8'); p.r(-250, 192, 26, 1, '#b7a27f'); p.r(-250, 195, 26, 1, '#b7a27f');
      p.r(-296, 168, 36, 4, '#2b3242'); p.poly([[-298, 168], [-262, 168], [-256, 152], [-292, 152]], '#3d4658'); p.poly([[-294, 166], [-264, 166], [-259, 154], [-289, 154]], '#dff5ff', .85); p.ligne(-280, 162, -274, 156, '#3a4a78'); p.ligne(-274, 156, -270, 162, '#3a4a78'); p.ligne(-262, 156, -254, 146, '#e0a848', 2);
      p.r(-238, 166, 3, 6, LAITON[0]); p.r(-246, 169, 20, 3, LAITON[1]);
      /* à droite : poste de modélisation et plâtres */
      p.r(212, 172, 92, 6, '#c08560'); p.r(212, 172, 92, 1, '#ffd0a0'); p.r(212, 177, 92, 2, BOIS[0]); for (const x of [216, 296]) p.r(x, 178, 5, 34, BOIS[1]); p.boite(270, 180, 22, 32, ['#0e1118', '#1f2430', '#4e5a70']);
      p.boite(226, 128, 60, 40, ['#0c0e14', '#1a1e28', '#4e5a70']); p.r(229, 131, 54, 33, '#26303e'); p.r(250, 168, 12, 4, '#1a1e28'); p.r(242, 171, 28, 2, '#2b3242'); p.r(220, 169, 26, 3, '#3d4658'); p.r(221, 169, 24, 1, '#7d8aa0');
      p.boite(228, 104, 76, 5, BOIS); p.r(234, 109, 3, 7, BOIS[0]); p.r(294, 109, 3, 7, BOIS[0]); const Q = ['#a2949a', '#d8cbc0', '#fff6e6']; p.boite(232, 92, 12, 12, Q); p.disc(256, 97, 7, Q[0]); p.disc(257, 96, 5, Q[1]); p.disc(258, 94, 2, Q[2]); p.poly([[274, 84], [282, 104], [266, 104]], Q[1]); p.poly([[274, 84], [270, 104], [266, 104]], Q[0]); p.ligne(274, 84, 281, 103, Q[2]);
      p.oval(293, 99, 6, 4, Q[1]); p.r(288, 101, 11, 3, Q[0]); p.r(290, 94, 7, 1, Q[2]); p.r(293, 92, 1, 2, Q[1]); p.ligne(299, 99, 303, 95, Q[1], 2); p.anneau(286, 99, 3, 2, Q[1]);
      for (const x of [-187, 188]) { p.r(x - 1, 162, 3, 50, LAITON[0]); p.r(x - 8, 209, 17, 3, LAITON[1]); p.r(x - 6, 158, 13, 4, LAITON[1]); for (const s of [-5, 0, 5]) { p.r(x + s, 151, 2, 7, '#fff0d8'); p.r(x + s, 148, 2, 3, '#ffd27a', 1); } }
    });
    this.avant = couche(1040, 270, p => { const c = '#191322'; for (const x of [-398, 398]) { p.r(x - 24, 0, 48, 270, c); p.r(x - 24, 0, 1, 270, '#4c3f50'); p.r(x + 23, 0, 1, 270, '#4c3f50'); p.r(x - 32, 36, 64, 8, c); p.r(x - 32, 36, 64, 1, '#6a5a68'); } });
  },
  ext() { return this.e; },
  /* entre le ciel et le mur : le navire passe derrière les vitraux */
  derriere(g, t) { Navire.dessine(g, ((t * 13 + 420) % 820) - 410, 74, t); for (let i = 0; i < 4; i++) { const x = ((t * 8 + i * 17) % 700) - 350, y = 58 + (i & 1) * 7 + Math.sin(t + i) * 2, w = Math.sin(t * 7 + i * 1.7) > 0 ? -1 : 1; g.r(x - 2, y + w, 2, 1, '#54708a'); g.r(x, y, 1, 1, '#54708a'); g.r(x + 1, y + w, 2, 1, '#54708a'); } },
  n: 0,
  anime(g, t, dt, s) {
    this.n++; const on = s.sel;
    if (on >= 0) { const x = this.socles[on]; for (const [w, o] of [[30, .08], [20, .09]]) for (let y = 60; y < 184; y += 4) { const k = w * (.35 + .65 * (y - 60) / 124); g.add(x - k, y, k * 2, 4, '#fff0c8', o); } }
    this.socles.forEach((x, i) => { Maquettes.dessine(g, i, x, 184, t, dt, on === i, this.n); if (on === i) for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283 + t * .6; g.r(x + Math.cos(a) * 27, 184 + Math.sin(a) * 3, 2, 1, '#ffd27a', 1); } });
    /* zootrope : la bande dessinée court toute seule */
    const X = -236, Y = 150; g.oval(X, Y + 16, 15, 3, LAITON[0]); g.cyl(X - 15, Y, 30, 16, ['#3a2030', '#6e2f3c', '#a5474a', '#c8605a', '#8f3a40', '#4a2434']); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + t * 1.6 + Surprises.zoo, c = Math.cos(a); if (Math.sin(a) > 0) g.r(X + c * 14, Y + 2, Math.max(1, 2 * Math.sin(a)), 8, '#ffe9b0', 1); } g.oval(X, Y, 15, 3, LAITON[1]); g.oval(X, Y, 13, 2, '#ffe9b0', .9);
    /* écran de modélisation : un tore en fil de fer */
    const cx = 256, cy = 147, C = '#7df0cf'; g.r(229, 131, 54, 33, '#26303e', .6); for (let i = 0; i < 6; i++) g.r(229, 153 + i * 2, 54, 1, '#36465a', .5); g.r(230, 132, 9, 31, '#1d2530', .5); for (let i = 0; i < 5; i++) g.r(232, 134 + i * 5, 4, 3, ['#ff9d7a', '#ffd27a', C, '#8fc0ff', '#d6a6ff'][i], .8);
    const P = (u, v) => { const a = u / 9 * 6.283, b = v / 5 * 6.283, r = 10 + 4.5 * Math.cos(b), x = Math.cos(a) * r, y = 4.5 * Math.sin(b), z = Math.sin(a) * r, A = t * .7, X1 = x * Math.cos(A) + z * Math.sin(A), Z = -x * Math.sin(A) + z * Math.cos(A); return [cx + 3 + X1, cy + y * .8 + Z * .55]; };
    for (let u = 0; u < 9; u++) for (let v = 0; v < 5; v++) { const p = P(u, v), q = P(u + 1, v), r = P(u, v + 1); g.ligne(...p, ...q, C, 1, .8); if (u % 2 === 0) g.ligne(...p, ...r, '#4fae9a', 1, .6); }
    for (const x of [-187, 188]) for (const q of [-5, 0, 5]) g.r(x + q, 147 - (Math.sin(t * 11 + q + x) > 0 ? 1 : 0), 1, 2, '#fff2c0', 1);
    if (Math.random() < dt * 7) souffle({ ou: 'atelier', x: -210 + Math.random() * 420, y: 50 + Math.random() * 120, vx: 3, vy: 3, v: 6, s: 1, c: '#fff0c8', o: .7, fum: 1, em: .8 });
    particules(g, dt, 'atelier');
  },
  lum(L, t, s) { const on = s.sel; L(-60, 90, 260, [.44, .5, .54], 1); L(130, 70, 250, [.6, .5, .36], 1); L(-187, 150, 80, [1.2, .74, .36], .9 + .06 * Math.sin(t * 9)); L(188, 150, 80, [1.2, .74, .36], .9 + .06 * Math.sin(t * 8 + 2)); L(256, 148, 70, [.3, .8, .7], .8); L(-270, 120, 90, [.9, .7, .5], .7); this.socles.forEach((x, i) => L(x + 10, 120, on === i ? 92 : 44, [1.05, .92, .72], on === i ? .8 : .22)); if (on >= 0) L(this.socles[on], 236, 80, [1, .8, .5], .8, 1.5); },
  prm() { return { amb: [.37, .35, .45], ray: [90, -20, .1], rc: [1, .92, .72], reflet: .3 }; }
};
