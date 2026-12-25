'use strict';
/* Les personnages : Amayas, Malo le chat et le petit mage noir de l'étagère */
const PEAU = ['#9c5f43', '#cf9069', '#efba90'], TIF = ['#1d1416', '#3b2925', '#6e4d3a'], BARBE = ['#4a2e28', '#74493a'];
const CHEMISE = ['#1a2343', '#2e4070', '#536aa6'], PANT = ['#574438', '#8a705a', '#b89a7a'], CHAUS = ['#d8cdbd', '#fff6e6'];

/* un dessin en caractères : une lettre par pixel */
function motif(lignes, pal) {
  const w = Math.max(...lignes.map(l => l.length)), p = new Pix(w, lignes.length);
  lignes.forEach((l, y) => { for (let x = 0; x < l.length; x++) { const c = pal[l[x]]; if (c) p.r(x, y, 1, 1, c); } });
  return p;
}
/* pose un dessin avec son contour sombre */
const contour = (() => {
  const o = document.createElement('canvas'), O = o.getContext('2d');
  return (g, buf, x, y, flip, teinte = '#17131f') => {
    if (o.width !== buf.w || o.height !== buf.h) { o.width = buf.w; o.height = buf.h; }
    O.globalCompositeOperation = 'source-over'; O.clearRect(0, 0, buf.w, buf.h); O.drawImage(buf.a, 0, 0);
    O.globalCompositeOperation = 'source-in'; O.fillStyle = teinte; O.fillRect(0, 0, buf.w, buf.h);
    const px = Math.round(x + g.ox), py = Math.round(y + g.oy);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const c of [g.A, g.E]) {
      c.globalAlpha = 1;
      if (flip) { c.save(); c.translate(px + dx + buf.w, py + dy); c.scale(-1, 1); c.drawImage(o, 0, 0); c.restore(); } else c.drawImage(o, px + dx, py + dy);
    }
    g.b(buf, x, y, 1, flip);
  };
})();

