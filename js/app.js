'use strict';
/* Le jeu : intro, navigation entre les scènes, fiches de contenu */
const $ = s => document.querySelector(s), corps = document.body;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const SECTIONS = [CONTENU.presentation, CONTENU.projets, CONTENU.creations, CONTENU.experiences, CONTENU.diplomes];
const LIEUX = ['accueil', 'presentation', 'projets', 'creations', 'experiences', 'diplomes'];
const TITRES = ['Accueil', ...SECTIONS.map(s => s.titre)];
const tactile = matchMedia('(pointer:coarse)').matches;
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* État de la scène, lu par les dessins */
const J = { lieu: 'salles', page: '', cam: 0, camT: null, z: 1, zx: 0, zy: 0, fade: 1, courant: 1, sx: 0, sxT: 0, t: 0 };
const S = { nuit: 1, jus: 1, salle: 0, sel: -1, tsel: 0, ecran: 'veille', prog: 0, tasse: 0, niveau: 0, coule: 0, flaque: 0, survol: -1, souris: 0, html: 0, sieste: 1 };
const H = { x: -20, y: 228, but: null, dir: 1, vue: 'cote', marche: 0, phase: 0, mug: 0, frappe: 0, nb: 0, apparition: 0 };
const CHAT = { x: -60, dir: 1, marche: 0, phase: 0, repos: 0 };
let vue, etape = '', seq = 0, voyage = 0, annonce = 0;
const canvas = $('#scene'), rendu = new Rendu(canvas);

/* ---------- Temps ---------- */
const trans = [];
function anime(o, k, v, ms, f = ease) {
  if (calme) ms = Math.min(ms, 120);
  return new Promise(fin => { for (let i = trans.length - 1; i >= 0; i--) if (trans[i].o === o && trans[i].k === k) trans.splice(i, 1)[0].fin(); trans.push({ o, k, a: o[k], v, t: performance.now(), ms, f, fin }); });
}
/* arrête net une transition et fixe la valeur */
function fige(o, k, v) { for (let i = trans.length - 1; i >= 0; i--) if (trans[i].o === o && trans[i].k === k) trans.splice(i, 1)[0].fin(); o[k] = v; }
const attends = ms => new Promise(f => setTimeout(f, ms));

/* ---------- Bouton du son ---------- */
function boutonsSon() { document.querySelectorAll('.bSon').forEach(b => { b.setAttribute('aria-pressed', son.on); b.textContent = son.on ? 'Son activé' : 'Son coupé'; }); }
document.querySelectorAll('.bSon').forEach(b => b.onclick = () => { son.bascule(); boutonsSon(); }); boutonsSon();

/* ---------- Cadre ---------- */
let largeur = 0, hauteur = 0, empile = false;
function cadre() {
  const W = innerWidth, Ht = innerHeight; empile = W < 640 || W / Ht < 1.25; corps.classList.toggle('empile', empile);
  const ile = J.lieu === 'ile', h = !empile || etape === 'titre' || etape === 'fin' ? Ht : ile ? Ht - 54 : Math.round(etape ? Math.min(Ht * .7, W * 1.3) : clamp(Ht * .44, 200, W * .85));
  let VH = 270, VW = Math.round(270 * W / h);
  if (ile && VW < 372) { VW = 372; VH = Math.round(372 * h / W); }
  const max = ile ? 640 : 580; if (VW > max) { VW = max; VH = Math.round(max * h / W); }
  largeur = W; hauteur = h; document.documentElement.style.setProperty('--h', h + 'px');
  const d = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * d); canvas.height = Math.round(h * d);
  if (!vue || vue.w !== VW || vue.h !== VH) { vue = new Pix(VW, VH); rendu.taille(VW, VH); }
}
/* repère de la scène -> pixels écran */
function ecran(x, y) {
  const vx = J.lieu === 'ile' ? vue.w / 2 + x - S.souris * 5 : vue.w / 2 + x - J.cam, vy = J.lieu === 'ile' ? y : y + vue.h - 270;
  return [((vx - J.zx) * J.z + J.zx) / vue.w * largeur, ((vy - J.zy) * J.z + J.zy) / vue.h * hauteur];
}
const echelle = () => largeur / vue.w * J.z;
const place = (e, x, y) => { e.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; };

/* ---------- Navigation ---------- */
const SALLES = Salles.liste;
const positionPerso = (r, i) => r * PAS + (r === 0 ? -34 : SALLES[r].places ? SALLES[r].places[i] : SALLES[r].objets[i] - SALLES[r].recul);
function camera(r, i) {
  const panneau = empile ? 0 : ($('#fiche').offsetWidth + largeur * .03) / largeur * vue.w, libre = vue.w - panneau;
  const x = r === 0 ? -20 : SALLES[r].objets[i];
  return r * PAS + panneau / 2 - (r === 0 && !empile ? 28 : 0) + x * (r === 0 ? (libre > 300 ? .14 : 1) : libre > 300 ? SALLES[r].pan : .9);
}

async function aller(page) {
  const n = LIEUX.indexOf(page);
  if (n < 0 || page === J.page) return;
  const v = ++voyage, avant = J.lieu;
  const salle = n - 1;
  J.page = page;
  S.survol = -1;
  corps.classList.remove('fiche', 'ile');
  $('#points').textContent = '';
  marque();
  son.porte(); son.ambiance(n ? page : 'ile'); tait(); S.nuit = 0;
  if (n > 0 && avant === 'salles') {
    // Même bâtiment : la caméra glisse, je cours derrière
    const pas = Math.abs(salle - S.salle);
    S.salle = salle; S.sel = salle ? 0 : -1; S.tsel = J.t;
    ouvre();
    H.but = positionPerso(salle, 0);
    J.camT = null;
    await anime(J, 'cam', camera(salle, 0), 800 + pas * 250);
  } else {
    if (n > 0) {
      const b = Ile.place[salle];
      zoome(vue.w / 2 + b.x, b.y - 30);
      if (!calme) anime(J, 'z', 2.4, 700);
    }
    await anime(J, 'fade', 1, 620);
    if (v !== voyage) return;
    J.lieu = n ? 'salles' : 'ile';
    fige(J, 'z', 1);
    if (n) {
      S.salle = salle; S.sel = salle ? 0 : -1; S.tsel = J.t;
      cadre(); ouvre();
      J.cam = camera(salle, 0) - 90;
      H.but = positionPerso(salle, 0);
      H.x = H.but - 130; H.vue = 'cote'; CHAT.x = H.x - 40;
      anime(J, 'cam', camera(salle, 0), 1100);
    } else cadre();
    points();
    anime(J, 'fade', 0, 700);
    await attends(calme ? 0 : 260);
  }
  if (v !== voyage) return;
  J.camT = n ? 1 : null;
  corps.classList.add(n ? 'fiche' : 'ile');
  points();
  /* première arrivée sur l'île : on annonce la quête */
  if (!n && !annonce) { annonce = 1; setTimeout(() => { if (J.page === 'accueil' && !etape && !parole) parle('moi', Surprises.fini() ? 'Le navire nous attend. On embarque ?' : `${Surprises.total()} surprises se cachent ici. Trouve-les toutes pour voir la fin.`, 7000); }, 1900); }
}

