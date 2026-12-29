// Transforma um modelo de demos/*.mjs em página do HyperFrames. Usado pelo gen.mjs e pelo comando motions/motions.mjs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));

// Trechos de fala (tempo no arquivo base). Palavras saem da transcrição.
export const SEG = {
  P1: ["professor", 23.9, 30.9],
  P2: ["professor", 30.98, 37.0],
  P3: ["professor", 37.0, 43.6],
  P4: ["professor", 43.64, 51.1],
  P5: ["professor", 52.2, 59.3],
  P6: ["professor", 67.82, 74.2],
  P7: ["professor", 81.02, 88.7],
  P8: ["professor", 3.1, 9.5],
  P9: ["professor", 7.06, 13.44],
  C1: ["cientista", 10.1, 17.96],
  C2: ["cientista", 18.6, 26.5],
  C3: ["cientista", 27.44, 33.2],
  C4: ["cientista", 50.56, 57.72],
  C5: ["cientista", 33.38, 36.8],
  PL: ["professor", 45.6, 53.6],
  PA: ["professor", 67.82, 76.0],
};

// Fala usada no modelo: a da amostra (SEG) ou a da própria pessoa.
// meu = { arquivo, inicio, palavras: [{ w, s, e }] }, com `arquivo` já dentro da pasta do projeto.
const cache = {};
function fonte(seg, meu) {
  if (meu) return { arquivo: meu.arquivo, s: meu.inicio, palavras: meu.palavras };
  const [base, s] = SEG[seg];
  cache[base] ??= JSON.parse(fs.readFileSync(path.join(AQUI, `assets/words-${base}.json`), "utf8"));
  return { arquivo: `assets/base-${base}.mp4`, s, palavras: cache[base] };
}

function palavras(f, dur) {
  return f.palavras
    .filter((w) => w.s >= f.s - 0.05 && w.s < f.s + dur - 0.15)
    .map((w) => ({ w: w.w, s: +(w.s - f.s).toFixed(3), e: +Math.min(w.e - f.s, dur).toFixed(3) }));
}

function camada(f, dur, extra = "") {
  return `<div id="cam" class="cam"><div id="zoom" class="zoom"><video id="v" class="clip" src="${f.arquivo}" data-media-start="${f.s}" data-start="0" data-duration="${dur}" data-track-index="1" muted playsinline ${extra}></video></div></div>`;
}
function voz(f, dur) {
  return `<audio id="voz" src="${f.arquivo}" data-media-start="${f.s}" data-start="0" data-duration="${dur}" data-track-index="9" data-volume="1"></audio>`;
}

// cheia: entrega em 1080x1920 (a amostra do portfólio sai em 540x960).
export function pagina(d, { meu = null, cheia = false } = {}) {
  const dur = d.dur ?? 7;
  const f = d.seg ? fonte(d.seg, meu) : null;
  const W = f ? palavras(f, dur) : [];
  const corpo = typeof d.html === "function" ? d.html({ camada: (x) => camada(f, dur, x), dur, W }) : d.html ?? "";
  const video = d.seg && d.video !== false && !corpo.includes('id="v"') ? camada(f, dur) : "";
  const audio = d.seg && d.audio !== false ? voz(f, dur) : "";
  let fsrc = typeof d.js === "function" ? d.js.toString() : null;
  if (fsrc && !/^(function|\(|async)/.test(fsrc)) fsrc = "function " + fsrc.replace(/^js\s*/, "js");
  const js = fsrc ? `(${fsrc})();` : d.js ?? "";
  const modulo = d.three ? `<script type="importmap">{"imports":{"three":"./vendor/three.module.js","three/addons/":"./vendor/"}}</script>` : "";
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="lib.css">
${cheia ? "<style>html,body,#root{width:1080px;height:1920px}#stage{transform:none}</style>\n" : ""}<style>${d.css ?? ""}</style>
</head><body>
<div id="root" data-composition-id="main" data-start="0" data-width="${cheia ? 1080 : 540}" data-height="${cheia ? 1920 : 960}" data-duration="${dur}" data-fps="30">
<div id="stage" class="${d.fundo ?? ""}">
${video}
${corpo}
</div>
${audio}
</div>
${modulo}
<script src="vendor/gsap.min.js"></script>
<script src="vendor/DrawSVGPlugin.min.js"></script>
<script src="vendor/CustomEase.min.js"></script>
<script src="vendor/MorphSVGPlugin.min.js"></script>
<script>window.W=${JSON.stringify(W)};window.D=${dur};</script>
<script src="lib.js"></script>
${d.three ? `<script type="module">${js}\nwindow.__timelines.main=tl;</script>` : `<script>${js}\nwindow.__timelines.main=tl;</script>`}
</body></html>`;
}

export async function carregar() {
  const lista = [];
  for (const f of fs.readdirSync(path.join(AQUI, "demos")).filter((x) => x.endsWith(".mjs")).sort()) {
    const m = await import("./demos/" + f);
    m.default.forEach((d, i) => lista.push({ ...d, grupo: d.grupo ?? m.grupo, ordem: lista.length }));
  }
  return lista;
}
