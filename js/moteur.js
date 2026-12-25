'use strict';
/* Moteur « hi-bit HD »
   1. Tout est dessiné en basse résolution (270 px de haut) : couleur + lumière émise.
   2. WebGL éclaire chaque pixel, puis ajoute halo, rayons et reflets en pleine résolution. */

const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rgb = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16));
const hexa = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hexa(x.map((v, i) => lerp(v, y[i], t))); };
const lum = (c, k = 1) => rgb(c).map(v => v / 255 * k);
const hasard = s => () => {
  s = s + 0x6D2B79F5 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const FONTE = {
  A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152',
  K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222',
  U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '71747', 3: '71717',
  4: '55711', 5: '74717', 6: '74757', 7: '71122', 8: '75757', 9: '75717', '-': '00700', '.': '00002', '/': '11244', '>': '42124', '+': '02720', '%': '51245'
};

/* Une surface de dessin double : A = couleur, E = lumière émise (noir = n'émet rien, transparent = sol miroir) */
class Pix {
  constructor(w, h) {
    const mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    this.w = w; this.h = h; this.a = mk(); this.e = mk();
    this.A = this.a.getContext('2d'); this.E = this.e.getContext('2d');
    this.A.imageSmoothingEnabled = this.E.imageSmoothingEnabled = false;
    this.ox = 0; this.oy = 0; this.o = 1;
  }
  vide() { for (const c of [this.A, this.E]) { c.globalAlpha = 1; c.clearRect(0, 0, this.w, this.h); } this.ox = this.oy = 0; this.o = 1; }
  r(x, y, w, h, c, em = 0) {
    x = Math.round(x + this.ox); y = Math.round(y + this.oy); w = Math.round(w); h = Math.round(h);
    if (w <= 0 || h <= 0) return;
    const { A, E, o } = this;
    A.globalAlpha = o; A.fillStyle = c; A.fillRect(x, y, w, h);
    E.globalAlpha = o; E.fillStyle = '#000'; E.fillRect(x, y, w, h);
    if (em > 0) { E.globalAlpha = o * Math.min(1, em); E.fillStyle = c; E.fillRect(x, y, w, h); }
  }
  /* lumière pure ajoutée, sans matière */
  add(x, y, w, h, c, o = .5) {
    const E = this.E; E.globalCompositeOperation = 'lighter'; E.globalAlpha = o; E.fillStyle = c;
    E.fillRect(Math.round(x + this.ox), Math.round(y + this.oy), Math.round(w), Math.round(h));
    E.globalCompositeOperation = 'source-over';
  }
  /* rend une zone réfléchissante */
  miroir(x, y, w, h) { this.E.clearRect(Math.round(x + this.ox), Math.round(y + this.oy), w, h); }
  trou(f) {
    this.A.globalCompositeOperation = this.E.globalCompositeOperation = 'destination-out';
    f(this);
    this.A.globalCompositeOperation = this.E.globalCompositeOperation = 'source-over';
  }
  disc(cx, cy, r, c, em) { for (let d = -r; d <= r; d++) { const k = Math.floor(Math.sqrt(r * r - d * d) + .35); this.r(cx - k, cy + d, 2 * k + 1, 1, c, em); } }
  dome(cx, cy, r, c, em, ky = 1) { for (let d = -Math.round(r * ky); d <= 0; d++) { const k = Math.floor(Math.sqrt(Math.max(0, r * r - d * d / ky / ky)) + .35); this.r(cx - k, cy + d, 2 * k + 1, 1, c, em); } }
  oval(cx, cy, rx, ry, c, em) { for (let d = -ry; d <= ry; d++) { const k = Math.floor(rx * Math.sqrt(1 - d * d / ry / ry)); this.r(cx - k, cy + d, 2 * k + 1, 1, c, em); } }
  anneau(cx, cy, r1, r0, c, em) {
    for (let d = -r1; d <= r1; d++) {
      const k = Math.floor(Math.sqrt(r1 * r1 - d * d) + .35), q = Math.abs(d) < r0 ? Math.floor(Math.sqrt(r0 * r0 - d * d) + .35) : -1;
      if (q < 0) this.r(cx - k, cy + d, 2 * k + 1, 1, c, em);
      else { this.r(cx - k, cy + d, k - q, 1, c, em); this.r(cx + q + 1, cy + d, k - q, 1, c, em); }
    }
  }
  ligne(x0, y0, x1, y1, c, w = 1, em) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) this.r(lerp(x0, x1, i / n) - (w - 1) / 2, lerp(y0, y1, i / n) - (w - 1) / 2, w, w, c, em);
  }
  /* câble qui pend */
  cable(x0, y0, x1, y1, creux, c, w = 1) {
    let px = x0, py = y0; const n = 14;
    for (let i = 1; i <= n; i++) { const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * creux; this.ligne(px, py, x, y, c, w); px = x; py = y; }
  }
  poly(pts, c, em) {
    const ys = pts.map(p => p[1]), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
    for (let y = y0; y < y1; y++) {
      const xs = [], m = y + .5;
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if ((p[1] <= m) !== (q[1] <= m)) xs.push(p[0] + (m - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); });
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) { const a = Math.round(xs[i]), b = Math.round(xs[i + 1]); this.r(a, y, b - a, 1, c, em); }
    }
  }
  /* dégradé vertical tramé */
  grad(x, y, w, h, cols, em = 0, pas = 3) {
    const pal = [];
    cols.forEach((c, i) => { if (i < cols.length - 1) for (let k = 0; k < pas; k++) pal.push(mix(c, cols[i + 1], k / pas)); else pal.push(c); });
    const t = document.createElement('canvas'); t.width = 4; t.height = h; const c = t.getContext('2d');
    for (let j = 0; j < h; j++) {
      const v = j / Math.max(1, h - 1) * (pal.length - 1), i = Math.min(pal.length - 2, Math.floor(v)), f = v - i;
      for (let k = 0; k < 4; k++) { c.fillStyle = pal[f > BAYER[(j & 3) * 4 + k] ? i + 1 : i]; c.fillRect(k, j, 1, 1); }
    }
    x = Math.round(x + this.ox); y = Math.round(y + this.oy);
    const pose = (C, al) => { C.save(); C.translate(x, y); C.globalAlpha = al; C.fillStyle = C.createPattern(t, 'repeat-x'); C.fillRect(0, 0, w, h); C.restore(); };
    pose(this.A, this.o); this.E.globalAlpha = this.o; this.E.fillStyle = '#000'; this.E.fillRect(x, y, w, h);
    if (em) pose(this.E, this.o * em);
  }
  /* volume cylindrique : une couleur par tranche */
  cyl(x, y, w, h, rampe, em) { for (let i = 0; i < w; i++) this.r(x + i, y, 1, h, rampe[Math.min(rampe.length - 1, Math.floor(i / w * rampe.length))], em); }
  cylH(x, y, w, h, rampe, em) { for (let i = 0; i < h; i++) this.r(x, y + i, w, 1, rampe[Math.min(rampe.length - 1, Math.floor(i / h * rampe.length))], em); }
  boite(x, y, w, h, [d, b, l], em) { this.r(x, y, w, h, b, em); this.r(x, y, w, 1, l, em); this.r(x, y, 1, h, l, em); this.r(x, y + h - 1, w, 1, d, em); this.r(x + w - 1, y, 1, h, d, em); }
  txt(x, y, s, c, em) {
    for (const ch of String(s).toUpperCase()) {
      const f = FONTE[ch];
      if (f) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (+f[j] >> (2 - i) & 1) this.r(x + i, y + j, 1, 1, c, em);
      x += 4;
    }
  }
  bruit(x, y, w, h, n, cols, seed, lw = 2) { const R = hasard(seed); for (let i = 0; i < n; i++) this.r(x + R() * w, y + R() * h, 1 + R() * lw, 1, cols[Math.floor(R() * cols.length)]); }
  b(s, x, y, o = 1, flip) {
    x = Math.round(x + this.ox); y = Math.round(y + this.oy);
    for (const [c, i] of [[this.A, s.a], [this.E, s.e]]) {
      c.globalAlpha = o;
      if (flip) { c.save(); c.translate(x + s.w, y); c.scale(-1, 1); c.drawImage(i, 0, 0); c.restore(); } else c.drawImage(i, x, y);
    }
  }
}
const couche = (w, h, f) => { const p = new Pix(w, h); p.ox = Math.floor(w / 2); f(p); p.ox = 0; return p; };

