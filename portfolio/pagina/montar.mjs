// Monta saida/index.html a partir do catálogo e copia as fontes da página.
// Só entram no catálogo da página os modelos que já têm vídeo renderizado.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(AQUI, "..", "saida");
const cat = JSON.parse(fs.readFileSync(path.join(SAIDA, "catalogo.json"), "utf8"))
  .filter((d) => fs.existsSync(path.join(SAIDA, "v", d.id + ".mp4")) && fs.existsSync(path.join(SAIDA, "p", d.id + ".jpg")))
  .map(({ id, grupo, titulo, desc, dur, efeitos, prompt }) => ({ id, grupo, titulo, desc, dur, efeitos, ...(prompt ? { prompt } : {}) }));
const ORDEM = ["Gerado do zero · 2D animado", "Gerado do zero · 3D", "Gerado do zero · narrado sem rosto", "Gerado do zero · anúncio", "Gerado do zero · telas e conversas", "Edição · legendas", "Edição · ganchos", "Edição · animações nos momentos fortes", "Edição · corte e enquadramento", "Edição · recorte da pessoa"];
const pos = (g) => { const i = ORDEM.indexOf(g); return i < 0 ? 99 : i; };
cat.sort((a, b) => pos(a.grupo) - pos(b.grupo));
const html = fs.readFileSync(path.join(AQUI, "modelo.html"), "utf8").replace("/*CATALOGO*/[]", JSON.stringify(cat).replace(/</g, "\\u003c"));
fs.writeFileSync(path.join(SAIDA, "index.html"), html);
fs.mkdirSync(path.join(SAIDA, "f"), { recursive: true });
for (const f of ["Geist-Medium", "Geist-SemiBold", "Geist-Bold", "Geist-Black"]) fs.copyFileSync(path.join(AQUI, "..", "render", "fonts", f + ".woff2"), path.join(SAIDA, "f", f + ".woff2"));
const mb = fs.readdirSync(path.join(SAIDA, "v")).reduce((a, f) => a + fs.statSync(path.join(SAIDA, "v", f)).size, 0) / 1048576;
console.log(`${cat.length} modelos, ${cat.reduce((a, d) => a + d.efeitos.length, 0)} efeitos, vídeos ${mb.toFixed(1)} MB`);
