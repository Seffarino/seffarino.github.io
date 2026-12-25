'use strict';
/* Les salles, côte à côte dans un même bâtiment : bureau, labo, atelier 3D (scene-atelier.js), usine, observatoire.
   Repère local : x de -310 à 310, y de 0 à 270, sol à y = 212. */
const PAS = 620, SOL = 212;
const BOIS = ['#54343a', '#8a5a4a', '#c08560'], ACIER = ['#2b3040', '#4c5468', '#8a93a6'], LAITON = ['#7a4f24', '#c98f3a', '#ffdf94'];

function livres(p, x, y, w, seed, pal) {
  const R = hasard(seed); let a = x;
  while (a < x + w - 3) {
    const l = 3 + Math.floor(R() * 4), h = 13 + Math.floor(R() * 10), c = pal[Math.floor(R() * pal.length)];
    if (R() < .1) { a += 5; continue; }
    if (a + l > x + w) break;
    p.r(a, y - h, l, h, c); p.r(a, y - h, 1, h, mix(c, '#ffffff', .25)); p.r(a + l - 1, y - h, 1, h, mix(c, '#10101c', .4)); if (l > 3) { p.r(a + 1, y - h + 3, l - 2, 1, '#ffdf94'); p.r(a + 1, y - 4, l - 2, 1, '#ffdf94'); }
    a += l;
  }
}
function feuilles(p, x, y, n, L, seed, [d, b, l]) {
  const R = hasard(seed);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * (.12 + .76 * (i + .5) / n) + (R() - .5) * .2, q = L * (.7 + R() * .5); let X = x, Y = y;
    for (let k = 0; k < q; k++) { const t = k / q; X += Math.cos(a); Y += Math.sin(a) + t * t * 1.5; const w = Math.sin(t * Math.PI) * 5 + 1; p.r(X - w / 2, Y, w, 2, t < .2 ? d : i & 1 ? b : d); p.r(X - w / 2, Y, w * .6, 1, t > .25 ? l : b); }
  }
}
function pot(p, x, y, c = ['#8f4038', '#c96a4c', '#f29a70']) { p.poly([[x - 9, y - 14], [x + 9, y - 14], [x + 7, y], [x - 7, y]], c[1]); p.r(x - 9, y - 14, 4, 13, c[0]); p.r(x - 10, y - 16, 20, 4, c[1]); p.r(x - 10, y - 16, 20, 1, c[2]); }
function suspension(p, x, y, c, lumc) { p.r(x, 0, 1, y, '#15171f'); p.poly([[x - 4, y], [x + 5, y], [x + 12, y + 9], [x - 11, y + 9]], c[1]); p.poly([[x - 4, y], [x, y], [x - 4, y + 9], [x - 11, y + 9]], c[0]); p.r(x - 11, y + 9, 23, 1, c[2]); p.r(x - 6, y + 10, 13, 2, lumc, 1); }
function engrenage(g, cx, cy, r, n, a, [d, b, l]) {
  for (let i = 0; i < n; i++) { const q = a + i / n * Math.PI * 2; g.r(cx + Math.cos(q) * r - 2, cy + Math.sin(q) * r - 2, 6, 6, d); g.r(cx + Math.cos(q) * r - 3, cy + Math.sin(q) * r - 3, 5, 5, b); }
  g.disc(cx + 1, cy + 1, r, d); g.disc(cx, cy, r - 1, b); g.anneau(cx, cy, r - 3, r - 4, l); g.disc(cx, cy, Math.round(r * .55), d);
  for (let i = 0; i < 5; i++) { const q = a + i / 5 * Math.PI * 2; g.ligne(cx, cy, cx + Math.cos(q) * r * .6, cy + Math.sin(q) * r * .6, b, 3); } g.disc(cx, cy, 4, b); g.disc(cx, cy, 2, l);
}
function planchers(p, cols, larg, m = 1) {
  p.grad(-320, SOL, 640, 58, cols);
  for (let x = -900; x < 900; x += larg) p.ligne(x * .55, SOL, x, 270, mix(cols[cols.length - 1], '#000000', .25));
  if (m) p.miroir(-320, SOL, 640, 58);
  p.r(-320, SOL, 640, 1, mix(cols[0], '#ffffff', .2)); p.r(-320, SOL - 4, 640, 4, mix(cols[0], '#000000', .45));
}