const Perso = (() => {
  const W = 72, H = 72, X0 = 36, Y0 = 66, buf = new Pix(W, H);
  const PAL = { a: TIF[0], b: TIF[1], c: TIF[2], s: PEAU[0], m: PEAU[1], l: PEAU[2], f: BARBE[0], g: BARBE[1], r: '#c4776a', e: '#1a1216', w: '#fff8ee', q: '#b87653' };
  /* tête de trois quarts, d'après la photo : boucles hautes, sourcils épais, barbe courte */
  const FACE = motif([
    '.........cc.bbb.......',
    '......bccbbbcbbbcc....',
    '....bccbbabbbbabbbcb..',
    '...bcbbabbccbabbcbbbb.',
    '..bccbabbcbbbaabbbabcb',
    '.abbbbabbbbbaabbbbabbb',
    '.bcbbaabbabbbabbaabbca',
    'abbbabbbaabbaaabbabbba',
    'abcbabbaaaaalalaabbaab',
    'aabbaabaammmlllllaaba.',
    'abbaabaammmmllllllaab.',
    'abcbaaabmeeemmmmeeem..',
    'aabbaaasmmmmmmmlmmmm..',
    '.abbaamsmmmmmmmllmmm..',
    '.aabasmqmmmmmmmllmmm..',
    '..aabssqfmmmmmmlllmm..',
    '...aaasqffmmmmmqmmmq..',
    '....aasffffmgffffffg..',
    '......sfffffgfrrrrfg..',
    '......ssffffffgffffg..',
    '.......sqfffffffffff..',
    '.......qqsffffffffg...',
    '.......qqqsfffffg.....'
  ], PAL);
  /* tête de dos : une masse de boucles */
  const DOS = (() => {
    const p = new Pix(22, 21), [d, b, l] = TIF; p.r(7, 17, 8, 4, PEAU[0]); p.r(9, 17, 5, 4, PEAU[1]); p.r(1, 11, 2, 5, PEAU[1]); p.r(19, 11, 2, 5, PEAU[1]);
    p.oval(11, 9, 9, 8, d); p.r(5, 15, 12, 3, d);
    for (const [x, y, r] of [[11, 15, 3], [6, 14, 3], [16, 14, 3], [3, 10, 3], [19, 10, 3], [9, 11, 3], [14, 10, 3], [4, 6, 3], [18, 6, 3], [8, 3, 3], [14, 3, 3], [11, 6, 3]]) { p.disc(x, y, r, d); p.disc(x, y - 1, r - 1, b); p.r(x - 1, y - r + 1, 2, 1, l); p.r(x + 1, y - r + 2, 1, 1, l); p.r(x, y, 1, 1, d); }
    return p;
  })();

  function membre(g, pts, w, d, b) {
    for (let i = 0; i + 1 < pts.length; i++) g.ligne(...pts[i], ...pts[i + 1], d, w);
    for (let i = 0; i + 1 < pts.length; i++) g.ligne(pts[i][0] + 1, pts[i][1], pts[i + 1][0] + 1, pts[i + 1][1], b, w - 1);
  }
  function mug(g, x, y) { g.r(x, y, 6, 6, '#f4ead8'); g.r(x, y, 1, 6, '#c9b9a3'); g.r(x + 6, y + 1, 2, 1, '#f4ead8'); g.r(x + 7, y + 2, 1, 2, '#f4ead8'); g.r(x + 6, y + 4, 2, 1, '#f4ead8'); g.r(x + 1, y, 5, 1, '#5a3420'); g.r(x + 2, y + 3, 2, 1, '#e0604a'); }

  /* y : haut du torse */
  function teteFace(g, y, t) {
    g.b(FACE, -11, y - 22);
    const Y = y - 22 + 12;
    if (t % 4.2 < .12) { g.r(-1, Y + 1, 3, 1, PEAU[0]); g.r(6, Y + 1, 2, 1, PEAU[0]); }
    else for (const [x, w] of [[-1, 3], [5, 3]]) { g.r(x, Y, w, 2, '#fff8ee'); g.r(x + w - 2, Y, 2, 2, '#1a1216'); g.r(x + w - 2, Y, 1, 1, '#6b4530'); }
  }

  function debout(g, p) {
    const S = CHEMISE, m = p.marche || 0, f = p.phase || 0;
    const souffle = m ? 0 : Math.round(Math.sin(p.t * 2.2) * .6 + .1), bob = m ? Math.round(Math.abs(Math.sin(f)) * 2) : 0, y = -17 - bob, pen = m * 2;
    const jambe = (o, x, c) => {
      const s = Math.sin(f + o) * 8 * m, up = Math.max(0, Math.cos(f + o)) * 5 * m, fx = x + s, fy = -3 - up;
      membre(g, [[x, y], [x + s * .55 + 2 * m, (y + fy) / 2], [fx, fy]], 6, c[0], c[1]);
      g.r(fx - 3, fy, 9, 3, CHAUS[1]); g.r(fx - 3, fy, 3, 3, CHAUS[0]); g.r(fx - 3, fy + 3 - (up > 2 ? 1 : 0), 9, 1, '#d94f3a'); g.r(fx + 2, fy, 2, 1, CHAUS[0]);
    };
    const bras = (o, x, c, tient) => {
      const e = y - 12 - souffle;
      if (tient) { membre(g, [[x, e], [x + 1, e + 6], [x + 7, e + 5]], 5, c[0], c[1]); mug(g, x + 9, e); g.r(x + 8, e + 3, 3, 4, PEAU[1]); return; }
      const s = Math.sin(f + o) * 7 * m; membre(g, [[x, e], [x + s * .6 - (m ? 1 : 0), e + 6], [x + s + (m ? 2 : 0), e + 10 - Math.abs(s) * .25]], 5, c[0], c[1]);
      g.r(x + s - 1 + (m ? 2 : 0), e + 11 - Math.abs(s) * .25, 4, 5, PEAU[0]); g.r(x + s + (m ? 2 : 0), e + 11 - Math.abs(s) * .25, 3, 4, PEAU[1]);
    };
    const sombre = c => [mix(c[0], '#141220', .35), mix(c[1], '#141220', .4)];
    bras(0, 4 + pen, sombre(S)); jambe(Math.PI, 2, sombre(PANT)); jambe(0, -2, PANT);
    const T = y - 15 - souffle, X = pen;
    /* chemise bleu nuit, col ouvert */
    g.r(X - 7, T + 1, 14, 16 + souffle, S[1]); g.r(X - 6, T, 12, 1, S[1]); g.r(X - 7, T + 1, 3, 16 + souffle, S[0]); g.r(X - 7, y, 14, 2, S[0]); g.r(X + 5, T + 2, 1, 13, S[2]);
    g.r(X + 2, T + 3, 1, 13 + souffle, S[0]); for (let i = 0; i < 4; i++) g.r(X + 2, T + 5 + i * 3, 1, 1, '#c9d4f0');
    g.ox += pen; teteFace(g, T, p.t); g.ox -= pen;
    g.r(X - 1, T - 1, 4, 3, PEAU[0]); g.r(X, T - 1, 3, 2, PEAU[1]); g.r(X - 4, T - 1, 4, 2, S[2]); g.r(X - 3, T + 1, 3, 2, S[2]); g.r(X + 3, T - 1, 3, 2, S[2]); g.r(X + 3, T + 1, 2, 1, S[2]);
    bras(Math.PI, -4 + pen, S, p.mug);
  }
  function dos(g, p) {
    const S = CHEMISE, s = Math.round(Math.sin(p.t * 2) * .6);
    for (const x of [-5, 1]) { g.r(x, -17, 5, 14, PANT[1]); g.r(x, -17, 2, 14, PANT[0]); g.r(x - 1, -3, 7, 2, CHAUS[1]); g.r(x - 1, -1, 7, 1, '#d94f3a'); }
    g.r(-8, -32 - s, 16, 16 + s, S[1]); g.r(-8, -31 - s, 4, 15 + s, S[0]); g.r(4, -31 - s, 3, 11, S[2]); g.r(-8, -18, 16, 2, S[0]); g.r(-6, -28 - s, 12, 1, S[0]); g.r(0, -27 - s, 1, 9, S[0]);
    membre(g, [[-9, -29 - s], [-10, -22], [-9, -19]], 4, S[0], S[1]); g.r(-10, -18, 3, 5, PEAU[1]);
    membre(g, [[8, -29 - s], [11, -24], [10, -27]], 4, S[0], S[2]); mug(g, 10, -33 - s);
    g.b(DOS, -11, -52 - s); g.r(-6, -34 - s, 12, 3, S[2]); g.r(-6, -34 - s, 4, 3, S[1]);
  }
  function assis(g, p) {
    const S = CHEMISE, k = p.frappe || 0, h1 = k > .05 && (p.nb & 1) ? 2 : 0, h2 = k > .05 && !(p.nb & 1) ? 2 : 0, b = k > .4 ? 1 : 0;
    membre(g, [[-9, -33], [-14, -28], [-12, -33 - h1]], 5, S[0], S[1]); membre(g, [[9, -33], [14, -28], [12, -33 - h2]], 5, S[0], S[2]);
    g.r(-14, -37 - h1, 5, 4, PEAU[1]); g.r(10, -37 - h2, 5, 4, PEAU[1]);
    g.r(-10, -36 + b, 20, 20, S[1]); g.r(-10, -35 + b, 4, 18, S[0]); g.r(6, -35 + b, 3, 12, S[2]);
    g.b(DOS, -11, -57 + b); g.r(-7, -39 + b, 14, 4, S[2]); g.r(-7, -39 + b, 5, 4, S[1]);
    /* casque audio */
    g.r(-12, -50 + b, 3, 8, '#22202a'); g.r(9, -50 + b, 3, 8, '#22202a'); g.r(-11, -51 + b, 1, 2, '#3f404d'); g.r(10, -51 + b, 1, 2, '#3f404d'); for (let i = 0; i < 22; i++) { const x = i - 11, y = -Math.round(Math.sqrt(Math.max(0, 1 - x * x / 128)) * 9); g.r(x, -50 + b + y, 1, 2, '#2f2e3a'); } g.r(10, -47 + b, 1, 2, '#7df0cf', 1);
    /* fauteuil */
    g.r(-13, -31, 26, 21, '#1f2430'); g.r(-12, -32, 24, 1, '#3d4658'); g.r(-11, -29, 22, 16, '#2b3242'); for (let i = -9; i < 10; i += 4) g.r(i, -28, 1, 14, '#1f2430'); g.r(-11, -29, 22, 1, '#4e5a70');
    g.r(-15, -14, 30, 4, '#262c3a'); g.r(-15, -14, 30, 1, '#4e5a70'); g.r(-1, -10, 3, 6, '#12151d'); g.r(-11, -4, 23, 2, '#12151d'); for (const x of [-12, -1, 10]) g.r(x, -2, 3, 2, '#3d4658');
  }

  return {
    /* p : {x, y, t, vue:'cote'|'dos'|'assis', dir, marche, phase, mug, frappe, nb, apparition} */
    dessine(g, p) {
      buf.vide(); buf.ox = X0; buf.oy = Y0;
      ({ dos, assis, cote: debout })[p.vue || 'cote'](buf, p);
      const x = p.x - X0, y = p.y - Y0;
      if (p.vue !== 'assis' && !p.sansOmbre) { g.o = .32; g.oval(p.x, p.y, 12, 2, '#0a0a12'); g.o = 1; }
      const coupe = p.apparition === undefined ? 0 : Math.round((1 - p.apparition) * 60);
      for (const c of [g.A, g.E]) { c.save(); if (coupe) { c.beginPath(); c.rect(0, Math.round(y + g.oy) + 4 + coupe, g.w, 200); c.clip(); } }
      contour(g, buf, x, y, p.dir < 0);
      g.A.restore(); g.E.restore();
      if (coupe) { g.r(p.x - 12, p.y - 57 + coupe, 24, 1, '#c9fff0', 1); g.add(p.x - 16, p.y - 59 + coupe, 32, 5, '#5fe0c0', .5); }
    }
  };
})();

