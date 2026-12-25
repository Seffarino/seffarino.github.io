'use strict';
/* La fin, débloquée quand toutes les surprises sont trouvées :
   le navire vient nous chercher, on survole les nuages pendant le générique, puis feu d'artifice sur l'île. */

/* ---------- Le grand navire : même dessin que celui de l'atelier, vu de près ---------- */
const Vaisseau = (() => {
  const D = 112, B = ['#34202a', '#5a3430', '#7d4a3a', '#b0704a', '#e2a868', '#ffdca6']; let fond, coque;
  function construit() {
    /* derrière les passagers : mâts, voiles, château arrière */
    fond = couche(270, 190, p => {
      for (const [x, h] of [[-26, 100], [50, 84]]) { p.r(x - 2, D - h, 5, h, B[1]); p.r(x - 1, D - h, 2, h, B[3]); for (let y = D - h + 14; y < D - 14; y += 22) p.r(x - 3, y, 7, 2, B[4]); }
      p.poly([[-21, D - 92], [30, D - 66], [-21, D - 30]], '#f6e9d0'); p.poly([[-21, D - 58], [10, D - 52], [-21, D - 30]], '#d9bf9f'); p.ligne(-21, D - 92, 30, D - 66, '#fffbe9', 2); for (const y of [80, 68, 44]) p.ligne(-21, D - y, -21 + (92 - y > 26 ? 34 : 24), D - y + 6, '#e3cdac');
      /* sur la voile : la patte de Malo */
      p.oval(-8, D - 61, 5, 4, '#c24a32'); for (const [a, b] of [[-13, -68], [-8, -71], [-3, -68]]) p.disc(a, D + b, 1, '#c24a32');
      p.poly([[55, D - 78], [92, D - 52], [55, D - 26]], '#c8433c'); p.poly([[55, D - 50], [78, D - 44], [55, D - 26]], '#8f2a30'); p.ligne(55, D - 78, 92, D - 52, '#ff9a7a', 2);
      p.cable(50, D - 82, 120, D - 20, 6, '#4a2f33'); p.cable(-26, D - 98, 50, D - 82, 7, '#4a2f33'); p.cable(-26, D - 98, -76, D - 88, 5, '#4a2f33'); for (let i = 1; i < 6; i++) { const q = i / 6; p.r(lerp(-26, 50, q), lerp(D - 98, D - 82, q) + Math.sin(q * 3.1416) * 7 + 1, 2, 3, ['#ffd27a', '#ff9d7a', '#7df0cf'][i % 3], 1); }
      /* château arrière */
      p.boite(-102, D - 40, 50, 42, [B[1], B[2], B[3]]); for (let y = D - 35; y < D; y += 6) p.r(-101, y, 48, 1, B[1]); p.r(-106, D - 44, 58, 5, B[4]); p.r(-106, D - 44, 58, 1, B[5]); p.r(-106, D - 40, 58, 1, B[0]);
      for (const x of [-94, -80, -66]) { p.dome(x, D - 26, 5, B[1]); p.r(x - 5, D - 26, 11, 14, B[1]); p.dome(x, D - 26, 4, '#ffe39a', 1); p.r(x - 4, D - 26, 9, 12, '#ffcf72', 1); p.r(x, D - 30, 1, 16, B[1]); p.r(x - 4, D - 21, 9, 1, B[1]); }
      p.boite(-94, D - 70, 34, 27, [B[1], B[3], B[4]]); for (let y = D - 64; y < D - 46; y += 6) p.r(-93, y, 32, 1, B[2]); p.disc(-77, D - 57, 7, B[1]); p.disc(-77, D - 57, 6, '#ffe39a', 1); p.r(-77, D - 62, 1, 6, B[1]); p.r(-77, D - 57, 4, 1, B[1]);
      p.poly([[-101, D - 69], [-77, D - 98], [-53, D - 69]], '#2b4a7a'); p.poly([[-77, D - 69], [-77, D - 98], [-53, D - 69]], '#4a76b4'); for (let i = 1; i < 5; i++) p.r(-77 - i * 4.4, D - 98 + i * 6, i * 8.8, 1, '#21396a'); p.r(-102, D - 70, 50, 2, B[4]); p.r(-78, D - 104, 3, 7, '#ffdf94'); p.disc(-77, D - 105, 2, '#fff2c0', .8);
    });
    /* devant eux : coque et bastingage */
    coque = couche(270, 190, p => {
      p.poly([[-108, D], [96, D], [88, D + 18], [66, D + 38], [28, D + 52], [-54, D + 52], [-88, D + 40], [-104, D + 20]], B[2]); p.poly([[-102, D + 22], [86, D + 20], [66, D + 38], [28, D + 52], [-54, D + 52], [-88, D + 40]], B[1]); p.poly([[-86, D + 40], [64, D + 39], [28, D + 52], [-54, D + 52]], B[0]);
      for (let i = 1; i < 8; i++) { const y = D + i * 6, a = i < 4 ? -106 + i * 2 : -98 + (i - 4) * 12, b = i < 4 ? 93 - i * 3 : 80 - (i - 4) * 16; p.r(a, y, b - a, 1, i < 4 ? B[1] : B[0]); if (i < 4) p.r(a, y + 1, b - a, 1, B[3]); }
      p.poly([[96, D], [128, D - 22], [122, D - 4], [90, D + 18]], B[3]); p.poly([[96, D + 4], [122, D - 4], [90, D + 18]], B[2]); p.ligne(96, D, 128, D - 22, B[5], 2); p.disc(129, D - 23, 4, '#c98f3a'); p.disc(130, D - 24, 3, '#ffdf94'); p.r(130, D - 25, 1, 1, '#ffffff', 1);
      p.r(-109, D + 10, 200, 4, '#c98f3a'); p.r(-109, D + 10, 200, 1, '#ffdf94'); for (let x = -100; x < 86; x += 12) p.poly([[x, D + 12], [x + 3, D + 10], [x + 6, D + 12], [x + 3, D + 14]], B[1]);
      for (let i = 0; i < 9; i++) { const x = -88 + i * 20; p.disc(x, D + 25, 5, B[4]); p.disc(x, D + 25, 4, B[0]); p.disc(x, D + 25, 3, '#ffd884', 1); }
      for (const x of [-62, 34]) { p.boite(x - 16, D + 48, 34, 12, ['#2b2430', '#4a4252', '#8a8798']); p.r(x - 12, D + 58, 26, 3, '#7df0cf', 1); }
      p.r(-110, D - 1, 208, 4, B[4]); p.r(-110, D - 1, 208, 1, B[5]); p.r(-110, D + 3, 206, 1, B[0]);
      for (let x = -47; x < 92; x += 9) { p.r(x, D - 11, 3, 10, B[3]); p.r(x, D - 11, 1, 10, B[5]); p.r(x - 1, D - 6, 5, 2, B[3]); } p.r(-52, D - 14, 148, 3, B[4]); p.r(-52, D - 14, 148, 1, B[5]);
      p.poly([[-108, D + 6], [-122, D + 10], [-120, D + 36], [-102, D + 26]], B[2]); p.ligne(-122, D + 10, -120, D + 36, B[4]);
    });
  }
  return {
    /* y : ligne du pont. pass(x, y) dessine les passagers entre les deux couches */
    dessine(g, x, y, t, pass) {
      if (!fond) construit(); x = Math.round(x); y = Math.round(y); g.b(fond, x - 135, y - D);
      for (const [a, b, w] of [[-26, -101, 34], [50, -85, 28]]) { const k = Math.abs(Math.cos(t * 15 + a)) * w; g.add(x + a - w, y + b, w * 2 + 1, 2, '#fff2d6', .12); g.r(x + a - k, y + b, k * 2 + 1, 2, '#fff2d6', .35); g.r(x + a - w, y + b - 2, w * 2 + 1, 1, '#e8d8c0'); g.r(x + a - 3, y + b - 3, 7, 4, '#c98f3a'); g.r(x + a - 3, y + b - 3, 7, 1, '#ffdf94'); }
      for (const [a, b, n] of [[-76, -104, 15], [-26, -108, 13], [50, -92, 12]]) for (let i = 0; i < n; i++) g.r(x + a - i, y + b + Math.round(Math.sin(t * 6 + i * .55) * i * .16), 1, Math.max(2, 6 - Math.floor(i / 3)), i & 4 ? '#ffb0a0' : '#d9463c');
      /* deux caisses, pour que les petits voient par-dessus bord */
      for (const [a, w, k] of [[-3, 32, 11], [30, 38, 13]]) { g.boite(x + a, y - k + 2, w, k, [B[1], B[2], B[4]]); g.ligne(x + a + 2, y, x + a + w - 3, y - k + 4, B[1]); }
      if (pass) pass(x, y + 2);
      g.b(coque, x - 135, y - D); const r = Math.sin(t * 20) * 13; g.r(x - 126, y + 22 - Math.abs(r), 2, Math.abs(r) * 2 + 1, '#fff2d6', .4); g.r(x - 128, y + 20, 6, 5, '#c98f3a');
      for (const a of [-62, 34]) { g.add(x + a - 12, y + 60, 26, 3 + Math.sin(t * 18 + a) * 2, '#5fe0c0', .5); g.add(x + a - 7, y + 62, 16, 8 + Math.sin(t * 23 + a) * 3, '#2f9c8c', .35); }
    }
  };
})();

