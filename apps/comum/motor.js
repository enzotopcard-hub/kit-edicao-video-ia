// Motor de imagem: WebGL para cor/pele/deformação, canvas 2D para camadas. Sem dependências.
const MAX_LADO = 2048;
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const cx2 = (c, ler) => c.getContext('2d', ler ? { willReadFrequently: true } : undefined);
const copia = (c, w = c.width, h = c.height) => { const n = cv(w, h), x = cx2(n); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, n.width, n.height); return n; };
const lim = (v, a, b) => v < a ? a : v > b ? b : v;
const mist = (a, b, t) => a + (b - a) * t;
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));

/* ---------- WebGL ---------- */
const GL = (() => {
  let gl, el, buf, bufI, progs = {}, cache = new Map(), falhou = false;
  const VS = 'attribute vec2 p;varying vec2 v,d0;void main(){v=d0=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}';
  const VM = 'attribute vec2 p;attribute vec2 q;varying vec2 v,d0;void main(){v=q;d0=p;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}';
  const CAB = `precision highp float;varying vec2 v;uniform sampler2D t0,t1,t2,t3;uniform vec2 px;
  vec4 un(vec4 c){return vec4(c.rgb/max(c.a,.0001),c.a);}
  vec4 pm(vec3 c,float a){return vec4(clamp(c,0.,1.)*a,a);}
  float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
  float rnd(vec2 s){return fract(sin(dot(s,vec2(12.9898,78.233)))*43758.5453);}
  vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);return vec3(abs(q.z+(q.w-q.y)/(6.*d+1e-9)),d/(q.x+1e-9),q.x);}
  vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
  `;
  const FS = {
    copia: 'void main(){gl_FragColor=texture2D(t0,v);}',
    borrao: `uniform vec2 dir;void main(){vec4 s=vec4(0.);float n=0.;for(int i=-12;i<=12;i++){float f=float(i);float w=exp(-f*f/60.);s+=texture2D(t0,v+dir*px*f)*w;n+=w;}gl_FragColor=s/n;}`,
    bilat: `uniform vec2 dir;uniform float sig;void main(){vec4 c=texture2D(t0,v);vec4 s=vec4(0.);float n=0.;for(int i=-9;i<=9;i++){float f=float(i);vec4 q=texture2D(t0,v+dir*px*f);vec3 d=q.rgb-c.rgb;float w=exp(-f*f/42.)*exp(-dot(d,d)/(2.*sig*sig));s+=q*w;n+=w;}gl_FragColor=s/n;}`,
    // t0 original, t1 suavizada, t2 máscara, t3 borrão leve
    pele: `uniform float q,tex,tom,bronze,rosado,unif;uniform vec3 media;void main(){vec4 o=un(texture2D(t0,v));vec3 s=un(texture2D(t1,v)).rgb;vec3 b=un(texture2D(t3,v)).rgb;float m=texture2D(t2,v).a;
      vec3 r=mix(o.rgb,s+(o.rgb-b)*tex,q);
      vec3 al=media*(lu(r)/max(lu(media),.01));r=mix(r,al,unif*.6);
      r=mix(r,1.-(1.-r)*(1.-r*vec3(.55,.5,.5)),tom);
      vec3 br=pow(max(r,0.),vec3(1.12,1.38,1.75))*vec3(1.03,.97,.9);r=mix(r,br,bronze);
      r=mix(r,r*vec3(1.05,.95,.97)+vec3(.03,0.,.012),rosado);
      gl_FragColor=pm(mix(o.rgb,r,m),o.a);}`,
    // t1 borrão, t2 LUT de curvas
    cor: `uniform float expo,brilho,contr,altas,sombras,brancos,pretos,sat,vib,temp,tint,nit,clar,nevoa,fade,vinh,grao,pb,forca,tem1,temL,seed;uniform vec3 cS,cA;uniform float hh[8],hs[8],hl[8];
      void main(){vec4 t=un(texture2D(t0,v));vec3 o=t.rgb,c=o;vec3 b=o;if(tem1>.5)b=un(texture2D(t1,v)).rgb;
      if(nit!=0.){vec3 k=un(texture2D(t0,v+vec2(px.x,0.))).rgb+un(texture2D(t0,v-vec2(px.x,0.))).rgb+un(texture2D(t0,v+vec2(0.,px.y))).rgb+un(texture2D(t0,v-vec2(0.,px.y))).rgb;c+=(o-k*.25)*nit*1.6;}
      c+=(o-b)*clar*.8;
      c=max(c,0.);c*=pow(2.,expo*1.6);c+=brilho*.28;
      float l=lu(c);c+=altas*.32*smoothstep(.45,1.,l)*(altas>0.?1.:l);c+=sombras*.32*(1.-smoothstep(0.,.55,l))*(.25+l*1.6);
      c+=brancos*.22*smoothstep(.65,1.,l);c+=pretos*.2*(1.-smoothstep(0.,.35,l));
      c=(c-.5)*(1.+(contr>0.?contr*.9:contr*.65))+.5;
      c=mix(c,(c-.12*nevoa)/(1.-.24*nevoa),abs(nevoa));
      c*=vec3(1.+temp*.17,1.+tint*-.1,1.-temp*.19);c.rb+=tint*.03;c=clamp(c,0.,1.);
      vec3 h=rgb2hsv(c);float a=h.x*8.;float sh=0.,ss=0.,sl=0.;for(int i=0;i<8;i++){float d=abs(a-float(i));d=min(d,8.-d);float w=max(0.,1.-d);sh+=hh[i]*w;ss+=hs[i]*w;sl+=hl[i]*w;}
      float pes=smoothstep(.04,.2,h.y);h.x=fract(h.x+sh*.1*pes);h.y=clamp(h.y*(1.+ss*pes),0.,1.);c=hsv2rgb(h);c*=1.+sl*.55*pes*(1.-abs(h.z-.5)*.6);
      l=lu(c);float sn=h.y;c=mix(vec3(l),c,1.+sat);c=mix(vec3(l),c,1.+vib*(1.-sn)*1.1);
      c=mix(c,vec3(lu(c)),pb);l=lu(c);c+=cS*(1.-smoothstep(0.,.6,l))+cA*smoothstep(.4,1.,l);
      c=mix(c,c*.78+.12,fade);c=clamp(c,0.,1.);
      if(temL>.5)c=vec3(texture2D(t2,vec2(c.r*.996+.002,.5)).r,texture2D(t2,vec2(c.g*.996+.002,.5)).g,texture2D(t2,vec2(c.b*.996+.002,.5)).b);
      vec2 u=v-.5;float r=dot(u,u)*2.;c*=vinh>0.?1.-vinh*smoothstep(.18,1.,r):1.;c=vinh<0.?mix(c,vec3(1.),-vinh*smoothstep(.18,1.,r)):c;
      c+=(rnd(floor(v/px/1.5)+seed)-.5)*grao*.28;
      gl_FragColor=pm(mix(o,clamp(c,0.,1.),forca),t.a);}`,
    // só o corpo se move. t0 foto, t1 fundo completo sem a pessoa, t2 r=travado g=pessoa. d0 = destino, v = de onde vem
    corpo: `varying vec2 d0;uniform float usa;uniform vec2 tam;void main(){vec2 d=(floor(d0*tam)+.5)/tam;vec4 o=texture2D(t0,d);vec4 kd=texture2D(t2,d),ks=texture2D(t2,v);vec4 f=usa>.5?texture2D(t1,d):vec4(0.);
      vec4 r=mix(f,texture2D(t0,v),smoothstep(.12,.8,ks.g)*(1.-ks.r));float m=smoothstep(.08,.7,length((v-d0)/px));gl_FragColor=mix(o,r,m*(1.-kd.r));}`,
    mistura: 'uniform float q;void main(){vec4 a=texture2D(t0,v),b=texture2D(t1,v);gl_FragColor=mix(a,b,texture2D(t2,v).a*q);}',
    // fundo = desfoque premultiplicado sem a pessoa (t1); t2 = máscara da pessoa
    fundoborr: 'uniform float br;void main(){vec4 o=texture2D(t0,v);vec4 f=texture2D(t1,v);vec3 c=f.rgb/max(f.a,.004);c=mix(c,c*c*1.25,br*.35);float m=texture2D(t2,v).a;gl_FragColor=vec4(mix(clamp(c,0.,1.)*o.a,o.rgb,m),o.a);}',
    efeito: `uniform float modo,q,esc;uniform vec3 c1,c2;
      vec3 S(vec2 p){return un(texture2D(t0,clamp(p,0.,1.))).rgb;}
      float sob(float k){float a=lu(S(v+px*vec2(-k,-k))),b=lu(S(v+px*vec2(0.,-k))),c=lu(S(v+px*vec2(k,-k))),d=lu(S(v+px*vec2(-k,0.))),e=lu(S(v+px*vec2(k,0.))),f=lu(S(v+px*vec2(-k,k))),g=lu(S(v+px*vec2(0.,k))),h=lu(S(v+px*k));float x=c+2.*e+h-a-2.*d-f,y=f+2.*g+h-a-2.*b-c;return sqrt(x*x+y*y);}
      void main(){vec4 t=un(texture2D(t0,v));vec3 o=t.rgb,c=o,b=un(texture2D(t1,v)).rgb;vec2 P=v/px;float l=lu(o);
      if(modo<1.5){float d=.012*q+.004;c=vec3(S(v+vec2(d,0.)).r,o.g,S(v-vec2(d,0.)).b);}
      else if(modo<2.5){float y=floor(v.y*42.);float d=(rnd(vec2(y,3.))-.5)*step(.62,rnd(vec2(y,9.)))*.14*q;c=vec3(S(v+vec2(d+.01*q,0.)).r,S(v+vec2(d,0.)).g,S(v+vec2(d-.01*q,0.)).b);c-=.06*step(.5,fract(P.y/(4.*esc)));}
      else if(modo<3.5){c=mix(c1,c2,smoothstep(.08,.92,l));}
      else if(modo<4.5){float s=9.*esc;vec2 r=mat2(.707,-.707,.707,.707)*P/s;vec2 g=fract(r)-.5;float a=1.-lu(b*.4+o*.6);c=mix(c2,c1,smoothstep(.06,-.06,length(g)-sqrt(a)*.68));}
      else if(modo<5.5){float e=sob(1.5*esc);c=vec3(1.-smoothstep(.05,.75,e*1.5))*mix(.93,1.,l)+.02;c=mix(c,c*(.82+.18*smoothstep(0.,.5,fract((P.x+P.y)/(5.*esc)))),step(l,.4));}
      else if(modo<6.5){vec3 h=rgb2hsv(mix(o,b,.45));h.z=(floor(h.z*6.)+.5)/6.;h.y=min(1.,h.y*1.35);c=hsv2rgb(h);c*=1.-smoothstep(.28,.6,sob(1.6*esc));}
      else if(modo<7.5){float bv=9.;for(int k=0;k<4;k++){vec3 m=vec3(0.),s=vec3(0.);vec2 g=vec2(k==0||k==2?-1.:1.,k<2?-1.:1.);for(int i=0;i<5;i++)for(int j=0;j<5;j++){vec3 q0=S(v+g*vec2(float(i),float(j))*px*1.6*esc);m+=q0;s+=q0*q0;}m/=25.;s=abs(s/25.-m*m);float w=s.r+s.g+s.b;if(w<bv){bv=w;c=m;}}c=(c-.5)*1.08+.5;}
      else if(modo<8.5){float s=(6.+30.*q)*esc;c=S((floor(P/s)+.5)*s*px);}
      else if(modo<9.5){c=vec3(S(v+vec2(.004,0.)).r,o.g,S(v-vec2(.005,0.)).b);c=mix(vec3(lu(c)),c,.8)*(.88+.12*sin(P.y*2.1/esc))+(rnd(floor(P/2.)+1.)-.5)*.14;c+=.05*vec3(.4,0.,.5);}
      else if(modo<10.5){c=o+max(b-.42,0.)*1.5;}
      else if(modo<11.5){vec2 u=v-vec2(1.02,.1);float g=exp(-dot(u,u)*3.2);vec2 w=v-vec2(-.05,.75);float g2=exp(-dot(w,w)*5.);c=1.-(1.-o)*(1.-vec3(1.,.45,.15)*g*.95)*(1.-vec3(.95,.2,.32)*g2*.7);}
      else if(modo<12.5){vec2 d=v-.5;c=vec3(0.);for(int i=0;i<16;i++)c+=S(.5+d*(1.-float(i)*.014*q));c/=16.;c=mix(o,c,smoothstep(.12,.45,length(d)));}
      else if(modo<13.5){float e=sob(2.*esc);c=mix(c1,c2,l)*.35+vec3(e)*mix(c2,vec3(1.),.3)*1.3;}
      else if(modo<14.5){vec2 g=(v-.5);float a=atan(g.y,g.x),r=length(g);vec3 k=S(.5+r*1.0*vec2(cos(a+.12),sin(a+.12)))*.34+S(.5+r*vec2(cos(a-.12),sin(a-.12)))*.33+o*.55;c=mix(o,k,smoothstep(.1,.5,r));}
      gl_FragColor=pm(mix(o,clamp(c,0.,1.),modo<2.5||modo==8.||modo==12.?1.:q),t.a);}`
  };
  function ini() {
    if (gl || falhou) return;
    el = cv(4, 4); gl = el.getContext('webgl', { premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: true, antialias: false });
    if (!gl) { falhou = true; return; }
    el.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; progs = {}; cache.clear(); });
    buf = gl.createBuffer(); bufI = gl.createBuffer();
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  }
  function prog(nome, malha) {
    const k = nome + (malha ? 'm' : ''); if (progs[k]) return progs[k];
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, malha ? VM : VS], [gl.FRAGMENT_SHADER, CAB + FS[nome]]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(nome + ': ' + gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p); return progs[k] = { p, u: {} };
  }
  function tex(c, un) {
    gl.activeTexture(gl.TEXTURE0 + un);
    let r = cache.get(c);
    if (!r) {
      if (cache.size > 7) { const [k, v] = cache.entries().next().value; gl.deleteTexture(v.t); cache.delete(k); }
      r = { t: gl.createTexture(), v: -1 };
    } else cache.delete(c);
    cache.set(c, r); gl.bindTexture(gl.TEXTURE_2D, r.t);
    if (r.v !== (c.ver || 0)) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      r.v = c.ver || 0;
    }
  }
  function roda(nome, texs, uni = {}, w = texs[0].width, h = texs[0].height, malha) {
    ini(); if (!gl) return texs[0];
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
    const P = prog(nome, malha); gl.useProgram(P.p); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const loc = n => n in P.u ? P.u[n] : P.u[n] = gl.getUniformLocation(P.p, n);
    texs.forEach((c, i) => { if (c) { tex(c, i); gl.uniform1i(loc('t' + i), i); } });
    gl.uniform2f(loc('px'), 1 / texs[0].width, 1 / texs[0].height); // pode ser trocado por uni.px
    for (const k in uni) {
      const x = uni[k];
      if (typeof x === 'number') gl.uniform1f(loc(k), x);
      else if (x.length === 2) gl.uniform2fv(loc(k), x); else if (x.length === 3) gl.uniform3fv(loc(k), x); else gl.uniform1fv(loc(k), x);
    }
    const ap = gl.getAttribLocation(P.p, 'p');
    if (malha) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, malha.v, gl.DYNAMIC_DRAW);
      const aq = gl.getAttribLocation(P.p, 'q');
      gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(aq); gl.vertexAttribPointer(aq, 2, gl.FLOAT, false, 16, 8);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bufI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, malha.i, gl.STATIC_DRAW);
      gl.drawElements(gl.TRIANGLES, malha.i.length, gl.UNSIGNED_SHORT, 0); gl.disableVertexAttribArray(aq);
    } else {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    return el;
  }
  const solta = c => { const r = cache.get(c); if (r && gl) { gl.deleteTexture(r.t); cache.delete(c); } };
  return { roda, solta, ok: () => (ini(), !!gl), teste: () => { ini(); for (const n in FS) prog(n); prog('copia', true); return Object.keys(FS).length; } };
})();