function choisir(i) {
  const liste = SECTIONS[S.salle].liste;
  if (!liste) return;
  S.sel = (i + liste.length) % liste.length;
  S.tsel = J.t;
  H.but = positionPerso(S.salle, S.sel);
  son.note1(S.sel * 2);
  { const s = SALLES[S.salle], x = S.salle * PAS + s.objets[S.sel]; for (let k = 0; k < 14; k++) souffle({ ou: 'moi', x: x + (Math.random() - .5) * s.zone[0], y: 196, vx: (Math.random() - .5) * 20, vy: -40 - Math.random() * 60, v: .9, s: 2, c: k & 1 ? '#ffd27a' : '#fff3dc', em: .9 }); }
  ouvre();
}

function zoome(x, y) { J.zx = x; J.zy = y; }
function marque() {
  corps.dataset.salle = LIEUX[Math.max(1, LIEUX.indexOf(J.page))];
  document.querySelectorAll('#nav a').forEach((a, i) => LIEUX[i] === J.page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
const lien = (n, i) => `<a href="#${LIEUX[i]}">${n}</a>`;
const tags = l => `<ul class="tags">${l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const adresse = () => CONTENU.presentation.courriel.join('@');
const joindre = () => `<div class="liens"><a class="btn" href="mailto:${esc(adresse())}">M’écrire</a><a class="btn doux" href="${esc(CONTENU.presentation.cv)}" download>Télécharger mon CV</a></div>`;
const contacts = () => `<dl><dt>E-mail</dt><dd><a href="mailto:${esc(adresse())}">${esc(adresse())}</a></dd>${CONTENU.presentation.contacts.map(c => `<dt>${esc(c.nom)}</dt><dd><a href="${esc(c.lien)}" target="_blank" rel="noopener">${esc(c.valeur)}</a></dd>`).join('')}</dl>`;
const boutons = o => o.liens ? `<div class="liens">${o.liens.map((l, i) => `<a class="btn${i ? ' doux' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nom)}</a>`).join('')}</div>` : '';
const quand = o => [o.date, o.role].filter(Boolean).map(esc).join('<br>');

function ouvre() {
  const s = SECTIONS[S.salle], f = $('#fiche'), r = S.salle, foc = document.activeElement?.dataset?.i;
  if (!s.liste) f.innerHTML = `<h2>${esc(s.titre)}</h2><article><div class="moi"><canvas class="tete" width="72" height="72" role="img" aria-label="Portrait en pixels d’${esc(CONTENU.nom)}"></canvas><h3>${esc(s.accroche)}</h3></div>${joindre()}${s.texte.map(p => `<p>${esc(p)}</p>`).join('')}${contacts()}${tags(s.tags)}</article>`;
  else {
    const o = s.liste[S.sel];
    f.innerHTML = `<h2>${esc(s.titre)}</h2><div class="onglets">${s.liste.map((e, i) => `<button data-i="${i}" aria-pressed="${i === S.sel}">${esc(e.nom)}</button>`).join('')}</div>
      <article><h3>${esc(o.nom)}</h3><p class="date">${quand(o)}</p>${boutons(o)}<p>${esc(o.texte)}</p>${tags(o.tags)}${J.page === 'creations' ? '<p class="astuce">Attrape la maquette dans l’atelier et fais-la tourner.</p>' : ''}${o.image ? `<img class="apercu" src="${esc(o.image)}" alt="Rendu de ${esc(o.nom)}">` : ''}</article>`;
    f.querySelector('.apercu')?.addEventListener('error', e => e.target.remove());
    f.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => choisir(+b.dataset.i); if (b.dataset.i === foc) b.focus(); });
    const on = f.querySelector('[aria-pressed=true]'); if (empile && on) f.querySelector('.onglets').scrollLeft = on.offsetLeft - 40;
  }
  f.scrollTop = 0;
  $('#portes').innerHTML = (r > 0 ? `<a href="#${LIEUX[r]}">← ${esc(TITRES[r])}</a>` : `<a href="#accueil">← L’île</a>`) + (r < SECTIONS.length - 1 ? `<a href="#${LIEUX[r + 2]}">${esc(TITRES[r + 2])} →</a>` : '') + '<button class="compte"></button>'; Surprises.compte();
}

/* zones cliquables posées sur la scène */
const TAILLES = [[64, 62], [96, 78], [58, 104], [126, 98], [58, 122]];
function points() {
  const p = $('#points'), bout = o => `<button class="objet${o.fond ? ' fond' : ''}" data-m="${o.id}" aria-label="${esc(o.nom)}"></button>`, titre = etape === 'titre';
  const ici = etape && !titre ? [] : Surprises.liste.filter(o => o.s !== 'mot' && (titre ? o.id === 'malo' : Surprises.ici(o)));
  const dessous = ici.filter(o => !o.dessus).map(bout).join(''), dessus = ici.filter(o => o.dessus).map(bout).join('');
  const liens = titre || etape ? '' : J.lieu === 'ile' ? SECTIONS.map((s, i) => `<a href="#${LIEUX[i + 1]}" data-b="${i}" draggable="false"><span>${esc(empile ? s.onglet : s.titre)}</span></a>`).join('') : J.lieu === 'salles' && S.salle ? SECTIONS[S.salle].liste.map((o, i) => `<a class="objet" href="#${J.page}" data-o="${i}" tabindex="-1" draggable="false"><span>${esc(o.nom)}</span></a>`).join('') : '';
  p.innerHTML = dessous + liens + dessus;
  p.querySelectorAll('[data-b]').forEach(a => { const i = +a.dataset.b; a.onpointerenter = a.onfocus = () => { if (S.survol !== i) son.note1(i); S.survol = i; }; a.onpointerleave = a.onblur = () => S.survol = -1; });
  p.querySelectorAll('[data-o]').forEach(a => a.onclick = e => { e.preventDefault(); if (glissade) { glissade = false; return; } const i = +a.dataset.o; if (i === S.sel) reagit(i); else choisir(i); });
  p.querySelectorAll('[data-m]').forEach(b => { b.onclick = e => { if (glissade) glissade = false; else Surprises.active(b.dataset.m, e); }; if (b.dataset.m === 'malo') b.onpointerenter = e => { if (e.pointerType === 'mouse' && Surprises.age('miaou') > 1.6) { Surprises.t.miaou = J.t; CHAT.repos = 0; son.mrr(); parle('malo', ['Miaou ?', 'Mrrp !', 'Mia !'][Math.floor(Math.random() * 3)], 1100); } }; });
}
/* recliquer sur l'objet choisi le fait réagir */
function reagit(i) {
  const s = SALLES[S.salle], X = S.salle * PAS + s.objets[i]; son.gamme([0, 4, 7, 12]); Joie.secoue(1.5); S.tsel = J.t;
  if (J.page === 'projets') for (let k = 0; k < 40; k++) souffle({ ou: 'labo', x: s.objets[i] + (Math.random() - .5) * 34, y: 182 - Math.random() * 40, vy: -40 - Math.random() * 50, v: 2, s: 1 + k % 3, c: '#d6fff0', o: .9, em: .9 });
  if (J.page === 'creations') Maquettes.etats[i].elan = 8;
  if (J.page === 'experiences') { Surprises.t.presse = J.t; for (let k = 0; k < 40; k++) souffle({ ou: 'usine', x: s.objets[i] + (Math.random() - .5) * 30, y: 160, vx: (Math.random() - .5) * 170, vy: -50 - Math.random() * 110, g: 260, fond: 184, v: 1.2, s: 1 + k % 2, c: k & 1 ? '#ffe08a' : '#ffb04d', em: 1 }); }
  if (J.page === 'diplomes') { const [a, b] = ecran(X, 150); Joie.eclats(a, b, 40, 1); }
}
function posePoints() {
  const k = echelle();
  for (const a of $('#points').children) {
    let x, y, w, h;
    if (a.dataset.b) { const i = +a.dataset.b, b = Ile.place[i];[w, h] = TAILLES[i]; x = b.x - w / 2 + (i === 1 ? -6 : 0); y = b.y - h + 2; }
    else if (a.dataset.m) { const o = a.o || (a.o = Surprises.liste.find(o => o.id === a.dataset.m)), c = Surprises.pos(o); ({ w, h } = o); x = c.x - w / 2; y = c.y - h / 2; }
    else { const s = SALLES[S.salle];[w, h, y] = s.zone; x = S.salle * PAS + s.objets[a.dataset.o] - w / 2; }
    const [X, Y] = ecran(x, y); place(a, X, Y); a.style.width = w * k + 'px'; a.style.height = h * k + 'px';
  }
  if (parole) { const o = Surprises.liste.find(o => o.id === parole), c = o.s === 'mot' ? { x: J.lieu === 'ile' ? 0 : J.cam, y: 140 } : Surprises.pos(o), l = o.bulle ? o.bulle.call(Surprises) : { x: c.x, y: c.y - (o.h || 0) / 2 - 6 }, [X, Y] = ecran(l.x, l.y), b = $('#mot'); place(b, clamp(X - b.offsetWidth / 2, 12, largeur - b.offsetWidth - 12), clamp(Y - b.offsetHeight, 70, hauteur - b.offsetHeight - 8)); }
}
let parole = '', finParole = 0, glissade = false;
function parle(qui, txt, ms = Math.max(3200, txt.length * 72)) { parole = qui; $('#mot').textContent = txt; $('#mot').classList.add('vu'); clearTimeout(finParole); finParole = setTimeout(tait, ms); }
function tait() { parole = ''; $('#mot').classList.remove('vu'); }

/* ---------- Intro ---------- */
const STOP = Symbol('stop');
const BOOST = 3;
let tapes = 0, combo = 0, dernier = 0, pos = 0, debut = 0, agit = null;
const TOTAL = 800;
const CODE = () => [aller, choisir, camera, zoome].map(String).join('\n\n');
let boost = BOOST, zone = [.72, .92], humeur = 'calme';
const vu = (s, v) => $(s).classList.toggle('vu', v);
const marcheVers = x => { H.but = x; return new Promise(f => { const i = setInterval(() => { if (H.but === null) { clearInterval(i); f(); } }, 40); }); };
async function dit(txt, ms = 2300, h = 'calme') { humeur = h; $('#bulle p').textContent = txt; vu('#bulle', 1); await attends(ms); vu('#bulle', 0); await attends(180); humeur = 'calme'; }
function invite(txt, aide) { $('#invite button').textContent = txt; $('#invite p').textContent = aide; vu('#invite', 1); return new Promise(f => { agit = () => { agit = null; vu('#invite', 0); f(); }; }); }
const quete = i => { document.querySelector(`[data-q="${i}"]`).classList.add('fait'); };

async function intro() {
  Titre.actif = 0;
  const k = ++seq, suite = async p => { const r = await p; if (k !== seq) throw STOP; return r; };
  Object.assign(J, { lieu: 'salles', page: '', cam: 0, camT: null, z: 1, fade: 1, courant: 1 });
  Object.assign(S, { nuit: 1, jus: 1, salle: 0, sel: -1, ecran: 'veille', prog: 0, tasse: 0, niveau: 0, coule: 0, flaque: 0, html: 0, sieste: 1 });
  Object.assign(H, { x: -20, but: null, dir: 1, vue: 'cote', mug: 0, frappe: 0, apparition: 0 });
  tapes = combo = pos = 0; boost = BOOST; paliers = 0; etape = 'spawn'; corps.className = 'intro'; corps.dataset.salle = 'presentation'; son.ambiance('nuit'); tait(); if (location.hash) location.hash = '';
  document.querySelectorAll('.fait').forEach(e => e.classList.remove('fait')); ['#quete', '#invite', '#jauge', '#avance', '#editeur', '#bulle'].forEach(e => vu(e, 0)); $('#editeur').classList.remove('mort');
  cadre(); points();
  try {
    await suite(attends(350)); await suite(anime(J, 'fade', 0, 1300));
    son.apparait(); etape = 'apparition';
    await suite(anime(H, 'apparition', 1, 1700, t => t));
    for (let i = 0; i < 26; i++) souffle({ ou: 'bureau', x: -20 + (Math.random() - .5) * 20, y: 180 + Math.random() * 46, vx: (Math.random() - .5) * 60, vy: -Math.random() * 40, v: 1, s: 2, c: '#7df0cf', em: 1 });
    etape = 'parle'; await suite(attends(400)); await suite(dit('Bon. Un site à coder avant l’aube.', 2300));
    vu('#quete', 1); await suite(dit('Mais d’abord, un café.', 1500, 'content'));
    await suite(invite('Faire du café', tactile ? 'Touche le bouton' : 'Entrée, espace ou clic'));
    await suite(marcheVers(-128)); H.dir = -1; S.tasse = 1;
    /* mini-jeu : verser. Raté, on recommence ; la zone s'agrandit un peu à chaque essai */
    for (let essai = 0; ; essai++) {
      const bas = .72 - Math.min(essai, 4) * .04, haut = .92; zone = [bas, haut]; $('#jauge b').style.cssText = `bottom:${bas * 100}%;height:${(haut - bas) * 100}%`;
      etape = 'cafe'; vu('#jauge', 1); $('#invite button').textContent = essai ? 'Réessayer' : 'Maintiens pour verser'; $('#invite p').textContent = essai ? 'Maintiens pour verser, relâche dans la zone verte' : 'Relâche quand la tasse arrive dans la zone verte'; vu('#invite', 1);
      await suite(new Promise(f => { agit = f; })); agit = null;
      const n = S.niveau; S.coule = 0; etape = 'parle'; vu('#invite', 0); vu('#jauge', 0); $('#jauge').classList.remove('bon');
      if (n >= bas && n <= haut) { boost = Math.abs(n - (bas + haut) / 2) < .04 ? 4 : 3; break; }
      if (n > .985) S.flaque = 1; son.rate(); await suite(dit(n > haut ? 'Trop plein ! On recommence.' : 'Trop court. On recommence.', 1500, 'rate'));
      await suite(anime(S, 'niveau', 0, 450)); S.flaque = 0;
    }
    quete(0); S.tasse = 0; H.mug = 1; { const [X, Y] = ecran(H.x, H.y - 44), p = boost === 4; Joie.mot(p ? 'Café parfait !' : 'Bon café !'); Joie.onde(X, Y, 1.2, '#ffd27a'); Joie.eclats(X, Y, p ? 90 : 50, p ? 1.5 : 1.1); Joie.secoue(p ? 5 : 3); Joie.flash(p ? .3 : .16); son.gagne(); }
    H.dir = 1; await suite(attends(950)); await suite(dit(boost === 4 ? 'Pile au milieu. Chaque touche comptera quadruple.' : 'Chaque touche comptera triple.', 2100, 'content'));
    H.dir = 1; await suite(invite('Coder le site', tactile ? 'Touche le bouton' : 'Entrée, espace ou clic'));
    await suite(marcheVers(140));
    H.vue = 'assis'; H.mug = 0; son.pas(); await suite(attends(500));
    /* zoom sur l'écran */
    const E = Bureau.ecran, z = clamp(vue.w * .88 / (empile ? 112 : 163), 1.4, 2.6), vise = (p, cible) => (p * z - cible) / (z - 1);
    zoome(vise(vue.w / 2 + (empile ? 140 : 165.5) - J.cam, vue.w / 2), vise(130 + vue.h - 270, vue.h * (empile ? .42 : .34)));
    vu('#quete', 0); S.ecran = 'code'; $('#avance').classList.remove('transe'); S.html = 1; await suite(anime(J, 'z', z, 1200));
    etape = 'code'; debut = performance.now(); $('#avance span').textContent = tactile ? 'Tapote l’écran, le plus vite possible' : 'Tape n’importe quoi au clavier, le plus vite possible'; editeur(); vu('#editeur', 1); vu('#avance', 1); progression();
    await suite(new Promise(f => { agit = f; })); agit = null;
    /* construction puis coupure */
    etape = 'fini'; son.ambiance('nuit'); $('#avance').classList.remove('transe'); quete(1); humeur = 'content'; const s = (performance.now() - debut) / 1000;
    Joie.mot('Site codé !', { ms: 1500 }); for (const x of [.06, .94]) Joie.eclats(innerWidth * x, innerHeight * .9, 80, 2.1, x < .5 ? -1.1 : -2.04, .16); Joie.secoue(7); Joie.flash(.4); son.gagne();
    $('#avance span').textContent = `Site codé : ${tapes} touches en ${Math.round(s)} secondes`; { const v = Math.round(tapes / s * 10) / 10, r = +(memoire.lit('record') || 0), n = x => String(x).replace('.', ','); $('#avance small').textContent = r ? v > r ? `${n(v)} touches par seconde, nouveau record !` : `${n(v)} touches par seconde. Ton record : ${n(r)}` : `${n(v)} touches par seconde. Reviens battre ce record.`; if (v > r) memoire.met('record', v); if (r && v > r) setTimeout(() => { if (k === seq) Joie.mot('Nouveau record !'); }, 1700); }
    let log = '';
    for (const l of ['$ npm run build', '✓ labo allumé', '✓ maquettes peintes', '✓ usine en marche', '✓ diplômes encadrés', '✓ Malo nourri', 'Mise en ligne…']) { log += (log ? '\n' : '') + l; $('#editeur').innerHTML = `<code>${log.replace(/✓/g, '<span class="f">✓</span>')}</code>`; son.note1(log.split('\n').length); await suite(attends(300)); }
    await suite(attends(500)); vu('#avance', 0);
    son.coupure(); $('#editeur').classList.add('mort'); S.jus = 0;
    if (!calme) for (const c of [.35, .8, .12]) { J.courant = c; await suite(attends(170)); }
    J.courant = .05; anime(J, 'z', 1, 900); await suite(attends(900)); await suite(anime(J, 'fade', 1, 700));
    etape = 'charge'; await suite(charge());
    fini(); setTimeout(() => { if (J.page !== 'accueil') return; for (const x of [.1, .9]) Joie.eclats(innerWidth * x, innerHeight * .95, 60, 1.9, x < .5 ? -1.2 : -1.94, .16); son.gagne(); }, 1500);
  } catch (e) { if (e !== STOP) throw e; }
}
function progression() {
  S.prog = clamp(pos / TOTAL); $('#avance output').textContent = Math.round(S.prog * 100) + ' %'; $('#avance i').style.width = S.prog * 100 + '%';
  $('#avance small').textContent = tapes ? transe() ? `Transe ! ${tapes} touches, café ×${boost * 2}` : `${tapes} touches${combo > 6 ? `, série de ${combo}` : ''}, café ×${boost}` : 'Le code qui s’affiche est le vrai code de ce site.';
}
let paliers = 0;
/* 20 touches d'affilée sans ralentir : transe, chaque touche compte double */
const transe = () => combo >= 20;
function frappe() {
  const avant = transe();
  const t = performance.now(); combo = t - dernier < 380 ? combo + 1 : 0; dernier = t; tapes++;
  const gain = boost * 1.7 * (transe() ? 2 : 1 + combo / 40); pos += gain; H.nb++;
  if (transe() !== avant) { $('#avance').classList.toggle('transe', !avant); son.ambiance(avant ? 'nuit' : 'transe'); if (!avant) { son.transe(); Joie.mot('Transe !', { classe: 'rose' }); Joie.secoue(6); Joie.flash(.28, '#ff7ac0'); Joie.eclats(innerWidth / 2, innerHeight * .8, 60, 1.7, -1.571, .4, ['#ff7ac0', '#ffd27a', '#fff3dc']); } }
  if (transe()) souffle({ ou: 'bureau', x: 140 + (Math.random() - .5) * 34, y: 214, vx: (Math.random() - .5) * 8, vy: -50 - Math.random() * 40, v: .9, s: 2, c: ['#ffb04d', '#ffe08a', '#ff7ac0'][tapes % 3], em: 1 });
  H.frappe = 1; humeur = transe() ? 'fou' : 'content'; son.frappe(combo); editeur(); progression(); Joie.secoue(Math.min(1.6, .5 + combo * .03));
  { const b = $('#avance i').getBoundingClientRect(); Joie.plus('+' + Math.round(gain), b.right, b.top - 26, transe() ? '#ff9ad0' : '#ffd27a'); Joie.bond($('#avance output'), 1.18);
    const q = Math.floor(pos / TOTAL * 4); if (q > paliers && q < 4) { paliers = q; Joie.mot(['', 'Ça compile !', 'La moitié !', 'Presque !'][q], { ms: 750 }); Joie.eclats(b.right, b.top, 36, 1.4, -1.571, .5); Joie.secoue(3.5); son.palier(q); } }
  if (Math.random() < .5) souffle({ ou: 'bureau', x: 140 + (Math.random() - .5) * 90, y: 160, vx: (Math.random() - .5) * 30, vy: -20 - Math.random() * 30, v: .7, s: 1, c: ['#7df0cf', '#ffd27a', '#ff9d7a'][tapes % 3], em: 1 });
  if (pos >= TOTAL && agit) agit();
}
function editeur() {
  const l = CODE().slice(0, Math.floor(pos * 1.6) + 1).split('\n').slice(-13).join('\n');
  $('#editeur').innerHTML = `<code>${l.replace(/(\/\/.*)|('[^'\n]*')|\b(const|let|function|async|await|if|else|return|for|of|new)\b|\b(\d+(?:\.\d+)?)\b|(\w+)(?=\()|[&<>]/g, (m, c, s, k, n, f) => c ? `<span class="c">${esc(c)}</span>` : s ? `<span class="s">${esc(s)}</span>` : k ? `<span class="k">${k}</span>` : n ? `<span class="n">${n}</span>` : f ? `<span class="f">${f}</span>` : esc(m))}<span class="curseur"></span></code>`;
}

/* vrai chargement : les salles sont dessinées ici */
async function charge(min = 2400) {
  const c = $('#charge'), d = $('#charge canvas').getContext('2d'), t0 = performance.now(); c.classList.add('vu'); let p = 0, cible = 0;
  const mots = ['Rallumage du compteur', 'Remplissage des cuves', 'Décollage du navire', 'Mise en chauffe du four', 'Astiquage du télescope'], N = mots.length;
  const dessin = setInterval(() => {
    p = Math.min(p + .03, cible, (performance.now() - t0) / min); $('#charge i').style.width = p * 100 + '%'; $('#charge p').textContent = mots[Math.min(N - 1, Math.floor(p * N))];
    const r = (x, y, w, h, k) => { d.fillStyle = k; d.fillRect(x, y, w, h); }; d.clearRect(0, 0, 40, 40); r(8, 14, 20, 20, '#fff3dc'); r(8, 14, 3, 20, '#d9c4a3'); r(28, 17, 5, 3, '#fff3dc'); r(31, 19, 3, 8, '#fff3dc'); r(28, 26, 5, 3, '#fff3dc'); r(11, 17, 14, 14, '#2a2130'); const h = Math.round(14 * p); r(11, 31 - h, 14, h, '#8a5530'); if (h) r(11, 31 - h, 14, 1, '#e0a070'); r(6, 35, 26, 2, '#d94f3a');
    const s = performance.now() / 400; for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) r(13 + i * 5 + Math.round(Math.sin(s + k * .9 + i)), 11 - k * 2 - (Math.floor(s * 2) % 2), 1, 2, `rgba(255,243,220,${.7 - k * .16})`);
  }, 50);
  for (let i = 0; i < N; i++) { await attends(60); Salles.prepare(i); cible = (i + 1) / N; }
  while (p < 1) await attends(60);
  clearInterval(dessin); await attends(200); c.classList.remove('vu');
}
function fini(page = 'accueil') {
  Fin.arrete();
  seq++; etape = ''; agit = null; memoire.met('intro3', '1'); corps.className = ''; trans.length = 0;
  humeur = 'calme'; Object.assign(S, { nuit: 0, jus: 1, ecran: 'fini', prog: 1, html: 0, tasse: 0, flaque: 0, coule: 0, salle: 0, sel: -1, sieste: 0 }); Object.assign(H, { vue: 'cote', apparition: 1, mug: 1, frappe: 0, but: null, dir: 1 }); Object.assign(J, { courant: 1, z: 1, fade: 1, lieu: 'noir', page: '' });
  cadre(); location.hash === '#' + page ? aller(page) : location.hash = page;
}
async function passer(page) { Fin.arrete(); $('#debut').hidden = true; $('#debut').classList.remove('part'); tait(); seq++; agit = null; etape = 'charge'; Titre.actif = 0; trans.length = 0; J.fade = 1; corps.className = 'intro'; ['#quete', '#invite', '#jauge', '#avance', '#editeur', '#bulle'].forEach(e => vu(e, 0)); await charge(900); fini(page); }

/* ---------- Commandes ---------- */
$('#passer').onclick = () => { if (etape === 'fin') Fin.passe(); else if (etape !== 'charge') passer(); };
document.addEventListener('click', e => { const c = e.target.closest('.compte'); if (!c || etape) return; Surprises.fini() ? finale() : Surprises.message(Surprises.indice(), 4500); }); Surprises.compte();
$('#rejouer').onclick = async () => { corps.classList.remove('ile'); await anime(J, 'fade', 1, 400); titre(); };
/* écran titre : l'île n'est qu'un plan dans la nuit. Le premier geste lance le son, et un instant on voit tout le monde fini. */
function titre() {
  seq++; etape = 'titre'; Titre.actif = 1; Titre.r = Titre.panne = 0; corps.className = 'intro titre'; Object.assign(J, { lieu: 'ile', page: '', z: 1, courant: 1, cam: 0 }); S.survol = -1; if (location.hash) location.hash = '';
  const d = $('#debut'); d.hidden = false; d.classList.remove('part'); $('#debut h1').innerHTML = CONTENU.nom.split(' ').map((m, j) => `<span class="ligne">${[...m].map((l, i) => `<span style="animation-delay:${.25 + (j * 6 + i) * .055}s">${esc(l)}</span>`).join('')}</span>`).join(' ');
  $('#debut .appel').textContent = tactile ? 'Touche l’écran pour commencer' : 'Appuie sur une touche pour commencer'; cadre(); points(); trans.length = 0; J.fade = 1; anime(J, 'fade', 0, 900);
}
async function commence() {
  if (etape !== 'titre') return; const k = ++seq; etape = 'lance'; tait(); points(); $('#debut').classList.add('part'); son.reveille(); son.transe(); Joie.flash(.3); Joie.secoue(4);
  Joie.eclats(innerWidth / 2, innerHeight * .5, 70, 1.6); Titre.r = vue.h * .24; await anime(Titre, 'r', vue.w * 1.1, 1000); await attends(650); if (k !== seq) return;
  son.coupure(); Titre.r = 0; Titre.panne = 1; Joie.secoue(6); await attends(650); await anime(J, 'fade', 1, 300); if (k !== seq) return; $('#debut').hidden = true; intro();
}
let frappes = '';
const agir = () => { if (etape === 'code') frappe(); else if (etape === 'cafe') { S.coule = 1; } else if (agit) agit(); };
const lache = () => { if (etape === 'cafe' && S.coule) { S.coule = 0; if (S.niveau > .3 && agit) agit(); } };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (!$('#texte').hidden) { if (e.key === 'Escape') texte(false); return; }
  if (etape === 'titre') { if (['Tab', 'Shift', 'Escape', 'CapsLock'].includes(e.key) || [' ', 'Enter'].includes(e.key) && e.target.closest?.('button')) return; e.preventDefault(); return commence(); }
  if (etape === 'fin') { if (e.key === 'Escape') Fin.passe(); else if ([' ', 'Enter'].includes(e.key) && !e.target.closest?.('a,button')) { e.preventDefault(); if (!e.repeat) Fin.touche(); } return; }
  if (etape) {
    if (['Tab', 'Shift', 'Escape', 'CapsLock'].includes(e.key) || e.target.closest?.('#passer, .bSon')) return;
    if (etape === 'code') { e.preventDefault(); if (!e.repeat) frappe(); } else if ([' ', 'Enter'].includes(e.key)) { e.preventDefault(); if (!e.repeat) agir(); }
    return;
  }
  if (/^[a-z]$/i.test(e.key)) { frappes = (frappes + e.key.toLowerCase()).slice(-4); if (frappes === 'malo') Surprises.active('mot'); }
  const i = LIEUX.indexOf(J.page), sens = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (sens && LIEUX[i + sens]) { e.preventDefault(); location.hash = LIEUX[i + sens]; }
  else if (i > 1 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); choisir(S.sel + (e.key === 'ArrowDown' ? 1 : -1)); }
  else if (e.key === 'Escape' && i > 0) location.hash = 'accueil';
});
addEventListener('keyup', lache); addEventListener('pointerup', lache); addEventListener('pointercancel', lache); addEventListener('blur', lache);
$('#invite button').onpointerdown = e => { e.preventDefault(); e.stopPropagation(); agir(); };
$('#invite button').onclick = e => { if (e.detail === 0 && etape !== 'cafe' && agit) agit(); };
addEventListener('pointerdown', e => { if (etape === 'code' && !e.target.closest('button')) frappe(); });
let glisse = null, prise = null;
/* faire glisser une maquette la fait tourner ; ailleurs, glisser change de salle */
$('#points').addEventListener('pointerdown', e => { const a = e.target.closest('[data-o]'); glissade = false; if (e.target.closest('[data-m=globe]')) prise = { monde: 1, x: e.clientX, d: 0 }; else if (a && J.page === 'creations') prise = { i: +a.dataset.o, x: e.clientX, d: 0 }; else if (!etape) glisse = e.clientX; });
addEventListener('pointermove', e => { if (!prise) return; const d = e.clientX - prise.x; prise.x = e.clientX; prise.d += Math.abs(d); if (prise.monde) { if (prise.d > 5 && !prise.fait) { prise.fait = glissade = true; Surprises.active('globe', e); } return; } if (prise.d > 6) { if (prise.i !== S.sel) choisir(prise.i); glissade = true; corps.classList.add('tient'); Maquettes.tourne(prise.i, d / echelle() * .045); } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { prise = null; corps.classList.remove('tient'); });
canvas.onpointerdown = e => { if (etape === 'code') return; if (etape === 'titre') return commence(); if (etape === 'fin') return Fin.touche(e); if (etape === 'cafe') agir(); else if (agit) agit(); else glisse = e.clientX; };
addEventListener('pointerup', e => { if (glisse !== null && Math.abs(e.clientX - glisse) > 50) { glissade = true; const i = LIEUX.indexOf(J.page) + (e.clientX < glisse ? 1 : -1); if (i >= 0 && LIEUX[i]) location.hash = LIEUX[i]; } glisse = null; });
addEventListener('pointermove', e => { if (etape === 'titre' && e.pointerType === 'mouse') Titre.vise(e.clientX / largeur * vue.w, e.clientY / hauteur * vue.h); if (e.pointerType === 'mouse' && !calme) J.sxT = e.clientX / innerWidth * 2 - 1; });
addEventListener('hashchange', () => { const p = location.hash.slice(1); if (LIEUX.includes(p)) { if (etape) { if (etape !== 'charge') passer(p); } else aller(p); } });
addEventListener('resize', () => { cadre(); if (J.page) points(); if (J.lieu === 'salles' && !etape) J.cam = camera(S.salle, Math.max(0, S.sel)); });

/* ---------- Version texte ---------- */
function texte(v) {
  const e = $('#texte'); e.hidden = !v; if (!v) { $('#bTexte').focus(); return; } const P = CONTENU.presentation;
  e.innerHTML = `<div><button class="fermer">Revenir au jeu</button><h2>${esc(CONTENU.nom)}</h2><p>${esc(CONTENU.metier)}</p>${joindre()}<h3>${esc(P.titre)}</h3><p>${esc(P.accroche)} ${P.texte.map(esc).join(' ')}</p>${contacts()}` +
    SECTIONS.slice(1).map(s => `<h3>${esc(s.titre)}</h3>${s.liste.map(o => `<article><div><h4>${esc(o.nom)}</h4><p class="date">${quand(o)}</p></div><div><p>${esc(o.texte)}</p>${tags(o.tags)}${boutons(o)}</div></article>`).join('')}`).join('') + `<h3>Clins d’œil</h3><p>${esc(CONTENU.hommages)}</p></div>`;
  e.scrollTop = 0; const f = e.querySelector('.fermer'); f.onclick = () => texte(false); f.focus();
}
$('#bTexte').onclick = () => texte(true);

/* ---------- Boucle ---------- */
let dernierT = 0;
function perso(g) {
  if (H.apparition <= 0) return;
  if (!etape && !S.nuit && H.vue === 'cote' && H.mug && Math.random() < .06) souffle({ ou: 'moi', x: H.x + 12 * H.dir, y: H.y - 34, vx: 1, vy: -7, v: 1.4, s: 1, gr: 2, c: '#fff4e2', o: .5, fum: 1, em: .3 });
  Perso.dessine(g, { ...H, y: H.vue === 'assis' ? 226 : H.y - Surprises.saut('moi'), t: J.t, apparition: H.apparition < 1 ? H.apparition : undefined });
  if (H.apparition < 1) { for (let i = 0; i < 9; i++) g.add(H.x - 9 + i * 2, 0, 2, H.y, i & 1 ? '#5fe0c0' : '#c9fff0', .1 + .1 * Math.sin(J.t * 20 + i)); g.o = 1; for (let i = 0; i < 24; i++) { const a = (i * .618 + J.t * .7) % 1, q = i * 2.4; g.r(H.x + Math.cos(q) * 34 * (1 - a), H.y - 60 * a, 2, 2, i & 1 ? '#7df0cf' : '#ffd27a', 1); } }
}
function avance(dt, t) {
  const now = performance.now();
  for (let i = trans.length - 1; i >= 0; i--) { const a = trans[i]; if (!a) continue; const k = clamp((now - a.t) / a.ms); a.o[a.k] = lerp(a.a, a.v, a.f(k)); if (k >= 1) { trans.splice(i, 1); a.fin(); } }
  J.sx += (J.sxT - J.sx) * Math.min(1, dt * 4); S.souris = J.sx;
  if (H.but !== null) {
    const d = H.but - H.x, v = clamp(Math.abs(d) * 2.4, etape ? 84 : 96, 720), pas = Math.min(Math.abs(d), v * dt);
    H.x += Math.sign(d) * pas; H.dir = Math.sign(d) || H.dir; H.marche = 1; const q = H.phase; H.phase += Math.min(.4, v * dt * .15); if (Math.floor(q / Math.PI) !== Math.floor(H.phase / Math.PI)) son.pas();
    if (v > 260 && Math.random() < .6) souffle({ ou: 'moi', x: H.x - H.dir * 6, y: H.y - 1, vx: -H.dir * 30, vy: -10, v: .5, s: 2, gr: 3, c: '#d8c3b0', o: .4, em: .1 });
    if (Math.abs(d) <= pas + .5) { H.x = H.but; H.but = null; H.marche = 0; if (!etape) H.dir = 1; }
  }
  /* Malo suit, s'assoit, puis s'endort */
  if (!etape) {
    const d = H.x - 32 * (H.but === null ? 1 : H.dir) - CHAT.x;
    if (Math.abs(d) > (CHAT.marche ? 2 : 9)) { const v = Math.min(Math.abs(d), clamp(Math.abs(d) * 2.2, 46, 700) * dt); CHAT.x += Math.sign(d) * v; CHAT.dir = Math.sign(d); CHAT.phase += Math.min(.5, v * .22); CHAT.marche = 1; CHAT.repos = 0; }
    else { CHAT.marche = 0; CHAT.repos += dt; if (H.but === null) CHAT.dir = 1; }
  }
  H.frappe = Math.max(0, H.frappe - dt * 7);
  if (S.coule) { S.niveau = Math.min(1, S.niveau + dt * .4); $('#jauge').classList.toggle('bon', S.niveau >= zone[0] && S.niveau <= zone[1]); if (Math.floor(J.t * 11) !== Math.floor((J.t - dt) * 11)) son.verse(S.niveau, S.niveau >= zone[0] && S.niveau <= zone[1]); if (S.niveau >= 1 && agit) agit(); }
  if (etape && etape !== 'code' && etape !== 'fini') { const c = clamp(H.x * (vue.w < 400 ? 1 : .42), -110, 130); J.cam += (c - J.cam) * Math.min(1, dt * 2.6); }
  else if (J.camT && !etape) J.cam += (camera(S.salle, Math.max(0, S.sel)) - J.cam) * Math.min(1, dt * 4.5);
}
function image(ms) {
  requestAnimationFrame(image);
  if (!$('#texte').hidden) return;
  const dt = Math.min(.05, (ms - dernierT) / 1000 || .016); dernierT = ms; J.t += dt; const t = J.t;
  Surprises.bonus += Surprises.age('rouge') < 4 ? dt * 5 : Surprises.age('presse') < 1.6 ? dt * 3 : 0; Surprises.zoo += Surprises.age('zootrope') < 5 ? dt * 9 : 0; Malo.chapeau = Surprises.fini();
  avance(dt, t); vue.vide(); const P = { lum: [], t, amb: [0, 0, 0] };
  if (Math.floor(t * 12) !== Math.floor((t - dt) * 12)) Portrait.anime(humeur, t);
  Joie.dessine(dt);
  if (Titre.actif) Titre.dessine(vue, t, dt, S, P);
  else if (Fin.actif) Fin.dessine(vue, t, dt, S, P);
  else if (J.lieu === 'ile') Ile.dessine(vue, t, dt, S, P);
  else if (J.lieu === 'salles') {
    Salles.dessine(vue, t, dt, S, P, J.cam, g => { if (!etape) Malo.dessine(g, { x: CHAT.x, y: 231, t, dir: CHAT.dir, phase: CHAT.phase, ombre: 1, pose: CHAT.marche ? 'marche' : CHAT.repos > 16 ? 'dort' : 'assis', vif: Surprises.vif() }); perso(g); if (!etape) { Surprises.cavalcade(g, t, J.cam, () => 238); Surprises.brille(g, t); } particules(g, dt, 'moi'); });
    if (H.apparition > 0) { const x = vue.w / 2 + H.x - J.cam; P.lum.unshift({ x: x + 14, y: H.y - 44 + vue.h - 270, r: H.apparition < 1 ? 120 : 62, k: 1, c: H.apparition < 1 ? [.5, 1.4, 1.2] : etape === 'code' && transe() ? [1.5 + .3 * Math.sin(t * 12), .8, .6] : S.nuit ? [.62, .5, .42] : [.6, .54, .5] }); }
  }
  P.fade = J.fade; if (J.z !== 1) P.zoom = [J.zx, J.zy, J.z];
  if (J.lieu === 'salles' && !Fin.actif) Divergence.decale(vue, P, Surprises.age('divergence'));
  if (J.courant < 1) { const k = J.courant; P.amb = P.amb.map(v => v * (.25 + .75 * k)); P.lum.forEach(l => l.c = l.c.map(v => v * k)); P.em = .12 + .88 * k; }
  rendu.rendre(vue, P); posePoints();
  /* éléments posés sur la scène */
  if (etape) {
    const b = $('#bulle'), [x, y] = ecran(H.x, H.y - 62); place(b, clamp(x - b.offsetWidth / 2, 12, largeur - b.offsetWidth - 12), y - b.offsetHeight);
    if (etape === 'cafe') { const j = $('#jauge'), k = echelle(), [X, Y] = ecran(-190 - (vue.w < 400 ? -72 : 0), 96); place(j, clamp(X, 16, largeur - 40), Y); j.style.height = 74 * k + 'px'; $('#jauge i').style.height = `calc((100% - 8px)*${S.niveau})`; }
    if (S.html) { const E = Bureau.ecran, k = echelle(), [X, Y] = ecran(E.x + 3, E.y + 2), e = $('#editeur'), w = (E.w - 6) * k, h = (E.h - 4) * k; e.style.left = X + 'px'; e.style.top = Y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.fontSize = h / 13.4 + 'px'; }
  }
}

/* ---------- Démarrage ---------- */
$('#nom').textContent = CONTENU.nom; $('#titre h1').textContent = CONTENU.nom; $('#titre p').textContent = CONTENU.metier; $('#nav').innerHTML = TITRES.map((t, i) => lien(`<span class="long">${esc(t)}</span><span class="court" aria-hidden="true">${esc(i ? SECTIONS[i - 1].menu || SECTIONS[i - 1].onglet : t)}</span>`, i)).join('');
cadre(); Salles.prepare(0);
{ const p = new Pix(480, 270), P = { lum: [] }; Ile.dessine(p, 0, .01, { souris: 0, survol: -1 }, P); const m = new Pix(40, 30); m.A.imageSmoothingEnabled = true; m.A.drawImage(p.a, 0, 0, 480, 270, 0, 0, 40, 30); Bureau.apercu = m; PART.length = 0; }
requestAnimationFrame(image);
const page0 = location.hash.slice(1); LIEUX.includes(page0) ? passer(page0) : memoire.lit('intro3') ? passer() : titre();