const Fin = {
  actif: 0, phase: '', T: 0, cle: '', feux: [], prochain: 0, clic: -9, dit: 0,
  DEBUT: [.8, 5.6, 10.6, 15.6, 20.6, 25.6, 30.6, 36.2], DUREE: 41,

  cartes() {
    const C = CONTENU, n = s => s.liste.map(o => o.nom), r = +(memoire.lit('record') || 0);
    return [['Une île codée par', [C.nom]], ['Au bureau', [C.presentation.tags.slice(0, 4).join(', '), 'et beaucoup de café']], ['Au laboratoire', n(C.projets)], ['À l’atelier', n(C.creations)],
      ['À l’usine', [...new Set(C.experiences.liste.map(o => o.role.split(',')[0]))]], ['À l’observatoire', n(C.diplomes)], ['Avec', ['Djidane, Grenat, Bibi, Steiner', 'Freyja, Kweena, Eiko, Tarask', 'Malo, dans son propre rôle', 'un murloc, et ce qui dort dessous']],
      ['Et surtout, toi', [`${Surprises.total()} surprises trouvées`, ...(r ? [`${String(r).replace('.', ',')} touches par seconde`] : []), 'zéro café renversé, ou presque']]];
  },

  /* ---------- Décors ---------- */
  prepare(w, h) {
    if (this.cle === w + 'x' + h) return; this.cle = w + 'x' + h; Ile.prepare(w, h); Titre.prepare(w, h); const haut = h > w;
    this.haut = haut; this.mer = Math.round(h * (haut ? .8 : .78)); const M = this.mer;
    const ciel = (c, f) => couche(w, h, p => { p.grad(-w / 2, 0, w, h, c, .85, 5); if (f) f(p); });
    this.cieux = [ciel(['#2d6c9e', '#4f97bd', '#8cc4cf', '#d5e6d6', '#fff0cf']), ciel(['#2c2a5e', '#6d3f78', '#c95a63', '#f79057', '#ffd58a']), ciel(['#050918', '#0a1734', '#122f55', '#1d5170', '#2f7280'], p => {
      const R = hasard(12); for (let i = 0; i < w * h / 480; i++) { const x = (R() - .5) * w, y = R() * M; p.o = .3 + R() * .7; p.r(x, y, 1, 1, R() < .25 ? '#ffd9a8' : '#e6f4ff', 1); if (R() < .07) { p.o = .55; p.r(x - 1, y, 3, 1, '#e6f4ff', 1); p.r(x, y - 1, 1, 3, '#e6f4ff', 1); } }
      for (let i = 0; i < 60; i++) { p.o = .035; p.disc(-w * .5 + i / 60 * w, M * .66 - i / 60 * M * .5 + R() * 30, 10 + R() * 16, i & 1 ? '#e79ab0' : '#8fd0d8', 1); } p.o = 1;
    })];
    /* mer de nuages : trois plans, trois lumières, raccord invisible */
    const T = [[['#8fb6cc', '#cfe4e8', '#ffffff'], ['#9d5a7c', '#ec8d78', '#ffd3a0'], ['#101f42', '#1d3a62', '#3c6d8c']], [['#a5c6d6', '#e4eee6', '#ffffff'], ['#7a4470', '#d6706e', '#ffb98a'], ['#0b1733', '#162e54', '#2f5a7c']], [['#b9d2dc', '#f0f4ea', '#ffffff'], ['#573263', '#a94f68', '#f08e76'], ['#070f26', '#0f2142', '#204468']]];
    this.LN = 960; this.nues = T.map((pal, k) => pal.map(c => couche(this.LN, h - M + 80, p => {
      const R = hasard(31 + k * 7), n = 15 - k * 2; for (let i = 0; i < n; i++) { const x = -this.LN / 2 + i * this.LN / n + R() * 20, y = 60 + R() * 10, W = 70 + R() * 80; for (const d of [-this.LN, 0, this.LN]) nuage(p, x + d, y, W, 60 + k * 20 + i, c); }
      p.r(-this.LN / 2, 64, this.LN, h, c[1], .85); for (let i = 0; i < 40; i++) p.r(-this.LN / 2 + R() * this.LN, 66 + R() * (h - M), 20 + R() * 50, 1, c[i & 1 ? 0 : 2], .9);
    })));
    /* les cinq bâtiments, chacun sur son rocher volant */
    this.ilots = Ile.bat.map((b, i) => couche(170, 210, p => {
      const G = [40, 60, 40, 68, 40][i], pied = [70, 100, 114, 120, 130][i], Y = 134, R = hasard(90 + i);
      for (let x = -G; x <= G; x++) { const a = Math.abs(x) / G, y = Y + Math.round(Math.pow(a, 9) * 8), f = Math.round(Math.pow(1 - a * a, .7) * (34 + 14 * Math.sin(x * .13 + i)) + 5 + R() * 5); p.r(x, y, 1, f, '#4b4a5c'); const q = Math.sin(x * .3 + i) + Math.sin(x * .11 + 2); if (q > .5) p.r(x, y + 5, 1, f - 8, '#6d6472'); if (q > 1.2) p.r(x, y + 6, 1, f * .5, '#a8877f'); if (q < -.8) p.r(x, y + 5, 1, f - 5, '#34374a'); p.r(x, y, 1, 4 + R() * 4, '#3f7a5e'); p.r(x, y, 1, 2, '#6fa566'); if (R() < .1) p.r(x, y + 4, 1, 6 + R() * 12, '#3f7a5e'); if (R() < .5) p.r(x, y - 1, 1, 1, '#d8c86f', .15); }
      p.b(b, -b.w / 2, Y - pied + 2);
    }));
    /* l'île finie, la nuit : les murs s'assombrissent, les fenêtres restent allumées */
    this.batN = Ile.bat.map(s => { const p = new Pix(s.w, s.h); p.A.drawImage(s.a, 0, 0); p.E.drawImage(s.e, 0, 0); p.A.globalCompositeOperation = 'source-atop'; p.A.globalAlpha = .56; p.A.fillStyle = '#0a1730'; p.A.fillRect(0, 0, s.w, s.h); p.A.globalAlpha = 1; p.A.globalCompositeOperation = 'source-over'; return p; });
  },

  dessine(g, t, dt, s, P) { this.prepare(g.w, g.h); this.T += dt; this[this.phase](g, t, dt, s, P); },

  /* ---------- L'équipe ---------- */
  /* sur le pont : les grands derrière, les petits devant, Freyja à la proue */
  pont(g, x, y, t, joie) {
    const s = (i, h = 3) => joie ? Math.abs(Math.sin(t * 6 + i * 1.7)) * h : 0;
    [['tarask', 68, 11], ['grenat', -9, 11], ['djidane', 14, 13], ['steiner', 39, 13], ['freyja', 107, 7]].forEach(([n, a, b], i) => Equipe.dessine(g, n, { x: x + a, y: y - b - (n === 'freyja' ? 0 : s(i)), t: t + i * .7, joie: joie && n !== 'freyja' ? 1 : 0 }));
    Equipe.dessine(g, 'kweena', { x: x + 82, y: y - s(5), t: t + 4, joie }); Equipe.dessine(g, 'eiko', { x: x + 37, y: y - 13 - s(6, 5), t: t + 5, joie });
  },
  /* sur la colline : chacun arrive d'un bond, son nom s'affiche, puis tout le monde fête les bouquets */
  SALUT: 2.2, venus: 0,
  salue(g, t, a, b, sol, bibi, malo) {
    const L = Equipe.TOUS, pas = (b - a) / (L.length - 1), serre = pas < 42, T = calme ? 99 : this.T - this.SALUT, fete = !calme && this.feux.some(f => f.t > .75 && f.t < 1.9), noms = [];
    const un = i => {
      const [cle, nom, H] = L[i], d = T - i * .55; if (d < 0) return; if (this.venus <= i && !calme) { this.venus = i + 1; son.note1(i + 3); if (cle === 'steiner') son.casseroles(4); }
      const q = clamp(d / .55), arr = serre && i & 1, x = a + i * pas, y = sol(x) - (arr ? 13 : 0) + (1 - q) * 84 - Math.sin(q * Math.PI) * 44, fier = d < 1.7 && q === 1, j = fier || fete, clic = J.t - this.clic < 1.3;
      Equipe.dessine(g, cle, { x, y: y - (fete && q === 1 ? Math.abs(Math.sin(t * 7 + i * 1.3)) * 5 : 0), t: t + i * .9, joie: j ? 1 : 0, rage: cle === 'steiner' && clic ? 1 : 0, dir: i > 3 ? -1 : 1 });
      if (q === 1 && d < 1.75) noms.push([nom, x, y - H - 9, clamp((1.75 - d) * 4)]);
    };
    [['Bibi', bibi, 33], ['Malo', malo, 42]].forEach(([n, x, H], i) => { const d = T + 1.3 - i * .45; if (d > 0 && d < 1.7) noms.push([n, x, sol(x) - H, clamp(d * 6) * clamp((1.7 - d) * 4)]); });
    if (serre) for (let i = 1; i < L.length; i += 2) un(i); for (let i = 0; i < L.length; i += serre ? 2 : 1) un(i);
    for (const [n, x, y, o] of noms) { const X = clamp(x - n.length * 2, 4 - g.ox, g.w - g.ox - n.length * 4 - 3); g.o = o * .8; g.r(X - 3, y - 3, n.length * 4 + 5, 11, '#141a38', .25); g.o = o; g.txt(X, y, n, '#ffe08a', 1); g.o = 1; }
  },

  /* ---------- 1. Le navire vient nous chercher ---------- */
  saut: [4.3, .75], sautM: [5.1, .6], depart: 6.5,
  bateau() { const T = this.T, w = vue.w, q = ease(clamp(T / 3.1)), a = Math.max(0, T - this.depart), e = Ile.e, X = -166 * e + 122, Y = vue.h - 74; return { x: lerp(w / 2 + 170, X, q) + a * a * 15, y: lerp(vue.h * .12, Y, q) + Math.sin(T * 1.7) * 2 - a * a * 17 - a * 4 }; },
  quai(g, t, dt, s, P) {
    const S2 = { ...s, souris: 0, survol: -1 }; Ile.dessine(g, t, dt, S2, P); const b = this.bateau(), X = g.w / 2 + b.x;
    P.lum.push({ x: X - 60, y: b.y - 30, r: 90, c: [.9, .62, .34] }, { x: X + 20, y: b.y + 40, r: 120, c: [.34, .62, .56] }, { x: X, y: b.y - 40, r: 130, c: [.3, .26, .22] });
  },
  /* appelés par l'île, derrière puis devant la colline */
  aQuai(g, t) {
    const b = this.bateau(), T = this.T; Vaisseau.dessine(g, b.x, b.y, t, (x, y) => {
      this.pont(g, x, y, t, T < this.depart ? 1 : 0); mage(g, x + 58, y - 13 - Math.abs(Math.sin(T * 5)) * (T < this.depart ? 5 : 0), t);
      if (T > this.saut[0] + this.saut[1]) Perso.dessine(g, { x: x - 30, y, t, vue: 'cote', dir: 1, mug: 1, phase: 0, sansOmbre: 1 });
      if (T > this.sautM[0] + this.sautM[1]) Malo.dessine(g, { x: x + 13, y: y - 11, t, pose: 'assis' });
    });
    if (Math.random() < .5) souffle({ ou: 'ile', x: b.x + (Math.random() < .5 ? -62 : 34) + (Math.random() - .5) * 20, y: b.y + 62, vx: (Math.random() - .5) * 30, vy: 18 + Math.random() * 20, v: .8, s: 2, gr: 4, c: '#a9efdc', o: .5, fum: 1, em: .6 });
  },
  aTerre(g, t) {
    const T = this.T, b = this.bateau(), px = Ile.px, py = Ile.haut(px) + 3, mx = px + 30, my = Ile.haut(mx) + 3, arc = ([d, l], x0, y0, x1, y1, h) => { const q = clamp((T - d) / l); return [lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * h, q]; };
    if (T <= this.saut[0] + this.saut[1]) { const [x, y, q] = arc(this.saut, px, py, b.x - 30, b.y + 2, 40); Perso.dessine(g, { x, y, t, vue: T < 1.3 ? 'dos' : 'cote', dir: 1, mug: 1, phase: q ? 1 : 0, marche: q ? 1 : 0, sansOmbre: 1 }); }
    if (T <= this.sautM[0] + this.sautM[1]) { const [x, y, q] = arc(this.sautM, mx, my, b.x + 13, b.y - 9, 34); Malo.dessine(g, { x, y, t, pose: q ? 'marche' : 'assis', phase: q * 3 }); }
  },

  /* ---------- 2. Le générique, au-dessus des nuages ---------- */
  vol(g, t, dt, s, P) {
    const T = this.T, w = g.w, h = g.h, M = this.mer, kS = ease(clamp((T - 10) / 7)), kN = ease(clamp((T - 21) / 6)), cx = w / 2, fondu = (l, f) => { f(l[0], 1); if (kS > 0) f(l[1], kS); if (kN > 0) f(l[2], kN); };
    g.ox = 0; fondu(this.cieux, (p, o) => { if ((p === this.cieux[0] && kS === 1) || (p === this.cieux[1] && kN === 1)) return; g.b(p, 0, 0, o); });
    /* le soleil se couche, la lune se lève */
    const sx = w * (this.haut ? .74 : .55), sy = lerp(h * .3, M + 60, clamp((T - 2) / 21)), lx = w * (this.haut ? .24 : .4), ly = lerp(M + 40, h * (this.haut ? .42 : .2), ease(clamp((T - 21) / 13)));
    if (sy < M + 50) { g.o = .16; g.disc(sx, sy, 62, '#ffe9b8', 1); g.disc(sx, sy, 42, '#ffe9b8', 1); g.o = 1; g.disc(sx, sy, 25, mix('#fff2c4', '#ffb060', kS), 1); g.disc(sx, sy, 23, mix('#fffdf0', '#ffe09a', kS), 1); }
    if (ly < M + 36) { g.o = .1; g.disc(lx, ly, 50, '#bfe6ff', 1); g.disc(lx, ly, 34, '#bfe6ff', 1); g.o = 1; g.disc(lx, ly, 20, '#e9f3ea', 1); for (const [a, b, r] of [[-7, -5, 4], [6, 4, 3], [-2, 9, 3], [9, -7, 2]]) g.disc(lx + a, ly + b, r, '#c9d9d6', .9); }
    if (kN > .5) for (let i = 0; i < 3; i++) { const a = (t * .7 + i * 2.3) % 6; if (a < .8) { const X = w * (.2 + i * .33) + a * 150, Y = h * (.05 + i * .07) + a * 46; for (let k = 0; k < 22; k++) { g.o = (1 - k / 22) * Math.sin(a / .8 * 3.14); g.r(X - k * 3, Y - k * .92, 3, 1, '#ffffff', 1); } g.o = 1; } }
    /* oiseaux */
    if (kN < 1) { g.o = 1 - kN; for (let i = 0; i < 7; i++) { const x = w * 1.1 - ((T * 13 + i * 11) % (w * 1.5)), y = h * .3 + Math.abs(i - 3) * 6 + Math.sin(t + i) * 3, a = Math.sin(t * 8 + i * 1.6) > 0 ? -1 : 1; g.r(x, y, 1, 1, '#33465c'); g.r(x - 2, y + a, 2, 1, '#33465c'); g.r(x + 1, y + a, 2, 1, '#33465c'); } g.o = 1; }
    /* ce qui dort dessous se réveille pendant la distribution */
    const c = T - this.DEBUT[6]; if (c > 1.4 && c < 6.2) { const X = w * (this.haut ? .62 : .78); P.lum.push({ x: X, y: M - 50, r: 150, c: [.34, 1, .92] }); cthulhu(g, X, M - 66, t, ease(clamp((c - 1.4) / 1.4)) * ease(clamp((6.2 - c) / 1)), clamp((c - 2.2) * 2) * clamp((5.6 - c) * 2)); }
    const nue = (k, y, v) => fondu(this.nues[k], (p, o) => { if ((p === this.nues[k][0] && kS === 1) || (p === this.nues[k][1] && kN === 1)) return; const X = -((t * v) % this.LN); for (let x = X; x < w; x += this.LN) g.b(p, x, y, o); });
    nue(0, M - 60, 9);
    /* rochers volants : chacun passe pendant sa ligne du générique */
    nue(1, M - 42, 24); const L = P.lum, fy = this.haut ? h * .85 : h - 60; this.ilots.forEach((p, i) => { const x = w * (this.haut ? .55 : .75) - (T - this.DEBUT[i + 1] - 2.4) * 46; if (x < -100 || x > w + 100) return; const y = fy + Math.sin(t * .8 + i) * 3; g.b(p, x - 85, y - 134); L.push({ x, y: y - 40, r: 80, c: [[1, .62, .3], [.3, .95, .75], [.9, .72, .95], [1.1, .55, .25], [1, .7, .35]][i].map(v => v * (.3 + .6 * kN)) }); });
    /* le navire et son équipage */
    const bx = cx + (this.haut ? 0 : -w * .5 + Math.max(142, w * .3)) + Math.sin(t * .37) * 5 - Math.max(0, 2.2 - T) ** 2 * 60 + Math.max(0, T - this.DUREE + 1.6) ** 2 * 60, by = h * (this.haut ? .56 : .6) + Math.sin(t * .9) * 4, tc = J.t - this.clic;
    Vaisseau.dessine(g, bx, by, t, (x, y) => {
      this.pont(g, x, y, t, tc < 1.4 || T > this.DEBUT[7] || (T > this.DEBUT[6] && T < this.DEBUT[6] + 1.6) ? 1 : 0); Perso.dessine(g, { x: x - 30, y, t, vue: 'cote', dir: 1, mug: 1, phase: 0, sansOmbre: 1 }); Malo.dessine(g, { x: x + 13, y: y - 11, t, pose: 'assis', vif: tc < 1 || (T % 9 > 8.2) });
      mage(g, x + 58, y - 13 - (T > this.DEBUT[7] || tc < 1.2 ? Math.abs(Math.sin(t * 7)) * 6 : 0), t);
    });
    if (Math.random() < dt * 5) souffle({ ou: 'fin', x: bx - 18, y: by - 34, vx: -9, vy: -6, v: 1.5, s: 1, gr: 2, c: '#fff4e2', o: .6, fum: 1, em: .4 });
    if (Math.random() < dt * 26) souffle({ ou: 'fin', x: bx + (Math.random() < .5 ? -62 : 34) + (Math.random() - .5) * 22, y: by + 64, vx: -50 - Math.random() * 30, vy: 12 + Math.random() * 14, v: 1.1, s: 2, gr: 4, c: '#a9efdc', o: .45, fum: 1, em: .7 });
    if (T > this.DEBUT[7] && Math.random() < dt * 22) souffle({ ou: 'fin', x: bx + 60, y: by - 26, vx: (Math.random() - .5) * 70, vy: -40 - Math.random() * 60, g: 60, v: 1.3, s: 2, c: ['#ffb04d', '#ffe08a', '#7df0cf', '#ff9ad0'][Math.floor(Math.random() * 4)], em: 1 });
    /* le murloc crève les nuages */
    const m = (c - .3) / 1.5; if (m > 0 && m < 1) P.lum.push({ x: w * (this.haut ? .3 : .56) + m * 40, y: M - 30, r: 70, c: [.6, .7, .6] }), Murloc.dessine(g, { x: w * (this.haut ? .3 : .56) + m * 40, y: M + 30 - Math.sin(m * Math.PI) * 88, t, bouche: .7 + .3 * Math.sin(t * 26), bras: 1.4 });
    particules(g, dt, 'fin'); nue(2, M - 22 + (this.haut ? h * .06 : 10), 60);
    /* le vent */
    for (let i = 0; i < 12; i++) { const v = 170 + i * 31 % 120, x = w + 60 - ((t * v + i * 97) % (w + 160)), y = (i * 53 % 100) / 100 * M; g.add(x, y, 16 + i % 4 * 9, 1, '#ffffff', .14); }
    L.push({ x: bx - 60, y: by - 30, r: 90, c: [.9, .62, .34].map(v => v * (.4 + .6 * kN)) }, { x: bx, y: by - 36, r: 130, c: [.44, .36, .3] }, { x: bx - 14, y: by + 66, r: 100, c: [.2, .7, .6].map(v => v * (.3 + .6 * kN)) });
    const A = [0, 1, 2].map(i => lerp(lerp([.86, .88, .9][i], [.86, .62, .62][i], kS), [.4, .46, .66][i], kN));
    Object.assign(P, { amb: A, seuil: .84, halo: .46, reflet: 0, rayon: kN < .6 ? [sx, sy] : [lx, ly], rayonC: kN < .6 ? [.24, .18, .1].map(v => v * clamp((M + 40 - sy) / 60)) : [.1, .15, .2], vignette: .42, sat: 1.07 });
  },

  /* ---------- 3. L'île est finie : feu d'artifice ---------- */
  FORMES: {
    boule: () => Array.from({ length: 84 }, (_, i) => { const a = i * 2.4, r = Math.sqrt((i + .5) / 84) * 56; return [Math.cos(a) * r, Math.sin(a) * r]; }),
    coeur: () => Array.from({ length: 78 }, (_, i) => { const a = i / 52 * 6.283, k = i < 52 ? 2.7 : 1.6; return [16 * Math.sin(a) ** 3 * k, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k]; }),
    zellige: () => { const l = []; for (const R of [52, 26]) for (const q of [0, .785]) for (let c = 0; c < 4; c++) for (let k = 0; k < 8; k++) { const a = q + c * 1.571, b = a + 1.571, u = k / 8; l.push([lerp(Math.cos(a), Math.cos(b), u) * R, lerp(Math.sin(a), Math.sin(b), u) * R]); } return l; },
    chat: () => { const l = []; ['x.......x', 'xx.....xx', 'xxxxxxxxx', 'x..xxx..x', 'x..xxx..x', 'xxxx.xxxx', '.xxxxxxx.', '..xxxxx..'].forEach((r, y) => [...r].forEach((v, x) => { if (v === 'x') l.push([(x - 4) * 9, (y - 3.5) * 9]); })); return l; }
  },
  TIRS: [['boule', '#ffd27a'], ['zellige', '#7df0cf'], ['boule', '#ff7ac0'], ['coeur', '#ff7a6a'], ['boule', '#7ab0ff'], ['chat', '#ff9d4a']], tir: 0,
  lance(x, y, f) { const [n, c] = this.TIRS[this.tir++ % this.TIRS.length]; if (this.feux.length < 7) { this.feux.push({ x, y, t: 0, n: f || n, c, p: this.FORMES[f || n](), x0: x * .8 + (Math.random() - .5) * 30, bruit: 0 }); son.fusee(); } },
  final(g, t, dt, s, P) {
    const w = g.w, h = g.h, m = s.souris * 5, cx = w / 2, d = p => cx - p.w / 2, Ho = Ile.Ho, N = Titre, L = P.lum, X = x => cx - m + x;
    g.ox = 0; g.b(N.ciel, d(N.ciel) - m * .15, 0);
    for (let i = 0; i < 46; i++) { const x = i / 46 * w, k = Math.sin(i * .21 + t * .25) + Math.sin(i * .093 - t * .17) * 1.4, y = Ho * .34 + k * 11, l = 22 + 16 * Math.sin(i * .37 + t * .5); if (l > 8) { g.add(x, y - l, w / 46 + 1, l, '#1f9c8c', .08); g.add(x, y - l * .4, w / 46 + 1, l * .4, '#55e0b8', .08); } }
    g.ox = cx - m * .3; const nx = N.lune.x + 26 + Math.sin(t * .13) * 40, ny = N.lune.y - 40 + Math.sin(t * .5) * 3; Navire.dessine(g, nx, ny, t); L.push({ x: g.ox + nx, y: ny + 26, r: 70, c: [.6, .5, .4] });
    /* fusées et bouquets */
    if (this.T > this.prochain && !calme) { this.prochain = this.T + (this.T < 14 ? .75 + Math.random() * .5 : 2 + Math.random() * 1.6); this.lance((Math.random() - .3) * w * .62, h > w ? Ho - 110 - Math.random() * 170 : 34 + Math.random() * 56); }
    g.ox = cx - m * .45; for (let i = this.feux.length - 1; i >= 0; i--) {
      const f = this.feux[i]; f.t += dt; const a = f.t - .75; if (a < 0) { const q = 1 - (a / -.75) ** 2; for (let k = 0; k < 9; k++) { const u = clamp(q - k * .035); g.o = 1 - k / 9; g.r(lerp(f.x0, f.x, u), lerp(Ho, f.y, u), 1 + (k < 2), 2, k < 2 ? '#fff6d8' : f.c, 1); } g.o = 1; continue; }
      if (!f.bruit) { f.bruit = 1; son.bouquet(); } if (a > 2.2) { this.feux.splice(i, 1); continue; }
      const q = 1 - Math.exp(-a * 4.2), o = clamp((2.2 - a) / 1.2), k = Math.max(0, .35 - a) / .35; if (k) { g.add(f.x - 24 * k, f.y - 24 * k, 48 * k, 48 * k, '#fff6d8', .3 * k); g.disc(f.x, f.y, 6 * k, '#ffffff', 1); }
      f.p.forEach(([u, v], j) => { if (a > 1.1 && Math.sin(t * 24 + j * 2.7) < -.1) return; const x = f.x + u * q, y = f.y + v * q + a * a * 9; for (let e = 1; e < 4; e++) { g.o = o * (.5 - e * .12); g.r(x - u * .055 * e, y - v * .055 * e - e, 2, 2, f.c, 1); } g.o = o; const T = a < .7 ? 3 : 2; g.r(x, y, T, T, a < .2 ? '#ffffff' : j % 5 ? f.c : '#fff6d8', 1); }); g.o = 1;
      L.push({ x: g.ox + f.x, y: Math.max(f.y, h * .2), r: w * .4, c: rvb(f.c).map(v => v * .62 * Math.max(0, 1 - a / 1.5)), k: 1 });
    }
    g.ox = 0; g.b(N.nu, d(N.nu) + Math.sin(t * .02 + 1) * 34 - m * .4, 0); g.b(N.mont, d(N.mont) - m * .5, 0); g.b(N.mer, d(N.mer), 0);
    g.ox = cx - m * .6; for (let i = 0; i < 60; i++) { const q = (i * 37 % 100) / 100, y = Ho + 2 + q * q * (h - Ho - 6), a = 5 + (y - Ho) * .3, k = Math.sin(t * (1.2 + i % 5 * .3) + i * 2.1); if (k > .2) { g.o = k * .7; g.r(N.lune.x + Math.sin(i * 12.9) * a, y, 2 + i % 4, 1, '#d6f0f4', 1); } } g.o = 1;
    g.ox = 0; g.b(N.roc, d(N.roc) - m, 0); g.ox = cx - m; const pl = Ile.place;
    this.batN.forEach((b, i) => g.b(b, pl[i].x - b.w / 2, pl[i].y - [70, 100, 114, 120, 130][i] + 2));
    for (let i = 0; i < 4; i++) { const a = pl[i], b = pl[i + 1], x0 = a.x + [22, 38, 26, 62][i], x1 = b.x - [52, 26, 56, 20][i], y0 = a.y - [20, 34, 40, 22][i], y1 = b.y - [14, 40, 38, 50][i]; if (x1 > x0 + 6) { g.cable(x0, y0, x1, y1, 7, '#1c2438'); for (let k = 1; k < 5; k++) { const q = k / 5; g.r(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q * Math.PI) * 7 + 1, 2, 2, ['#ffe6a6', '#ff9d7a', '#7df0cf', '#ff9ad0'][k - 1], .75 + .25 * Math.sin(t * 2 + k)); } } }
    if (Math.random() < dt * 7) souffle({ ou: 'fin', x: pl[3].x - 42 + (Math.random() < .5 ? 0 : 18), y: pl[3].y - 86, vx: -5, vy: -11, v: 4, s: 4, gr: 10, c: '#4a5a78', o: .4, fum: 1, em: .3 }); particules(g, dt, 'fin');
    /* nous trois, sur la colline */
    g.ox = 0; g.b(N.colline, -24 - m * 1.6, 0); g.ox = cx - m * 1.6; const px = -166 * Ile.e, mx = px + 30, gx = px - 31, y = x => Ile.haut(x) + 3;
    mage(g, gx, y(gx) - (this.feux.some(f => f.t > .75 && f.t < 1.3) ? 5 : 0), t); Perso.dessine(g, { x: px, y: y(px), t, ...(this.T > 6.6 || calme ? { vue: 'cote', dir: 1, mug: 1, phase: 0 } : { vue: 'dos' }), sansOmbre: 1 }); Malo.dessine(g, { x: mx, y: y(mx), t, pose: 'assis', vif: J.t - this.clic < 1 }); const fx = w / 2 - 22; this.salue(g, t, mx + (w < 420 ? 28 : 46), fx, y, gx, mx); particules(g, dt, 'ile2'); g.ox = 0;
    for (const q of [.2, .5, .8]) L.push({ x: X(lerp(mx + 20, fx, q)), y: h - 44, r: 74, c: [.42, .4, .42].map(v => v * (calme ? 1 : clamp(this.T - 2))) });
    L.push({ x: X(N.lune.x), y: N.lune.y, r: w * .5, c: [.26, .36, .44] }, { x: X(px + 6), y: Ile.haut(px) - 28, r: 80, c: [.4, .42, .46] });
    [[0, -14, 50, [1.1, .66, .28]], [-6, -34, 78, [.3, .95, .75]], [0, -42, 66, [.9, .72, .95]], [6, -22, 80, [1.2, .55, .22]], [2, -44, 64, [1.1, .74, .34]]].forEach(([x, y, r, c], i) => L.push({ x: X(pl[i].x + x), y: pl[i].y + y, r, c: c.map(v => v * (1 + .05 * Math.sin(t * 5 + i))) }));
    Object.assign(P, { amb: [.5, .53, .68], seuil: .72, halo: .62, sol: Ile.Li, reflet: .7, refletH: 74, onde: 1.1, rayon: [cx + N.lune.x, N.lune.y], rayonC: [.12, .18, .24], vignette: .46, sat: 1.1 });
  },

  /* un clic : corne de brume en vol, fusée au-dessus de l'île */
  touche(e) {
    if (this.phase === 'final') { if (calme) return; const x = e ? (e.clientX / largeur - .5) * vue.w : (Math.random() - .3) * vue.w * .6, y = e ? e.clientY / hauteur * vue.h : 60; this.clic = J.t; this.lance(x, clamp(y, 24, Ile.Ho - 24)); return; }
    if (J.t - this.clic < 1) return; this.clic = J.t; son.corne(); setTimeout(() => son.miaou(1), 260); if (e) Joie.eclats(e.clientX, e.clientY, 26, .9);
  },
  jusque(T) { return new Promise(f => { const i = setInterval(() => { if (this.T >= T || !this.actif) { clearInterval(i); f(); } }, 40); }); },
  arrete() { this.actif = 0; this.feux.length = 0; H.y = 228; $('#fin').hidden = true; $('#passer').textContent = 'Aller droit au portfolio'; },
  passe() { if (this.phase === 'final') quitteFin(); else finale(1); }
};
const rvb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);