// Libera a textura e a memória de um canvas que não será mais usado (importante no iPhone)
const joga = c => { GL.solta(c); c.width = c.height = 0; };

// Borrão de raio r (px da imagem); trabalha reduzido quando o raio é grande.
function borra(c, r) {
  if (r < .4) return copia(c);
  const f = Math.max(1, r / 6), w = Math.max(8, Math.round(c.width / f)), h = Math.max(8, Math.round(c.height / f));
  let a = copia(c, w, h); const e = r / f / 5.5;
  for (let i = 0; i < 2; i++) { const b = copia(GL.roda('borrao', [a], { dir: i ? [0, e] : [e, 0] })); joga(a); a = b; }
  return a;
}
function suaviza(c, forca = 1) {
  const s = Math.max(c.width, c.height) / 1100, sig = .07 + .1 * forca; let a = c;
  for (const d of [[s, 0], [0, s], [s * 2, 0], [0, s * 2]]) { const b = copia(GL.roda('bilat', [a], { dir: d, sig })); if (a !== c) joga(a); a = b; }
  return a;
}
function mistura(a, b, m, q = 1) { return copia(GL.roda('mistura', [a, b, m], { q })); }

/* ---------- cor ---------- */
const COR0 = { expo: 0, brilho: 0, contr: 0, altas: 0, sombras: 0, brancos: 0, pretos: 0, sat: 0, vib: 0, temp: 0, tint: 0, nit: 0, clar: 0, nevoa: 0, fade: 0, vinh: 0, grao: 0, pb: 0, forca: 1, seed: 7, cS: [0, 0, 0], cA: [0, 0, 0] };
const Z8 = [0, 0, 0, 0, 0, 0, 0, 0];
function aplicaCor(c, p, extra = {}) {
  const u = { ...COR0, ...p, hh: p.hh || Z8, hs: p.hs || Z8, hl: p.hl || Z8 };
  let b = null; if (u.clar) { b = extra.b || borra(c, Math.max(c.width, c.height) / 45); }
  u.tem1 = b ? 1 : 0; u.temL = p.lut ? 1 : 0; const lut = p.lut; delete u.lut;
  for (const k in u) if (!(k in COR0) && !['hh', 'hs', 'hl', 'tem1', 'temL'].includes(k)) delete u[k];
  const r = GL.roda('cor', [c, b || c, lut || c], u); if (b && !extra.b) joga(b); return r;
}
// curvas: pontos {rgb,r,g,b}: 5 alturas em x=0,.25,.5,.75,1
function fazLut(cur) {
  const c = cv(256, 1), x = cx2(c), d = x.createImageData(256, 1);
  const ev = (y, t) => { const i = Math.min(3, Math.floor(t * 4)), f = t * 4 - i, a = y[Math.max(0, i - 1)], b = y[i], e = y[i + 1], g = y[Math.min(4, i + 2)]; return lim(.5 * (2 * b + (e - a) * f + (2 * a - 5 * b + 4 * e - g) * f * f + (3 * b - a - 3 * e + g) * f * f * f), 0, 1); };
  for (let i = 0; i < 256; i++) { const t = ev(cur.rgb, i / 255);['r', 'g', 'b'].forEach((k, j) => d.data[i * 4 + j] = ev(cur[k], t) * 255); d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0); return c;
}
function autoCor(c) {
  const p = copia(c, 96, 96), d = cx2(p, 1).getImageData(0, 0, 96, 96).data, l = [], s = [0, 0, 0]; let n = 0, sa = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { const L = d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114; l.push(L); s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; sa += Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); n++; }
  if (!n) return {}; l.sort((a, b) => a - b); const q = f => l[Math.floor((l.length - 1) * f)] / 255, med = q(.5), am = q(.98) - q(.02);
  return { expo: lim((.47 - med) * .9, -.35, .5), contr: lim((.86 - am) * .7, 0, .4), sombras: lim((.2 - q(.15)) * 1.2, 0, .4), altas: q(.95) > .95 ? -.25 : 0, temp: lim((s[2] - s[0]) / n / 255 * .9, -.25, .25), vib: lim(.35 - sa / n / 255, 0, .3), clar: .14, nit: .18 };
}