/* ============ BUREAU ============ */
const Bureau = {
  par: .92, objets: [], mage: { x: 44, y: 142 }, ecran: { x: 88, y: 102, w: 104, h: 56 }, cafe: -128, siege: 140, stand: -30,
  construit() {
    const ciel = (cols, mer, f) => couche(620, 200, p => { p.grad(-310, 0, 620, 112, cols, .8, 4); f(p); p.grad(-310, 112, 620, 88, mer, .6, 4); });
    this.nuit = ciel(['#0b1c31', '#143a54', '#2d6374', '#7d8a8c'], ['#4f7480', '#1d465a', '#0f2a3d'], p => {
      const R = hasard(9); for (let i = 0; i < 120; i++) { p.o = .3 + R() * .7; p.r(-300 + R() * 600, R() * 80, 1, 1, '#eaf4ee', 1); } p.o = 1;
      p.o = .15; p.disc(-34, 62, 24, '#dff0e4', 1); p.o = 1; p.disc(-34, 62, 13, '#f3f1dc', 1); p.disc(-38, 58, 3, '#d9d8c6', 1); p.disc(-30, 67, 2, '#d9d8c6', 1);
      nuage(p, -100, 82, 110, 5, ['#1c4257', '#2b5a6b', '#7fa3a3']); nuage(p, 0, 94, 130, 12, ['#1c4257', '#2b5a6b', '#6d9298']); nuage(p, -190, 98, 90, 2, ['#1c4257', '#2b5a6b', '#6d9298']);
      crete(p, -310, 310, 114, 16, 4, '#0f2a3d', '#1d465a', 20, .8); for (let i = 0; i < 40; i++) p.r(-150 + R() * 340, 106 + R() * 6, 1, 1, i % 4 ? '#ffd27a' : '#ff9d7a', 1);
    });
    this.jour = ciel(['#3a6c8c', '#7ba4a6', '#e8b48c', '#fbcf98'], ['#e8b88e', '#6f98a0', '#3a6a7e'], p => { p.o = .2; p.disc(20, 84, 42, '#ffefc0', 1); p.o = 1; p.disc(20, 84, 19, '#fff6d8', 1); nuage(p, -110, 70, 100, 5, ['#a57f8f', '#dba08f', '#ffd6ac']); nuage(p, 30, 54, 90, 12, ['#a57f8f', '#dba08f', '#ffd6ac']); crete(p, -310, 310, 114, 18, 4, '#7f93a2', '#e6b79c', 20, .5); });
    this.fond = couche(760, 270, p => {
      p.grad(-380, 0, 760, 162, ['#1a4047', '#2a6063', '#32706c']); for (let x = -380; x < 380; x += 15) { p.r(x, 0, 1, 162, '#1a4047'); p.r(x + 1, 0, 1, 162, '#3d7f79'); }
      p.r(-380, 0, 760, 12, BOIS[0]); p.r(-380, 11, 760, 2, BOIS[2]); for (let x = -370; x < 380; x += 92) { p.boite(x, 0, 14, 20, BOIS); }
      p.r(-380, 160, 760, 52, '#1f4a4e'); p.r(-380, 158, 760, 4, '#3d7f79'); p.r(-380, 158, 760, 1, '#6fb09c'); for (let x = -376; x < 380; x += 38) p.boite(x, 168, 32, 36, ['#3d7f79', '#265a5b', '#163a40']);
      /* fenêtre */
      p.r(-98, 34, 166, 112, BOIS[0]); p.r(-96, 36, 162, 108, BOIS[1]); p.r(-96, 36, 162, 1, BOIS[2]); p.trou(q => q.r(-92, 40, 154, 100, '#000'));
      for (const x of [-42, 8]) { p.r(x, 40, 4, 100, BOIS[1]); p.r(x, 40, 1, 100, BOIS[2]); } p.r(-92, 68, 154, 3, BOIS[1]); p.r(-92, 68, 154, 1, BOIS[2]); p.r(-104, 142, 178, 6, BOIS[1]); p.r(-104, 142, 178, 1, '#f0b483'); p.r(-104, 147, 178, 2, BOIS[0]);
      p.o = .1; p.poly([[-80, 140], [-40, 40], [-20, 40], [-60, 140]], '#dff0e4'); p.poly([[20, 140], [56, 50], [62, 50], [34, 140]], '#dff0e4'); p.o = 1;
      p.r(-124, 28, 218, 3, LAITON[1]); p.r(-124, 28, 218, 1, LAITON[2]); for (const x of [-126, 92]) p.disc(x, 29, 3, LAITON[1]);
      for (const s of [-1, 1]) for (let i = 0; i < 26; i++) { const x = s < 0 ? -118 + i : 86 - i, c = Math.sin(i * .9); for (let y = 31; y < 154; y++) { const l = i > 25 - 8 * Math.pow(Math.sin((y - 31) / 123 * Math.PI), 2) * (y < 110 ? 1 : .5); if (!l) p.r(x, y, 1, 1, c > .4 ? '#ef8a6c' : c > -.4 ? '#cb5f4e' : '#93403f'); } }
      /* étagères */
      p.r(-226, 92, 108, 4, BOIS[1]); p.r(-226, 92, 108, 1, BOIS[2]); p.r(-218, 96, 3, 7, BOIS[0]); p.r(-130, 96, 3, 7, BOIS[0]);
      for (const [x, c] of [[-220, '#e0604a'], [-206, '#f4ead8'], [-192, '#eab03c'], [-178, '#62c4ab']]) { p.r(x, 82, 9, 10, c); p.r(x, 82, 2, 10, mix(c, '#10101c', .35)); p.r(x + 9, 84, 2, 5, c); p.r(x + 2, 82, 7, 1, '#ffffff'); }
      p.disc(-155, 85, 7, '#8f2a28'); p.disc(-154, 84, 6, '#d9463c'); p.r(-159, 91, 9, 1, '#5c1a1c'); p.oval(-154, 84, 4, 3, '#ffe9cf'); p.r(-157, 83, 2, 2, '#22202a'); p.r(-153, 83, 2, 2, '#ffffff'); p.r(-152, 84, 1, 1, '#22202a'); p.r(-157, 81, 2, 1, '#22202a'); p.r(-153, 81, 2, 1, '#22202a'); p.r(-156, 89, 5, 1, '#ffd27a'); p.r(-144, 78, 11, 14, '#a9d8cc'); p.r(-144, 84, 11, 8, '#d9a24a'); p.r(-145, 76, 13, 3, BOIS[2]);
      p.boite(-286, 40, 44, 56, BOIS); p.r(-283, 43, 38, 50, '#f4ead8'); p.disc(-264, 66, 12, '#e0604a'); p.r(-272, 62, 14, 11, '#22303c'); p.r(-258, 64, 3, 6, '#22303c'); for (const x of [-269, -265, -261]) p.r(x, 53 + (x & 3), 1, 6, '#22303c'); p.txt(-272, 83, 'CAFE', '#22303c');
      p.r(88, 78, 116, 4, BOIS[1]); p.r(88, 78, 116, 1, BOIS[2]); livres(p, 92, 78, 46, 4, ['#cb5f4e', '#eab03c', '#2f9285', '#4676c0', '#f4ead8']); pot(p, 152, 78, ['#b9b2a6', '#e9e2d3', '#fffaf0']); feuilles(p, 152, 62, 7, 15, 3, ['#23554f', '#3f8a62', '#8ec47a']);
      /* plan de l'île épinglé */
      p.r(212, 46, 74, 52, '#e9dcc0'); p.r(212, 97, 74, 2, '#b7a27f'); p.r(222, 80, 54, 1, '#34586a'); p.r(224, 72, 9, 8, '#8a5a4a'); p.dome(241, 79, 6, '#2f9285'); p.r(250, 70, 13, 10, '#c96a4c'); p.r(252, 63, 2, 7, '#c96a4c'); p.r(267, 62, 6, 18, '#6b7a94'); p.dome(269, 62, 4, '#d9a24a'); p.ligne(228, 88, 270, 88, '#e0604a'); p.r(270, 86, 2, 5, '#e0604a'); p.txt(224, 51, 'MON SITE', '#34586a'); p.disc(249, 47, 1, '#e0604a');
      p.cable(-300, 16, -110, 22, 12, '#12262c'); p.cable(-110, 22, 96, 22, 14, '#12262c'); p.cable(96, 22, 300, 16, 14, '#12262c');
      const amp = (a, b, c, d, q, n) => { for (let k = 1; k < n; k++) { const t = k / n, x = lerp(a, c, t), y = lerp(b, d, t) + Math.sin(t * Math.PI) * q; p.r(x, y + 1, 1, 2, '#12262c'); p.r(x - 1, y + 3, 3, 3, ['#ffd27a', '#ff9d7a', '#ffe9b8'][k % 3], 1); } };
      amp(-300, 16, -110, 22, 12, 9); amp(-110, 22, 96, 22, 14, 10); amp(96, 22, 300, 16, 14, 10);
    });
    this.mil = couche(640, 270, p => {
      planchers(p, ['#7a4c3c', '#583640', '#33232f'], 46);
      p.oval(-20, 238, 92, 15, '#6e2f3c'); p.oval(-20, 238, 88, 13, '#c25b4e'); p.oval(-20, 238, 76, 11, '#f0dcb8'); p.oval(-20, 238, 72, 10, '#c25b4e'); p.oval(-20, 238, 40, 5, '#e98a66'); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; p.r(-20 + Math.cos(a) * 58, 238 + Math.sin(a) * 7.6, 3, 1, '#f0dcb8'); }
      /* radiateur */
      p.r(-62, 172, 92, 34, '#a99f94'); for (let x = -62; x < 30; x += 8) { p.r(x, 174, 6, 32, '#e6dccb'); p.r(x, 174, 1, 32, '#fffaf0'); p.r(x + 5, 174, 1, 32, '#b9ad9e'); } p.r(-65, 170, 98, 4, '#e6dccb'); p.r(-65, 170, 98, 1, '#fffaf0'); p.r(-58, 206, 3, 6, '#8a8078'); p.r(22, 206, 3, 6, '#8a8078');
      /* frigo */
      p.r(-286, 104, 50, 108, '#d8c8ac'); p.r(-286, 104, 8, 108, '#b09f88'); p.r(-240, 104, 4, 108, '#fff3dc'); p.r(-286, 104, 50, 2, '#fff3dc'); p.r(-286, 140, 50, 2, '#8f806e'); p.r(-245, 118, 2, 16, ACIER[2]); p.r(-245, 148, 2, 24, ACIER[2]); p.r(-270, 114, 9, 9, '#e0604a'); p.r(-258, 120, 6, 6, '#62c4ab'); p.r(-272, 152, 16, 20, '#fffaf0'); p.r(-270, 155, 10, 1, '#4676c0'); p.r(-270, 158, 12, 1, '#4676c0'); p.r(-270, 161, 8, 1, '#4676c0'); p.r(-265, 151, 2, 2, '#eab03c');
      /* plan de travail */
      p.r(-232, 176, 122, 36, '#2c6f6b'); p.r(-232, 206, 122, 6, '#12282e'); for (let i = 0; i < 4; i++) { p.boite(-230 + i * 30, 179, 28, 26, ['#1c4c4e', '#35827a', '#5fb09a']); p.boite(-227 + i * 30, 182, 22, 20, ['#5fb09a', '#2c6f6b', '#1c4c4e']); p.r(-218 + i * 30, 184, 6, 1, LAITON[2]); } p.r(-235, 170, 128, 6, '#c08560'); p.r(-235, 170, 128, 1, '#ffd0a0'); p.r(-235, 175, 128, 1, BOIS[0]);
      /* machine à café */
      const C = -176; p.r(C, 134, 38, 36, '#8f3a34'); p.r(C, 134, 38, 10, '#d9574a'); p.r(C, 134, 38, 1, '#ffb09a'); p.r(C, 144, 6, 22, '#c24a42'); p.r(C + 32, 144, 6, 22, '#c24a42'); p.r(C + 37, 135, 1, 34, '#ffb09a'); p.r(C + 6, 146, 26, 18, '#1c2028'); p.r(C - 1, 164, 40, 6, ACIER[1]); p.r(C - 1, 164, 40, 1, '#d6dde6'); for (let i = 2; i < 38; i += 4) p.r(C + i, 166, 2, 2, '#1c2028');
      p.r(C + 11, 144, 16, 4, ACIER[2]); p.r(C + 11, 144, 16, 1, '#ffffff'); p.r(C + 16, 148, 6, 3, ACIER[1]); p.r(C + 26, 146, 12, 2, '#2a1a1a'); p.disc(C + 8, 139, 3, '#f4ead8'); p.r(C + 8, 137, 1, 3, '#22202a'); p.r(C + 30, 138, 3, 3, '#ffd27a', 1); p.r(C + 2, 129, 34, 5, ACIER[1]); p.r(C + 2, 129, 34, 1, '#d6dde6'); for (const [x, c] of [[4, '#f4ead8'], [14, '#eab03c'], [24, '#62c4ab']]) { p.r(C + x, 122, 8, 7, c); p.r(C + x, 122, 2, 7, mix(c, '#10101c', .3)); }
      p.r(-206, 146, 14, 24, '#3a4356'); p.r(-206, 146, 3, 24, '#5d6980'); p.poly([[-209, 134], [-189, 134], [-193, 146], [-205, 146]], '#8a5a3a'); p.r(-209, 133, 20, 1, '#d8b08a'); p.r(-202, 158, 6, 5, '#12151d');
      p.cyl(-226, 156, 12, 14, ['#b9ad9e', '#f4ead8', '#f4ead8', '#ffffff', '#d9cbb8']); for (const [x, h] of [[-224, 9], [-220, 12], [-217, 8]]) p.r(x, 156 - h, 1, h, BOIS[2]); p.cyl(-128, 152, 12, 18, ['#b67a1d', '#eab03c', '#ffd573', '#eab03c']); p.r(-129, 150, 14, 3, BOIS[1]); p.r(-125, 160, 6, 5, '#fffaf0');
      /* bureau */
      p.r(70, 178, 170, 34, '#241c28'); p.r(66, 172, 178, 6, '#c08560'); p.r(66, 172, 178, 1, '#ffd0a0'); p.r(66, 177, 178, 2, BOIS[0]); p.boite(70, 179, 32, 33, ['#54343a', '#8a5a4a', '#b0745a']); for (const y of [183, 193, 203]) { p.r(73, y, 26, 7, '#75493f'); p.r(83, y + 2, 6, 1, LAITON[2]); } p.r(236, 178, 5, 34, BOIS[1]);
      p.boite(204, 180, 26, 32, ['#0e1118', '#1f2430', '#4e5a70']); p.r(207, 184, 14, 24, '#0e1118');
      const E = this.ecran; p.boite(E.x - 4, E.y - 4, E.w + 8, E.h + 10, ['#0c0e14', '#1a1e28', '#4e5a70']); p.r(E.x, E.y, E.w, E.h, '#0b1a20'); p.r(E.x + E.w / 2 - 1, E.y + E.h + 2, 3, 2, '#7df0cf', 1); p.r(134, 168, 12, 4, '#1a1e28'); p.r(126, 171, 28, 2, '#2b3242');
      p.boite(201, 104, 46, 62, ['#0c0e14', '#1a1e28', '#4e5a70']); p.r(204, 107, 40, 54, '#0b1a20'); p.r(219, 166, 8, 6, '#1a1e28'); p.r(212, 171, 24, 2, '#2b3242');
      p.r(74, 169, 14, 3, '#2b3242'); p.ligne(80, 168, 72, 146, ACIER[2]); p.ligne(72, 146, 80, 128, ACIER[2]); p.poly([[76, 124], [84, 122], [92, 134], [78, 138]], '#e0604a'); p.ligne(78, 138, 92, 134, '#ffe6a6', 2, 1);
      /* bibliothèque */
      p.boite(254, 76, 52, 136, BOIS); p.r(257, 80, 46, 130, '#2a1c26'); for (let i = 0; i < 4; i++) { p.r(257, 108 + i * 33, 46, 4, BOIS[1]); p.r(257, 108 + i * 33, 46, 1, BOIS[2]); livres(p, 258, 108 + i * 33, 44, 30 + i, ['#cb5f4e', '#eab03c', '#2f9285', '#4676c0', '#f4ead8', '#8f3558']); }
      pot(p, -92, 214, ['#34586a', '#4f8296', '#8fc0c8']); feuilles(p, -92, 198, 10, 36, 6, ['#1c4c44', '#2f7a5c', '#7dbd78']);
    });
    this.avant = couche(1040, 270, p => { const N = ['#0a1a20', '#0f262c', '#1d454a']; feuilles(p, -392, 276, 12, 78, 11, N); feuilles(p, 392, 276, 12, 84, 15, N); });
  },
  ext(s) { return s.nuit ? this.nuit : this.jour; },
  anime(g, t, dt, s) {
    const E = this.ecran;
    g.ox += Math.round(s.dx); if (s.nuit) for (let i = 0; i < 46; i++) { const v = 90 + i % 5 * 26, y = 42 + (t * v + i * 41) % 96, x = -90 + (i * 47 + t * -14) % 150; if (x > -92 && x < 60 && y < 134) { g.o = .35; g.r(x, y, 1, 5, '#cfeadf', .6); } } g.o = 1; g.ox -= Math.round(s.dx);
    if (s.sieste) Malo.dessine(g, { x: 26, y: 171, t, pose: 'dort' });
    mage(g, this.mage.x + s.dx, this.mage.y - Surprises.saut('mage'), t);
    /* ventilateur du PC */
    for (let i = 0; i < 3; i++) { const c = ['#7df0cf', '#ff9d7a', '#ffd27a'][i]; g.r(209, 186 + i * 7, 10, 5, mix('#10202a', c, .35 + .3 * Math.sin(t * 2 + i)), s.jus * .9); }
    /* écrans */
    if (s.jus > 0) {
      const R = hasard(12);
      if (s.ecran === 'code' || s.ecran === 'fini') {
        g.r(E.x, E.y, E.w, E.h, '#0c2a2e', .75);
        if (!s.html) for (let j = 0; j < 13; j++) { let x = E.x + 4 + (j % 5 > 1 ? 6 : 0) + (j % 5 === 3 ? 6 : 0); const vu = s.prog * 26 - j; for (let k = 0; k < 4; k++) { const w = 4 + R() * 18; if (vu > k * .25 && x + w < E.x + E.w - 3) g.r(x, E.y + 4 + j * 4, w, 2, ['#7df0cf', '#ffd27a', '#ff9d7a', '#f4ead8'][Math.floor(R() * 4)], .9); x += w + 3; } }
      } else { g.r(E.x, E.y, E.w, E.h, '#0c2a2e', .7); const a = Math.abs((t * 14) % 144 - 72), b = Math.abs((t * 9) % 68 - 34); g.r(E.x + 6 + a, E.y + 5 + b, 20, 12, '#ff9d7a', 1); g.r(E.x + 11 + a, E.y + 9 + b, 3, 3, '#0c2a2e'); g.r(E.x + 18 + a, E.y + 9 + b, 3, 3, '#0c2a2e'); }
      /* écran secondaire : aperçu du site qui se construit */
      g.r(204, 107, 40, 54, '#10333a', .7); const n = Math.floor(s.prog * 30);
      const v = this.apercu; if (v && n) for (let i = 0; i < n; i++) { const c = i * 7 % 30, X = c % 5, Y = Math.floor(c / 5); for (const [C, src] of [[g.A, v.a], [g.E, v.a]]) { C.globalAlpha = C === g.E ? .8 : 1; C.drawImage(src, X * 8, Y * 5, 8, 5, Math.round(204 + g.ox) + X * 8, Math.round(119 + g.oy) + Y * 5, 8, 5); } }
      g.r(207, 111, 20, 2, '#f4ead8', .8); g.r(207, 115, 12, 1, '#7df0cf', .8); g.r(207, 154, 34, 3, '#1f5558', .8); g.r(207, 154, 34 * s.prog, 3, '#ffd27a', 1);
    }
    /* café */
    const C = -176;
    if (s.tasse) { const x = C + 15, y = 156; g.r(x, y, 9, 8, '#f4ead8'); g.r(x, y, 2, 8, '#c9b9a3'); g.r(x + 9, y + 2, 2, 4, '#f4ead8'); g.r(x + 1, y + 7 - s.niveau * 6, 7, s.niveau * 6 + .5, '#6b3f2e'); if (s.coule) { g.r(C + 18, 151, 1, 11 - s.niveau * 5, '#8a5530'); g.r(C + 20, 151, 1, 11 - s.niveau * 5, '#8a5530'); if (Math.random() < dt * 22) souffle({ ou: 'bureau', x: C + 19 + Math.random() * 6 - 3, y: 154, vx: Math.random() * 6 - 3, vy: -16, v: 1.6, s: 2, gr: 5, c: '#fff4e2', o: .5, fum: 1, em: .2 }); } }
    if (s.flaque) g.oval(C + 20, 170, 16, 1, '#6b3f2e');
    if (!s.nuit && Math.random() < dt * 3) souffle({ ou: 'bureau', x: C + 19, y: 150, vy: -9, vx: 1, v: 2, s: 1, gr: 4, c: '#fff4e2', o: .35, fum: 1, em: .2 });
    if (Math.random() < dt * 3) souffle({ ou: 'bureau', x: -90 + Math.random() * 150, y: 60 + Math.random() * 120, vx: 3, vy: 2, v: 5, s: 1, c: '#ffe9b8', o: .5, fum: 1, em: .5 });
  },
  lum(L, t, s) {
    const j = s.jus;
    if (s.nuit) { L(84, 140, 120, [1.25, .72, .38], j); L(140, 128, 130, [.28, .8, .7], j * (.7 + .5 * s.prog)); L(-156, 96, 110, [1.1, .62, .34], j * .9); L(-16, 90, 130, [.32, .5, .6], .8); L(212, 50, 90, [.8, .5, .3], j * .7); L(-270, 40, 90, [.8, .45, .3], j * .6); L(140, 226, 40, [.3, .7, .6], j * .5); }
    else { L(-16, 100, 230, [1.2, .84, .5], 1); L(-20, 236, 150, [1.1, .7, .42], .32, .8); L(-156, 96, 120, [.8, .5, .3], 1); L(150, 120, 130, [.7, .55, .4], 1); L(140, 128, 80, [.25, .6, .55], .8); }
  },
  prm(s) { return s.nuit ? { amb: [.22, .27, .33], ray: [-20, -60, .1], rc: [.4, .7, .75], reflet: .3 } : { amb: [.52, .47, .48], ray: [10, -30, .15], rc: [1, .72, .45], reflet: .34 }; }
};

