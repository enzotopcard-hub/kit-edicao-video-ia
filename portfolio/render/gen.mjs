// Gera e renderiza as amostras do portfólio.
// Uso: node gen.mjs [id|grupo ...] [--so-html] [--forcar]
//   sem argumentos: renderiza todas as que ainda não têm saída.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { SEG, pagina, carregar } from "./pagina.mjs";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(AQUI, "..", "saida");
const HF = "C:/Users/Enzo/Desktop/editar-videos-com-ia/kit/template"; // onde o hyperframes 0.8.81 está instalado
fs.mkdirSync(path.join(SAIDA, "v"), { recursive: true });
fs.mkdirSync(path.join(SAIDA, "p"), { recursive: true });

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
