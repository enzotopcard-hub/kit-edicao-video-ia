# Exemplo 05 · Aula com tela e câmera

**Tipo:** modelo 5 de `references/modelos.md` (tutorial de ferramenta: o aluno vê onde clicar e o que digitar).
**Arquivo:** `exemplo.mp4` · 1920x1080 · 30 qps · 8,33 s · -14 LUFS.

## Fonte

- Gravação do OBS `AULA_2026-09-27_0323/fonte_mic/AULA_0323_mix.mp4` do André, de **109,93 s a 118,80 s**.
- Fala usada: "pra ativar skill, você precisa fazer isso aqui, ó. Dar um barra e colocar o nome da skill. Sala de
  Corte. Aí você consegue ativar skill."
- **Aceleração: não.** Saíram só três respiros curtos (0,10 s, 0,30 s e 0,13 s). A pausa de 0,9 s antes de "Sala de Corte"
  ficou de propósito: é ele digitando na tela (aula não acelera a ação que o aluno precisa acompanhar).

## O que a skill fez neste exemplo

- Corte pela onda com o trecho da digitação marcado para não ser partido (`"dry": false`).
- Primeiro o quadro inteiro do OBS (tela e câmera) para situar; em "isso aqui" a caixa de texto ganha um realce;
  depois o zoom vai até ela, e a câmera vira uma janelinha no canto.
- Um realce por vez, só onde houve ação de verdade: a caixa onde ele digita "/", a sugestão "Sala De Corte" quando
  ela aparece, e a skill escolhida. Nenhum cursor desenhado.
- Rótulo do passo "PASSO 3 · ATIVAR A SKILL" (a aula instala a skill, abre um chat novo e depois ativa).
- Volta ao quadro inteiro depois que a interface responde.
- Legenda embaixo, fora da caixa de texto.
- Dado pessoal borrado quadro a quadro: barra lateral com projetos e conversas, título da conversa, nome do projeto
  no título e no seletor, a lista com as habilidades pessoais e o menu de projetos que abre no fim. Os borrões ficam
  dentro da caixa que dá o zoom, então acompanham o zoom. Conferido com OCR em todos os 250 quadros do arquivo
  final: nenhum nome de projeto ou conversa legível.
- Som: um clique em cada realce e um whoosh leve em cada zoom (5 sons); trilha 24,0 dB abaixo da voz, com duck.

## O que já existia na entrada

- A gravação do OBS com a tela e a câmera lado a lado (o layout é do André).
- O jeito de borrar a barra lateral (`edit/blur_graph.txt` do projeto dele): a região foi medida de novo aqui.
- A trilha "Electronic Synth", de Pro Sensory (Alex McCulloch, OpenGameArt), CC0, domínio público,
  a partir do segundo 43,6 da faixa. Nada foi gerado ou pago.

## O que este exemplo NÃO prova

- A aula inteira: abertura com a pessoa em tela cheia, espera acelerada com contador e fechamento com o resultado.
- Zoom num botão clicado com o mouse: aqui a ação é digitação.
- O menu que abre ao digitar "/" aparece borrado, porque a lista mostra habilidades e projetos pessoais. Numa aula
  gravada com uma conta limpa, esse menu apareceria legível.
- A nitidez de uma gravação de tela em resolução cheia: a tela do OBS tem 1262 px de largura, e o zoom de 2,1x deixa
  o texto legível, mas macio.

## Pedido que a pessoa faria

```
Edita a aula da pasta [PASTA DA AULA] em 16:9, mostra a tela inteira primeiro e depois dá zoom onde eu digito, com o nome do passo, e esconde qualquer dado pessoal; amostra primeiro com um passo.
```

## A pasta projeto/

Projeto HyperFrames usado (cópia do `modelo-projeto` da skill). O `index.html` já está montado: `npx hyperframes
render` funciona direto nele. Para montar de novo com o `build.py` é preciso a pasta `edit` do corte ao lado.

- `compositions/cenas/s01_passo.html`: a cena sob medida (zoom, borrões, realces, câmera em janelinha, rótulo).
  `gerar_cenas.py` escreve essa cena; os tempos de cada borrão estão lá, com o que cada um esconde.
- `assets/cut.mp4` desta pasta **já vem borrado** nas mesmas regiões, para o zip não levar os nomes pessoais. O
  projeto de trabalho usou o corte original com o borrão por cima (o resultado na tela é o mesmo).
- A trilha não vem na pasta; foi mixada depois do render com o `helpers/mixar_trilha.py`.
