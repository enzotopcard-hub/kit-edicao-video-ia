// Modelos abertos rodando no aparelho. Nada da foto sai daqui.
const IA = (() => {
  const R = 'ia/', TAM = { 'vision_wasm_internal.wasm': 9574032, 'selfie_multiclass.tflite': 16371837, 'face_landmarker.task': 3758596, 'pose_landmarker.task': 5777746, 'u2netp.onnx': 4574861, 'migan.onnx': 28079181, 'realesr.onnx': 4866417, 'ort-wasm-simd-threaded.wasm': 11246032 };
  const guard = {}; let aviso = () => { };
  const uma = (k, f) => guard[k] || (guard[k] = f().catch(e => { delete guard[k]; throw e; }));
  async function baixa(n, rot) {
    const r = await fetch(R + n); if (!r.ok) throw new Error('não consegui carregar ' + rot);
    const L = r.body?.getReader(); if (!L) return new Uint8Array(await r.arrayBuffer());
    const p = []; let t = 0; for (; ;) { const { done, value } = await L.read(); if (done) break; p.push(value); t += value.length; aviso(rot, Math.min(1, t / TAM[n])); }
    const u = new Uint8Array(t); let o = 0; for (const x of p) { u.set(x, o); o += x.length; } return u;
  }
  const visao = () => uma('visao', async () => {
    const m = await import(new URL(R + 'vision_bundle.mjs', document.baseURI).href), w = await baixa('vision_wasm_internal.wasm', 'motor de visão');
    let bin = URL.createObjectURL(new Blob([w], { type: 'application/wasm' })); try { await fetch(bin); } catch { bin = new URL(R + 'vision_wasm_internal.wasm', document.baseURI).href; }
    return { m, fs: { wasmLoaderPath: new URL(R + 'vision_wasm_internal.js', document.baseURI).href, wasmBinaryPath: bin } };
  });
  const cria = (k, cls, arq, rot, op) => uma(k, async () => { const { m, fs } = await visao(), b = await baixa(arq, rot); aviso('preparando ' + rot, 1); return m[cls].createFromOptions(fs, { baseOptions: { modelAssetBuffer: b, delegate: 'CPU' }, runningMode: 'IMAGE', ...op }); });
  const ort_ = () => uma('ort', async () => {
    if (!self.ort) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = R + 'ort.wasm.min.js'; s.onload = ok; s.onerror = () => no(new Error('motor de IA bloqueado')); document.head.append(s); });
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = (await baixa('ort-wasm-simd-threaded.wasm', 'motor de IA')).buffer; ort.env.wasm.wasmPaths = { mjs: new URL(R + 'ort-wasm-simd-threaded.mjs', document.baseURI).href }; return ort;
  });
  const sessao = (n, rot) => uma(n, async () => { const o = await ort_(), b = await baixa(n, rot); aviso('preparando ' + rot, 1); await pausa(); return o.InferenceSession.create(b, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' }); });
  const pausa = () => new Promise(r => setTimeout(r, 30));
  const pts = l => l.map(p => [p.x, p.y]);
  return {
    aviso(f) { aviso = f; },
    async rosto(c) { const t = await cria('rosto', 'FaceLandmarker', 'face_landmarker.task', 'leitura do rosto', { numFaces: 5 }); const r = t.detect(copia(c, ...cabe(c, 1024))); return r.faceLandmarks.map(pts); },
    async poses(c) { const t = await cria('pose', 'PoseLandmarker', 'pose_landmarker.task', 'leitura do corpo', { numPoses: 5 }); const r = t.detect(copia(c, ...cabe(c, 1024))); return r.landmarks.map(l => l.map(p => [p.x, p.y, p.visibility ?? 1])); },
    // máscaras: pessoa, cabelo, pele (corpo+rosto), roupa
    async partes(c) {
      const t = await cria('partes', 'ImageSegmenter', 'selfie_multiclass.tflite', 'separação de pele, cabelo e fundo', { outputCategoryMask: false, outputConfidenceMasks: true });
      const r = t.segment(copia(c, ...cabe(c, 768))), k = r.confidenceMasks.map(m => m.getAsFloat32Array().slice()), w = r.confidenceMasks[0].width, h = r.confidenceMasks[0].height; r.close?.();
      const f = (...i) => { const o = new Float32Array(w * h); for (const j of i) for (let q = 0; q < o.length; q++)o[q] += k[j][q]; return o; };
      const pes = k[0].map(v => 1 - v); let s = 0; for (const v of pes) s += v > .5;
      return { achou: s / pes.length > .01, pessoa: refina(c, pes, w, h), cabelo: refina(c, k[1], w, h), pele: refina(c, f(2, 3), w, h), roupa: refina(c, k[4], w, h) };
    },
    async objeto(c) {
      const s = await sessao('u2netp.onnx', 'recorte de objetos'), N = 320, d = cx2(copia(c, N, N), 1).getImageData(0, 0, N, N).data, x = new Float32Array(3 * N * N); let mx = 1; for (let i = 0; i < d.length; i++)if (i % 4 < 3 && d[i] > mx) mx = d[i];
      const M = [.485, .456, .406], D = [.229, .224, .225]; for (let i = 0; i < N * N; i++)for (let q = 0; q < 3; q++)x[q * N * N + i] = (d[i * 4 + q] / mx - M[q]) / D[q];
      aviso('recortando', 1); await pausa(); const r = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, N, N]) }), o = r[s.outputNames[0]].data; let a = 1e9, b = -1e9; for (const v of o) { if (v < a) a = v; if (v > b) b = v; }
      return refina(c, Float32Array.from(o, v => (v - a) / (b - a + 1e-6)), N, N, 800, .008);
    },
    // m: canvas com alfa = o que apagar
    async apaga(c, m0) {
      // passa um pouco da borda marcada, para não sobrar contorno do objeto
      const m = cv(m0.width, m0.height), g = cx2(m), R = Math.max(2, Math.max(m.width, m.height) / 150); for (let i = 0; i < 12; i++) g.drawImage(m0, Math.cos(i * Math.PI / 6) * R, Math.sin(i * Math.PI / 6) * R); g.drawImage(m0, 0, 0);
      const W = c.width, H = c.height, md = cx2(copia(m, W, H), 1).getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = 0, y1 = 0;
      for (let y = 0; y < H; y++)for (let x = 0; x < W; x++)if (md[(y * W + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < x0) return copia(c);
      const s = await sessao('migan.onnx', 'apagador inteligente'), lado = Math.min(Math.max(W, H), Math.max(256, Math.max(x1 - x0, y1 - y0) * 2.2)), qx = lim((x0 + x1 - lado) / 2, 0, Math.max(0, W - lado)), qy = lim((y0 + y1 - lado) / 2, 0, Math.max(0, H - lado)), qw = Math.min(lado, W), qh = Math.min(lado, H), e = Math.min(1, 512 / Math.max(qw, qh)), w = Math.max(64, Math.round(qw * e)), h = Math.max(64, Math.round(qh * e));
      const a = cv(w, h), ax = cx2(a, 1); ax.drawImage(c, qx, qy, qw, qh, 0, 0, w, h); const b = cv(w, h), bx = cx2(b, 1); bx.drawImage(m, qx / W * m.width, qy / H * m.height, qw / W * m.width, qh / H * m.height, 0, 0, w, h);
      const d = ax.getImageData(0, 0, w, h).data, k = bx.getImageData(0, 0, w, h).data, N = w * h, im = new Uint8Array(3 * N), mk = new Uint8Array(N); for (let i = 0; i < N; i++) { for (let q = 0; q < 3; q++)im[q * N + i] = d[i * 4 + q]; mk[i] = k[i * 4 + 3] > 20 ? 0 : 255; }
      aviso('reconstruindo a área', 1); await pausa(); const r = (await s.run({ image: new ort.Tensor('uint8', im, [1, 3, h, w]), mask: new ort.Tensor('uint8', mk, [1, 1, h, w]) })).result.data, o = ax.createImageData(w, h); for (let i = 0; i < N; i++) { for (let q = 0; q < 3; q++)o.data[i * 4 + q] = r[q * N + i]; o.data[i * 4 + 3] = 255; } ax.putImageData(o, 0, 0);
      const z = cv(W, H), zx = cx2(z); zx.imageSmoothingQuality = 'high'; const bm = borra(m, Math.max(2, W / 500)); zx.drawImage(bm, 0, 0, W, H); zx.globalCompositeOperation = 'lighter'; zx.drawImage(m, 0, 0, W, H); zx.globalCompositeOperation = 'source-in'; zx.drawImage(a, qx, qy, qw, qh); const f = copia(c); cx2(f).drawImage(z, 0, 0); return f;
    },
    // aumenta 4x em blocos; devolve no tamanho pedido
    async hd(c, alvo, cancelou = () => false) {
      const s = await sessao('realesr.onnx', 'melhoria HD'), T = 128, B = 8, W = c.width, H = c.height, out = cv(W * alvo, H * alvo), ox = cx2(out), P = T - 2 * B, nx = Math.ceil(W / P), ny = Math.ceil(H / P); ox.imageSmoothingQuality = 'high'; let n = 0;
      for (let j = 0; j < ny; j++)for (let i = 0; i < nx; i++) {
        if (cancelou()) throw new Error('cancelado'); const t = cv(T, T), tx = cx2(t, 1), x = i * P - B, y = j * P - B; tx.drawImage(c, -x, -y); if (x < 0 || y < 0 || x + T > W || y + T > H) { const g = tx.getImageData(0, 0, T, T), q = new Uint8ClampedArray(g.data); for (let v = 0; v < T; v++)for (let u = 0; u < T; u++) { const sx = lim(u, Math.max(0, -x), Math.min(T, W - x) - 1), sy = lim(v, Math.max(0, -y), Math.min(T, H - y) - 1); for (let z = 0; z < 4; z++)g.data[(v * T + u) * 4 + z] = q[(sy * T + sx) * 4 + z]; } tx.putImageData(g, 0, 0); }
        const d = tx.getImageData(0, 0, T, T).data, f = new Float32Array(3 * T * T); for (let q = 0; q < T * T; q++)for (let z = 0; z < 3; z++)f[z * T * T + q] = d[q * 4 + z] / 255;
        const r = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', f, [1, 3, T, T]) }), o = r[s.outputNames[0]].data, S = T * 4, u = cv(S, S), ux = cx2(u), im = ux.createImageData(S, S); for (let q = 0; q < S * S; q++) { for (let z = 0; z < 3; z++)im.data[q * 4 + z] = lim(o[z * S * S + q], 0, 1) * 255; im.data[q * 4 + 3] = 255; } ux.putImageData(im, 0, 0);
        const w = Math.min(P, W - i * P), h = Math.min(P, H - j * P); ox.drawImage(u, B * 4, B * 4, w * 4, h * 4, i * P * alvo, j * P * alvo, w * alvo, h * alvo); aviso('melhorando em HD', ++n / (nx * ny)); await pausa();
      }
      if (temAlfa(c)) { ox.globalCompositeOperation = 'destination-in'; ox.drawImage(c, 0, 0, out.width, out.height); } return out;
    }
  };
  function cabe(c, m) { const e = Math.min(1, m / Math.max(c.width, c.height)); return [c.width * e, c.height * e]; }
})();
// Sem IA: pele por cor (YCbCr)
function peleCor(c) {
  const e = Math.min(1, 480 / Math.max(c.width, c.height)), w = Math.round(c.width * e), h = Math.round(c.height * e), d = cx2(copia(c, w, h), 1).getImageData(0, 0, w, h).data, m = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], cb = 128 - .169 * r - .331 * g + .5 * b, cr = 128 + .5 * r - .419 * g - .081 * b; const q = ((cb - 108) / 19) ** 2 + ((cr - 152) / 17) ** 2; m[i] = r > 45 && r > b ? lim(1.6 - q, 0, 1) : 0; } return refina(c, m, w, h);
}
