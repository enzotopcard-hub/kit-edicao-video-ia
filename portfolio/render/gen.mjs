// Gera e renderiza as amostras do portfólio.
// Uso: node gen.mjs [id|grupo ...] [--so-html] [--forcar]
//   sem argumentos: renderiza todas as que ainda não têm saída.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(AQUI, "..", "saida");
const HF = "C:/Users/Enzo/Desktop/editar-videos-com-ia/kit/template"; // onde o hyperframes 0.8.81 está instalado
fs.mkdirSync(path.join(SAIDA, "v"), { recursive: true });
fs.mkdirSync(path.join(SAIDA, "p"), { recursive: true });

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

const WORDS = {
  professor: JSON.parse(fs.readFileSync(path.join(AQUI, "assets/words-professor.json"), "utf8")),
  cientista: JSON.parse(fs.readFileSync(path.join(AQUI, "assets/words-cientista.json"), "utf8")),
};

function palavras(seg, dur) {
  const [base, s] = SEG[seg];
  return WORDS[base]
    .filter((w) => w.s >= s - 0.05 && w.s < s + dur - 0.15)
    .map((w) => ({ w: w.w, s: +(w.s - s).toFixed(3), e: +Math.min(w.e - s, dur).toFixed(3) }));
}

function camada(seg, dur, extra = "") {
  const [base, s] = SEG[seg];
  return `<div id="cam" class="cam"><div id="zoom" class="zoom"><video id="v" class="clip" src="assets/base-${base}.mp4" data-media-start="${s}" data-start="0" data-duration="${dur}" data-track-index="1" muted playsinline ${extra}></video></div></div>`;
}
function voz(seg, dur) {
  const [base, s] = SEG[seg];
  return `<audio id="voz" src="assets/base-${base}.mp4" data-media-start="${s}" data-start="0" data-duration="${dur}" data-track-index="9" data-volume="1"></audio>`;
}

function pagina(d) {
  const dur = d.dur ?? 7;
  const W = d.seg ? palavras(d.seg, dur) : [];
  const corpo = typeof d.html === "function" ? d.html({ camada: (x) => camada(d.seg, dur, x), dur, W }) : d.html ?? "";
  const video = d.seg && d.video !== false && !corpo.includes('id="v"') ? camada(d.seg, dur) : "";
  const audio = d.seg && d.audio !== false ? voz(d.seg, dur) : "";
  let fsrc = typeof d.js === "function" ? d.js.toString() : null;
  if (fsrc && !/^(function|\(|async)/.test(fsrc)) fsrc = "function " + fsrc.replace(/^js\s*/, "js");
  const js = fsrc ? `(${fsrc})();` : d.js ?? "";
  const modulo = d.three ? `<script type="importmap">{"imports":{"three":"./vendor/three.module.js","three/addons/":"./vendor/"}}</script>` : "";
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="lib.css">
<style>${d.css ?? ""}</style>
</head><body>
<div id="root" data-composition-id="main" data-start="0" data-width="540" data-height="960" data-duration="${dur}" data-fps="30">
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

async function carregar() {
  const lista = [];
  for (const f of fs.readdirSync(path.join(AQUI, "demos")).filter((x) => x.endsWith(".mjs")).sort()) {
    const m = await import("./demos/" + f);
    m.default.forEach((d, i) => lista.push({ ...d, grupo: d.grupo ?? m.grupo, ordem: lista.length }));
  }
  return lista;
}

const args = process.argv.slice(2);
const soHtml = args.includes("--so-html");
const forcar = args.includes("--forcar");
const alvos = args.filter((a) => !a.startsWith("--"));
const demos = await carregar();
fs.writeFileSync(path.join(SAIDA, "catalogo.json"), JSON.stringify(demos.map(({ id, grupo, titulo, desc, dur, seg, efeitos, prompt }) => ({ id, grupo, titulo, desc, dur: dur ?? 7, base: seg ? SEG[seg][0] : null, efeitos: efeitos ?? [], prompt })), null, 1));

const escolhidos = demos.filter((d) => !alvos.length || alvos.includes(d.id) || alvos.includes(d.grupo));
for (const d of escolhidos) {
  const final = path.join(SAIDA, "v", d.id + ".mp4");
  if (!forcar && !alvos.includes(d.id) && fs.existsSync(final)) continue;
  fs.writeFileSync(path.join(AQUI, "index.html"), pagina(d));
  if (soHtml) { console.log("html:", d.id); continue; }
  const bruto = path.join(AQUI, "renders", d.id + ".mp4");
  fs.mkdirSync(path.dirname(bruto), { recursive: true });
  const t0 = Date.now();
  try {
    execFileSync("npx", ["--no-install", "hyperframes", "render", AQUI, "-o", bruto, "--quiet", "-w", "4"], { cwd: HF, stdio: ["ignore", "ignore", "pipe"], shell: true });
  } catch (e) {
    console.log("FALHOU", d.id, String(e.stderr || e).slice(-800));
    continue;
  }
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", bruto, "-vf", "scale=540:960", "-c:v", "libx264", "-preset", "slow", "-crf", String(d.crf ?? 30), "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "64k", "-ac", "1", "-movflags", "+faststart", final]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String((d.poster ?? 0.45) * (d.dur ?? 7)), "-i", final, "-frames:v", "1", "-vf", "scale=360:640", "-q:v", "5", path.join(SAIDA, "p", d.id + ".jpg")]);
  console.log(`ok ${d.id} ${((Date.now() - t0) / 1000).toFixed(0)}s ${(fs.statSync(final).size / 1024).toFixed(0)}KB`);
}