/* ---------- Rendu WebGL ---------- */
class Rendu {
  constructor(canvas) {
    this.c = canvas;
    const gl = this.gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) { this.d = canvas.getContext('2d'); return; }
    const VS = 'attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const H = 'precision highp float;varying vec2 u;';
    const prog = fs => {
      const P = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, H + fs]]) {
        const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
        gl.attachShader(P, o);
      }
      gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P);
      const loc = {}; return { P, l: n => loc[n] !== undefined ? loc[n] : loc[n] = gl.getUniformLocation(P, n) };
    };
    this.pLum = prog(`uniform sampler2D A,E;uniform vec2 S;uniform vec3 amb;uniform int n;uniform vec4 L[28];uniform vec3 K[28];uniform float em;
      float g(vec2 q){return dot(texture2D(A,q).rgb,vec3(.3,.6,.1));}
      vec3 doux(vec3 x){return mix(x,.72+.28*(1.-exp(-(x-.72)/.28)),step(.72,x));}
      void main(){vec2 p=floor(u*S)+.5,t=1./S,q=p*t;vec4 a=texture2D(A,q),e=texture2D(E,q);
        vec3 N=normalize(vec3(-(g(q+vec2(t.x,0.))-g(q-vec2(t.x,0.)))*1.5,-(g(q+vec2(0.,t.y))-g(q-vec2(0.,t.y)))*1.5,1.));
        vec3 l=amb;
        for(int i=0;i<28;i++){if(i>=n)break;vec2 d=L[i].xy-p;float r=L[i].z,f=max(0.,1.-length(d*vec2(1.,L[i].w))/r);f*=f;
          l+=K[i]*f*(.3+1.*max(0.,dot(N,normalize(vec3(d,r*.42)))));}
        float m=clamp(max(e.r,max(e.g,e.b))/max(max(a.r,max(a.g,a.b)),.02),0.,1.);gl_FragColor=vec4(doux(a.rgb*l*(1.-m*.9)+e.rgb*em),1.-e.a);}`);
    this.pBri = prog(`uniform sampler2D T,E;uniform float s,em;void main(){vec3 c=texture2D(T,u).rgb,e=texture2D(E,u).rgb*em;
        float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(s,s+.35,l)*.8+e*smoothstep(s*.7,s+.2,max(e.r,max(e.g,e.b)))*.6,1.);}`);
    this.pFlo = prog(`uniform sampler2D T;uniform vec2 d;void main(){vec3 c=texture2D(T,u).rgb*.2;
        c+=(texture2D(T,u+d*1.4).rgb+texture2D(T,u-d*1.4).rgb)*.2;c+=(texture2D(T,u+d*3.3).rgb+texture2D(T,u-d*3.3).rgb)*.12;
        c+=(texture2D(T,u+d*5.4).rgb+texture2D(T,u-d*5.4).rgb)*.08;gl_FragColor=vec4(c,1.);}`);
    this.pRay = prog(`uniform sampler2D T;uniform vec2 o;void main(){vec2 d=(o-u)/40.,p=u;vec3 c=vec3(0.);float w=1.;
        for(int i=0;i<36;i++){p+=d;w*=.955;if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.)c+=texture2D(T,p).rgb*w;}gl_FragColor=vec4(c/17.,1.);}`);
    this.pFin = prog(`uniform sampler2D T,B,C,R;uniform vec2 S,O;uniform vec3 Z,rc;uniform float fl,rf,rp,rg,t,bl,vi,fa,sa;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
      void main(){vec2 v=vec2(u.x,1.-u.y),q=Z.xy+(v-Z.xy)/Z.z,px=q*S,s=floor(px+.5);
        vec4 c=texture2D(T,(s+clamp((px-s)*O.x/S.x*Z.z,-.5,.5))/S);vec3 k=c.rgb;float d=px.y-fl;
        if(d>0.&&rf>0.){float y=floor(d)+.5,w=floor(sin(y*.9+t*2.)*rp*(.4+y*.05)+sin(y*.37-t*1.3)*rp*.6+.5);
          k+=texture2D(T,vec2((floor(px.x)+.5+w)/S.x,(fl-y)/S.y)).rgb*c.a*rf*max(0.,1.-d/rg);}
        vec3 b=texture2D(B,q).rgb*bl+texture2D(C,q).rgb*bl*.9+texture2D(R,q).rgb*rc;
        k=1.-(1.-min(k,1.))*(1.-min(b,.95));
        float g=dot(k,vec3(.3,.59,.11));k=mix(vec3(g),k,sa);
        vec2 e=v-.5;k*=1.-vi*smoothstep(.25,.95,dot(e,e)*2.2);
        k+=(h(floor(px)+fract(t))-.5)*.014;
        float bk=h(floor(px/7.))*.45+length((v-.5)*vec2(1.,.8))*.75;k*=step(fa*1.25,bk+.0001+step(fa,0.));
        gl_FragColor=vec4(k,1.);}`);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.tA = this.tex(); this.tE = this.tex(); this.f = null;
  }
  tex(lin) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, lin ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, lin ? gl.LINEAR : gl.NEAREST]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  }
  cible(w, h) {
    const gl = this.gl, t = this.tex(true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h };
  }
  taille(w, h) {
    if (!this.gl) return;
    const gl = this.gl;
    if (this.f) for (const o of Object.values(this.f)) { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.f); }
    const a = Math.ceil(w / 2), b = Math.ceil(h / 2), c = Math.ceil(w / 6), d = Math.ceil(h / 6);
    this.f = { S: this.cible(w, h), B0: this.cible(a, b), B1: this.cible(a, b), B2: this.cible(a, b), C1: this.cible(c, d), C2: this.cible(c, d), R: this.cible(a, b) };
  }
  passe(p, cible, tex, u) {
    const gl = this.gl; gl.useProgram(p.P);
    gl.bindFramebuffer(gl.FRAMEBUFFER, cible ? cible.f : null);
    gl.viewport(0, 0, cible ? cible.w : this.c.width, cible ? cible.h : this.c.height);
    Object.entries(tex).forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.l(n), i); });
    for (const [n, v] of Object.entries(u)) { const l = p.l(n); if (typeof v === 'number') gl.uniform1f(l, v); else gl['uniform' + v.length + 'f'](l, ...v); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  rendre(v, P) {
    if (!this.gl) {
      const d = this.d; d.imageSmoothingEnabled = false; d.globalCompositeOperation = 'source-over';
      d.drawImage(v.a, 0, 0, this.c.width, this.c.height); d.globalCompositeOperation = 'lighter'; d.globalAlpha = .6; d.drawImage(v.e, 0, 0, this.c.width, this.c.height); d.globalAlpha = 1;
      if (P.fade > 0) { d.globalCompositeOperation = 'source-over'; d.globalAlpha = P.fade; d.fillStyle = '#000'; d.fillRect(0, 0, this.c.width, this.c.height); d.globalAlpha = 1; }
      return;
    }
    const gl = this.gl, f = this.f;
    gl.disable(gl.BLEND); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    for (const [t, c] of [[this.tA, v.a], [this.tE, v.e]]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); }
    const L = new Float32Array(112), K = new Float32Array(84), l = P.lum.slice(0, 28);
    l.forEach((o, i) => { L.set([o.x, o.y, o.r, o.k || 1], i * 4); K.set(o.c, i * 3); });
    gl.useProgram(this.pLum.P); gl.uniform4fv(this.pLum.l('L'), L); gl.uniform3fv(this.pLum.l('K'), K); gl.uniform1i(this.pLum.l('n'), l.length);
    this.passe(this.pLum, f.S, { A: this.tA, E: this.tE }, { S: [v.w, v.h], amb: P.amb, em: P.em ?? 1 });
    this.passe(this.pBri, f.B0, { T: f.S.t, E: this.tE }, { s: P.seuil ?? .55, em: P.em ?? 1 });
    this.passe(this.pFlo, f.B1, { T: f.B0.t }, { d: [1 / f.B0.w, 0] });
    this.passe(this.pFlo, f.B2, { T: f.B1.t }, { d: [0, 1 / f.B0.h] });
    this.passe(this.pFlo, f.C1, { T: f.B2.t }, { d: [1.3 / f.C1.w, 0] });
    this.passe(this.pFlo, f.C2, { T: f.C1.t }, { d: [0, 1.3 / f.C1.h] });
    this.passe(this.pRay, f.R, { T: f.B2.t }, { o: P.rayon ? [P.rayon[0] / v.w, P.rayon[1] / v.h] : [.5, 0] });
    const z = P.zoom || [v.w / 2, v.h / 2, 1];
    this.passe(this.pFin, null, { T: f.S.t, B: f.B2.t, C: f.C2.t, R: f.R.t }, {
      S: [v.w, v.h], O: [this.c.width, this.c.height], Z: [z[0] / v.w, z[1] / v.h, z[2]], rc: P.rayonC || [0, 0, 0],
      fl: P.sol ?? 9999, rf: P.reflet ?? 0, rp: P.onde ?? 0, rg: P.refletH ?? 60, t: P.t % 1000, bl: P.halo ?? .6, vi: P.vignette ?? .5, fa: P.fade ?? 0, sa: P.sat ?? 1
    });
  }
}
