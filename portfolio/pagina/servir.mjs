// Servidor local da página do portfólio (com Range, para o vídeo poder avançar e voltar).
// Uso: node pagina/servir.mjs [porta]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "saida");
const TIPOS = { ".html": "text/html; charset=utf-8", ".mp4": "video/mp4", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json" };
const porta = Number(process.argv[2] || 4870);

http.createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (rel.endsWith("/")) rel += "index.html";
  const arq = path.join(RAIZ, rel);
  if (!arq.startsWith(RAIZ) || !fs.existsSync(arq) || fs.statSync(arq).isDirectory()) { res.writeHead(404); return res.end(); }
  const tam = fs.statSync(arq).size, tipo = TIPOS[path.extname(arq)] || "application/octet-stream";
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
  if (m) {
    const ini = m[1] ? +m[1] : tam - +m[2], fim = m[1] && m[2] ? +m[2] : tam - 1;
    res.writeHead(206, { "Content-Type": tipo, "Content-Range": `bytes ${ini}-${fim}/${tam}`, "Accept-Ranges": "bytes", "Content-Length": fim - ini + 1 });
    return fs.createReadStream(arq, { start: ini, end: fim }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": tipo, "Content-Length": tam, "Accept-Ranges": "bytes" });
  fs.createReadStream(arq).pipe(res);
}).listen(porta, () => console.log(`portfólio em http://localhost:${porta}`));