/* ---------- Malo ---------- */
const Malo = (() => {
  const W = 58, H = 36, buf = new Pix(W, H), D = '#8e3b18', O = '#cf6426', L = '#f0954a', C = '#ffe3bd', P = { d: D, o: O, l: L, c: C, k: '#241318', g: '#b7dd6e', p: '#ee8b84', x: '#5d2412' };
  /* tête de trois quarts : grosses joues, moustaches claires */
  const TETE = motif([
    '..x........x..',
    '..oo......oo..',
    '.ooplo..loplo.',
    '.oolooooooloo.',
    '.oodloddloodo.',
    'ooolodoodolooo',
    'olggkolloggkol',
    'olggkolloggkol',
    'cllllccccllllc',
    'ccllcccpcclllc',
    '.ccccckkkcccc.',
    '..cccccccccc..',
    '...cccccccc...'
  ], P);
  const DORT = motif([
    '..x........x..',
    '..oo......oo..',
    '.ooplo..loplo.',
    '.oolooooooloo.',
    '.oodloddloodo.',
    'ooolodoodolooo',
    'olllllollllllo',
    'okkkkolloKkkko'.toLowerCase(),
    'cllllccccllllc',
    'ccllcccpcclllc',
    '.cccccccccccc.',
    '..cccccccccc..'
  ], P);
  /* la récompense quand toutes les surprises sont trouvées */
  const chapeau = (g, x, y) => { g.r(x, y + 1, 14, 2, '#a87638'); g.r(x, y + 1, 14, 1, '#dba95a'); g.poly([[x + 2, y + 1], [x + 5, y - 7], [x + 8, y - 6], [x + 12, y + 1]], '#a87638'); g.r(x + 3, y - 9, 4, 3, '#a87638'); g.r(x + 4, y - 5, 2, 5, '#dba95a'); g.r(x + 2, y, 10, 1, '#5e3f22'); };
  /* queue en panache */
  const queue = (g, pts, n = 4) => { pts.forEach(([x, y], i) => { const r = Math.round(n * (.55 + .45 * Math.sin(Math.min(1, (i + 1) / pts.length) * 2.6))); g.disc(x, y, r, i === pts.length - 1 ? C : O); }); pts.forEach(([x, y], i) => { if (i < pts.length - 1) { g.disc(x, y - 1, 1, L); if (i & 1) g.r(x - 2, y + 1, 4, 1, D); } }); };
  const corps = {
    assis(g, t, f, vif) {
      const q = Math.sin(t * (vif ? 9 : 1.8)), r = Math.round(Math.sin(t * 2.2) * .5 + .2) + (vif ? 2 : 0);
      queue(g, [[-9, -3], [-13, -4], [-17, -7 - q], [-18, -12 - q * 2], [-16, -17 - q * 2]], 5);
      g.oval(-3, -6, 9, 6, O); g.oval(-1, -11, 7, 6, O); g.oval(-6, -7, 4, 4, L); for (const [x, y] of [[-9, -9], [-10, -6], [-5, -13]]) g.r(x, y, 4, 1, D);
      g.oval(3, -9, 6, 7, C); for (const [x, y] of [[-3, -5], [-1, -3], [9, -8], [8, -5], [2, -3]]) g.r(x, y, 2, 2, C); for (const [x, y] of [[-12, -4], [-12, -8], [-9, -12], [-8, -1], [-3, 0]]) g.r(x, y, 2, 1, O); g.r(1, -9, 1, 3, '#f3c795'); g.r(5, -7, 1, 3, '#f3c795'); g.r(-1, -12, 2, 5, L); g.r(1, -3, 3, 3, C); g.r(5, -3, 3, 3, C); g.r(4, -4, 1, 4, L); g.r(-6, -1, 7, 1, L);
      g.b(TETE, -4, -26 - r); if (vif) { g.r(1, -15 - r, 4, 3, '#5d1620'); g.r(2, -13 - r, 2, 1, '#ee8b84'); g.r(-2, -21 - r, 1, 1, '#f4ffd8', .8); g.r(5, -21 - r, 1, 1, '#f4ffd8', .8); } if (Malo.chapeau) chapeau(g, -4, -26 - r);
    },
    marche(g, t, f) {
      const s = Math.sin(f) * 5, c = Math.cos(f) * 5, b = Math.round(Math.abs(Math.sin(f)));
      queue(g, [[-13, -11], [-17, -12], [-20, -15], [-21, -20 + Math.sin(t * 5)], [-19, -24 + Math.sin(t * 5)]], 5);
      for (const [x, d, k] of [[-9, s, D], [6, -s, D], [-6, -c, O], [9, c, L]]) { g.ligne(x, -7, x + d * .7, -1, k, 3); g.r(x + d * .7 - 1, -1, 4, 1, C); }
      g.oval(-1, -10 - b, 13, 5, O); g.r(-10, -14 - b, 17, 1, L); g.oval(0, -6 - b, 10, 2, C); for (const x of [-9, -5, -1]) g.r(x, -13 - b, 2, 4, D);
      for (let i = -9; i < 8; i += 2) g.r(i, -4 - b, 1, 1 + (i & 3 ? 1 : 2), i & 2 ? C : L); g.oval(9, -9 - b, 7, 6, C); for (const [x, y] of [[4, -4], [8, -3], [12, -4], [15, -7]]) g.r(x, y - b, 2, 2, C); g.r(7, -8 - b, 1, 3, '#f3c795'); g.r(11, -7 - b, 1, 3, '#f3c795'); g.b(TETE, 5, -25 - b); if (Malo.chapeau) chapeau(g, 5, -25 - b);
    },
    dort(g, t) {
      const r = Math.round(Math.sin(t * 1.3) * .6 + .3);
      g.oval(-3, -5 - r, 13, 5 + r, O); g.r(-10, -10 - r * 2, 12, 1, L); for (const x of [-11, -7, -3]) g.r(x, -9 - r * 2, 2, 4, D); g.oval(-6, -2, 9, 1, C); for (const x of [-15, -11, -6, -1]) g.r(x, -6 - r + (x & 1), 2, 1, L);
      queue(g, [[-14, -3], [-12, -1], [-7, 0], [-2, 0]], 3); g.b(DORT, 2, -12); g.r(3, -1, 7, 2, C);
    }
  };
  return {
    dessine(g, { x, y, t, pose = 'assis', dir = 1, phase = 0, ombre, vif }) {
      if (ombre) { g.o = .3; g.oval(x, y, 11, 2, '#0a0a12'); g.o = 1; }
      buf.vide(); buf.ox = 29; buf.oy = 33; corps[pose](buf, t, phase, vif); contour(g, buf, x - 29, y - 33, dir < 0, '#2b1218');
    }
  };
})();