/* ---------- Déroulé ---------- */
/* direct : on saute au dernier tableau */
async function finale(direct = calme) {
  const k = ++seq, suite = async p => { const r = await p; if (k !== seq) throw STOP; return r; }, f = $('#fin'), sur = J.lieu === 'ile' && !empile && !direct && !Fin.actif;
  voyage++; etape = 'fin'; agit = null; tait(); vu('#bulle', 0); $('#points').textContent = ''; son.ambiance('fin');
  try {
    if (!sur) await suite(anime(J, 'fade', 1, 420));
    f.hidden = false; f.innerHTML = '<div class="carte" aria-live="polite"></div>'; corps.className = 'intro fin'; corps.dataset.salle = 'presentation'; $('#passer').textContent = 'Passer';
    Object.assign(J, { lieu: 'ile', page: '', cam: 0, camT: null, courant: 1 }); fige(J, 'z', 1); Fin.actif = 1; S.survol = -1; H.but = null; cadre(); points(); Fin.prepare(vue.w, vue.h);
    if (!direct) {
      /* 1. à quai */
      Fin.phase = 'quai'; Fin.T = 0; H.x = -166 * Ile.e; H.y = Ile.haut(H.x) + 3; humeur = 'content'; if (!sur) anime(J, 'fade', 0, 700);
      await suite(Fin.jusque(1.3)); son.corne(); await suite(dit('Tu as tout trouvé ! Allez, on embarque.', 2500, 'content'));
      await suite(Fin.jusque(Fin.saut[0])); son.saute(); await suite(Fin.jusque(Fin.saut[0] + Fin.saut[1])); son.pas(); Joie.secoue(2);
      await suite(Fin.jusque(Fin.sautM[0])); son.miaou(1); await suite(Fin.jusque(Fin.depart)); son.corne(); son.vapeur(); Joie.secoue(3);
      await suite(Fin.jusque(9.1)); await suite(anime(J, 'fade', 1, 600));
      /* 2. générique */
      Fin.phase = 'vol'; Fin.T = 0; anime(J, 'fade', 0, 1000); const c = f.querySelector('.carte');
      const cartes = Fin.cartes(); for (let i = 0; i < cartes.length; i++) {
        await suite(Fin.jusque(Fin.DEBUT[i])); const [titre, lignes] = cartes[i]; c.innerHTML = `<h2>${esc(titre)}</h2>${lignes.map((l, j) => `<p style="transition-delay:${j * 90 + 90}ms">${esc(l)}</p>`).join('')}`; c.offsetWidth; c.classList.add('vu'); son.note1(i);
        if (i === 6) { setTimeout(() => { if (k === seq) son.murloc(); }, 500); setTimeout(() => { if (k === seq) son.abime(); }, 1700); }
        await suite(Fin.jusque((Fin.DEBUT[i + 1] || Fin.DUREE) - .7)); c.classList.remove('vu');
      }
      await suite(Fin.jusque(Fin.DUREE)); await suite(anime(J, 'fade', 1, 800));
    }
    /* 3. dernier tableau */
    Fin.phase = 'final'; Fin.T = 0; Fin.venus = 0; Fin.prochain = .9; Fin.feux.length = 0; corps.classList.add('bout');
    f.innerHTML = `<div class="tableau"><div><h2 class="geant" aria-label="Fin"><span class="ligne">${[...'Fin'].map((l, i) => `<span style="animation-delay:${.7 + i * .16}s">${l}</span>`).join('')}</span></h2><p>L’île est codée, et tu connais tous ses secrets. Merci pour ton aide !</p></div>
      <div class="pied">${joindre()}<div class="liens">${CONTENU.presentation.contacts.map(c => `<a class="btn sombre" href="${esc(c.lien)}" target="_blank" rel="noopener">${esc(c.nom)}</a>`).join('')}<button class="retour">Revenir sur l’île</button></div>${calme ? '' : `<small>${tactile ? 'Touche' : 'Clique dans'} le ciel pour tirer une fusée</small>`}</div></div>`;
    f.querySelector('.retour').onclick = quitteFin; memoire.met('fin', '1'); await suite(anime(J, 'fade', 0, 1100)); son.gagne();
  } catch (e) { if (e !== STOP) throw e; }
}
async function quitteFin() { if (etape !== 'fin') return; const k = ++seq; await anime(J, 'fade', 1, 450); if (k === seq) fini(); }