/* ============ LABO ============ */
const SPEC = {
  /* BasicOS : une puce dont le noyau bat */
  noyau(g, x, y, t) {
    const b = .5 + .5 * Math.sin(t * 4), q = Math.round(Math.sin(t * 3)); for (let i = -2; i < 3; i++) { g.r(x + i * 4 - 1, y - 13 + (i & 1 ? q : 0), 2, 4, '#ffdf94', .5); g.r(x + i * 4 - 1, y + 10 - (i & 1 ? q : 0), 2, 4, '#c98f3a', .5); g.r(x - 13, y + i * 4 - 1, 4, 2, '#ffdf94', .5); g.r(x + 10, y + i * 4 - 1, 4, 2, '#c98f3a', .5); }
    g.boite(x - 10, y - 10, 21, 21, ['#14222b', '#2f4a58', '#a9c8c4'], .35); g.r(x - 7, y - 7, 15, 15, '#0b1a20'); g.r(x - 6, y - 6, 13, 13, '#0f3a3e', .4 + .4 * b); g.txt(x - 4, y - 2, '>', '#8df5d2', 1); if (t % 1 < .55) g.r(x + 1, y + 2, 4, 1, '#fff6d8', 1); g.r(x - 8, y - 9, 2, 1, '#ff7a5c', 1);
  },
  /* compilateur Java : une tasse qui fume sous l'eau */
  tasse(g, x, y, t) {
    const q = Math.round(Math.sin(t * 1.6)); g.r(x - 9, y - 4, 16, 14, '#f4ead8', .45); g.r(x - 9, y - 4, 3, 14, '#c9b9a3', .3); g.r(x + 7, y - 1, 4, 2, '#f4ead8', .45); g.r(x + 9, y, 2, 6, '#f4ead8', .45); g.r(x + 7, y + 5, 4, 2, '#f4ead8', .45); g.r(x - 8, y - 5, 14, 2, '#ffffff', .6); g.r(x - 7, y - 4, 12, 1, '#6b3f2e'); g.r(x - 11, y + 11, 20, 2, '#e0604a', .5);
    if (t % 3.4 > .14) { g.r(x - 4, y + 1, 2, 3, '#22202a'); g.r(x + 2, y + 1, 2, 3, '#22202a'); } else { g.r(x - 4, y + 3, 2, 1, '#22202a'); g.r(x + 2, y + 3, 2, 1, '#22202a'); } g.r(x - 1, y + 5, 2, 1, '#c4776a');
    for (let i = 0; i < 3; i++) for (let k = 0; k < 7; k++) { g.o = .85 - k * .11; g.r(x - 6 + i * 5 + Math.sin(t * 2.4 + k * .8 + i) * 2 + q * .3, y - 8 - k * 2, 2, 2, i & 1 ? '#ffb98a' : '#d6fff0', .9); } g.o = 1;
  },
  /* Automaton : trois états et un jeton qui circule */
  automate(g, x, y, t) {
    const E = [[x - 10, y - 8], [x + 10, y - 5], [x - 1, y + 11]], k = t * .8 % 3, i = Math.floor(k), q = ease(clamp((k - i) * 1.5)), a = E[i], b = E[(i + 1) % 3];
    E.forEach((p, j) => g.ligne(...p, ...E[(j + 1) % 3], '#6fb8e0', 1, .7)); E.forEach(([X, Y], j) => { const on = j === (q >= 1 ? (i + 1) % 3 : q <= 0 ? i : -1); g.disc(X, Y, 6, '#12383c'); g.anneau(X, Y, 6, 5, j === 2 ? '#ffd27a' : '#8df5d2', .9); if (j === 2) g.anneau(X, Y, 4, 3, '#ffd27a', .8); if (on) g.disc(X, Y, 3, '#ff9d7a', 1); }); if (q > 0 && q < 1) g.disc(lerp(a[0], b[0], q), lerp(a[1], b[1], q), 2, '#ff9d7a', 1);
  },
  /* LegacyIA : un fossile qui se rallume */
  fossile(g, x, y, t) {
    const r0 = Math.sin(t * .9) * .15; for (let i = 0; i < 46; i++) { const a = r0 + i * .3, r = 11.5 * Math.pow(.955, i), l = Math.max(1, Math.round(5 * Math.pow(.955, i))); g.disc(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, l, i % 3 ? '#c9a27a' : '#8a6a50', .4); if (i % 3 === 0) { const k = .5 + .5 * Math.sin(t * 4 - i * .5); g.r(x + Math.cos(a) * r, y + Math.sin(a) * r, 2, 2, mix('#8a6a50', '#8df5d2', k), k); } }
    g.disc(x, y, 1, '#fff6d8', 1); for (let i = 0; i < 4; i++) g.r(x + 12 + Math.sin(t * 2 + i) * 2, y - 2 + i * 2, 4, 1, '#ffb98a', .6);
  },
  /* Dancing People Don't Die : il danse encore */
  danseur(g, x, y, t) {
    const T = t * 5, s = Math.sin(T), c = Math.cos(T), h = Math.round(Math.abs(s) * 2), O = '#f4f0dc', em = .65; y -= h - 1; const X = x + s * 2;
    g.r(X - 5, y - 15, 10, 7, O, em); g.r(X - 4, y - 16, 8, 1, O, em); g.r(X - 3, y - 8, 6, 2, O, em); g.r(X - 3, y - 12, 2, 3, '#12383c'); g.r(X + 1, y - 12, 2, 3, '#12383c'); g.r(X - 3, y - 11, 2, 1, '#ff7ac0', 1); g.r(X + 1, y - 11, 2, 1, '#ff7ac0', 1); g.r(X - 1, y - 7, 1, 1, '#12383c'); g.r(X + 1, y - 7, 1, 1, '#12383c');
    g.ligne(X, y - 6, x, y + 4, O, 1, em); for (let i = 0; i < 3; i++) g.r(X - 4 + i * .5, y - 4 + i * 2, 8 - i, 1, O, em); g.r(x - 3, y + 4, 7, 2, O, em);
    g.ligne(X - 4, y - 4, X - 9, y - 6 - s * 4, O, 1, em); g.ligne(X - 9, y - 6 - s * 4, X - 11, y - 11 - s * 5, O, 1, em); g.ligne(X + 4, y - 4, X + 9, y - 5 + s * 4, O, 1, em); g.ligne(X + 9, y - 5 + s * 4, X + 11, y - 10 + s * 5, O, 1, em);
    for (const [k, d] of [[-1, c], [1, -c]]) { g.ligne(x + k * 2, y + 6, x + k * 5 + d * 2, y + 10, O, 1, em); g.ligne(x + k * 5 + d * 2, y + 10, x + k * 4 + d * 4, y + 15 + h, O, 1, em); g.r(x + k * 4 + d * 4 - 1, y + 15 + h, 3, 1, O, em); }
    for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; g.o = 1 - q; g.r(x - 13 + i * 12, y + 4 - q * 18, 2, 3, ['#ff7ac0', '#ffd27a', '#8df5d2'][i], 1); g.r(x - 12 + i * 12, y + 2 - q * 18, 1, 3, ['#ff7ac0', '#ffd27a', '#8df5d2'][i], 1); } g.o = 1;
  }
};
const Labo = {
  par: .92, objets: [-128, -64, 0, 64, 128], stand: -162, zone: [48, 126, 86], recul: 34, pan: .6,
  construit() {
    this.e = couche(620, 270, p => { p.grad(-310, 0, 620, 170, ['#5fd0bd', '#2a9a9a', '#13636f', '#0d3f50'], .75, 4); for (let i = 0; i < 9; i++) { const x = -280 + i * 72; p.o = .1; p.poly([[x, 0], [x + 26, 0], [x - 30, 170], [x - 76, 170]], '#dffff0', 1); } p.o = 1; crete(p, -310, 310, 146, 40, 6, '#0f4f5c', '#1f7a7c', 60, .5); crete(p, -310, 310, 152, 18, 16, '#0a3542', '#15606a', 60, .4); const R = hasard(4); for (let i = 0; i < 26; i++) { const x = -300 + R() * 600, h = 26 + R() * 60; for (let k = 0; k < h; k++) p.r(x + Math.sin(k * .16 + i) * 3, 160 - k, 3 - k / h * 2, 1, i & 1 ? '#0f5a55' : '#0a3f48', .6); } });
    this.fond = couche(760, 270, p => {
      const W = ['#123a40', '#1b5054', '#2f7470'];
      p.r(-380, 0, 760, 212, W[1]); for (let y = 0; y < 212; y += 22) for (let x = -380 + (y / 22 % 2) * 19; x < 380; x += 38) p.boite(x, y, 38, 22, [W[0], (x * 3 + y) % 7 ? W[1] : '#1f595b', '#296865']);
      /* baie panoramique sous-marine */
      const X = -214, L = 428, Y = 34, H = 104;
      p.r(X - 8, Y - 8, L + 16, H + 16, '#0d2a30'); p.r(X - 6, Y - 6, L + 12, H + 12, '#5b7a80'); p.r(X - 6, Y - 6, L + 12, 2, '#a9c8c4'); p.r(X - 2, Y - 2, L + 4, H + 4, '#27444c'); p.trou(q => { q.r(X + 6, Y, L - 12, H, '#000'); q.r(X, Y + 6, L, H - 12, '#000'); q.r(X + 2, Y + 2, L - 4, H - 4, '#000'); });
      for (let i = 1; i < 6; i++) { const x = X + i * L / 6; p.r(x - 3, Y, 7, H, '#3b5860'); p.r(x - 3, Y, 1, H, '#a9c8c4'); p.r(x + 3, Y, 1, H, '#1b343c'); for (let k = 0; k < 6; k++) p.r(x, Y + 8 + k * 17, 1, 2, '#a9c8c4'); }
      for (let i = 0; i < 30; i++) p.r(X - 3 + i * 14.6, Y - 5, 2, 2, '#27444c');
      p.r(-380, 0, 760, 14, '#0d2a30'); p.r(-380, 13, 760, 1, '#3f7f7b');
      for (const [y, h, c] of [[2, 7, ['#8f4038', '#d9574a', '#ffa58c', '#c24a42']], [16, 5, ['#4a5a68', '#8aa0a8', '#dfeaea', '#8aa0a8']]]) { p.cylH(-380, y, 760, h, [c[1], c[2], c[1], c[0]]); for (let x = -360; x < 380; x += 74) { p.r(x, y - 1, 6, h + 2, c[3]); p.r(x, y - 1, 1, h + 2, c[2]); } }
      p.r(-380, 150, 760, 3, '#3f7f7b'); p.r(-380, 153, 760, 1, W[0]);
      for (let i = 0; i < 24; i++) { p.r(-372 + i * 32, 160, 24, 14, '#143f45'); p.r(-372 + i * 32, 160, 24, 1, '#0d2a30'); if (i % 3 === 0) p.r(-368 + i * 32, 165, 3, 3, ['#ff7a5c', '#ffd27a', '#7df0cf'][i % 9 / 3], 1); }
    });
    this.mil = couche(640, 270, p => {
      planchers(p, ['#2f6664', '#1d454b', '#102a33'], 58); p.r(-320, SOL, 640, 3, '#e9dcc0'); for (let x = -320; x < 320; x += 12) p.poly([[x, SOL], [x + 6, SOL], [x + 3, SOL + 3], [x - 3, SOL + 3]], '#1c2f3a');
      /* paillasse et verrerie */
      p.r(-300, 176, 128, 36, '#dfe9df'); p.r(-300, 176, 128, 1, '#ffffff'); p.r(-300, 206, 128, 6, '#17343a'); for (let i = 0; i < 4; i++) { p.boite(-297 + i * 31, 181, 28, 23, ['#9ab8ae', '#c6d9cf', '#ffffff']); p.r(-286 + i * 31, 184, 7, 1, '#4a5a68'); } p.r(-304, 170, 136, 6, '#2b3a46'); p.r(-304, 170, 136, 1, '#7f98a4');
      const fiole = (x, h, c) => { p.o = .5; p.poly([[x - 2, 170 - h], [x + 3, 170 - h], [x + 9, 170], [x - 8, 170]], '#d6f5ee'); p.o = 1; p.poly([[x - 1 - h * .12, 170 - h * .5], [x + 2 + h * .12, 170 - h * .5], [x + 8, 169], [x - 7, 169]], c, .85); p.r(x - 3, 168 - h, 7, 2, '#ffffff'); p.r(x - 3, 170 - h * .4, 1, h * .3, '#ffffff', .6); };
      fiole(-290, 20, '#ff7a5c'); fiole(-272, 15, '#ffd27a'); fiole(-222, 24, '#7df0cf'); for (let i = 0; i < 4; i++) { p.r(-258 + i * 7, 152, 4, 17, '#d6f5ee'); p.r(-258 + i * 7, 158 + i % 2 * 3, 4, 10, ['#ff9aa0', '#7df0cf', '#ffd27a', '#6fb8e0'][i], .9); } p.r(-261, 160, 31, 2, BOIS[1]); p.r(-261, 168, 31, 2, BOIS[1]);
      p.r(-206, 166, 24, 4, '#1c2028'); p.r(-188, 144, 5, 23, '#e9e2d3'); p.ligne(-186, 142, -198, 152, '#e9e2d3', 5); p.ligne(-199, 152, -201, 156, '#4a5a68', 3); p.r(-205, 160, 16, 2, '#4a5a68'); p.ligne(-184, 141, -180, 137, '#1c2028', 3);
      /* baies de serveurs + bobine */
      p.boite(182, 96, 44, 116, ['#0e1118', '#1f2430', '#4e5a70']); for (let i = 0; i < 9; i++) { p.r(186, 101 + i * 12, 36, 9, '#10151e'); p.r(186, 101 + i * 12, 36, 1, '#3d4658'); for (let k = 0; k < 7; k++) p.r(200 + k * 3, 105 + i * 12, 1, 3, '#2b3242'); }
      p.boite(240, 172, 48, 40, ['#5c2b30', '#8f4038', '#e98f62']); p.cyl(252, 118, 24, 54, ['#7a4f24', '#c98f3a', '#ffdf94', '#c98f3a', '#7a4f24']); for (let y = 118; y < 172; y += 3) p.r(252, y, 24, 1, '#7a4f24'); p.oval(264, 114, 20, 7, '#4c5468'); p.oval(265, 112, 17, 4, '#a9b4c6'); p.r(256, 109, 14, 1, '#ffffff'); p.txt(253, 188, '9000V', '#ffd27a', .8);
      /* cuves : parties fixes */
      this.objets.forEach((x, i) => {
        p.r(x - 3, 0, 6, 92, '#24343e'); p.r(x - 3, 0, 1, 92, '#5b7a80'); p.cable(x + 12, 18, x + 18, 92, 0, '#0d1a20', 2); p.cable(x - 14, 18, x - 18, 90, 0, '#8f4038', 2);
        p.boite(x - 24, 88, 48, 12, ['#1c2a34', '#46606a', '#a9c8c4']); p.boite(x - 19, 82, 38, 7, ['#1c2a34', '#5b7a80', '#dfeaea']);
        p.boite(x - 28, 190, 56, 22, ['#1c2a34', '#46606a', '#a9c8c4']); p.boite(x - 24, 184, 48, 7, ['#1c2a34', '#5b7a80', '#dfeaea']); p.r(x - 22, 196, 26, 11, '#0f1f28'); p.txt(x - 19, 199, 'P-0' + (i + 1), '#7df0cf', 1); for (let k = 0; k < 3; k++) p.r(x + 9 + k * 5, 200, 3, 3, ['#ff7a5c', '#ffd27a', '#7df0cf'][k], .9);
      });
    });
    this.avant = couche(1040, 270, p => { const c = '#071b22'; p.cable(-430, -4, -230, -4, 60, c, 5); p.cable(-520, -6, -300, -6, 54, c, 3); p.cable(200, -6, 520, -6, 58, c, 5); p.r(-520, 236, 186, 40, c); p.poly([[-396, 206], [-388, 206], [-370, 238], [-414, 238]], c); p.poly([[-406, 226], [-378, 226], [-371, 238], [-413, 238]], '#0f5a55', .6); p.r(-398, 203, 12, 3, c); p.cyl(-358, 214, 9, 24, [c, '#12454a']); });
  },
  ext() { return this.e; },
  anime(g, t, dt, s) {
    /* poissons derrière la vitre */
    g.ox += Math.round(s.dx); for (let i = 0; i < 9; i++) { const d = i & 1 ? 1 : -1, x = ((t * (9 + i * 2) + i * 97) % 470) - 235, X = d * x, y = 52 + (i * 29 % 74) + Math.sin(t + i) * 3; if (Math.abs(X) > 172 || (y > 76 && this.objets.some(c => Math.abs(X + s.dx - c) < 32)) || this.objets.some(c => Math.abs(X + s.dx - c) < 9) || [-143, -71, 0, 71, 143].some(m => Math.abs(X - m) < 9)) continue; const c = ['#ffb98a', '#d6f5ee', '#ff8f7a'][i % 3]; g.r(X - 4, y, 8, 3, c, .5); g.r(X - 2, y - 1, 4, 5, c, .5); g.r(X - d * 6, y - 1, 2, 5, c, .5); g.r(X + d * 2, y + 1, 1, 1, '#10202a'); } g.ox -= Math.round(s.dx);
    this.objets.forEach((x, i) => {
      const on = s.sel === i, k = on ? 1 : .5, B = on ? ['#0f7a70', '#25b59b', '#8df5d2'] : ['#0c4a50', '#176a69', '#3a9d92'];
      g.o = .84; g.r(x - 20, 100, 40, 84, B[0], .6 * k); g.r(x - 15, 100, 30, 84, B[1], .5 * k); g.o = .3; g.r(x - 8, 100, 9, 84, B[2], .6 * k); g.o = 1;
      const y = 142 + Math.sin(t * 1.3 + i * 2) * 4; SPEC[CONTENU.projets.liste[i].specimen](g, x, y, t + i);
      if (!on) { g.o = .38; g.r(x - 19, 100, 38, 84, '#0c4a50'); g.o = 1; }
      if (Math.random() < dt * (on ? 9 : 2)) souffle({ ou: 'labo', x: x - 14 + Math.random() * 28, y: 182, vy: -22 - Math.random() * 14, vx: 0, v: 3.2, s: 1 + Math.round(Math.random() * 2), c: '#d6fff0', o: .8, em: .6 });
      g.r(x - 20, 100, 2, 84, '#a9e8da', .4 * k); g.r(x - 17, 102, 1, 80, '#ffffff', .5 * k); g.r(x + 18, 100, 2, 84, '#0f5a55'); g.r(x + 14, 108, 2, 30, '#ffffff', .35 * k); g.r(x + 14, 142, 2, 5, '#ffffff', .35 * k); g.r(x - 20, 100, 40, 2, '#dffff0', .7 * k); g.r(x - 20, 182, 40, 2, '#dffff0', k);
    });
    particules(g, dt, 'labo');
    for (let i = PART.length - 1; i >= 0; i--) if (PART[i].ou === 'labo' && PART[i].y < 104) PART.splice(i, 1);
    for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) if (Math.sin(t * (3 + k) + i * 5 + k * 9) > .1) g.r(189 + k * 3, 105 + i * 12, 2, 2, ['#7df0cf', '#ffd27a', '#ff7a5c'][k], 1);
    /* arc électrique */
    if (t % 2.6 < .5) { let x = 264, y = 108; const X = 226, Y = 96; for (let i = 1; i <= 7; i++) { const a = lerp(264, X, i / 7) + (Math.random() - .5) * 8, b = lerp(108, Y, i / 7) + (Math.random() - .5) * 9 - Math.sin(i / 7 * 3.1) * 12; g.ligne(x, y, a, b, '#d6f5ff', 1, 1); x = a; y = b; } }
  },
  lum(L, t, s) { this.objets.forEach((x, i) => L(x, 144, s.sel === i ? 130 : 62, [.3, 1.05, .85], s.sel === i ? .72 + .05 * Math.sin(t * 4) : .5)); L(-60, 60, 260, [.3, .62, .6], 1); L(140, 60, 240, [.3, .6, .6], .9); L(-240, 120, 110, [1, .8, .6], .9); L(264, 110, 110, [.6, .8, 1.1], t % 2.6 < .5 ? 1.2 + Math.random() * .6 : .15); L(210, 150, 90, [.9, .5, .4], .5); if (s.sel >= 0) L(this.objets[s.sel], 236, 90, [.3, .9, .75], .8, 1.6); },
  prm() { return { amb: [.34, .42, .45], ray: [0, -80, .3], rc: [.55, 1, .9], reflet: .5 }; }
};