/* ---------- Le petit mage noir ---------- */
const MAGE = motif([
  '......bb..........',
  '.....bcbb.........',
  '.....bcbbb........',
  '......cbbbb.......',
  '......bcbbbb......',
  '.....bccbbbbb.....',
  '....bccbbabbbb....',
  '..ddddddddddddd...',
  'bccccccccbbbbbbbb.',
  '.aabbbbbbbbbbbaa..',
  '...kkkkkkkkkkk....',
  '...kkkkkkkkkkk....',
  '...kkkkkkkkkkk....',
  '....kkkkkkkkk.....',
  '..vtttkkkkktttu...',
  '..uvvttrrrttvvu...',
  '.uvvvuvrvrvuvvvu..',
  '.uvvuuvvvvvuuvvu..',
  '.gguuvvvtvvvuugg..',
  '..g.uvvvtvvvu.g...',
  '....uvvvtvvvu.....',
  '....wwwwuwwwww....',
  '....ww.w.ww.w.....',
  '...xxx...xxx......'
], { a: '#5e3f22', b: '#a87638', c: '#dba95a', d: '#6b3f2e', k: '#120e18', u: '#1f3463', v: '#35569c', t: '#6f93d6', r: '#d0493c', g: '#e8d3ae', w: '#4e8a6a', x: '#7a4a2c' });
function mage(g, x, y, t) {
  contour(g, MAGE, x - 9, y - 24, 0, '#120e18');
  if (t % 3.7 > .14) for (const a of [-4, 1]) { g.r(x + a, y - 13, 2, 3, '#ffd84a', 1); g.r(x + a, y - 13, 1, 1, '#fff6c0', 1); }
}
