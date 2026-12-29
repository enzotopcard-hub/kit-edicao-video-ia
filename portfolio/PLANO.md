# Portfólio de modelos de vídeo

Pedido (14/12/2026): um artifact de portfólio com uma amostra de 5 a 10 s de **cada** modelo que o kit sabe fazer,
com prompt copiável de cada efeito no segundo em que ele aparece. Depois o Enzo pediu o foco principal nos modelos
de **geração** (vídeo feito do zero, 2D e 3D), não só de edição.

## Como está montado

- `render/demos/*.mjs`: cada arquivo é um grupo (`export const grupo`) com a lista de modelos
  (`{ id, titulo, desc, seg, dur, video, fundo, three, css, html, js, efeitos: [{ nome, de, ate, prompt }] }`).
  `seg` escolhe o trecho de fala em `SEG` (`gen.mjs`); `video: false` usa só a voz; `three: true` carrega o three.js.
  Os grupos `Gerado do zero · …` vêm primeiro na página; `Edição · …` depois.
- `render/gen.mjs`: escreve `render/index.html` de cada modelo, renderiza com o hyperframes 0.8.81 de
  `Desktop/editar-videos-com-ia/kit/template` e comprime para `saida/v/<id>.mp4` e `saida/p/<id>.jpg`;
  grava `saida/catalogo.json`. Uso: `node render/gen.mjs [id|grupo ...] [--forcar] [--so-html]`.
- `render/lib.js` / `lib.css`: palco 1080x1920 reduzido para 540x960, `blocos()` (legenda por grupos), `legSimples()`,
  `t("palavra")` (tempo da palavra na transcrição), `entra/sai`.
- `pagina/modelo.html` + `pagina/montar.mjs`: geram `saida/index.html` com o catálogo embutido (player com trilhos
  de efeito, "Na tela em X s", copiar prompt do efeito e do modelo). `node pagina/servir.mjs` serve local na 4870
  (com Range, para o vídeo avançar).

## Mídia (fora do git)

`fontes/`, `render/assets/`, `render/renders/` e `saida/` ficam fora do repositório. Para refazer:

- Vídeos base do Wikimedia Commons: `Interview with a Teacher - Glen Caruso.webm` (CC0) e
  `NASA Interview Opportunity … Lesley Ott 2023EarthDay Interview.webm` (domínio público). Créditos das imagens em
  `creditos.tsv`.
- Bases: recorte 608:1080:656:0 → 540x960; professor 0–100 s; cientista a partir de 15 s, 58 s.
- Transcrição: `kit/transcribe.py` (faster-whisper large-v3-turbo, `--lang en`) → `render/assets/words-*.json`.
- Recorte da pessoa: `npx hyperframes remove-background <trecho.mp4> -o pessoa-*.webm --quality best`
  (professor 37,0 s + 6,6 s; cientista 10,1 s + 7,5 s).
- Batida dos anúncios: gerada com `ffmpeg aevalsrc` (ver histórico do commit).

## Cuidados

- Texto por cima das pessoas reais não pode virar fala, opinião ou endosso delas: nada de preço ou produto
  "delas"; dados fictícios marcados como exemplo; nome e cargo só o que elas disseram.
- Publicação: `publish_files` (máx. 256 arquivos, 64 MB). Vídeos em crf 30, ~0,5 MB cada.
- Publicado como artifact "Portfólio de vídeo com IA" (slug 07dc2eb8-d9bd-4bdb-b170-ed4db02befc3): 110 modelos, 57 gerados do zero e 53 de edição. Para republicar: `node render/gen.mjs`, `node pagina/montar.mjs` e `publish_files` com o slug.
- `render/pagina.mjs` monta a página de um modelo e é usado pelo `gen.mjs` e pelo comando `motions/motions.mjs`.
  A mídia de amostra (domínio público e CC0) está no ramo `entregas/motions-midia`; o comando `instalar` baixa.
