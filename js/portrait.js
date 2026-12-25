'use strict';
/* La tête d'Amayas, dessinée à la main, qui cligne des yeux et change d'humeur.
   humeur : 'calme' | 'content' | 'rate' | 'fou' */
const Portrait = (() => {
  const W = 72, H = 72, P = ['#5f3230', '#94533f', '#c98560', '#ebb084', '#ffd6a8'], T = ['#130d14', '#2a1a20', '#4a2d2a', '#7a4c39', '#b5794f'], C = ['#121a38', '#22335f', '#3a5596', '#6f90cf'];
  /* une boucle : ombre, volume, reflet en virgule */
  function boucle(p, x, y, r, k = 0, s = 1) {
    p.disc(x, y, r, T[0]); p.disc(x, y - 1, r - 1, T[1 + k]);
    const arc = (R, a, b, c) => { const n = Math.ceil(R * 3); for (let i = 0; i <= n; i++) { const q = a + (b - a) * i / n; p.r(x + s * Math.cos(q) * R - .5, y - 1 + Math.sin(q) * R - .5, 1, 1, c); } };
    arc(r - 1.4, 2.9, 5.9, T[2 + k]); arc(r - 1.4, 3.9, 5.2, T[Math.min(4, 3 + k)]); if (r > 3) { arc(r - 3, 3.3, 7.4, T[0]); arc(r - 4, 3.3, 5.6, T[2 + k]); }
  }
  const derriere = new Pix(W, H), devant = new Pix(W, H), corps = new Pix(W, H);
  let pret = 0; const liste = document.getElementsByClassName('tete');
  function construit() {
    pret = 1; let p = corps;
    /* cou et chemise */
    p.poly([[28, 50], [46, 54], [46, 66], [28, 66]], P[1]); p.poly([[36, 56], [46, 55], [46, 66], [38, 66]], P[2]); p.poly([[28, 50], [44, 58], [40, 62], [28, 58]], P[0]);
    p.poly([[4, 72], [9, 64], [26, 58], [38, 68], [47, 59], [62, 64], [67, 72]], C[1]); p.poly([[4, 72], [9, 64], [18, 61], [16, 72]], C[0]); p.poly([[50, 61], [62, 64], [67, 72], [54, 72]], C[2]); p.ligne(50, 61, 62, 64, C[3]); p.ligne(62, 64, 66, 71, C[3]);
    p.poly([[25, 56], [30, 55], [39, 67], [33, 72], [24, 62]], C[2]); p.ligne(29, 55, 38, 67, C[3]); p.poly([[48, 57], [51, 60], [47, 71], [40, 67]], C[2]); p.ligne(48, 57, 41, 67, C[3]); p.poly([[33, 60], [44, 60], [39, 67]], P[2]); p.r(39, 68, 2, 4, C[0]);
    /* visage de trois quarts */
    p.poly([[23, 24], [52, 22], [55, 30], [55, 40], [54, 49], [50, 56], [44, 60], [37, 59], [29, 53], [24, 44]], P[2]);
    p.poly([[23, 24], [32, 24], [31, 40], [33, 50], [38, 59], [29, 53], [24, 44]], P[1]); p.poly([[42, 24], [52, 23], [54, 32], [53, 43], [47, 44], [44, 34]], P[3]); p.r(48, 26, 4, 3, P[4]);
    /* oreille */
    p.oval(23, 38, 4, 6, P[0]); p.oval(23, 38, 3, 5, P[1]); p.oval(23, 38, 1, 3, P[0]); p.r(20, 35, 1, 5, P[2]);
    /* pommettes */
    p.oval(35, 44, 4, 2, P[2]); p.oval(51, 43, 2, 2, P[4]);
    /* barbe courte : favoris, joue dégradée, menton */
    p.poly([[26, 40], [28, 40], [30, 47], [34, 51], [38, 51], [41, 48], [51, 47], [53, 49], [50, 57], [44, 61], [37, 60], [29, 54], [25, 46]], T[1]);
    p.poly([[33, 53], [38, 53], [42, 50], [50, 49], [52, 50], [49, 56], [44, 60], [38, 59]], T[2]);
    for (let y = 40; y < 54; y++) for (let x = 27; x < 41; x++) { const d = x - (28 + Math.pow((y - 40) / 13, 1.5) * 11); if (d > 0 && d < 3 && (x + y) % 2 === 0) p.r(x, y, 1, 1, d < 1.6 ? T[2] : P[1]); }
    p.r(45, 58, 4, 1, T[3]); p.r(49, 55, 2, 2, T[3]); p.r(51, 51, 1, 3, T[3]); p.r(43, 47, 7, 1, T[1]); p.r(41, 48, 2, 1, T[1]);
    /* nez */
    p.poly([[45, 32], [47, 32], [50, 42], [48, 45], [43, 44], [45, 40]], P[3]); p.ligne(45, 32, 45, 40, P[2]); p.ligne(47, 33, 49, 41, P[4]); p.r(43, 43, 2, 2, P[1]); p.r(44, 45, 5, 1, P[1]); p.r(48, 41, 2, 2, P[4]);
    /* cheveux : masse arrière puis boucles une à une, plus claires côté lumière */
    p = derriere; p.oval(37, 18, 20, 13, T[0]); p.oval(24, 26, 8, 12, T[0]);
    for (const [x, y, r, k, s] of [[18, 31, 4, 0, 1], [16, 25, 5, 0, -1], [18, 17, 5, 0, 1], [24, 11, 5, 0, 1], [32, 7, 5, 0, -1], [41, 6, 5, 0, 1], [49, 9, 5, 0, 1], [56, 14, 5, 1, -1], [58, 21, 4, 1, 1], [20, 37, 3, 0, 1]]) boucle(p, x, y, r, k, s);
    p = devant;
    for (const [x, y, r, k, s] of [[23, 30, 4, 0, -1], [22, 23, 5, 0, 1], [27, 17, 5, 0, -1], [34, 13, 5, 0, 1], [43, 12, 5, 0, -1], [51, 15, 5, 1, 1], [55, 22, 4, 1, -1], [29, 25, 4, 0, 1], [32, 20, 5, 0, -1], [40, 19, 5, 1, 1], [48, 20, 4, 1, -1], [36, 25, 4, 1, -1], [43, 25, 3, 1, 1], [52, 26, 3, 1, 1]]) boucle(p, x, y, r, k, s);
    /* mèches folles */
    for (const [a, b, c, d] of [[14, 14, 12, 11], [28, 3, 26, 1], [46, 2, 49, 1], [61, 11, 63, 9], [12, 28, 10, 30]]) p.ligne(a, b, c, d, T[1], 2);
    p.ligne(26, 33, 26, 41, T[1], 2); p.r(36, 29, 1, 2, T[1]); p.r(37, 30, 1, 2, T[2]); p.r(46, 27, 1, 3, T[2]); p.r(47, 29, 1, 1, T[3]);
  }
  function visage(p, humeur, t) {
    const clin = t % 3.7 < .13 || (t % 7.4 > .3 && t % 7.4 < .42), O = '#1a1014';
    const sourcil = { calme: [0, 0, 0, 0], content: [-1, -1, -1, -1], rate: [1, -2, -2, 1], fou: [-2, -1, -1, -2] }[humeur];
    p.ligne(32, 33 + sourcil[0], 41, 32 + sourcil[1], T[0], 2); p.ligne(47, 32 + sourcil[2], 53, 33 + sourcil[3], T[0], 2);
    for (const [x, w] of [[34, 7], [48, 5]]) {
      p.r(x - 1, 36, w + 1, 1, P[1]);
      if (humeur === 'content' || clin) { const m = Math.floor(w / 2); p.r(x, 39, w, 1, O); if (humeur === 'content') { p.r(x, 39, w, 1, P[1]); p.ligne(x, 39, x + m, 37, O); p.ligne(x + m, 37, x + w - 1, 39, O); } continue; }
      p.r(x, 36, w, 5, '#fff4e6'); p.r(x, 36, w, 1, O); p.r(x - 1, 37, 1, 2, O); p.r(x + w, 37, 1, 2, O); p.r(x, 40, 1, 1, P[2]); p.r(x + w - 1, 40, 1, 1, P[2]); p.r(x + 1, 41, w - 2, 1, P[1]);
      const X = x + Math.floor(w / 2) + (humeur === 'fou' ? -1 : 0) + Math.round(Math.sin(t * .7) * .7); p.r(X - 1, 36, 4, 5, '#4a2816'); p.r(X, 37, 2, 3, O); p.r(X + 1, 39, 2, 1, '#a5683a'); p.r(X - 1, 37, 1, 1, '#ffffff', .4); p.r(X, 36, 2, 1, O);
      if (humeur === 'fou') p.r(X, 38, 1, 1, '#8df5d2', 1);
    }
    /* bouche */
    if (humeur === 'calme') { p.ligne(40, 52, 45, 53, O); p.ligne(45, 53, 50, 51, O); p.r(42, 54, 6, 1, '#b4614f'); }
    else if (humeur === 'rate') { p.ligne(40, 54, 45, 52, O); p.ligne(45, 52, 50, 54, O); p.r(43, 54, 5, 1, '#b4614f'); p.r(56, 30, 2, 3, '#a9dcf0', .4); p.r(56, 33, 3, 2, '#d9f4ff', .4); }
    else { p.poly([[39, 50], [51, 49], [50, 54], [46, 57], [42, 55]], O); p.poly([[40, 50], [51, 49], [50, 52], [41, 52]], '#fff8ee'); p.r(43, 55, 4, 1, '#c25b4e'); }
  }
  return {
    W, H,
    dessine(p, humeur = 'calme', t = 0) {
      if (!pret) construit();
      const y = Math.round(Math.sin(t * 2) * .7); p.b(derriere, 0, y); p.b(corps, 0, y); p.oy += y; visage(p, humeur, t); p.oy -= y; p.b(devant, 0, y);
    },
    /* toutes les têtes visibles dans la page */
    anime(humeur, t) { for (const c of liste) if (c.offsetParent !== null || c.closest('#bulle')) this.pose(c, c.dataset.humeur || humeur, t); },
    /* dans une balise canvas de la page, avec un fond de ciel */
    pose(c, humeur, t, fond = ['#1d3f5c', '#4f8296', '#f2b68a']) {
      if (!this.b) { this.b = new Pix(W, H); this.f = new Pix(W, H); }
      const p = this.f; p.vide(); p.r(0, 0, W, H, fond[0]); p.disc(50, 34, 34, mix(fond[0], fond[1], .5)); p.disc(52, 36, 25, fond[1]); p.disc(54, 38, 15, fond[2]);
      this.b.vide(); this.dessine(this.b, humeur, t); contour(p, this.b, 0, 1); const d = c.getContext('2d'); d.clearRect(0, 0, W, H); d.drawImage(p.a, 0, 0);
    }
  };
})();
