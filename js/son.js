'use strict';
/* Tout le son est synthétisé ici : bruitages, pluie et une petite musique qui change selon le lieu.
   Activé par défaut. Les navigateurs exigent un premier geste avant de laisser jouer du son. */
const memoire = { lit(k) { try { return localStorage.getItem(k); } catch { return null; } }, met(k, v) { try { localStorage.setItem(k, v); } catch { } } };

const son = {
  on: memoire.lit('son') !== '0', c: null, lieu: 'nuit',
  /* premier geste du visiteur */
  reveille() { if (!this.on) return; if (!this.c) this.monte(); if (this.c.state === 'suspended' && !document.hidden) this.c.resume(); },
  bascule() { this.on = !this.on; memoire.met('son', this.on ? '1' : '0'); if (this.on) { this.reveille(); this.ok(); } else if (this.c) this.c.suspend(); },
  monte() {
    const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), g = v => { const n = c.createGain(); n.gain.value = v; return n; };
    const limite = c.createDynamicsCompressor(); this.sortie = g(.9); this.sortie.connect(limite).connect(c.destination);
    this.fx = g(1); this.fx.connect(this.sortie);
    /* musique : filtre par lieu, puis écho */
    this.mus = g(0); this.filtre = c.createBiquadFilter(); this.filtre.type = 'lowpass'; this.filtre.frequency.value = 1400; this.mus.connect(this.filtre).connect(this.sortie);
    const e = c.createDelay(1.5), r = g(.34), h = g(.4); e.delayTime.value = .5625; this.filtre.connect(h).connect(e); e.connect(r).connect(e); e.connect(this.sortie);
    this.mus.gain.linearRampToValueAtTime(.8, c.currentTime + 3);
    /* fond : pluie la nuit, mer sur l'île */
    const b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), x = b.getChannelData(0); let l = 0; for (let i = 0; i < x.length; i++) { l = l * .86 + (Math.random() * 2 - 1) * .14; x[i] = l * 2.4; }
    const s = c.createBufferSource(); s.buffer = b; s.loop = true; this.fondF = c.createBiquadFilter(); this.fondF.type = 'bandpass'; this.fondF.frequency.value = 1500; this.fondF.Q.value = .4; this.fond = g(0); s.connect(this.fondF).connect(this.fond).connect(this.sortie); s.start();
    this.pas8 = 0; this.suite = c.currentTime + .1; setInterval(() => this.joue(), 120); this.ambiance(this.lieu);
  },
  /* réglages par lieu : [filtre, densité des notes, octave, volume du fond, timbre du fond] */
  LIEUX: { nuit: [900, .3, 0, .2, 2100], ile: [2600, .5, 12, .16, 420], presentation: [2000, .5, 0, .02, 700], projets: [620, .45, 0, .1, 260], creations: [3400, .6, 12, .03, 900], experiences: [1300, .55, 0, .09, 180], diplomes: [2200, .34, 12, .03, 600], transe: [4200, .9, 12, .1, 2100], fin: [3600, .62, 12, .07, 520] },
  THEME: [{ 0: 74, 4: 78, 6: 79, 8: 81, 14: 78 }, { 0: 76, 6: 73, 8: 74, 12: 76 }, { 0: 78, 4: 76, 8: 73, 12: 69 }, { 0: 71, 6: 74, 10: 78 }, { 0: 79, 4: 78, 6: 79, 8: 83, 14: 81 }, { 0: 81, 6: 78, 8: 76, 12: 73 }, { 0: 74, 4: 73, 8: 69, 12: 73 }, { 0: 74 }],
  ambiance(l) { this.lieu = l; if (!this.c) return; const [f, , , v, q] = this.LIEUX[l], t = this.c.currentTime; this.filtre.frequency.setTargetAtTime(f, t, .5); this.fond.gain.setTargetAtTime(v, t, .7); this.fondF.frequency.setTargetAtTime(q, t, .7); },
  note(m, t, d, v, type, att = .005) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(this.mus); o.start(t); o.stop(t + d + .05); },
  joue() {
    if (!this.on || this.c.state !== 'running') return;
    const ACC = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 66], [43, 50, 54, 59, 62], [45, 52, 57, 59, 64]], FINAL = [[43, 50, 55, 59, 66], [45, 52, 57, 61, 64], [42, 49, 54, 57, 61], [47, 54, 59, 62, 66]], MOTIF = [2, 4, 3, 5, 4, 3, 6, 4], C = 60 / 80 / 2;
    if (this.suite < this.c.currentTime) this.suite = this.c.currentTime + .05;
    while (this.suite < this.c.currentTime + .5) {
      const n = this.pas8++, t = this.suite, fin = this.lieu === 'fin', acc = (fin ? FINAL : ACC)[Math.floor(n / 16) % 4], [, dens, oct] = this.LIEUX[this.lieu], k = n % 16;
      if (k === 0) { this.note(acc[0] - 12, t, 5.4, .1, 'sine', .04); for (const m of acc.slice(1)) this.note(m, t, 6.4, .02, 'triangle', 1.2); }
      if (k === 10) this.note(acc[0] - 12, t, 1.6, .06, 'sine', .02);
      if (k % 2 === 0 && Math.random() < dens + .25 || Math.random() < dens * .5) { const i = MOTIF[(n + Math.floor(n / 16)) % 8], m = acc[i % 5] + 12 * Math.floor(i / 5) + oct; this.note(m, t + Math.random() * .012, 1.3, .055, 'triangle'); this.note(m + 12, t, .5, .012, 'sine'); }
      /* la fin a son propre thème, chanté par-dessus les accords */
      if (fin) { const m = this.THEME[Math.floor(n / 16) % 8][k]; if (m) { this.note(m, t, 2.1, .075, 'triangle', .03); this.note(m + 12, t, 1.1, .02, 'sine', .02); this.note(m - 12, t + .02, 1.8, .022, 'sawtooth', .12); } }
      if (this.lieu === 'experiences' && k % 4 === 0) { this.note(31, t, .22, .12, 'sine'); }
      this.suite += C;
    }
  },
  bip(f, d = .08, type = 'square', v = .04, f2 = f) { if (!this.on || !this.c) return; const c = this.c, o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(this.fx); o.start(t); o.stop(t + d); },
  bruit(d, v = .05, fq = 1800) { if (!this.on || !this.c) return; const c = this.c, b = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = fq; g.gain.value = v; s.connect(f).connect(g).connect(this.fx); s.start(); },
  /* tout est dans la gamme de la musique (ré majeur pentatonique) */
  hz: d => 293.66 * Math.pow(2, d / 12),
  note1(i) { const G = [0, 2, 4, 7, 9]; this.bip(this.hz(12 + G[i % 5] + 12 * Math.floor(i / 5)), .16, 'triangle', .06); },
  gamme(n, sens = 1) { (sens < 0 ? [...n].reverse() : n).forEach((d, i) => setTimeout(() => this.bip(this.hz(d + 12), .28, 'triangle', .06), i * 75)); },
  /* plus la série est longue, plus les touches montent */
  frappe(k) { this.touche(); const G = [0, 2, 4, 7, 9], i = k < 15 ? k : 10 + k % 5; this.bip(this.hz(G[i % 5] + 12 * Math.floor(i / 5)), .11, 'triangle', .035); },
  palier(q) { [0, 4, 7, 12].forEach((d, i) => setTimeout(() => this.bip(this.hz(d + q * 2 + 7), .2, 'square', .025), i * 60)); },
  gagne() { [0, 4, 7, 12, 16, 19].forEach((d, i) => setTimeout(() => this.bip(this.hz(d + 12), .22, 'square', .028), i * 70)); setTimeout(() => [0, 7, 12, 16].forEach(d => this.bip(this.hz(d + 12), 1.1, 'triangle', .05)), 460); },
  verse(n, bon) { this.bruit(.08, .03, 900 + n * 900); this.bip(this.hz(-5 + n * 24), .08, bon ? 'triangle' : 'sine', bon ? .07 : .035); },
  corne() { for (const d of [-12, -5, -12.1]) this.bip(this.hz(d), 1.5, 'sawtooth', .022); this.bruit(1.1, .02, 260); },
  plouf() { this.bruit(.22, .16, 700); this.bip(420, .16, 'sine', .08, 90); setTimeout(() => this.bruit(.16, .1, 1300), 780); },
  vapeur() { this.bruit(.9, .1, 4200); this.bip(this.hz(19), .5, 'sine', .02, this.hz(24)); },
  feuilles() { for (let i = 0; i < 5; i++) setTimeout(() => this.bruit(.09, .06, 3000 + Math.random() * 2200), i * 60); },
  roue() { for (let i = 0; i < 16; i++) setTimeout(() => this.bip(900 - i * 22, .03, 'square', .02), i * i * 7); },
  saute() { this.bip(220, .5, 'triangle', .08, 660); this.bruit(.25, .05, 1500); },
  fusee() { this.bip(420, .7, 'sine', .022, 1500); },
  bouquet() { this.bruit(.7, .3, 210); this.bip(92, .4, 'sine', .2, 38); setTimeout(() => { for (let i = 0; i < 7; i++) setTimeout(() => this.bruit(.04, .035, 4200 + Math.random() * 2600), i * 70 + Math.random() * 40); }, 320); },
  alarme() { for (let i = 0; i < 4; i++) { setTimeout(() => this.bip(620, .3, 'square', .025, 420), i * 700); } },
  etoiles() { for (let i = 0; i < 12; i++) setTimeout(() => this.bip(this.hz(24 + [0, 2, 4, 7, 9][Math.floor(Math.random() * 5)] + 12 * (i & 1)), .5, 'sine', .035), i * 110); },
  /* « mrglglgl » : une voix rauque hachée par des bulles */
  murloc() {
    if (!this.on || !this.c) return; const c = this.c, t = c.currentTime, d = 1.25, k = .92 + Math.random() * .16, o = c.createOscillator(), am = c.createGain(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(), w = c.createOscillator(), wg = c.createGain();
    o.type = 'sawtooth'; for (const [q, f] of [[0, 210], [.14, 440], [.34, 300], [.55, 390], [.8, 250], [1.25, 130]]) q ? o.frequency.linearRampToValueAtTime(f * k, t + q) : o.frequency.setValueAtTime(f * k, t);
    l.type = 'triangle'; l.frequency.setValueAtTime(13, t); l.frequency.linearRampToValueAtTime(23, t + .5); l.frequency.linearRampToValueAtTime(15, t + d); lg.gain.value = .55; am.gain.value = .5; l.connect(lg).connect(am.gain); w.frequency.value = 31; wg.gain.value = 34; w.connect(wg).connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.32, t + .05); g.gain.setValueAtTime(.32, t + .8); g.gain.linearRampToValueAtTime(0, t + d);
    for (const [f, f2, q, v] of [[520, 820, 4, 1], [1250, 1750, 6, .7], [2500, 2300, 7, .3]]) { const b = c.createBiquadFilter(), n = c.createGain(); b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.linearRampToValueAtTime(f2, t + .3); b.frequency.linearRampToValueAtTime(f, t + d); n.gain.value = v; o.connect(b).connect(n).connect(am); }
    am.connect(g).connect(this.fx); for (const x of [o, l, w]) { x.start(t); x.stop(t + d + .05); } for (let i = 0; i < 9; i++) setTimeout(() => this.bip(280 + Math.random() * 380, .07, 'sine', .05, 700 + Math.random() * 500), i * 125);
  },
  /* Steiner : une batterie de casseroles qui court */
  casseroles(n = 15) { for (let i = 0; i < n; i++) setTimeout(() => { const k = .9 + Math.random() * .25; for (const [f, v] of [[1240, .03], [1873, .022], [2790, .016], [3970, .01]]) this.bip(f * k, .1 + Math.random() * .09, 'square', v, f * k * .985); this.bruit(.05, .16, 4600); this.bip(150, .07, 'triangle', .09, 80); }, i * 185); },
  /* la ligne d'univers change : cliquetis de tubes, aspiration, puis un accord */
  divergence() { for (let i = 0; i < 30; i++) setTimeout(() => { this.bruit(.025, .12, 5200); this.bip(1500 + Math.random() * 1600, .025, 'square', .012); }, i * 62); this.bip(70, 2, 'sawtooth', .05, 900); this.bip(2400, 1.9, 'sine', .02, 120); setTimeout(() => { this.bruit(.5, .12, 420); [0, 7, 12, 16, 19].forEach((d, i) => this.bip(this.hz(d), 2.2 - i * .1, 'triangle', .036)); this.bip(this.hz(-12), 2, 'sine', .08); }, 2050); },
  /* tambours et galop de la cavalerie numide */
  galop() { this.bruit(.3, .1, 2600); [0, 3, 7, 8, 7, 3, 0].forEach((d, i) => setTimeout(() => this.bip(this.hz(d - 12), .5, 'sawtooth', .035), 500 + i * 260)); for (let i = 0; i < 16; i++) for (const [q, v] of [[0, .2], [95, .13], [180, .16]]) setTimeout(() => { const k = Math.sin((i + .5) / 16 * Math.PI); this.bruit(.05, v * k, 420 + Math.random() * 200); this.bip(96, .07, 'sine', v * k * .8, 52); }, 1200 + i * 300 + q); },
  abime() { this.bip(44, 3.4, 'sawtooth', .09, 29); this.bip(66, 3, 'triangle', .1, 41); this.bruit(2.6, .1, 110); setTimeout(() => this.bip(92, 1.8, 'sine', .08, 58), 700); },
  spectre() { this.bruit(1.4, .1, 900); [0, 3, 7, 10, 15].forEach((d, i) => setTimeout(() => this.bip(this.hz(d - 12), 1.8, 'triangle', .05, this.hz(d - 11.6)), i * 70)); this.bip(1400, .7, 'sine', .035, 240); },
  /* gamme andalouse */
  astrolabe() { [0, 1, 4, 5, 7, 8, 7, 5, 4, 5, 4, 1, 0].forEach((d, i) => setTimeout(() => { this.bip(this.hz(d), .5, 'triangle', .075); this.bip(this.hz(d + 12), .22, 'sawtooth', .012); }, i * 150 + (i > 7 ? 90 : 0))); this.roue(); },
  baleine() { this.bip(150, 2.4, 'sine', .12, 320); setTimeout(() => this.bip(300, 2, 'sine', .08, 120), 1300); },
  /* Malo répond, bouche presque fermée */
  mrr() { if (!this.on || !this.c) return; this.cri(.32, 430, 720, .07); },
  cri(d, a, b, v) {
    const c = this.c, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), k = .94 + Math.random() * .14; o.type = 'sawtooth'; o.frequency.setValueAtTime(a * k, t); o.frequency.linearRampToValueAtTime(b * k, t + d * .35); o.frequency.linearRampToValueAtTime(a * .82 * k, t + d);
    f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1900, t + d * .35); f.frequency.linearRampToValueAtTime(700, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .15); g.gain.linearRampToValueAtTime(0, t + d); o.connect(f).connect(g).connect(this.fx); o.start(t); o.stop(t + d + .05);
  },
  touche() { this.bruit(.035, .22, 2200 + Math.random() * 1600); },
  pas() { this.bruit(.04, .05, 500); },
  ok() { this.bip(523, .1); setTimeout(() => this.bip(784, .16), 90); },
  rate() { this.bip(330, .14, 'triangle', .09, 247); setTimeout(() => this.bip(247, .3, 'triangle', .09, 165), 150); },
  coupure() { this.bip(320, .9, 'sawtooth', .06, 28); this.bruit(.3, .2, 300); },
  porte() { this.bruit(.25, .09, 700); this.bip(180, .2, 'sine', .06, 300); },
  apparait() { this.bip(180, 1.2, 'triangle', .05, 1100); },
  transe() { [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => this.bip(f, .3, 'triangle', .07), i * 55)); },
  /* vraie caresse : miaulement, puis ronron de plus en plus long */
  miaou(n = 1) { if (!this.on || !this.c) return; if (n < 3) this.cri(.52, 520, 760, .12); else this.mrr(); for (let i = 0; i < 16 + n * 6; i++) setTimeout(() => this.bruit(.05, .35, 130), 600 + i * 48); }
};
document.addEventListener('visibilitychange', () => { if (!son.c) return; if (document.hidden) son.c.suspend(); else if (son.on) son.c.resume(); });
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => son.reveille(), { capture: true });