/* ---------- deformação ---------- */
class Malha {
  constructor(w, h) {
    this.w = w; this.h = h; const k = 120; this.nx = w < h ? k : Math.round(k * Math.min(2, w / h)); this.ny = w < h ? Math.round(k * Math.min(2, h / w)) : k;
    this.n = (this.nx + 1) * (this.ny + 1); this.man = new Float32Array(this.n * 2); this.d = new Float32Array(this.n * 2); this.gel = new Float32Array(this.n); this.fr = new Float32Array(this.n);
    const I = []; for (let y = 0; y < this.ny; y++)for (let x = 0; x < this.nx; x++) { const a = y * (this.nx + 1) + x, b = a + 1, c = a + this.nx + 1, e = c + 1; I.push(a, b, c, b, e, c); } this.i = new Uint16Array(I); this.v = new Float32Array(this.n * 4);
  }
  // ops: lista de funções (x,y,out) que somam o deslocamento de amostragem
  calcula(ops, livre) {
    const { nx, ny, w, h, d, man, v, gel, fr } = this, o = [0, 0]; let k = 0;
    for (let j = 0; j <= ny; j++)for (let i = 0; i <= nx; i++, k++) {
      const x = i / nx * w, y = j / ny * h; o[0] = o[1] = 0; for (const f of ops) f(x, y, o);
      const b = (livre ? 1 : Math.min(1, Math.min(i, nx - i, j, ny - j) / 3)) * (1 - fr[k]);
      const dx = (o[0] * (1 - gel[k]) + man[k * 2]) * b, dy = (o[1] * (1 - gel[k]) + man[k * 2 + 1]) * b;
      d[k * 2] = dx; d[k * 2 + 1] = dy; v[k * 4] = i / nx; v[k * 4 + 1] = j / ny; v[k * 4 + 2] = lim((x + dx) / w, 0, 1); v[k * 4 + 3] = lim((y + dy) / h, 0, 1);
    }
  }
  // perto de onde o braço se solta do tronco, o movimento some aos poucos (senão a manga quebra)
  freia(topos, lado) {
    const { nx, ny, w, h, fr } = this, D = Math.max(w, h) * .075, B = w * .03, sv = t => { t = lim(t, 0, 1); return t * t * (3 - 2 * t); }; fr.fill(0);
    for (const t of topos || []) { const a = t.x0 * w, b = t.x1 * w, y0 = t.y * h, s = t.s * lado; for (let j = 0; j <= ny; j++) { const d = (y0 - j / ny * h) * s; if (d < -h / ny * 1.5 || d > D) continue; const f = 1 - sv(d / D); for (let i = 0; i <= nx; i++) { const x = i / nx * w, z = f * sv(1 - Math.max(a - x, x - b, 0) / B), k = j * (nx + 1) + i; if (z > fr[k]) fr[k] = z; } } }
  }
  desloc(x, y) { const { nx, ny, w, h, d } = this, fx = lim(x / w * nx, 0, nx - .001), fy = lim(y / h * ny, 0, ny - .001), i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, k = j * (nx + 1) + i, r = []; for (const c of [0, 1]) r.push(mist(mist(d[k * 2 + c], d[k * 2 + 2 + c], a), mist(d[(k + nx + 1) * 2 + c], d[(k + nx + 2) * 2 + c], a), b)); return r; }
  // onde foi parar um ponto da imagem original
  leva(x, y) { let p = x, q = y; for (let i = 0; i < 8; i++) { const [a, b] = this.desloc(p, q); p = x - a; q = y - b; } return [p, q]; }
  // compõe o arrasto com o que já foi feito (não acumula dobra nem salto)
  arrasta(x, y, r, tipo, f, dx = 0, dy = 0) {
    const { nx, ny, w, h, man, gel } = this, W = nx + 1, i0 = Math.max(0, Math.floor((x - r) / w * nx)), i1 = Math.min(nx, Math.ceil((x + r) / w * nx)), j0 = Math.max(0, Math.floor((y - r) / h * ny)), j1 = Math.min(ny, Math.ceil((y + r) / h * ny)), novo = [];
    for (let j = j0; j <= j1; j++)for (let i = i0; i <= i1; i++) {
      const X = i / nx * w, Y = j / ny * h, a = X - x, b = Y - y, s = (a * a + b * b) / (r * r); if (s >= 1) continue; const k = j * W + i, g = (1 - s) * (1 - s);
      if (tipo === 'gelar') { gel[k] = Math.min(1, gel[k] + g * .6); continue; } if (tipo === 'soltar') { gel[k] *= 1 - g * .7; continue; } const q = g * (1 - gel[k]); if (tipo === 'restaurar') { novo.push(k, man[k * 2] * (1 - q * .12), man[k * 2 + 1] * (1 - q * .12)); continue; }
      let ex, ey; if (tipo === 'puxar') { ex = -dx * q * f; ey = -dy * q * f; } else { const z = (tipo === 'crescer' ? -1 : 1) * q * f * .02; ex = a * z; ey = b * z; }
      const fx = lim((X + ex) / w * nx, 0, nx - .001), fy = lim((Y + ey) / h * ny, 0, ny - .001), u = fx | 0, v = fy | 0, p = fx - u, t = fy - v, n = (v * W + u) * 2; const V = c => mist(mist(man[n + c], man[n + 2 + c], p), mist(man[n + W * 2 + c], man[n + W * 2 + 2 + c], p), t); novo.push(k, ex + V(0), ey + V(1));
    }
    for (let i = 0; i < novo.length; i += 3) { man[novo[i] * 2] = novo[i + 1]; man[novo[i] * 2 + 1] = novo[i + 2]; }
  }
  desenha(c) { return GL.roda('copia', [c], {}, c.width, c.height, this); }
}
const perfil = u => u < 1 ? 1 : u > 1.6 ? 0 : (t => 1 - t * t * (3 - 2 * t))((u - 1) / .6);
const OP = {
  // afina um membro por igual até a borda medida (meia) e para logo depois; perto: distância até o vizinho que não pode mexer
  membro: (a, b, meia, k, viz) => { const ux = b[0] - a[0], uy = b[1] - a[1], L = ux * ux + uy * uy || 1; return (x, y, o) => { const t = ((x - a[0]) * ux + (y - a[1]) * uy) / L; if (t < -.2 || t > 1.2) return; const e = Math.min(1, (t + .2) / .4, (1.2 - t) / .4), vx = x - a[0] - ux * t, vy = y - a[1] - uy * t, d = Math.hypot(vx, vy); let w = perfil(d / meia); if (!w) return; if (viz) { const q = viz(x, y); w *= lim((q - d) / (q + d) / .18, 0, 1); } w *= e * e * (3 - 2 * e) * k; o[0] += vx * w; o[1] += vy * w; }; },
  // tronco: N normal ao eixo, U ao longo do eixo
  tronco: (c, N, U, meia, H, k) => (x, y, o) => { const a = x - c[0], b = y - c[1], v = a * N[0] + b * N[1], w = perfil(Math.abs(v) / meia); if (!w) return; const l = a * U[0] + b * U[1], g = Math.exp(-l * l / (H * H)) * w * k * v; o[0] += N[0] * g; o[1] += N[1] * g; },
  // k>0 afina em torno do segmento a-b
  osso: (a, b, R, k, pontas = .12) => { const ux = b[0] - a[0], uy = b[1] - a[1], L = ux * ux + uy * uy || 1; return (x, y, o) => { const t = ((x - a[0]) * ux + (y - a[1]) * uy) / L; if (t < -pontas || t > 1 + pontas) return; const e = Math.min(1, (t + pontas) / (2 * pontas), (1 + pontas - t) / (2 * pontas)), vx = x - a[0] - ux * t, vy = y - a[1] - uy * t, s = (vx * vx + vy * vy) / (R * R); if (s >= 1) return; const w = (1 - s) * (1 - s) * e * e * (3 - 2 * e) * k; o[0] += vx * w; o[1] += vy * w; }; },
  // faixa horizontal: altura H (gaussiana), largura R
  faixa: (cx, cy, R, H, k) => (x, y, o) => { const v = x - cx, s = v * v / (R * R); if (s >= 1) return; const g = Math.exp(-((y - cy) ** 2) / (H * H)); o[0] += v * (1 - s) * (1 - s) * g * k; },
  // leva o que está em volta de (cx,cy) na direção (dx,dy), sem dobrar
  empurra: (cx, cy, R, dx, dy) => (x, y, o) => { const a = x - cx, b = y - cy, s = (a * a + b * b) / (R * R); if (s >= 1) return; const w = (1 - s) * (1 - s); o[0] -= dx * w; o[1] -= dy * w; },
  raio: (cx, cy, R, kx, ky = kx) => (x, y, o) => { const a = x - cx, b = y - cy, s = (a * a + b * b) / (R * R); if (s >= 1) return; const w = (1 - s) * (1 - s); o[0] += a * w * kx; o[1] += b * w * ky; },
  move: (cx, cy, R, dx, dy) => (x, y, o) => { const a = x - cx, b = y - cy, s = (a * a + b * b) / (R * R); if (s >= 1) return; const w = (1 - s) * (1 - s); o[0] -= dx * w; o[1] -= dy * w; }
};

