'use strict';
/* L'écran titre. L'île n'est pas encore codée : c'est un plan holographique dans la nuit.
   Une loupe de lumière suit la souris et montre le monde fini, tel qu'il sera à l'aube. */
const Titre = {
  r: 0, x: 0, y: 0, bouge: 0, panne: 0, cle: '',

  /* même dessin, plongé dans la nuit ; les zones réfléchissantes le restent */
  nuit(s, c, o) {
    const p = new Pix(s.w, s.h); p.A.drawImage(s.a, 0, 0); p.E.drawImage(s.e, 0, 0);
    p.A.globalCompositeOperation = p.E.globalCompositeOperation = 'source-atop'; p.A.globalAlpha = o; p.A.fillStyle = c; p.A.fillRect(0, 0, s.w, s.h); p.E.globalAlpha = .96; p.E.fillStyle = '#000'; p.E.fillRect(0, 0, s.w, s.h);
    for (const C of [p.A, p.E]) { C.globalCompositeOperation = 'source-over'; C.globalAlpha = 1; } return p;
  },
  /* plan filaire tiré du vrai bâtiment : on garde les arêtes */
  plan(s) {
    const p = new Pix(s.w, s.h), W = s.w, d = s.A.getImageData(0, 0, W, s.h).data, l = (x, y) => { const i = (y * W + x) * 4; return x < 0 || y < 0 || x >= W || y >= s.h || d[i + 3] < 128 ? -200 : d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; };
    for (let y = 0; y < s.h; y++) for (let x = 0; x < W; x++) {
      const v = l(x, y); if (v < 0) continue; const e = Math.max(v - l(x + 1, y), v - l(x, y + 1), v - l(x - 1, y), v - l(x, y - 1));
      if (e > 150) p.r(x, y, 1, 1, '#b8fff4', .95); else if (e > 34) p.r(x, y, 1, 1, '#3fc4cf', .62); else p.r(x, y, 1, 1, y % 3 ? '#0c2740' : '#123b57', .12);
    }
    return p;
  },
  prepare(w, h) {
    if (this.cle === w + 'x' + h) return; this.cle = w + 'x' + h; Ile.prepare(w, h); const L = 760, Ho = Ile.Ho, N = '#081226';
    this.jour = new Pix(w, h); this.plans = this.plans || Ile.bat.map(b => this.plan(b));
    this.ciel = couche(L, h, p => {
      p.grad(-L / 2, 0, L, Ho, ['#070b1f', '#0b1a38', '#123357', '#1f5672', '#3b8089'], .7, 5);
      const R = hasard(5); for (let i = 0; i < 260; i++) { const y = R() * Ho * .86; p.o = .25 + R() * .75; const x = -L / 2 + R() * L; p.r(x, y, 1, 1, R() < .2 ? '#ffd9a8' : '#e6f4ff', 1); if (R() < .06) { p.o = .5; p.r(x - 1, y, 3, 1, '#e6f4ff', 1); p.r(x, y - 1, 1, 3, '#e6f4ff', 1); } } p.o = 1;
      const s = this.lune = { x: -152 * Ile.e, y: Ho - 62 }; p.o = .1; p.disc(s.x, s.y, 58, '#bfe6ff', 1); p.disc(s.x, s.y, 40, '#bfe6ff', 1); p.o = 1; p.disc(s.x, s.y, 23, '#e9f3ea', 1); for (const [a, b, r] of [[-8, -6, 5], [7, 4, 4], [-3, 10, 3], [10, -9, 2]]) p.disc(s.x + a, s.y + b, r, '#c9d9d6', .9);
    });
    this.mont = this.nuit(Ile.mont, N, .78); this.roc = this.nuit(Ile.roc, N, .74); this.nu = this.nuit(Ile.nuL, '#142c4c', .8); this.colline = this.nuit(Ile.colline, N, .5);
    this.mer = couche(L, h, p => { p.grad(-L / 2, Ho, L, Ile.Li - Ho + 1, ['#357680', '#1b4a62', '#0f2c48'], .3, 4); p.grad(-L / 2, Ile.Li, L, h - Ile.Li, ['#12324c', '#0b1f36', '#070f22'], 0, 4); p.miroir(-L / 2, Ile.Li, L, h - Ile.Li); });
    if (!this.bouge) { this.x = w * .62; this.y = h * .6; }
  },
  /* la souris, en pixels de la scène */
  vise(x, y) { this.bouge = 1; this.tx = x; this.ty = y; },

  dessine(g, t, dt, s, P) {
    const w = g.w, h = g.h; this.prepare(w, h); const m = s.souris * 5, cx = w / 2, d = p => cx - p.w / 2, Ho = Ile.Ho;
    g.b(this.ciel, d(this.ciel) - m * .15, 0);
    /* aurore */
    for (let i = 0; i < 46; i++) { const x = i / 46 * w, k = Math.sin(i * .21 + t * .25) + Math.sin(i * .093 - t * .17) * 1.4, y = Ho * .34 + k * 11, l = 22 + 16 * Math.sin(i * .37 + t * .5); if (l > 8) { g.add(x, y - l, w / 46 + 1, l, '#1f9c8c', .1); g.add(x, y - l * .4, w / 46 + 1, l * .4, '#55e0b8', .1); } }
    const f = t % 7; if (f < .8) for (let i = 0; i < 18; i++) { g.o = 1 - i / 18; g.r(w * .12 + f * 230 - i * 3, 14 + f * 52 - i * .68, 3, 1, '#ffffff', 1); } g.o = 1;
    g.b(this.nu, d(this.nu) + Math.sin(t * .02 + 1) * 34 - m * .4, 0); g.b(this.mont, d(this.mont) - m * .5, 0); g.b(this.mer, d(this.mer), 0);
    g.ox = cx - m * .6; for (let i = 0; i < 60; i++) { const q = (i * 37 % 100) / 100, y = Ho + 2 + q * q * (h - Ho - 6), a = 5 + (y - Ho) * .3, k = Math.sin(t * (1.2 + i % 5 * .3) + i * 2.1); if (k > .2) { g.o = k * .7; g.r(this.lune.x + Math.sin(i * 12.9) * a, y, 2 + i % 4, 1, '#d6f0f4', 1); } } g.o = 1;
    g.ox = 0; g.b(this.roc, d(this.roc) - m, 0); g.ox = cx - m;
    /* bâtiments en plan, qui tremblent un peu ; un trait de construction les parcourt */
    if (!this.panne) this.plans.forEach((b, i) => {
      const p = Ile.place[i], pied = [70, 100, 114, 120, 130][i], x = p.x - b.w / 2, y = p.y - pied + 2, G = Math.sin(Math.floor(t * 8) * 7.3 + i * 5.1) > .965; g.o = .82 + .14 * Math.sin(t * 3 + i * 2);
      if (G) { const n = 5, H = Math.ceil(b.h / n); for (let k = 0; k < n; k++) { const dx = Math.round(Math.sin(k * 9 + t * 60) * 4); for (const [C, src] of [[g.A, b.a], [g.E, b.e]]) { C.globalAlpha = .8; C.drawImage(src, 0, k * H, b.w, H, Math.round(x + g.ox) + dx, Math.round(y + g.oy) + k * H, b.w, H); } } } else g.b(b, x, y, g.o);
      g.o = 1; const q = (t * .32 + i * .23) % 1, Y = p.y - q * (pied - 14), D = Math.min(b.w / 2 - 2, 44); g.add(p.x - D, Y, D * 2, 1, '#7df5ea', .75); g.add(p.x - D, Y + 1, D * 2, 3, '#1f8f98', .35);
      if (Math.random() < dt * 2.4) souffle({ ou: 'titre', x: p.x + (Math.random() - .5) * D * 2, y: p.y - 4, vy: -14 - Math.random() * 14, v: 2.2, s: 1, c: '#7df5ea', em: 1, fum: 1 });
    });
    particules(g, dt, 'titre');
    /* la loupe : le monde fini */
    if (!this.bouge) { this.tx = cx + Math.sin(t * .42) * w * .36; this.ty = h * .6 + Math.sin(t * .83) * h * .09; }
    this.x += (this.tx - this.x) * Math.min(1, dt * 7); this.y += (this.ty - this.y) * Math.min(1, dt * 7);
    const R = this.r > 0 ? this.r : this.panne ? 0 : (h * .235 + Math.sin(t * 2.1) * 2) * clamp((t - .7) * 1.6);
    if (R > 1) {
      const J2 = this.jour, X = Math.round(this.x), Y = Math.round(this.y), r = Math.round(R); J2.vide(); Ile.dessine(J2, t, dt, s, { lum: [] });
      for (let y = Math.max(-r, -Y); y <= r && Y + y < h; y++) { const k = Math.round(Math.sqrt(r * r - y * y)), a = Math.max(0, X - k), b = Math.min(w, X + k); if (b <= a) continue; g.E.clearRect(a, Y + y, b - a, 1); for (const [C, src] of [[g.A, J2.a], [g.E, J2.e]]) { C.globalAlpha = 1; C.drawImage(src, a, Y + y, b - a, 1, a, Y + y, b - a, 1); } }
      g.ox = 0; g.anneau(X, Y, r + 1, r - 1, '#fff0c0', 1); g.anneau(X, Y, r + 3, r + 2, '#ffb765', .7); for (let i = 0; i < 10; i++) { const a = i * .628 + t * .5; g.r(X + Math.cos(a) * (r + 6 + (i & 1) * 2), Y + Math.sin(a) * (r + 6 + (i & 1) * 2), 1 + (i & 1), 1 + (i & 1), '#ffd27a', 1); }
    }
    /* premier plan : lui et Malo, de dos, devant l'île à construire */
    g.ox = 0; g.b(this.colline, -24 - m * 1.6, 0); g.ox = cx - m * 1.6; const px = -166 * Ile.e, mx = px + 30;
    Perso.dessine(g, { x: px, y: Ile.haut(px) + 3, t, vue: 'dos', sansOmbre: 1 }); Ile.malo = { x: mx, y: Ile.haut(mx) - 12 }; Malo.dessine(g, { x: mx, y: Ile.haut(mx) + 3, t, pose: 'assis', vif: Surprises.vif() }); particules(g, dt, 'ile2'); g.ox = 0;
    const L = P.lum, X = x => cx - m + x; L.push({ x: X(this.lune.x), y: this.lune.y, r: w * .5, c: [.26, .36, .44] }); L.push({ x: X(px + 10), y: Ile.haut(px) - 28, r: 74, c: [.34, .4, .46] });
    if (!this.panne) Ile.place.forEach((p, i) => L.push({ x: X(p.x), y: p.y - 30, r: 66, c: [.1, .5, .55].map(v => v * (.8 + .2 * Math.sin(t * 3 + i))) }));
    if (R > 1) L.push({ x: this.x, y: this.y, r: Math.min(R * 1.5, w * 1.4), c: [.72, .56, .4] });
    Object.assign(P, { amb: this.panne ? [.12, .14, .2] : [.52, .55, .68], em: this.panne ? .25 : 1, seuil: .7, halo: .62, sol: Ile.Li, reflet: .66, refletH: 74, onde: 1.1, rayon: [cx + this.lune.x, this.lune.y], rayonC: [.12, .18, .24], vignette: .5, sat: 1.08 });
  }
};