/* ============ USINE ============ */
const Usine = {
  par: .92, postes: [-112, 0, 112], objets: [112, 0, -112], stand: -160, zone: [76, 118, 70], recul: 56, pan: .4,
  construit() {
    this.e = couche(620, 200, p => { p.grad(-310, 0, 620, 200, ['#c9714f', '#e89a62', '#f6bd7c', '#eaa266'], .7, 4); p.disc(70, 92, 24, '#fff6d8', 1); nuage(p, -160, 70, 140, 3, ['#c77a62', '#e9a27a', '#ffd9a8']); nuage(p, 60, 56, 150, 8, ['#c77a62', '#e9a27a', '#ffd9a8']); for (const [x, h] of [[-190, 80], [-170, 60], [-60, 90], [30, 60], [130, 86], [150, 70], [220, 66]]) { p.r(x, 150 - h, 9, 90, '#b0675a', .5); p.r(x + 6, 150 - h, 3, 90, '#d98a68', .5); p.r(x - 1, 149 - h, 11, 3, '#8a4a4a', .4); } p.r(-310, 122, 620, 80, '#a35a52', .5); for (let x = -310; x < 310; x += 34) p.poly([[x, 122], [x, 108], [x + 34, 122]], '#a35a52', .5); });
    this.fond = couche(760, 270, p => {
      const B = ['#43232b', '#5f3133', '#7c423b', '#96523f'];
      p.r(-380, 0, 760, 212, B[1]); const R = hasard(2); for (let y = 0; y < 212; y += 6) for (let x = -386 + (y / 6 % 2) * 7; x < 380; x += 14) { const k = R(); p.r(x, y, 13, 5, k < .2 ? B[0] : k < .75 ? B[1] : k < .93 ? B[2] : B[3]); p.r(x, y, 13, 1, k < .2 ? B[1] : B[2]); p.r(x, y + 5, 14, 1, '#331b24'); }
      for (const x of [-170, 0, 170]) {
        p.dome(x, 74, 52, '#331b24'); p.r(x - 52, 74, 105, 52, '#331b24'); p.anneau(x, 74, 52, 47, B[3]); p.r(x - 53, 75, 107, 60, B[1]); p.r(x - 52, 74, 5, 54, B[3]); p.r(x + 48, 74, 5, 54, B[3]); p.r(x - 47, 74, 95, 54, '#331b24');
        p.trou(q => { q.dome(x, 74, 45, '#000'); q.r(x - 45, 74, 91, 50, '#000'); });
        for (let i = -2; i < 3; i++) { p.r(x + i * 18, 28, 2, 97, '#3a2530'); p.r(x + i * 18, 28, 1, 97, '#a35a52'); } for (const y of [52, 74, 98]) { p.r(x - 46, y, 92, 2, '#3a2530'); p.r(x - 46, y, 92, 1, '#a35a52'); } p.r(x - 56, 125, 113, 5, B[3]); p.r(x - 56, 125, 113, 1, '#e09a6c');
      }
      for (let i = 0; i < 2; i++) { const x = [-85, 85][i]; p.boite(x - 7, 0, 14, 212, ['#2b2028', '#4a3a42', '#8a6a66']); for (let y = 8; y < 212; y += 14) { p.r(x - 4, y, 2, 2, '#8a6a66'); p.r(x + 3, y, 2, 2, '#2b2028'); } }
      p.cylH(-380, 4, 760, 8, ['#8a6a66', '#c9a08f', '#6b4c50', '#3a2530']); p.cylH(-380, 138, 760, 7, ['#b67a1d', '#ffd573', '#eab03c', '#8a5a1a']); for (let x = -350; x < 380; x += 88) { p.r(x, 136, 7, 11, '#8a5a1a'); p.r(x, 136, 2, 11, '#ffd573'); }
      p.r(-380, 150, 760, 1, '#331b24');
    });
    this.mil = couche(640, 270, p => {
      planchers(p, ['#5b444a', '#3a2d38', '#1f1a26'], 72); for (let i = 0; i < 90; i++) p.r(-310 + (i * 71 % 620), 226 + i * 13 % 40, 3, 1, '#2a222c'); p.miroir(-320, 224, 640, 46);
      p.r(-320, SOL, 640, 5, '#eab03c'); for (let x = -330; x < 320; x += 14) p.poly([[x + 4, SOL], [x + 11, SOL], [x + 7, SOL + 5], [x, SOL + 5]], '#2a222c');
      /* tapis roulant */
      for (let x = -214; x < 310; x += 58) { p.boite(x, 196, 8, 16, ACIER); p.ligne(x + 8, 210, x + 24, 198, ACIER[0]); } p.boite(-226, 184, 540, 13, ACIER); p.r(-226, 187, 540, 6, '#1f2430'); p.disc(-226, 190, 6, ACIER[1]); p.disc(-226, 190, 3, ACIER[2]);
      const [a, b, c] = this.postes, R = ['#6e2a2c', '#b8433a', '#ff8a66'], J = ['#8a5a1a', '#eab03c', '#ffe08a'], V = ['#1f5558', '#35847a', '#86d3b4'];
      /* 1 : presse */
      p.boite(a - 32, 100, 9, 86, R); p.boite(a + 23, 100, 9, 86, R); p.boite(a - 36, 72, 72, 32, R); p.r(a - 30, 78, 34, 13, '#2a1c26'); p.txt(a - 27, 82, 'KUBA', '#ffd27a', 1); p.disc(a + 20, 86, 7, '#f4ead8'); p.anneau(a + 20, 86, 7, 6, '#2a1c26'); p.boite(a - 36, 100, 72, 5, ACIER); for (let i = 0; i < 6; i++) p.r(a - 32 + i * 12, 96, 6, 3, J[1]);
      /* 2 : bras de soudure (portique) */
      p.boite(b - 36, 78, 72, 14, J); p.r(b - 28, 81, 42, 8, '#2a1c26'); p.txt(b - 17, 83, 'TESTS', '#ffd27a', 1); p.boite(b - 34, 92, 6, 94, J); p.boite(b + 28, 92, 6, 94, J); for (let y = 98; y < 184; y += 12) { p.r(b - 33, y, 4, 4, '#2a222c'); p.r(b + 29, y, 4, 4, '#2a222c'); }
      /* 3 : four */
      p.cyl(c - 6, 0, 16, 84, ['#2b3040', '#4c5468', '#8a93a6', '#6b748a', '#4c5468']); for (const y of [20, 50, 76]) p.r(c - 8, y, 20, 4, ACIER[1]); p.boite(c - 38, 82, 76, 104, V); p.boite(c - 32, 87, 64, 15, ['#86d3b4', '#1f5558', '#12383c']); p.txt(c - 12, 92, 'ATREAL', '#ffd27a', 1); p.r(c - 26, 134, 53, 52, '#12262c'); p.dome(c, 134, 26, '#12262c'); for (let i = 0; i < 5; i++) p.r(c + 29, 122 + i * 9, 6, 4, i & 1 ? '#12383c' : '#86d3b4');
      /* coulée */
      p.boite(-306, 128, 34, 84, ['#2a1c26', '#4a3a42', '#8a6a66']); p.poly([[-300, 86], [-254, 86], [-262, 124], [-292, 124]], '#4a3a42'); p.poly([[-300, 86], [-288, 86], [-284, 124], [-292, 124]], '#2a1c26'); p.r(-302, 84, 50, 4, '#8a6a66'); p.r(-298, 82, 42, 3, '#ffd27a', 1); p.poly([[-256, 88], [-240, 94], [-240, 98], [-258, 98]], '#4a3a42'); p.r(-278, 0, 2, 84, '#1f1a26'); p.boite(-258, 176, 28, 10, ACIER);
      /* caisses */
      for (const [x, y] of [[246, 212], [278, 212], [262, 184]]) { p.boite(x - 15, y - 28, 30, 28, BOIS); p.r(x - 12, y - 25, 24, 22, '#a36b52'); p.ligne(x - 12, y - 4, x + 11, y - 25, BOIS[1], 3); p.r(x - 8, y - 18, 16, 8, '#f4ead8'); p.txt(x - 5, y - 17, 'OK', '#b8433a'); }
      for (const x of [-196, -56, 56, 196]) suspension(p, x, 30, ['#1f5558', '#35847a', '#86d3b4'], '#fff0c0');
    });
    this.avant = couche(1040, 270, p => { const c = '#170f18'; p.r(-520, 0, 120, 270, c); for (let y = -90; y < 270; y += 26) p.ligne(-520, y, -400, y + 104, '#2a1c26', 3); p.r(-401, 0, 1, 270, '#5b3a3a'); p.r(-520, 254, 1040, 3, c); for (let x = -420; x < 520; x += 54) p.r(x, 238, 3, 32, c); p.r(-520, 238, 1040, 3, c); p.r(-400, 238, 920, 1, '#5b3a3a'); for (let y = 0; y < 90; y += 7) { p.r(360 + (y / 7 & 1), y, 3 - (y / 7 & 1), 5, c); } p.anneau(361, 98, 9, 6, c); });
  },
  ext() { return this.e; },
  anime(g, t, dt, s) {
    const A = ['#4a2f33', '#8a5a4a', '#e0a070'];
    engrenage(g, -224, 96, 24, 12, t * .5, A); engrenage(g, 228, 86, 30, 14, -t * .4, A); engrenage(g, 270, 116, 16, 8, t * .75 + .2, ['#5a4a1c', '#b67a1d', '#ffd573']);
    /* tapis */
    for (let x = 0; x < 45; x++) g.r(-224 + (x * 12 + t * 22) % 536, 188, 2, 4, '#4c5468');
    /* coulée de métal */
    const w = 3 + Math.round(Math.sin(t * 9)); g.r(-246, 96, w + 2, 82, '#ff7a3c', 1); g.r(-245, 96, w, 82, '#ffe08a', 1); g.r(-256, 175, 24, 3, '#ffb04d', 1);
    if (Math.random() < dt * 14) souffle({ ou: 'usine', x: -244, y: 175, vx: (Math.random() - .5) * 60, vy: -40 - Math.random() * 40, g: 190, fond: 184, v: .8, s: 1, c: '#ffd27a', em: 1 });
    /* pièces : lingot, engrenage, robot, robot terminé */
    const [a, b, c] = this.postes;
    for (let i = 0; i < 9; i++) {
      const x = -230 + (i * 60 + t * 22) % 540, y = 184;
      if (x < a) { g.r(x - 7, y - 7, 14, 7, '#ff7a3c', .9); g.r(x - 6, y - 7, 12, 2, '#ffd27a', 1); }
      else if (x < b) { g.r(x - 7, y - 10, 14, 10, '#6b748a'); g.r(x - 7, y - 10, 14, 2, '#c3cbd8'); g.r(x - 3, y - 7, 6, 4, '#2b3040'); }
      else if (x < c) { g.r(x - 7, y - 10, 14, 10, '#8a93a6'); g.r(x - 6, y - 19, 12, 9, '#8a93a6'); g.r(x - 6, y - 19, 12, 1, '#dfe6ee'); g.r(x - 4, y - 16, 3, 3, '#2b3040'); g.r(x + 1, y - 16, 3, 3, '#2b3040'); }
      else { g.r(x - 7, y - 10, 14, 10, '#e0604a'); g.r(x - 6, y - 19, 12, 9, '#f4ead8'); g.r(x - 4, y - 16, 3, 3, '#35847a', 1); g.r(x + 1, y - 16, 3, 3, '#35847a', 1); g.r(x, y - 23, 1, 4, '#8a93a6'); g.r(x - 1, y - 24, 3, 2, '#ffd27a', 1); g.r(x - 2, y - 7, 4, 3, '#ffd27a', .8); }
    }
    /* presse */
    const on = s.sel < 0 ? -1 : 2 - s.sel, v = on === 0 ? 1.7 : .7, q = (t * v) % 1, pr = q < .18 ? q / .18 : q < .3 ? 1 : 1 - (q - .3) / .7, py = 118 + pr * 36;
    g.r(a - 6, 104, 12, py - 104, '#c3cbd8'); g.r(a - 6, 104, 3, py - 104, '#6b748a'); g.r(a + 3, 104, 1, py - 104, '#ffffff'); g.boite(a - 20, py, 40, 14, ACIER); for (let i = 0; i < 4; i++) g.r(a - 18 + i * 10, py + 10, 5, 4, i & 1 ? '#2a222c' : '#eab03c');
    if (q > .17 && q < .17 + dt * v * 1.2) for (let i = 0; i < (on === 0 ? 14 : 4); i++) souffle({ ou: 'usine', x: a + (Math.random() - .5) * 36, y: 176, vx: (Math.random() - .5) * 90, vy: -30 - Math.random() * 60, g: 220, fond: 184, v: .7, s: 1, c: '#ffe08a', em: 1 });
    /* bras */
    const f = on === 1 ? 1.6 : .7, X = b + Math.sin(t * f) * 13, Y = 158 + Math.sin(t * f * 2.3) * 4, ex = b + 14 + Math.sin(t * f) * 4, ey = 124; g.r(b - 8, 90, 16, 8, ACIER[1]); g.ligne(b, 96, ex, ey, '#8a5a1a', 9); g.ligne(b, 95, ex, ey - 1, '#eab03c', 7); g.ligne(b - 1, 94, ex - 1, ey - 2, '#ffe08a', 2); g.disc(ex, ey, 6, '#2a222c'); g.disc(ex, ey, 3, '#c3cbd8'); g.ligne(ex, ey, X, Y - 8, '#8a5a1a', 7); g.ligne(ex, ey - 1, X, Y - 9, '#eab03c', 5); g.ligne(X, Y - 8, X, Y, '#c3cbd8', 3);
    const sd = Math.sin(t * 13) + Math.sin(t * 7.3) > -.2; if (sd) { g.disc(X, Y + 2, on === 1 ? 3 : 1, '#e6fbff', 1); if (Math.random() < dt * (on === 1 ? 70 : 14)) souffle({ ou: 'usine', x: X, y: Y + 2, vx: (Math.random() - .5) * 110, vy: -Math.random() * 60, g: 240, fond: 184, v: .7, s: 1, c: Math.random() < .5 ? '#e6fbff' : '#ffd27a', em: 1 }); } this.sx = X; this.sd = sd;
    /* four */
    const k = (on === 2 ? 1 : .55) + .08 * Math.sin(t * 11) + .05 * Math.sin(t * 17); g.dome(c, 136, 21, '#ff7a3c', k); g.r(c - 21, 136, 43, 48, '#ff7a3c', k); g.dome(c, 142, 15, '#ffb04d', k); g.r(c - 15, 142, 31, 42, '#ffb04d', k); g.r(c - 8, 150, 17, 34, '#ffe9a8', k); for (let i = -20; i < 22; i += 8) g.r(c + i, 116, 3, 20 + Math.sin(t * 2 + i) * 2, '#12262c'); g.r(c - 26, 183, 52, 3, '#12262c');
    if (Math.random() < dt * (on === 2 ? 14 : 5)) souffle({ ou: 'usine', x: c + (Math.random() - .5) * 40, y: 124, vx: 3, vy: -18, v: 2.6, s: 3, gr: 10, c: '#ffcaa0', o: .22, fum: 1, em: .2 });
    if (Math.random() < dt * 4) souffle({ ou: 'usine', x: -300 + Math.random() * 600, y: 212, vx: 4, vy: -16, v: 5, s: 1, c: '#ffb04d', o: .8, fum: 1, em: 1 });
    this.postes.forEach((x, i) => { const y = [70, 76, 80][i], h = on === i; g.r(x - 3, y - 4, 7, 5, h ? '#ffe08a' : '#6e2a2c', h ? .7 + .3 * Math.sin(t * 8) : 0); });
    particules(g, dt, 'usine');
  },
  lum(L, t, s) { const [a, b, c] = this.postes, on = s.sel < 0 ? -1 : 2 - s.sel; L(-245, 150, 120, [1.4, .62, .2], 1 + .1 * Math.sin(t * 9)); L(c, 160, on === 2 ? 130 : 86, [1.4, .62, .22], (on === 2 ? 1.3 : .8) + .1 * Math.sin(t * 11)); if (this.sd) L(this.sx || b, 160, on === 1 ? 120 : 60, [.8, 1.05, 1.25], on === 1 ? .7 + Math.random() * .3 : .5); if (on === 0) L(a, 130, 110, [1.2, .8, .45], 1); if (on >= 0) L(this.postes[on], 128, 90, [1.1, .85, .5], .5); for (const x of [-196, -56, 56, 196]) L(x, 56, 118, [.9, .68, .42], .7); L(0, 80, 240, [.7, .42, .25], .7); L(c, 236, 80, [1.2, .5, .2], .6, 1.5); },
  prm() { return { amb: [.42, .35, .4], ray: [70, 20, .17], rc: [1, .62, .36], reflet: .34 }; }
};

