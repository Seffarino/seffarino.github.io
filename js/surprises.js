'use strict';
/* Tout ce qui réagit quand on le survole ou quand on clique dessus.
   s : numéro de la salle, ou 'ile', ou 'tout'. mur : accroché au mur du fond (parallaxe).
   fond : grande zone placée sous les autres boutons. */
const Surprises = {
  t: {}, bonus: 0, zoo: 0, trouvees: new Set((memoire.lit('surprises') || '').split(',').filter(Boolean)),
  age(id) { return this.t[id] === undefined ? 1e9 : J.t - this.t[id]; },
  vif() { return this.age('miaou') < .9 ? 1 : 0; },
  saut(id) { const a = this.age(id) / .45; return a < 1 ? Math.round(Math.sin(a * Math.PI) * 11) : 0; },

  liste: [
    { id: 'fenetre', s: 0, mur: 1, x: -16, y: 88, w: 150, h: 90, nom: 'Changer l’heure à la fenêtre', indice: 'au bureau, l’heure se change à la fenêtre', dit: () => S.nuit ? 'Et la nuit tomba.' : 'Déjà le matin ?', f() { S.nuit = S.nuit ? 0 : 1; Joie.flash(.5, S.nuit ? '#0b1c31' : '#ffe9b8'); son.ambiance(S.nuit ? 'nuit' : 'presentation'); son.gamme([0, 4, 7, 11], S.nuit ? -1 : 1); } },
    { id: 'mage', s: 0, mur: 1, x: 44, y: 130, w: 24, h: 28, nom: 'Parler au petit mage', indice: 'un chapeau pointu attend au bureau', dit: 'Le café noir, c’est un peu de la magie noire.', f(m) { son.transe(); this.cercle(m, 26, ['#ffb04d', '#ffe08a', '#ff7a3c']); Joie.secoue(2); } },
    { id: 'daruma', s: 0, mur: 1, x: -154, y: 84, w: 18, h: 18, nom: 'Peindre l’œil du daruma', indice: 'au bureau, quelqu’un n’a qu’un œil', dit: 'Au Japon, on peint le second œil quand le vœu se réalise.', f(m) { son.gamme([0, 7, 12]); this.cercle(m, 14, ['#ffd27a', '#ff7a5c']); } },
    { id: 'cafe', s: 0, x: -157, y: 150, w: 40, h: 38, nom: 'Relancer la machine à café', indice: 'la machine à café en redemande', dit: 'Encore un ? Toujours.', f() { son.vapeur(); for (let i = 0; i < 26; i++) souffle({ ou: 'bureau', x: -157 + (Math.random() - .5) * 16, y: 150, vx: (Math.random() - .5) * 30, vy: -20 - Math.random() * 26, v: 1.8, s: 3, gr: 9, c: '#fff4e2', o: .6, fum: 1, em: .3 }); } },
    { id: 'ecran', s: 0, x: 118, y: 130, w: 62, h: 54, nom: 'Toucher l’écran', indice: 'il ne fallait pas toucher l’écran du bureau', dit: 'Écran bleu ! Non, je plaisante.', f() { son.rate(); Joie.secoue(3); } },
    { id: 'plante', s: 0, x: -92, y: 190, w: 28, h: 38, nom: 'Secouer la plante', indice: 'une plante du bureau perd ses feuilles', dit: 'Elle survit au code et au café.', f() { son.feuilles(); for (let i = 0; i < 18; i++) souffle({ ou: 'bureau', x: -92 + (Math.random() - .5) * 30, y: 184 + Math.random() * 14, vx: (Math.random() - .5) * 46, vy: -26 - Math.random() * 26, g: 60, fond: 212, v: 2.4, s: 2, c: ['#2f7a5c', '#7dbd78', '#1c4c44'][i % 3] }); } },

    { id: 'baleine', s: 1, mur: 1, fond: 1, x: 0, y: 88, w: 428, h: 108, nom: 'Frapper à la vitre', indice: 'frappe à la grande vitre du labo', dit: 'Mrglglglglgl !', f(m, e) { const v = e && e.clientX ? (e.clientX / largeur - .5) * vue.w + J.cam - PAS : -96; this.murloc = [-168, -96, -32, 32, 96, 168].reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a); clearTimeout(this.cri2); setTimeout(() => son.murloc(), 420); this.cri2 = setTimeout(() => { if (J.page === 'projets') { son.abime(); Joie.secoue(3); parle('baleine', 'Ph’nglui… oh non. Pas lui.', 2600); } }, 3300); } },
    { id: 'microscope', s: 1, x: -194, y: 154, w: 30, h: 34, nom: 'Regarder au microscope', indice: 'au labo, un instrument grossit les problèmes', dit: 'Un bug. Vivant.', f() { son.gamme([12, 7, 12, 14]); } },
    { id: 'divergence', s: 1, mur: 1, x: Divergence.x, y: Divergence.y - 5, w: 62, h: 26, nom: 'Changer de ligne d’univers', indice: 'au labo, des tubes lumineux mesurent les lignes d’univers', dit() { return this.lignes++ % 2 && this.trouvees.has('steiner') ? 'Reading Steiner. Non, pas celui de l’usine.' : 'Ligne d’univers 1,048596. El Psy Kongroo.'; }, f(m) { son.divergence(); Joie.secoue(3); setTimeout(() => { if (J.page === 'projets') { Joie.flash(.4, '#ffe2c0'); this.cercle(m, 24, ['#ffa04a', '#ffe08a', '#fff6d8']); } }, 2050); } },

    { id: 'navire', s: 2, mur: 1, x: -20, y: 74, w: 420, h: 44, nom: 'Appeler le navire', indice: 'quelque chose vole derrière les vitraux', dit: 'Embarquement immédiat !', f() { son.corne(); } },
    { id: 'epee', s: 2, mur: 1, x: Lame.x, y: Lame.y, w: 24, h: 66, nom: 'Toucher la lame ondulée', indice: 'à l’atelier, une lame ondulée a soif d’âmes', dit: 'Vae victis !', f(m) { son.spectre(); Joie.secoue(3); Joie.flash(.22, '#7fd8ff'); this.cercle(m, 30, ['#e4fbff', '#66d4ff', '#2a7de0']); } },
    { id: 'zootrope', s: 2, x: -236, y: 158, w: 34, h: 30, nom: 'Lancer le zootrope', indice: 'à l’atelier, un tambour fait vivre les dessins', dit: 'Douze images par seconde, et ça vit.', f() { son.roue(); } },

    { id: 'rouge', s: 3, x: 56, y: 156, w: 30, h: 40, nom: 'Bouton rouge, ne pas toucher', indice: 'à l’usine, un bouton qu’il ne faut pas toucher', dit: 'C’était écrit non !', f() { son.alarme(); Joie.secoue(4); } },
    { id: 'colis', s: 3, x: -20, y: 197, w: 420, h: 16, nom: 'Regarder le tapis roulant', indice: 'surveille le tapis roulant de l’usine', dit: 'Un colis non identifié. Il ronronne.', f() { son.mrr(); } },
    { id: 'steiner', s: 3, x: 172, y: 189, w: 36, h: 66, nom: 'Saluer le chevalier', indice: 'à l’usine, un chevalier en armure monte la garde', dit: 'Halte-là ! Steiner, chevalier d’Alexandrie, monte la garde !', f() { son.casseroles(); Joie.secoue(3); for (let i = 0; i < 14; i++) souffle({ ou: 'usine', x: 172 + (Math.random() - .5) * 14, y: 160, vx: (Math.random() - .5) * 44, vy: -14 - Math.random() * 22, v: 1.3, s: 2, gr: 6, c: '#fff4e2', o: .5, fum: 1, em: .3 }); } },

    { id: 'etoiles', s: 4, mur: 1, x: 44, y: 70, w: 110, h: 84, nom: 'Faire un vœu', indice: 'touche le ciel de l’observatoire', dit: 'Fais un vœu.', f() { son.etoiles(); } },
    { id: 'cerisier', s: 4, x: -76, y: 54, w: 110, h: 60, nom: 'Secouer le cerisier', indice: 'secoue le cerisier de l’observatoire', dit: 'Le printemps, sur commande.', f() { son.feuilles(); for (let i = 0; i < 70; i++) souffle({ ou: 'obs', x: -120 + Math.random() * 130, y: 26 + Math.random() * 50, vx: 4 + Math.random() * 26, vy: 6 + Math.random() * 26, v: 6 + Math.random() * 4, fond: 211, s: 2, c: i & 1 ? '#ee93ae' : '#ffd9e4', o: .95, em: .2 }); } },
    { id: 'astrolabe', s: 4, mur: 1, x: Astrolabe.x, y: Astrolabe.y, w: 24, h: 34, nom: 'Faire tourner l’astrolabe', indice: 'à l’observatoire, un disque de laiton vient d’al-Andalus', dit: 'Tolède, XIe siècle : al-Zarqali lit le ciel, le Cid chevauche.', f() { son.astrolabe(); } },
    { id: 'jugurtha', s: 4, mur: 1, x: Jugurtha.x, y: Jugurtha.y, w: 24, h: 36, nom: 'Ouvrir le livre de Jugurtha', indice: 'à l’observatoire, un livre rouge raconte la révolte d’un roi numide', dit: '« Ville à vendre ! » Jugurtha, roi des Numides, tient tête à Rome pendant sept ans.', f() { son.galop(); setTimeout(() => { if (J.page === 'diplomes') Joie.secoue(3); }, 1500); }, bulle() { const p = this.pos(this.liste.find(o => o.id === 'jugurtha')); return { x: p.x + 58, y: 54 }; } },
    { id: 'globe', s: 4, x: -110, y: 180, w: 28, h: 28, nom: 'Faire tourner le globe', indice: 'à l’observatoire, attrape le globe et fais tourner le monde', dit: 'Prochain arrêt : Tsukuba.', f() { son.roue(); } },

    { id: 'eau', s: 'ile', fond: 1, pos: () => ({ x: 0, y: Ile.Li + 27 }), w: 640, h: 62, nom: 'Toucher l’eau', indice: 'touche l’eau autour de l’île', dit: 'Mrglglgl !', f(m, e) { const x = e && e.clientX ? (e.clientX / largeur - .5) * vue.w : m.x; this.poisson = { x: clamp(x, 24 - vue.w / 2, vue.w / 2 - 50), y: Ile.Li + 12 }; son.plouf(); setTimeout(() => son.murloc(), 130); this.eclabousse(this.poisson.x, Ile.Li + 12); setTimeout(() => { if (J.lieu === 'ile') this.eclabousse(this.poisson.x + 26, Ile.Li + 12); }, 1440); }, bulle() { return { x: this.poisson.x + 13, y: Ile.Li - 88 }; } },
    { id: 'aeronef', s: 'ile', pos: () => Ile.navire || { x: 0, y: 0 }, w: 84, h: 52, nom: 'Saluer le navire volant', indice: 'salue le navire qui survole l’île', dit: 'Le navire salue en retour.', f(m) { son.corne(); for (let i = 0; i < 34; i++) souffle({ ou: 'ile', x: m.x + (Math.random() - .5) * 60, y: m.y + 16, vx: (Math.random() - .5) * 40, vy: Math.random() * 20, g: 26, v: 3.4, s: 2, c: Joie.C[i % 6], em: .8 }); } },
    { id: 'soleil', s: 'ile', dessus: 1, pos: () => ({ x: Ile.sol.x + 10, y: Ile.sol.y - 17 }), w: 40, h: 26, nom: 'Taquiner le soleil', indice: 'le soleil de l’île a un accessoire', dit: 'Trop de lumière, même pour lui.', f() { son.gamme([0, 4, 7, 9, 12]); } },
    { id: 'moi', s: 'tout', dessus: 1, pos: () => J.lieu === 'ile' ? { x: Ile.px, y: Ile.haut(Ile.px) - 24 } : { x: H.x, y: H.y - 26 }, w: 24, h: 50, nom: 'Dire bonjour', indice: 'dis-moi bonjour', dit: () => ({ accueil: 'Salut ! Choisis un bâtiment, je te suis.', presentation: 'Bienvenue au bureau. Touche à tout.', projets: 'Chaque cuve contient un projet. Vivant.', creations: 'Attrape une maquette et fais-la tourner.', experiences: 'Ici, on fabrique du logiciel à la chaîne.', diplomes: 'Tsukuba, c’est au nord-est de Tokyo.' })[J.page], f() { son.gamme([0, 4, 7]); } },
    { id: 'malo', s: 'tout', dessus: 1, pos: () => J.lieu === 'ile' ? Ile.malo || { x: 0, y: 0 } : { x: CHAT.x, y: 218 }, w: 40, h: 32, nom: 'Caresser Malo', indice: 'caresse Malo', dit() { return this.serie >= 5 ? 'Malo t’adore. C’est officiel.' : ['Mrrrrr.', 'Malo approuve ce site.', 'Malo a marché sur le clavier : azzzzzert.', 'Malo voudrait des croquettes.'][this.caresses % 4]; },
      f(m) {
        const maintenant = performance.now(); this.serie = maintenant - this.derniere < 1500 ? this.serie + 1 : 1; this.derniere = maintenant; this.caresses++; this.t.miaou = J.t; CHAT.repos = 0; son.miaou(this.serie);
        for (let i = 0; i < 5 + this.serie * 2; i++) souffle({ ou: J.lieu === 'ile' ? 'ile2' : 'moi', x: m.x + (Math.random() - .5) * 26, y: m.y - 14 - Math.random() * 6, vx: (Math.random() - .5) * 22, vy: -16 - Math.random() * 16, v: 1.6, coeur: 1, s: 3, c: ['#ff7a8a', '#ffb0a0', '#ff5c7c'][i % 3], em: .9 });
        if (this.serie === 5) { const [X, Y] = ecran(m.x, m.y); Joie.eclats(X, Y, 60, 1.2, -1.571, 1, ['#ff7a8a', '#ff5c7c', '#ffb0a0', '#fff3dc']); son.gagne(); }
      } },
    { id: 'mot', s: 'mot', indice: 'écris le prénom du chat au clavier', f() { son.miaou(1); setTimeout(() => son.miaou(1), 350); setTimeout(() => son.miaou(1), 800); } }
  ],
  serie: 0, lignes: 0, derniere: -1e9, caresses: 0, poisson: null, murloc: 32, bulles: [],

  cercle(m, n, c) { for (let i = 0; i < n; i++) { const a = i / n * 6.283; souffle({ ou: 'moi', x: m.x + Math.cos(a) * 6, y: m.y + Math.sin(a) * 6, vx: Math.cos(a) * 36, vy: Math.sin(a) * 36 - 10, g: 30, v: 1.2, s: 2, c: c[i % c.length], em: 1 }); } },
  eclabousse(x, y) { for (let i = 0; i < 16; i++) souffle({ ou: 'ile2', x, y, vx: (Math.random() - .5) * 46, vy: -30 - Math.random() * 40, g: 130, v: .9, s: 1, c: i & 1 ? '#e8f6f2' : '#a9dcf0', em: .4 }); },

  /* position dans la scène */
  pos(o) { if (o.pos) return o.pos(); const b = o.s * PAS; return { x: b + o.x + (o.mur ? (b - J.cam) * (SALLES[o.s].par - 1) : 0), y: o.y }; },
  ici(o) { return o.s === 'tout' || (J.lieu === 'ile' ? o.s === 'ile' : o.s === S.salle); },
  active(id, e) {
    const o = this.liste.find(o => o.id === id), m = o.s === 'mot' ? { x: 0, y: 0 } : this.pos(o); this.t[id] = J.t; o.f.call(this, m, e);
    const d = typeof o.dit === 'function' ? o.dit.call(this) : o.dit; if (d) parle(id, d);
    if (!this.trouvees.has(id)) this.trouve(o, m);
  },
  /* compteur : au bout, Malo gagne le chapeau du mage et le navire de la fin se pose */
  total() { return this.liste.filter(o => o.s !== 'mot' || !tactile || this.trouvees.has('mot')).length; },
  trouve(o, m) {
    this.trouvees.add(o.id); memoire.met('surprises', [...this.trouvees].join()); { const n = this.total() - this.trouvees.size; n > 0 ? this.message(`Encore ${n} avant la fin`, 3200) : this.compte(); } document.querySelectorAll('.compte').forEach(e => Joie.bond(e, 1.3));
    const [X, Y] = o.s === 'mot' ? [innerWidth / 2, innerHeight / 2] : ecran(m.x, m.y); Joie.onde(X, Y, .8, '#ffd27a'); Joie.eclats(X, Y, 18, .8); Joie.plus(`${this.trouvees.size}/${this.total()}`, X, Y - 40, '#ffd27a');
    if (this.fini()) setTimeout(() => { Joie.mot('Tout trouvé !', { ms: 2200 }); for (const x of [.15, .5, .85]) Joie.eclats(innerWidth * x, innerHeight * .8, 90, 2, -1.571, .22); Joie.flash(.35); son.gagne(); setTimeout(() => { if (!etape) parle(J.lieu === 'ile' ? 'moi' : 'malo', 'Malo a gagné le chapeau du mage, et le navire nous attend !', 6000); }, 3600); }, 700);
  },
  fini() { return this.trouvees.size >= this.total(); },
  compte() {
    const n = this.trouvees.size, T = this.total(), ok = this.fini(); clearTimeout(this.mi);
    document.querySelectorAll('.compte').forEach(e => { const ile = e.closest('#titre'); e.classList.toggle('pret', ok); e.style.setProperty('--p', n / T * 100 + '%'); e.textContent = ok ? ile ? 'Embarquer pour la fin' : 'Voir la fin' : ile ? `Trouve les ${T} surprises pour voir la fin : ${n}/${T}` : `Surprises ${n}/${T}`; });
  },
  /* le compteur parle un instant, puis reprend son texte */
  message(txt, ms) { this.compte(); document.querySelectorAll('.compte').forEach(e => e.textContent = txt); this.mi = setTimeout(() => this.compte(), ms); },
  indice() { const r = this.liste.filter(o => !this.trouvees.has(o.id) && (o.s !== 'mot' || !tactile)), o = r[Math.floor(Math.random() * r.length)]; return o ? `Indice : ${o.indice}` : 'Tu as tout trouvé, bravo !'; },

  /* un petit éclat de temps en temps, là où il reste quelque chose à trouver */
  brille(g, t) {
    this.liste.forEach((o, i) => { if (this.trouvees.has(o.id) || o.s === 'mot' || !this.ici(o)) return; const a = (t + i * 1.9) % 6.5; if (a > .5) return; const p = this.pos(o), k = Math.sin(a / .5 * Math.PI), n = Math.round(k * 3); g.o = k; g.r(p.x - n, p.y - 6, n * 2 + 1, 1, '#fff6d8', 1); g.r(p.x, p.y - 6 - n, 1, n * 2 + 1, '#fff6d8', 1); g.o = 1; });
  },

  /* ce qui s'ajoute dans chaque salle, juste après son animation */
  salle(g, i, t, dt, s) {
    if (i === 0) {
      const x = -154 + s.dx, a = this.age('daruma'), k = a < 1.4 ? Math.round(Math.sin(a * 16) * (1.4 - a) * 2) : 0;
      if (k) { g.disc(x - 1 + k, 85, 7, '#8f2a28'); g.disc(x + k, 84, 6, '#d9463c'); g.oval(x + k, 84, 4, 3, '#ffe9cf'); }
      if (this.trouvees.has('daruma')) { g.r(x - 3 + k, 83, 2, 2, '#22202a'); g.r(x + 1 + k, 83, 2, 2, '#22202a'); g.r(x - 3 + k, 81, 2, 1, '#22202a'); g.r(x + 1 + k, 81, 2, 1, '#22202a'); }
      const b = this.age('ecran'), E = Bureau.ecran; if (b < 2.6) { g.r(E.x, E.y, E.w, E.h, '#1f5bd8', .8); g.txt(E.x + 8, E.y + 10, ':(', '#ffffff', 1); g.txt(E.x + 8, E.y + 24, b < 1.5 ? 'OUPS' : 'JE RIGOLE', '#ffffff', 1); g.r(E.x + 8, E.y + 40, 60 * clamp(b / 2.4), 3, '#ffffff', 1); }
    }
    if (i === 1) {
      Divergence.dessine(g, Math.round(Divergence.x + s.dx), Divergence.y, t, this.age('divergence'), this.trouvees.has('divergence'));
      const a = this.age('microscope'); if (a < 5) {
        const r = Math.round(27 * ease(clamp(a * 4)) * clamp((5 - a) * 5)), x = -176, y = 84; if (r > 3) {
          g.ligne(-190, 146, x - r * .5, y + r * .7, '#d6f5ee', 1, .6); g.disc(x, y, r + 2, '#2b3040'); g.disc(x, y, r, '#c9f2e2', .55); g.disc(x - 3, y - 4, Math.max(0, r - 7), '#e4fff2', .6);
          if (r > 20) { const X = x + Math.sin(t * 1.7) * 7, Y = y + Math.cos(t * 1.1) * 5, k = Math.sin(t * 16) > 0 ? 1 : 0; for (const q of [-5, 0, 5]) { g.r(X + q, Y - 7 + (k ^ (q === 0)), 1, 4, '#22202a'); g.r(X + q, Y + 4 - (k ^ (q === 0)), 1, 4, '#22202a'); } g.oval(X, Y, 8, 4, '#a8323c'); g.oval(X, Y - 1, 7, 2, '#e0604a'); g.r(X - 8, Y, 16, 1, '#5c1a24'); g.disc(X + 9, Y, 3, '#22202a'); g.r(X + 10, Y - 1, 1, 1, '#ffffff', 1); g.ligne(X + 11, Y - 3, X + 14, Y - 6 + k, '#22202a'); for (const [u, v] of [[-4, -2], [1, -2], [-2, 2], [4, 2]]) g.r(X + u, Y + v, 2, 1, '#22202a'); }
        }
      }
    }
    if (i === 2) { const o = g.ox; g.ox += Math.round(s.dx); Lame.dessine(g, t, this.age('epee')); g.ox = o; }
    if (i === 2 && this.age('zootrope') < 5) { const a = this.age('zootrope'); for (let k = 0; k < 6; k++) { const q = (a * 1.4 + k / 6) % 1, T = t * 12 + k * 1.05, x = -236 + (k - 2.5) * 7, y = 140 - q * 34; g.o = Math.sin(q * Math.PI); g.disc(x, y - 7, 2, '#ffe9b0', 1); g.r(x, y - 5, 1, 6, '#ffe9b0', 1); g.ligne(x, y - 3, x - 3, y - 3 + Math.sin(T) * 3, '#ffe9b0', 1, 1); g.ligne(x, y - 3, x + 3, y - 3 - Math.sin(T) * 3, '#ffe9b0', 1, 1); g.ligne(x, y + 1, x - 2 - Math.sin(T) * 2, y + 6, '#ffe9b0', 1, 1); g.ligne(x, y + 1, x + 2 + Math.sin(T) * 2, y + 6, '#ffe9b0', 1, 1); } g.o = 1; }
    if (i === 3) {
      /* le bouton */
      const a = this.age('rouge'), h = a < .35 ? 2 : 0; g.r(54, 172, 5, 16, '#4c5468'); g.boite(42, 146, 29, 26, ['#8a5a1a', '#eab03c', '#ffe08a']); for (let k = 0; k < 4; k++) g.r(43 + k * 8, 147, 4, 3, '#2a222c'); g.txt(47, 164, 'NON !', '#2a222c'); g.r(48, 159, 17, 3, '#4a2f33'); g.dome(56, 159 + h, 7, '#8f1f24'); g.dome(56, 158 + h, 6, '#e03a34', a < 4 ? 1 : .35); g.r(52, 153 + h, 4, 1, '#ffb0a0', .6);
      /* le chevalier en armure : il saute sur place quand on l'approche */
      const z = this.age('steiner'); Equipe.dessine(g, 'steiner', { x: 172 + (z < 2.8 ? Math.sin(z * 5) * 5 : 0), y: 222, t, rage: z < 2.8 ? clamp((2.8 - z) * 4) : 0, dir: -1, ombre: 1 });
      /* le colis */
      const c = this.age('colis'); if (c < 13) { const x = -240 + c * 40; Malo.dessine(g, { x, y: 186, t, pose: 'assis', vif: Math.sin(t * 2) > .6 }); g.r(x - 15, 175, 30, 13, '#b98452'); g.r(x - 15, 175, 30, 1, '#e8b884'); g.r(x - 15, 187, 30, 1, '#6b4630'); g.r(x - 2, 175, 5, 13, '#e2c08c'); g.r(x - 20, 173, 7, 2, '#d09c66'); g.r(x + 14, 173, 7, 2, '#d09c66'); g.txt(x + 4, 180, 'OS', '#6b4630'); }
    }
    if (i === 4) {
      Astrolabe.dessine(g, Math.round(Astrolabe.x + s.dx), Astrolabe.y, t, this.age('astrolabe'));
      Jugurtha.dessine(g, Math.round(Jugurtha.x + s.dx), Jugurtha.y, t, this.age('jugurtha'), this.trouvees.has('jugurtha'));
      const a = this.age('etoiles'); if (a < 3) for (let k = 0; k < 16; k++) { const q = (a - k * .13) * 1.5; if (q < 0 || q > 1) continue; const x = -50 + (k * 47 % 120) + q * 50 + s.dx, y = 26 + (k * 31 % 40) + q * 34; for (let n = 0; n < 12; n++) { g.o = (1 - n / 12) * Math.sin(q * Math.PI); g.r(x - n * 2, y - n * 1.36, 2, 1, n < 2 ? '#ffffff' : '#bfe0ff', 1); } } g.o = 1;
      const b = this.age('globe'); if (b < 3.4) { const x = -110, v = b * (9 - b * 2.2) * 9; g.disc(x, 180, 11, '#24506e'); g.disc(x + 1, 179, 9, '#3c86a0'); for (const [o, y, w, h] of [[0, 172, 9, 5], [14, 178, 10, 8], [27, 173, 7, 4], [36, 181, 8, 5]]) { const X = ((o + v) % 44) - 22; for (let k = 0; k < w; k++) { const u = X + k; if (Math.abs(u) < 9) g.r(x + u, y, 1, h, '#86b06a'); } } g.anneau(x, 180, 13, 12, LAITON[1]); }
    }
  },
  /* derrière les vitres */
  derriere(g, i, t) {
    if (i === 1) {
      const a = this.age('baleine'); if (a < 9.5) {
        const off = (PAS - J.cam) * (Labo.par - .5), v = a - 2.6; if (v > 0) cthulhu(g, off * .6, 74, t, ease(clamp(v / 1.5)) * ease(clamp((6.7 - v) / 1.4)), clamp((v - .5) * 2.2) * clamp((5.2 - v) * 2) * (v % 2.7 > 2.58 ? .1 : 1));
        /* il se colle à la vitre, hurle, se retourne, puis file */
        const X = this.murloc + (PAS - J.cam) * .5, q = ease(clamp(a / .5)), fuite = Math.max(0, a - 3.7), y = 65 + (1 - q) * 46 + Math.sin(a * 5) * 1.5 - fuite * fuite * 14, x = X + (1 - q) * -30 + fuite * fuite * 190, crie = a > .42 && a < 2.5;
        if (a < 5.2) { Murloc.dessine(g, { x: x + (a > 3.1 && a < 3.7 ? Math.round(Math.sin(t * 60)) : 0), y, t, bouche: crie ? .65 + .35 * Math.sin(t * 24) : a > 3.1 ? .5 : 0, bras: crie || fuite ? 1.5 : .3, dir: a > 3.1 ? -1 : 1 }); if (Math.random() < (fuite ? .7 : crie ? .16 : .05)) this.bulles.push({ x: x + (fuite ? (Math.random() - .5) * 16 : (Math.random() < .5 ? -1 : 1) * (13 + Math.random() * 11)), y: y - (fuite ? 4 : 12), r: 1 + Math.floor(Math.random() * 3), t: 0 }); }
        for (let k = this.bulles.length - 1; k >= 0; k--) { const b = this.bulles[k]; b.t += .016; b.y -= .55 + b.r * .12; if (b.y < 34 || b.t > 2.5) { this.bulles.splice(k, 1); continue; } const u = Math.sin(b.t * 6 + b.x) * 1.5; g.anneau(b.x + u, b.y, b.r + 1, b.r, '#d6fff0', .6); g.r(b.x + u - 1, b.y - 1, 1, 1, '#ffffff', 1); }
      }
    }
    if (i === 2) { const a = this.age('navire'); if (a < 7) Navire.dessine(g, -330 + a * 100, 66 + Math.sin(a * 2) * 5, t); }
  },
  lumiere(L, i, t) { if (i === 1) { const d = this.age('divergence'); L(Divergence.x, 118, 60, [.9, .4, .14], d < 2.4 ? .8 + .4 * Math.sin(t * 40) : .4); } if (i === 3) L(166, 186, 62, [.62, .56, .5], 1); if (i === 4) { const l = this.age('jugurtha'); if (l < 8) { const k = clamp(l * 2) * clamp((8 - l) * 2); L(Jugurtha.x + 58, 96, 120, [.34, .25, .15], k); if (l > 1.6) L(20, 196, 190, [1.1, .8, .5], k); } else L(Jugurtha.x, 131, 34, [1, .6, .4], .8); } const e = this.age('epee'), z = this.age('astrolabe'); if (i === 2 && e < 6) L(Lame.x, 176, 105, [.14, .5, .95], clamp(e * 4) * clamp((6 - e) * .8) * (.9 + .15 * Math.sin(t * 13))); if (i === 4 && z < 7) L(Astrolabe.x, 150, 120, [1.3, .85, .4], clamp(z * 2) * clamp(7 - z)); if (i === 1 && this.age('baleine') > 3.2 && this.age('baleine') < 8) L(0, 74, 170, [1.1, .5, .16], .5); if (i === 3 && this.age('rouge') < 4) L(56, 110, 260, [1.5, .16, .12], .5 + .5 * Math.sin(t * 9)); if (i === 4 && this.age('etoiles') < 2.6) L(10, 60, 220, [.5, .65, .9], .8); if (i === 0 && this.age('mage') < .8) L(44, 124, 120, [1.5, .8, .3], 1.4 * (1 - this.age('mage') / .8)); },

  /* sur l'île */
  ile(g, t) {
    if (this.age('soleil') < 5) { const { x, y } = Ile.sol, a = this.age('soleil'), Y = y - 16 - Math.round((1 - ease(clamp(a * 3))) * 30); g.o = clamp((5 - a) * 3); g.r(x - 20, Y, 40, 2, '#1a1a28'); g.r(x - 18, Y + 1, 15, 8, '#1a1a28'); g.r(x + 3, Y + 1, 15, 8, '#1a1a28'); g.r(x - 16, Y + 2, 5, 2, '#7ab0ff', .8); g.r(x + 5, Y + 2, 5, 2, '#7ab0ff', .8); g.o = 1; }
  },
  poissonSaute(g, t) { const a = this.age('eau') / 1.5, p = this.poisson; if (!p || a > 1) return; for (const c of [g.A, g.E]) { c.save(); c.beginPath(); c.rect(0, 0, g.w, Math.round(p.y + 2)); c.clip(); } Murloc.dessine(g, { x: p.x + a * 26, y: p.y + 24 - Math.sin(a * Math.PI) * 96, t, bouche: a > .15 && a < .85 ? .7 + .3 * Math.sin(t * 26) : 0, bras: 1.3 }); g.A.restore(); g.E.restore(); },
  /* le mot magique : une cavalcade de Malos ; X0 : milieu de la vue */
  cavalcade(g, t, X0, sol) { const a = this.age('mot'); if (a > 7) return; for (let i = 0; i < 16; i++) { const v = 90 + i * 37 % 70, x = X0 - vue.w / 2 - 40 - (i * 53 % 190) + a * v; if (x > X0 + vue.w / 2 + 40) continue; Malo.dessine(g, { x, y: sol(x) + (i * 7 % 18) - 8, t: t + i, pose: 'marche', phase: a * v * .22 + i, ombre: 1 }); } }
};