/* ---------- remendo de manchas e preenchimento sem IA ---------- */
function remenda(c, x, y, r) {
  r = Math.max(4, Math.round(r)); const R = Math.ceil(r * 1.35), D = R * 2 + 1, X = Math.round(x) - R, Y = Math.round(y) - R, g = cx2(c, 1);
  const alvo = g.getImageData(X, Y, D, D), at = alvo.data; let melhor = null, bs = 1e18;
  const anel = []; for (let j = 0; j < D; j++)for (let i = 0; i < D; i++) { const q = Math.hypot(i - R, j - R); if (q > r && q <= R) anel.push(j * D + i); }
  for (const f of [2.1, 2.8, 3.6]) for (let a = 0; a < 12; a++) {
    const sx = Math.round(X + Math.cos(a * Math.PI / 6) * r * f), sy = Math.round(Y + Math.sin(a * Math.PI / 6) * r * f); if (sx < 0 || sy < 0 || sx + D > c.width || sy + D > c.height) continue;
    const s = g.getImageData(sx, sy, D, D).data; let e = 0, v = 0, m = 0;
    for (const k of anel) for (let q = 0; q < 3; q++) { const z = s[k * 4 + q] - at[k * 4 + q]; e += z * z; }
    e /= anel.length; for (let k = 0; k < D * D; k += 5) m += s[k * 4 + 1]; m /= D * D / 5; for (let k = 0; k < D * D; k += 5) v += (s[k * 4 + 1] - m) ** 2; e += v / (D * D / 5) * 2;
    if (e < bs) { bs = e; melhor = s; }
  }
  if (!melhor) return; const df = [0, 0, 0]; for (const k of anel) for (let q = 0; q < 3; q++)df[q] += at[k * 4 + q] - melhor[k * 4 + q];
  for (let j = 0; j < D; j++)for (let i = 0; i < D; i++) { const q = Math.hypot(i - R, j - R); if (q > R) continue; const w = lim((R - q) / (R - r * .75), 0, 1), k = (j * D + i) * 4; for (let z = 0; z < 3; z++)at[k + z] = mist(at[k + z], melhor[k + z] + df[z] / anel.length, w); }
  g.putImageData(alvo, X, Y); c.ver = (c.ver || 0) + 1;
}
// pirâmide "pull-push": preenche o que está transparente com a vizinhança
function preenche(c) {
  const niveis = [c]; let a = c; while (Math.min(a.width, a.height) > 2) { a = copia(a, Math.max(1, a.width / 2), Math.max(1, a.height / 2)); const d = cx2(a, 1), im = d.getImageData(0, 0, a.width, a.height); for (let i = 3; i < im.data.length; i += 4) if (im.data[i]) im.data[i] = Math.min(255, im.data[i] * 4); d.putImageData(im, 0, 0); niveis.push(a); }
  let r = niveis.pop(); while (niveis.length) { const n = niveis.pop(), t = copia(r, n.width, n.height); cx2(t).drawImage(n, 0, 0); r = t; } return r;
}
// realce de máscara de baixa resolução pelas bordas da foto (filtro guiado)
function refina(foto, m, w, h, lado = 640, rel = .012) {
  const e = lado / Math.max(foto.width, foto.height), W = Math.round(foto.width * Math.min(1, e)), H = Math.round(foto.height * Math.min(1, e));
  const f = cx2(copia(foto, W, H), 1).getImageData(0, 0, W, H).data, mc = cv(w, h), md = cx2(mc), mi = md.createImageData(w, h);
  for (let i = 0; i < w * h; i++) { mi.data[i * 4] = mi.data[i * 4 + 1] = mi.data[i * 4 + 2] = m[i] * 255; mi.data[i * 4 + 3] = 255; } md.putImageData(mi, 0, 0);
  const g = cx2(copia(mc, W, H), 1).getImageData(0, 0, W, H).data, N = W * H, I = new Float32Array(N), P = new Float32Array(N); for (let i = 0; i < N; i++) { I[i] = (f[i * 4] * .3 + f[i * 4 + 1] * .59 + f[i * 4 + 2] * .11) / 255; P[i] = g[i * 4] / 255; }
  const r = Math.max(2, Math.round(Math.max(W, H) * rel));
  const cx = A => { const B = new Float32Array(N), C = new Float32Array(N); for (let y = 0; y < H; y++) { let s = 0, n = 0; for (let x = -r; x < W; x++) { if (x + r < W) { s += A[y * W + x + r]; n++; } if (x - r - 1 >= 0) { s -= A[y * W + x - r - 1]; n--; } if (x >= 0) B[y * W + x] = s / n; } } for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let y = -r; y < H; y++) { if (y + r < H) { s += B[(y + r) * W + x]; n++; } if (y - r - 1 >= 0) { s -= B[(y - r - 1) * W + x]; n--; } if (y >= 0) C[y * W + x] = s / n; } } return C; };
  const mul = (A, B) => A.map((v, i) => v * B[i]), mI = cx(I), mP = cx(P), cIP = cx(mul(I, P)), cII = cx(mul(I, I)), A = new Float32Array(N), B = new Float32Array(N);
  for (let i = 0; i < N; i++) { A[i] = (cIP[i] - mI[i] * mP[i]) / (cII[i] - mI[i] * mI[i] + .0012); B[i] = mP[i] - A[i] * mI[i]; }
  const a = cx(A), b = cx(B), s = cv(W, H), sd = cx2(s), si = sd.createImageData(W, H); for (let i = 0; i < N; i++) { const v = lim((a[i] * I[i] + b[i] - .14) / .72, 0, 1); si.data[i * 4] = si.data[i * 4 + 1] = si.data[i * 4 + 2] = 255; si.data[i * 4 + 3] = v * 255; } sd.putImageData(si, 0, 0); return s;
}
const lerBlob = async b => { const u = URL.createObjectURL(b); try { const i = new Image(); i.src = u; await i.decode(); return i; } finally { setTimeout(() => URL.revokeObjectURL(u), 2000); } };
async function abreFoto(b, max = MAX_LADO) { const i = await lerBlob(b), e = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight)); return copiaImg(i, i.naturalWidth * e, i.naturalHeight * e); }
function copiaImg(i, w, h) { const c = cv(w, h), x = cx2(c); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); return c; }
const paraBlob = (c, t = 'image/png', q = .95) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('memória insuficiente para salvar')), t, q));
function temAlfa(c) { const d = cx2(copia(c, 64, 64), 1).getImageData(0, 0, 64, 64).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; }

