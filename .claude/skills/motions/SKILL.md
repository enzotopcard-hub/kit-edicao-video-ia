---
name: motions
description: Usa um dos motions prontos do repositório (2D, 3D, narrado, anúncio, legenda, gancho, animação) no vídeo da pessoa. Só roda quando ela digita /motions.
argument-hint: "[o que você quer ou o id do modelo]"
disable-model-invocation: true
---

# /motions

Pedido da pessoa: $ARGUMENTS

Rode tudo na raiz do repositório.

1. `node motions/motions.mjs instalar` (só baixa na primeira vez).
2. Sem pedido: rode `listar`, mostre os grupos com 2 ou 3 exemplos de cada e pergunte qual ela quer. Com pedido:
   ache o modelo com `listar <palavra>` e confira com `ver <id>`. Se dois servirem, diga qual você escolheu e por quê.
3. Crie o projeto na pasta do vídeo (`produtos/<nome>/videos/<AAAA-MM-DD-tema>/`) ou, sem produto, em `meus-motions/`:
   - gerado do zero: `criar <id> <pasta>`
   - com o vídeo ou a narração dela: `python kit/transcribe.py <video> --out words.json` e depois
     `criar <id> <pasta> --video <video> --palavras words.json --inicio <segundo>`
4. Edite o `index.html`: troque os textos e a mídia de exemplo pelos dela e amarre cada animação à palavra que ela
   fala (`t("palavra")`). Nada de número, preço ou nome que ela não disse. `MOTION.md` explica cada efeito.
5. Olhe os quadros antes do render: `npx --yes hyperframes@0.8.81 snapshot <pasta> --at 1,3,5 --no-end`.
6. `node motions/motions.mjs render <pasta>` e entregue o MP4.

## Biblioteca comprada ou própria

`node motions/motions.mjs importar <pasta>` guarda em `motions/privados/`, que fica só no computador da pessoa e
aparece no `listar`. Use como referência para os vídeos dela. Nunca faça commit, envie para um ramo nem copie esse
conteúdo para outra pasta do repositório: a licença é de quem comprou.