/* ============ OBSERVATOIRE ============ */
const CONST = [[[0, 0], [16, -9], [33, -4], [46, -18], [30, -28], [12, -24]], [[-8, 6], [10, -6], [24, -30], [36, -16], [50, -34], [66, -10], [88, 6]], [[0, 0], [15, 8], [32, 2], [36, -16], [20, -26], [2, -20], [0, 0]]];
const Obs = {
  par: .92, objets: [-78, 10, 98], places: [-36, -28, 54], zone: [68, 58, 122], recul: 44, pan: .22,
  construit() {
    this.e = couche(620, 200, p => { p.grad(-310, 0, 620, 200, ['#0c1838', '#173763', '#2c6484', '#6fa3a0'], .85, 4); const R = hasard(8); for (let i = 0; i < 26; i++) { p.o = .05; p.disc(-160 + i * 13, 96 - i * 3 + R() * 24, 12 + R() * 12, i & 1 ? '#e79ab0' : '#8fd0d8', 1); } p.o = 1; for (let i = 0; i < 260; i++) { p.o = .3 + R() * .7; const b = R(), x = -300 + R() * 600, y = R() * 130; p.r(x, y, 1, 1, b < .3 ? '#ffe2b8' : '#eaf6ff', 1); if (b > .95) { p.o = .5; p.r(x - 1, y, 3, 1, '#eaf6ff', 1); p.r(x, y - 1, 1, 3, '#eaf6ff', 1); } } p.o = 1;
      p.disc(74, 58, 15, '#c25b4e', .9); p.disc(76, 56, 13, '#ef8a6c', .9); p.disc(79, 53, 8, '#ffc49a', .9); p.r(62, 60, 24, 2, '#a5474a', .9); for (let i = 0; i < 220; i++) { const a = i / 220 * 6.283, X = Math.cos(a) * 27, Y = Math.sin(a) * 6 - X * .22; if (Math.sin(a) > 0 || Math.hypot(X, Y) > 16) p.r(74 + X, 58 + Y, 2, 1, '#ffe9c8', 1); }
      /* le mont Tsukuba à l'horizon */
      p.poly([[-150, 130], [-70, 108], [-34, 88], [-14, 98], [8, 84], [44, 106], [150, 130]], '#142447'); p.poly([[8, 84], [44, 106], [150, 130], [30, 130]], '#1f3a63'); for (let x = -140; x < 150; x += 7) p.r(x, 112 + (x * 7 % 5), 2, 1, '#ffd27a', .9); p.r(-37, 90, 1, 2, '#ff7a5c', 1); });
    this.fond = couche(760, 270, p => {
      const M = ['#331d2c', '#57303a', '#7d4a47', '#b0745a'];
      p.r(-380, 0, 760, 212, M[1]); for (let x = -380; x < 380; x += 19) { p.r(x, 0, 1, 212, M[0]); p.r(x + 1, 0, 1, 212, '#653942'); }
      /* ouverture de la coupole */
      const X = 10, Y = 116, r = 104; p.dome(X, Y, r + 9, M[0]); p.dome(X, Y, r + 7, LAITON[0]); p.dome(X, Y, r + 5, LAITON[1]); p.dome(X, Y, r + 1, M[0]); p.trou(q => q.dome(X, Y, r - 1, '#000', 0));
      for (const k of [-.62, 0, .62]) for (let d = 0; d < r; d++) { const q = Math.sqrt(r * r - d * d) * k; p.r(X + q - 1, Y - d, 3, 1, LAITON[1]); p.r(X + q - 1, Y - d, 1, 1, LAITON[2]); } for (const d of [46, 80]) { const q = Math.sqrt(r * r - d * d); p.r(X - q, Y - d, q * 2, 2, LAITON[1]); p.r(X - q, Y - d, q * 2, 1, LAITON[2]); }
      p.r(X - r - 10, Y, 2 * r + 21, 7, M[2]); p.r(X - r - 10, Y, 2 * r + 21, 1, '#f0b483'); p.r(X - r - 10, Y + 6, 2 * r + 21, 1, M[0]);
      /* lambris */
      p.r(-100, 124, 220, 88, '#6b3b40'); for (let i = 0; i < 5; i++) p.boite(-98 + i * 44, 182, 40, 26, [M[2], M[1], M[0]]);
      /* bibliothèques */
      const pal = ['#a5474a', '#c98f3a', '#2f6f78', '#3c5a94', '#d8c3a4', '#7a3a5c', '#4a8462'];
      for (const [x, l] of [[-306, 188], [128, 188]]) { p.boite(x, 18, l, 194, [M[0], M[2], M[3]]); p.r(x + 5, 24, l - 10, 184, '#24141f'); for (let i = 0; i < 6; i++) { const y = 52 + i * 31; p.r(x + 5, y, l - 10, 4, M[2]); p.r(x + 5, y, l - 10, 1, M[3]); livres(p, x + 7, y, l - 14, 50 + i + (x > 0 ? 10 : 0), pal); } p.r(x + l / 2 - 3, 18, 6, 194, M[2]); p.r(x + l / 2 - 3, 18, 1, 194, M[3]); p.r(x - 3, 14, l + 6, 6, M[3]); p.r(x - 3, 14, l + 6, 1, '#f0b483'); }
      /* cadres des diplômes */
      this.objets.forEach((x, i) => { p.r(x - 32, 130, 66, 48, '#24141f'); p.boite(x - 33, 128, 66, 48, LAITON); p.r(x - 30, 131, 60, 42, LAITON[0]); p.r(x - 28, 133, 56, 38, '#f4e7c8'); p.r(x - 26, 135, 52, 34, '#fff6de'); p.r(x - 26, 135, 52, 1, '#d8b98a'); p.r(x - 26, 168, 52, 1, '#d8b98a'); if (i === 1) { /* Tsukuba : le mont aux deux sommets, un torii, un soleil */ p.r(x - 26, 136, 52, 32, '#f7d9c4'); p.disc(x + 13, 147, 6, '#d9463c'); p.poly([[x - 26, 164], [x - 12, 151], [x - 6, 146], [x, 152], [x + 6, 145], [x + 13, 153], [x + 26, 163], [x + 26, 168], [x - 26, 168]], '#3c5a94'); p.poly([[x + 2, 164], [x + 6, 145], [x + 13, 153], [x + 26, 163], [x + 26, 168]], '#2c4470'); p.r(x - 26, 164, 52, 5, '#5b8a5c'); p.r(x - 20, 151, 15, 2, '#b8322c'); p.r(x - 21, 150, 17, 1, '#7a1f20'); p.r(x - 19, 155, 13, 1, '#b8322c'); p.r(x - 18, 153, 2, 13, '#b8322c'); p.r(x - 9, 153, 2, 13, '#b8322c'); for (const [a, b] of [[-24, 139], [-17, 142], [-3, 139], [20, 158]]) p.r(x + a, b, 2, 1, '#f293ad'); p.r(x - 10, 121, 20, 3, LAITON[1]); p.r(x - 10, 121, 20, 1, LAITON[2]); p.r(x - 1, 124, 2, 4, LAITON[0]); return; } p.r(x - 18, 140, 36, 3, '#3c5a94'); p.r(x - 12, 146, 24, 1, '#7d6a5c'); p.r(x - 20, 150, 40, 1, '#b7a27f'); p.r(x - 20, 153, 36, 1, '#b7a27f'); p.r(x - 20, 156, 28, 1, '#b7a27f'); const c = ['#c98f3a', '#c25b4e', '#2f8f86'][i]; p.disc(x + 16, 161, 4, c); p.disc(x + 16, 160, 2, mix(c, '#ffffff', .4)); p.r(x + 13, 165, 2, 5, c); p.r(x + 18, 165, 2, 5, c); p.r(x - 18, 162, 14, 1, '#3c5a94'); p.r(x - 10, 121, 20, 3, LAITON[1]); p.r(x - 10, 121, 20, 1, LAITON[2]); p.r(x - 1, 124, 2, 4, LAITON[0]); });
    });
    this.mil = couche(640, 270, p => {
      planchers(p, ['#6e3d3c', '#4a2836', '#28182a'], 40);
      p.oval(10, 240, 128, 17, '#24304e'); p.oval(10, 240, 124, 15, '#c98f3a'); p.oval(10, 240, 121, 14, '#2c4470'); p.oval(10, 240, 66, 7, '#c98f3a'); p.oval(10, 240, 63, 6, '#3c5a94'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; p.r(9 + Math.cos(a) * 94, 240 + Math.sin(a) * 10.5, 3, 1, '#ffe9c8', .3); }
      /* grand télescope */
      const T = (x0, y0, x1, y1, w, R) => { const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; R.forEach((c, i) => { const a = -w / 2 + i * w / R.length, b = a + w / R.length + .6; p.poly([[x0 + nx * a, y0 + ny * a], [x1 + nx * a, y1 + ny * a], [x1 + nx * b, y1 + ny * b], [x0 + nx * b, y0 + ny * b]], c); }); };
      const Q = ['#fff0c0', '#ffdf94', '#e0a84a', '#c98f3a', '#8a5a2a', '#5c3a24'];
      p.ligne(-206, 140, -240, 211, BOIS[0], 6); p.ligne(-206, 140, -172, 211, BOIS[1], 6); p.ligne(-205, 140, -171, 211, BOIS[2], 1); p.ligne(-206, 140, -204, 211, BOIS[1], 5); p.r(-226, 182, 42, 3, LAITON[1]);
      T(-258, 168, -204, 128, 15, Q); T(-212, 134, -140, 80, 24, Q); T(-144, 83, -110, 58, 32, Q); T(-116, 63, -106, 55, 36, [LAITON[2], '#ffdf94', LAITON[1], LAITON[0]]); T(-215, 137, -209, 132, 28, [LAITON[2], LAITON[1], LAITON[0]]); T(-268, 176, -256, 167, 9, ['#4c5468', '#2b3040', '#1c2028']); T(-196, 104, -160, 77, 6, Q.slice(1, 5));
      p.disc(-206, 134, 11, LAITON[0]); p.disc(-207, 133, 9, LAITON[1]); p.anneau(-207, 133, 7, 6, LAITON[2]); p.disc(-207, 133, 3, '#5c3a24');
      /* table, bougies, livres */
      p.r(160, 178, 104, 6, '#b0745a'); p.r(160, 178, 104, 1, '#ffd0a0'); p.r(160, 183, 104, 2, '#331d2c'); p.r(166, 184, 6, 28, '#7d4a47'); p.r(252, 184, 6, 28, '#57303a'); for (const [x, h] of [[238, 14], [246, 9], [252, 18]]) { p.r(x, 178 - h, 4, h, '#fff0d8'); p.r(x, 178 - h, 1, h, '#d8b98a'); } p.boite(210, 172, 26, 6, ['#7a2a3c', '#a5474a', '#e98a7a']); p.boite(212, 166, 22, 6, ['#1c4a55', '#2f6f78', '#7fc0c0']);
      /* échelle + globe */
      p.ligne(276, 211, 296, 24, BOIS[1], 3); p.ligne(292, 211, 308, 24, BOIS[1], 3); for (let i = 0; i < 11; i++) p.r(277 + i * 1.8, 200 - i * 17, 17, 2, BOIS[2]);
      p.r(-120, 200, 20, 3, LAITON[1]); p.r(-112, 190, 4, 12, LAITON[0]); p.r(-122, 203, 24, 9, '#7d4a47'); p.r(-122, 203, 24, 1, '#b0745a'); p.disc(-110, 180, 11, '#24506e'); p.disc(-108, 178, 9, '#3c86a0'); p.r(-114, 172, 8, 5, '#86b06a'); p.r(-108, 178, 9, 7, '#86b06a'); p.r(-106, 172, 3, 2, '#d6f5ee'); p.anneau(-110, 180, 13, 12, LAITON[1]);
    });
    /* branche de cerisier */
    this.cerisier = couche(170, 90, p => {
      const R = hasard(14), B = ['#3a2028', '#6b3f3c'], F = []; const br = (x, y, a, l, w) => { for (let i = 0; i < l; i++) { x += Math.cos(a); y += Math.sin(a); a += (R() - .5) * .22; p.r(x, y, w, w, B[0]); p.r(x, y, w, 1, B[1]); if (w < 4 && R() < .34) F.push([x + (R() - .5) * 9, y + (R() - .5) * 9]); if (w > 1 && R() < .07) br(x, y, a + (R() < .5 ? -.8 : .7), l * .45, w - 1); } F.push([x, y]); };
      br(-85, 18, .12, 128, 4); br(-85, 26, .42, 62, 3); for (const [x, y] of F) { const r = 1 + R() * 3; p.disc(x, y, Math.round(r), R() < .5 ? '#d9688c' : '#ee93ae', .12); p.r(x - 1, y - r, 2, 2, '#ffd9e4', .25); }
    });
    this.avant = couche(1040, 270, p => { const c = '#150c18'; for (const [x, y, w] of [[-420, 260, 70], [-414, 250, 56], [-418, 240, 60], [-408, 230, 44]]) { p.r(x, y, w, 10, c); p.r(x, y, w, 1, '#57303a'); p.r(x + 4, y + 3, 2, 5, '#3a2030'); } p.r(-388, 212, 8, 18, c); p.r(-386, 206, 4, 6, '#ffd27a', 1); p.poly([[330, 0], [520, 0], [520, 200], [430, 110], [408, 60], [372, 26]], c); });
  },
  ext() { return this.e; },
  anime(g, t, dt, s) {
    /* constellation du diplôme choisi */
    if (s.sel >= 0) { const P = CONST[s.sel % 3], x0 = -62, y0 = 84, k = clamp((t - (s.tsel || 0)) * 1.1) * (P.length - 1); g.o = .85; for (let i = 0; i + 1 < P.length; i++) { const q = clamp(k - i); if (q > 0) g.ligne(x0 + P[i][0], y0 + P[i][1], x0 + lerp(P[i][0], P[i + 1][0], q), y0 + lerp(P[i][1], P[i + 1][1], q), '#ffdf94', 1, .7); } g.o = 1; P.forEach(([x, y], i) => { if (k >= i - .01) { g.r(x0 + x - 1, y0 + y, 3, 1, '#ffffff', 1); g.r(x0 + x, y0 + y - 1, 1, 3, '#ffffff', 1); } }); }
    const f = t % 9; if (f < .7) { const x = -70 + f * 150, y = 30 + f * 44; if (x < 90) for (let i = 0; i < 12; i++) { g.o = 1 - i / 12; g.r(x - i * 2, y - i * .6, 2, 1, '#ffffff', 1); } g.o = 1; }
    this.objets.forEach((x0, i) => { const on = s.sel === i, x = Math.round(x0 + s.dx); g.r(x - 8, 124, 16, 1, on ? '#fff0c0' : '#c98f3a', on ? 1 : .2); if (on) { g.r(x - 34, 127, 68, 1, '#fff0c0', .9); g.r(x - 34, 176, 68, 1, '#fff0c0', .9); g.r(x - 34, 127, 1, 50, '#fff0c0', .9); g.r(x + 33, 127, 1, 50, '#fff0c0', .9); } });
    g.b(this.cerisier, -128, 14 + Math.round(Math.sin(t * .8) * .6)); if (Math.random() < dt * (s.sel === 1 ? 9 : 1.4)) souffle({ ou: 'obs', x: -110 + Math.random() * 130, y: 40 + Math.random() * 30, vx: 9 + Math.random() * 10, vy: 13 + Math.random() * 9, v: 9, fond: 211, s: 2, c: Math.random() < .5 ? '#ee93ae' : '#ffd9e4', o: .95, em: .15 });
    /* planétaire mécanique */
    const X = 186, Y = 152; g.r(X - 1, Y, 3, 26, LAITON[1]); g.r(X - 8, 175, 17, 3, LAITON[0]); [[11, '#8fd0d8', 1.6, 2], [19, '#ef8a6c', 1, 3], [28, '#ffdf94', .6, 2]].forEach(([r, c, v, q], i) => { for (let k = 0; k < 36; k++) { const a = k / 36 * 6.283; g.r(X + Math.cos(a) * r, Y + Math.sin(a) * r * .28, 1, 1, LAITON[0]); } const a = t * v + i * 2; g.disc(X + Math.cos(a) * r, Y + Math.sin(a) * r * .28, q, c, .4); }); g.disc(X, Y, 5, '#ffdf94', 1);
    for (const [x, h] of [[240, 14], [248, 9], [254, 18]]) { const q = Math.sin(t * 12 + x) > 0 ? 1 : 0; g.r(x - 1, 173 - h - q, 2, 4 + q, '#ffd27a', 1); g.r(x - 1, 175 - h, 1, 2, '#fff6de', 1); }
    /* chouette */
    const cl = t % 5 < .15; g.r(232, 156, 0, 0, '#000'); g.r(216, 152, 13, 14, '#8a6a5c'); g.r(217, 150, 11, 3, '#8a6a5c'); g.r(216, 149, 3, 3, '#5c4038'); g.r(226, 149, 3, 3, '#5c4038'); g.r(218, 153, 4, 4, '#fff0d8'); g.r(223, 153, 4, 4, '#fff0d8'); if (!cl) { g.r(219, 154, 2, 2, '#22202a'); g.r(224, 154, 2, 2, '#22202a'); } g.r(222, 156, 1, 2, '#eab03c'); g.r(219, 159, 7, 6, '#c9a68c'); for (let i = 0; i < 3; i++) g.r(220 + i * 2, 160 + (i & 1) * 2, 1, 1, '#8a6a5c'); g.r(215, 155, 2, 9, '#5c4038'); g.r(228, 155, 2, 9, '#5c4038');
    if (Math.random() < dt * 6) souffle({ ou: 'obs', x: -200 + Math.random() * 420, y: 40 + Math.random() * 160, vx: 2, vy: 3, v: 6, s: 1, c: '#ffdf94', o: .7, fum: 1, em: .8 });
    particules(g, dt, 'obs');
  },
  lum(L, t, s) { const v = .06 * Math.sin(t * 9) + .04 * Math.sin(t * 14); this.objets.forEach((x, i) => L(x, 122, s.sel === i ? 92 : 50, [1.25, .88, .5], s.sel === i ? 1.35 : .7)); L(248, 150, 130, [1.25, .7, .34], 1 + v); L(186, 150, 70, [1, .8, .5], .8); L(10, 60, 210, [.34, .5, .78], 1); L(-206, 110, 120, [.8, .66, .5], .8); L(-280, 60, 120, [.8, .5, .34], .6); L(10, 240, 120, [.4, .5, .7], .7, 1.4); if (s.sel >= 0) L(this.objets[s.sel], 236, 70, [1, .7, .4], .7, 1.5); },
  prm() { return { amb: [.4, .36, .48], ray: [30, -60, .24], rc: [.6, .78, 1], reflet: .36 }; }
};