/* ---------- corpo separado do fundo ---------- */
const alfa = (c, W, H) => { const d = cx2(copia(c, W, H), 1).getImageData(0, 0, W, H).data, o = new Uint8Array(W * H); for (let i = 0; i < o.length; i++)o[i] = d[i * 4 + 3]; return o; };
// Fundo completo: fora da pessoa é a foto original intacta; onde ela estava, espelha a textura vizinha.
function fundoSem(foto, pessoa) {
  const e = Math.min(1, 460 / Math.max(foto.width, foto.height)), W = Math.round(foto.width * e), H = Math.round(foto.height * e), a = alfa(pessoa, W, H), N = W * H, furo = new Uint8Array(N), R = 3;
  for (let y = 0; y < H; y++)for (let x = 0; x < W; x++) if (a[y * W + x] > 14) for (let j = -R; j <= R; j++)for (let i = -R; i <= R; i++) { const u = x + i, v = y + j; if (u >= 0 && v >= 0 && u < W && v < H) furo[v * W + u] = 1; }
  let vx = new Float32Array(N), vy = new Float32Array(N); for (let i = 0; i < N; i++) if (furo[i]) vx[i] = vy[i] = 1e4; const t = (k, x, y, i, j) => { const u = x + i, v = y + j; if (u < 0 || v < 0 || u >= W || v >= H) return; const n = v * W + u, p = vx[n] + i, q = vy[n] + j; if (p * p + 5 * q * q < vx[k] * vx[k] + 5 * vy[k] * vy[k]) { vx[k] = p; vy[k] = q; } };
  for (let r = 0; r < 2; r++) { for (let y = 0; y < H; y++) { for (let x = 0; x < W; x++) { const k = y * W + x; if (furo[k]) { t(k, x, y, -1, 0); t(k, x, y, 0, -1); t(k, x, y, -1, -1); t(k, x, y, 1, -1); } } for (let x = W - 1; x >= 0; x--) { const k = y * W + x; if (furo[k]) t(k, x, y, 1, 0); } } for (let y = H - 1; y >= 0; y--) { for (let x = W - 1; x >= 0; x--) { const k = y * W + x; if (furo[k]) { t(k, x, y, 1, 0); t(k, x, y, 0, 1); t(k, x, y, 1, 1); t(k, x, y, -1, 1); } } for (let x = 0; x < W; x++) { const k = y * W + x; if (furo[k]) t(k, x, y, -1, 0); } } }
  // confiança do espelho: cai no fundo do corpo e onde o espelho cairia em outra parte da pessoa
  let w = new Float32Array(N); const D = W * .16; for (let y = 0; y < H; y++)for (let x = 0; x < W; x++) { const k = y * W + x; if (!furo[k]) { w[k] = 1; continue; } const d = Math.hypot(vx[k], vy[k]), z = 2 + 1.5 / (d || 1), u = Math.round(x + z * vx[k]), v = Math.round(y + z * vy[k]); w[k] = u < 0 || v < 0 || u >= W || v >= H || furo[v * W + u] ? 0 : lim(2 - d / D * 2, 0, 1); }
  const media = A => { const B = A.slice(); for (let y = 1; y < H - 1; y++)for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (furo[k]) { let s = 0; for (let j = -1; j < 2; j++)for (let i = -1; i < 2; i++)s += A[k + j * W + i]; B[k] = s / 9; } } return B; }; for (let i = 0; i < 2; i++) { w = media(w); vx = media(vx); vy = media(vy); }
  const FW = foto.width, FH = foto.height, sx = W / FW, sy = H / FH, src = cx2(copia(foto), 1).getImageData(0, 0, FW, FH), o = src.data, s = new Uint8ClampedArray(o); // reserva: preenchimento liso
  const pe = Math.min(1, 700 / Math.max(FW, FH)), b = copia(foto, FW * pe, FH * pe), bx = cx2(b, 1), bi = bx.getImageData(0, 0, b.width, b.height); for (let y = 0; y < b.height; y++)for (let x = 0; x < b.width; x++) if (furo[Math.min(H - 1, y / b.height * H | 0) * W + Math.min(W - 1, x / b.width * W | 0)]) bi.data[(y * b.width + x) * 4 + 3] = 0; bx.putImageData(bi, 0, 0); const li = cx2(copia(preenche(b), FW, FH), 1).getImageData(0, 0, FW, FH).data;
  for (let y = 0; y < FH; y++) { const gy = lim((y + .5) * sy - .5, 0, H - 1.001), j = gy | 0, q = gy - j; for (let x = 0; x < FW; x++) { if (!furo[Math.min(H - 1, y * sy | 0) * W + Math.min(W - 1, x * sx | 0)]) continue; const gx = lim((x + .5) * sx - .5, 0, W - 1.001), i = gx | 0, p = gx - i, k = j * W + i, I = A => mist(mist(A[k], A[k + 1], p), mist(A[k + W], A[k + W + 1], p), q), ix = I(vx), iy = I(vy), f = 2 + 1.5 / Math.max(.5, Math.hypot(ix, iy)), u = lim(Math.round(x + f * ix / sx), 0, FW - 1), v = lim(Math.round(y + f * iy / sy), 0, FH - 1), n = (y * FW + x) * 4, m = (v * FW + u) * 4, z = furo[Math.min(H - 1, v * sy | 0) * W + Math.min(W - 1, u * sx | 0)] ? 0 : I(w); for (let c = 0; c < 3; c++)o[n + c] = mist(li[n + c], s[m + c], z); } }
  const r = cv(FW, FH); cx2(r).putImageData(src, 0, 0); return r;
}
