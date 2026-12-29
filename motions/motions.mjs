#!/usr/bin/env node
// Motions prontos do repositório. Nada é instalado sozinho: só quem roda este comando recebe.
//
//   node motions/motions.mjs instalar                 baixa a mídia de amostra (uma vez)
//   node motions/motions.mjs listar [busca]           mostra os modelos (id, nome, para que serve)
//   node motions/motions.mjs ver <id>                 efeitos do modelo, com tempo e prompt
//   node motions/motions.mjs criar <id> <pasta>       cria um projeto pronto para editar
//        [--video meu.mp4 --palavras words.json] [--inicio 12.5]   usa o seu vídeo e a sua fala
//   node motions/motions.mjs render <pasta> [saida.mp4]
//   node motions/motions.mjs importar <pasta>         guarda a SUA biblioteca só neste computador
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const RENDER = path.join(RAIZ, "portfolio", "render");
const ASSETS = path.join(RENDER, "assets");
const PRIVADOS = path.join(RAIZ, "motions", "privados");
const RAMO = "entregas/motions-midia";
const HF = "hyperframes@0.8.81";

const sair = (msg) => { console.error(msg); process.exit(1); };
const { pagina, carregar } = await import(pathToFileURL(path.join(RENDER, "pagina.mjs")).href);

const [cmd, ...resto] = process.argv.slice(2);
const op = {}, args = [];
for (let i = 0; i < resto.length; i++) {
  if (!resto[i].startsWith("--")) { args.push(resto[i]); continue; }
  const nome = resto[i].slice(2);
  if (!["video", "palavras", "inicio"].includes(nome)) sair(`Opção desconhecida: --${nome}`);
  if (resto[i + 1] === undefined) sair(`Faltou o valor de --${nome}`);
  op[nome] = resto[++i];
}

const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const temMidia = () => fs.existsSync(path.join(ASSETS, "words-professor.json"));
async function modelo(id) {
  const d = (await carregar()).find((x) => x.id === id);
  return d ?? sair(`Não existe o modelo "${id}". Veja os nomes com: node motions/motions.mjs listar`);
}
const arquivosDe = (dir) => fs.existsSync(dir)
  ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(dir, path.join(e.parentPath ?? e.path, e.name)))
  : [];