const Salles = {
  liste: [Bureau, Labo, Atelier, Usine, Obs],
  /* mur vu en coupe entre deux salles */
  cloison: null,
  prepare(i) { const s = this.liste[i]; if (!s.pret) { s.construit(); s.pret = 1; } if (!this.cloison) this.cloison = couche(40, 270, p => { p.r(-13, 0, 26, 140, '#1b1a24'); for (let y = 0; y < 140; y += 9) for (let x = -13 + (y / 9 % 2) * 6; x < 12; x += 13) p.r(x, y, 11, 7, y % 4 ? '#262531' : '#2d2b38'); p.r(-13, 0, 1, 140, '#565468'); p.r(12, 0, 1, 140, '#0e0d14'); p.boite(-17, 136, 34, 8, ['#1b1a24', '#4c4a5e', '#8a8798']); p.r(-4, 139, 8, 2, '#ffd27a', 1); p.r(-14, 144, 3, 68, '#4c4a5e'); p.r(-14, 144, 1, 68, '#8a8798'); p.r(11, 144, 3, 68, '#2d2b38'); }); },
  dessine(g, t, dt, s, P, cam, persoF) {
    const VW = g.w, oy = g.h - 270, cx = VW / 2; let ptot = 0; const M = { amb: [0, 0, 0], reflet: 0, rc: [0, 0, 0], rx: 0, ry: 0 };
    this.liste.forEach((r, i) => {
      const d = i * PAS - cam; if (Math.abs(d) > PAS / 2 + cx || !r.pret) return;
      const S = { ...s, sel: s.salle === i ? s.sel : -1, dx: d * (r.par - 1) }; /* dx : décalage du mur du fond */
      const D = Math.round(cx + d), x0 = Math.max(0, D - PAS / 2), x1 = Math.min(VW, D + PAS / 2);
      for (const c of [g.A, g.E]) { c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, g.h); c.clip(); }
      const e = r.ext(S); g.ox = 0; g.oy = oy; g.b(e, cx + d * .5 - e.w / 2 + (r === Usine ? -10 : 0), 0); g.ox = Math.round(cx + d * .5); if (r.derriere) r.derriere(g, t, S); Surprises.derriere(g, i, t); g.ox = 0; g.b(r.fond, cx + d * r.par - r.fond.w / 2, 0); g.b(r.mil, D - 320, 0);
      g.ox = D; r.anime(g, r === Usine ? t + Surprises.bonus : t, dt, S); Surprises.salle(g, i, t, dt, S); if (r === Bureau) particules(g, dt, 'bureau');
      g.A.restore(); g.E.restore();
      const L = (x, y, ra, c, k = 1, ky = 1) => { const X = D + x; if (X > -ra && X < VW + ra) P.lum.push({ x: X, y: y + oy, r: ra, c: c.map(v => v * k), k: ky }); }; r.lum(L, t, S); Surprises.lumiere(L, i, t);
      const w = Math.max(.001, 1 - Math.abs(d) / PAS), q = r.prm(S); ptot += w; q.amb.forEach((v, k) => M.amb[k] += v * w); q.rc.forEach((v, k) => M.rc[k] += v * q.ray[2] * w); M.reflet += q.reflet * w; M.rx += (D + q.ray[0]) * w; M.ry += (q.ray[1] + oy) * w;
    });
    g.ox = 0; g.oy = oy; for (let i = 0; i <= this.liste.length; i++) { const x = cx + (i - .5) * PAS - cam; if (x > -30 && x < VW + 30) { if (i === this.liste.length) g.r(x, 0, VW, 270, '#14131b'); if (i === 0) g.r(x - VW, 0, VW, 270, '#14131b'); g.b(this.cloison, x - 20, 0); } }
    g.ox = cx - cam; persoF(g);
    g.ox = 0; /* premier plan de chaque salle, arrêté net par ses murs : rien ne déborde chez la voisine */
    this.liste.forEach((r, i) => { const d = i * PAS - cam; if (!r.pret || Math.abs(d) > PAS / 2 + cx) return; const x0 = Math.max(0, Math.round(cx + d) - PAS / 2 + 12), x1 = Math.min(VW, Math.round(cx + d) + PAS / 2 - 12); if (x1 <= x0) return; for (const c of [g.A, g.E]) { c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, g.h); c.clip(); } g.b(r.avant, cx + d * 1.3 - r.avant.w / 2, 0); g.A.restore(); g.E.restore(); });
    g.ox = g.oy = 0; const n = v => v / (ptot || 1);
    Object.assign(P, { amb: M.amb.map(n), reflet: n(M.reflet), sol: SOL + oy, refletH: 60, onde: .35, rayon: [n(M.rx), n(M.ry)], rayonC: M.rc.map(n), seuil: .66, halo: .62, vignette: .5, em: 1, sat: 1.05 });
  }
};
