'use strict';
/* Les récompenses : éclats de pixels, secousse, éclair et mots qui sautent.
   Dessinées sur un calque à part, au-dessus de tout. Coordonnées en pixels CSS.
   Si le visiteur a demandé moins d'animations, seuls les mots restent. */
const Joie = {
  C: ['#ffd27a', '#ff7a6a', '#7df0cf', '#ff7ac0', '#fff3dc', '#7ab0ff'],
  p: [], eclair: 0, teinte: '#fff3dc', choc: 0, sale: 0, nbPlus: 0,

  /* gerbe de confettis ; sens : angle de tir en radians, ouverture : 1 = tout autour */
  eclats(x, y, n = 30, force = 1, sens = -1.571, ouverture = 1, c = this.C) {
    if (calme) return; const k = this.pas();
    for (let i = 0; i < n && this.p.length < 500; i++) {
      const a = sens + (Math.random() - .5) * 6.283 * ouverture, v = (50 + Math.random() * 170) * force;
      this.p.push({ x: x / k, y: y / k, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 230, f: 1.6, v: .8 + Math.random() * .9, t: 0, s: 2 + Math.floor(Math.random() * 3), r: 6 + Math.random() * 12, c: c[i % c.length] });
    }
  },
  /* cercle qui s'ouvre */
  onde(x, y, force = 1, c = '#fff3dc') {
    if (calme) return; const k = this.pas(), n = 28;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283; this.p.push({ x: x / k, y: y / k, vx: Math.cos(a) * 190 * force, vy: Math.sin(a) * 190 * force, g: 0, f: 4, v: .45, t: 0, s: 2, r: 0, c }); }
  },
  secoue(f) { if (!calme) this.choc = Math.max(this.choc, f); },
  flash(o = .3, c = '#fff3dc') { if (!calme) { this.eclair = o; this.teinte = c; } },

  mot(txt, { x = innerWidth / 2, y = innerHeight * .34, classe = '', ms = 1100 } = {}) {
    document.querySelectorAll('.pop').forEach(e => e.remove());
    const e = document.createElement('p'); e.className = 'pop ' + classe; e.setAttribute('aria-hidden', 'true');
    [...txt].forEach((l, i) => { const s = document.createElement('span'); s.textContent = l === ' ' ? '\u00a0' : l; s.style.animationDelay = i * 24 + 'ms'; e.append(s); });
    e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.animationDelay = ms + 'ms'; document.body.append(e); setTimeout(() => e.remove(), ms + 260);
  },
  /* petit « +6 » qui s'envole */
  plus(txt, x, y, c) {
    if (calme || this.nbPlus > 10) return; this.nbPlus++;
    const e = document.createElement('p'); e.className = 'plus'; e.setAttribute('aria-hidden', 'true'); e.textContent = txt; e.style.cssText = `left:${x}px;top:${y}px;color:${c}`; document.body.append(e);
    const dx = (Math.random() - .5) * 60; e.animate([{ transform: 'translate(-50%,0) scale(1.5)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px),-64px) scale(1)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => { e.remove(); this.nbPlus--; };
  },
  bond(e, force = 1.2) { if (!calme && e) e.animate([{ scale: force }, { scale: Math.max(.94, 2 - force) }, { scale: 1 }], { duration: 190, easing: 'ease-out' }); },

  pas: () => Math.max(2, Math.round(echelle())),
  dessine(dt) {
    /* secousse de la scène, par pixels entiers */
    if (this.choc > 0) {
      this.choc *= Math.exp(-dt * 8); if (this.choc < .35) this.choc = 0;
      const r = () => Math.round((Math.random() - .5) * 4 * this.choc) + 'px', v = this.choc ? `${r()} ${r()}` : ''; canvas.style.translate = v; $('#editeur').style.translate = v;
    }
    if (!this.p.length && this.eclair <= 0 && !this.sale) return;
    const k = this.pas(), w = Math.ceil(innerWidth / k), h = Math.ceil(innerHeight / k);
    if (!this.c) { this.c = document.createElement('canvas'); this.c.id = 'joie'; this.c.setAttribute('aria-hidden', 'true'); document.body.append(this.c); this.d = this.c.getContext('2d'); }
    if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; this.c.style.width = w * k + 'px'; this.c.style.height = h * k + 'px'; }
    const d = this.d; d.clearRect(0, 0, w, h); this.sale = 0;
    if (this.eclair > 0) { d.globalAlpha = this.eclair; d.fillStyle = this.teinte; d.fillRect(0, 0, w, h); this.eclair -= dt * 1.1; this.sale = 1; }
    for (let i = this.p.length - 1; i >= 0; i--) {
      const q = this.p[i]; q.t += dt; if (q.t > q.v || q.y > h + 6) { this.p.splice(i, 1); this.sale = 1; continue; }
      const f = Math.exp(-q.f * dt); q.vx *= f; q.vy = q.vy * f + q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt;
      /* le confetti tourne sur lui-même : sa hauteur varie */
      const H = q.r ? Math.max(1, Math.round(q.s * Math.abs(Math.cos(q.t * q.r)))) : q.s; d.globalAlpha = q.t > q.v * .75 ? .55 : 1; d.fillStyle = q.c; d.fillRect(Math.round(q.x), Math.round(q.y), q.s, H); this.sale = 1;
    }
    d.globalAlpha = 1;
  }
};