const comandos = {
  instalar() {
    if (temMidia()) return console.log("A mídia de amostra já está instalada.");
    const git = (...a) => execFileSync("git", ["-C", RAIZ, ...a], { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 28 });
    let lista;
    try {
      git("fetch", "-q", "--depth", "1", "origin", RAMO);
      lista = git("ls-tree", "--name-only", "FETCH_HEAD").toString().trim().split("\n");
    } catch (e) {
      sair(`Não consegui baixar a mídia (ramo ${RAMO}). Baixe o repositório com git clone, não por ZIP, e confira o seu acesso.\n${String(e.stderr ?? e).trim()}`);
    }
    fs.mkdirSync(ASSETS, { recursive: true });
    // O arquivo de palavras do professor marca a instalação completa: fica por último.
    lista.sort((a, b) => (a === "words-professor.json") - (b === "words-professor.json"));
    for (const nome of lista) fs.writeFileSync(path.join(ASSETS, nome), git("show", `FETCH_HEAD:${nome}`));
    console.log(`Pronto: ${lista.length} arquivos de amostra. Agora: node motions/motions.mjs listar`);
  },

  async listar() {
    const busca = semAcento(args.join(" "));
    const casa = (s) => semAcento(s).includes(busca);
    let grupo = "", n = 0;
    for (const d of (await carregar()).filter((d) => casa(`${d.id} ${d.grupo} ${d.titulo} ${d.desc}`)).sort((a, b) => b.grupo.localeCompare(a.grupo))) {
      if (d.grupo !== grupo) console.log(`\n${(grupo = d.grupo)}`);
      console.log(`  ${d.id.padEnd(22)} ${d.titulo}: ${d.desc}`);
      n++;
    }
    const meus = arquivosDe(PRIVADOS).filter(casa);
    if (meus.length) console.log(`\nSua biblioteca (só neste computador)\n${meus.map((f) => "  " + f).join("\n")}`);
    console.log(`\n${n} ${n === 1 ? "modelo" : "modelos"}${meus.length ? ` e ${meus.length} arquivos seus` : ""}.`);
  },

  async ver() {
    const d = await modelo(args[0] ?? sair("Diga qual modelo: ver <id>"));
    console.log(ficha(d));
  },

  async criar() {
    const [id, destino] = args;
    if (!id || !destino) sair("Uso: criar <id> <pasta> [--video meu.mp4 --palavras words.json] [--inicio 12.5]");
    const d = await modelo(id);
    if (!temMidia()) sair("Falta a mídia de amostra. Rode antes: node motions/motions.mjs instalar");
    const dir = path.resolve(destino);
    if (fs.existsSync(dir) && fs.readdirSync(dir).length) sair(`A pasta ${dir} já tem arquivos. Escolha outra.`);
    if (!!op.video !== !!op.palavras) sair("Use --video e --palavras juntos (o words.json sai de: python kit/transcribe.py meu.mp4).");
    let meu = null;
    if (op.video) {
      if (!d.seg) sair(`"${id}" não usa vídeo gravado nem narração. Crie sem --video.`);
      for (const f of [op.video, op.palavras]) if (!fs.existsSync(f)) sair(`Arquivo não encontrado: ${f}`);
      const inicio = Number(op.inicio ?? 0);
      if (!(inicio >= 0)) sair("--inicio precisa ser um número em segundos.");
      meu = { arquivo: "assets/meu-video" + path.extname(op.video).toLowerCase(), inicio, palavras: JSON.parse(fs.readFileSync(op.palavras, "utf8")) };
      if (!meu.palavras.some((w) => w.s >= inicio && w.s < inicio + (d.dur ?? 7))) sair(`Não há fala entre ${inicio} s e ${inicio + (d.dur ?? 7)} s nesse words.json.`);
    }
    const html = pagina(d, { meu, cheia: true });
    fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    for (const f of ["lib.css", "lib.js"]) fs.copyFileSync(path.join(RENDER, f), path.join(dir, f));
    fs.cpSync(path.join(RENDER, "fonts"), path.join(dir, "fonts"), { recursive: true });
    fs.cpSync(path.join(RENDER, "vendor"), path.join(dir, "vendor"), { recursive: true, filter: (f) => d.three || !/three\.|RoomEnv|RoundedBox/.test(path.basename(f)) });
    if (meu) fs.copyFileSync(op.video, path.join(dir, meu.arquivo));
    const amostras = [...new Set(html.match(/assets\/[\w.-]+/g) ?? [])].filter((a) => a !== meu?.arquivo);
    for (const a of amostras) fs.copyFileSync(path.join(RENDER, a), path.join(dir, a));
    fs.writeFileSync(path.join(dir, "MOTION.md"), ficha(d));
    console.log(`Projeto criado em ${dir}`);
    if (amostras.length) console.log(`Mídia de exemplo para trocar pela sua: ${amostras.join(", ")}`);
    console.log(`Os textos da tela são de exemplo: ajuste no index.html.\nRenderizar: node motions/motions.mjs render "${destino}"`);
  },

  render() {
    const dir = path.resolve(args[0] ?? sair("Uso: render <pasta> [saida.mp4]"));
    if (!fs.existsSync(path.join(dir, "index.html"))) sair(`Não achei index.html em ${dir}`);
    const saida = path.resolve(args[1] ?? path.join(dir, "final.mp4"));
    const partes = ["--yes", HF, "render", dir, "-o", saida, "-f", "30", "-w", "4", "--quiet"];
    // No Windows o npx é um .cmd e precisa do shell; por isso as aspas nos caminhos.
    const r = process.platform === "win32"
      ? spawnSync(`npx ${partes.map((p) => `"${p}"`).join(" ")}`, { stdio: "inherit", shell: true })
      : spawnSync("npx", partes, { stdio: "inherit" });
    if (r.status !== 0 || !fs.existsSync(saida)) sair("O render falhou. Veja a mensagem acima.");
    console.log(`Vídeo pronto: ${saida}`);
  },

  importar() {
    const de = path.resolve(args[0] ?? sair("Uso: importar <pasta com a sua biblioteca>"));
    if (!fs.existsSync(de) || !fs.statSync(de).isDirectory()) sair(`Pasta não encontrada: ${de}`);
    const para = path.join(PRIVADOS, path.basename(de));
    fs.cpSync(de, para, { recursive: true });
    console.log(`${arquivosDe(para).length} arquivos guardados em motions/privados/. Essa pasta fica fora do git: não vai para o repositório.`);
  },
};

function ficha(d) {
  const s = (n) => n.toFixed(1).replace(".", ",") + " s";
  return `# ${d.titulo} (${d.id})\n\n${d.grupo} · ${s(d.dur ?? 7)}${d.seg ? " · usa vídeo ou narração" : ""}\n\n${d.desc}\n\n${(d.efeitos ?? []).map((e) => `## ${e.nome} (${s(e.de)} a ${s(e.ate)})\n\n${e.prompt}\n`).join("\n")}`;
}

if (!Object.hasOwn(comandos, cmd ?? "")) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 10).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
  process.exit(cmd ? 1 : 0);
}
await comandos[cmd]();
