# Exemplo 06 · VSL com momentos animados

**Tipo:** receita 6 de `references/modelos.md` (VSL com momentos animados). 9:16, 1080x1920, 7,6 s. A receita aceita 9:16 ou
16:9; ficou em 9:16 porque a gravação é vertical e virar 16:9 cortaria a imagem.

**Fonte**
- `video-de-teste.mp4` (35 s, o André falando, tirado do bruto do reel "uma IA editou"), de 15,03 a 24,95 s, em 6 trechos
  (15,03-16,12 · 16,23-17,25 · 18,11-19,76 · 20,49-21,77 · 22,09-24,03 · 24,26-24,95). Fala: "Primeiro, ela ouviu tudo o que
  eu falei, palavra por palavra, achou cada erro, cada pausa, cada ééé e cortou."
- O "ééé" é o André dando o exemplo de propósito: ficou, porque é fala.

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda: tirou os respiros entre as frases (9,9 s da fonte viraram 7,6 s), sem cortar palavra.
- A pessoa em tela cheia como fio condutor, com legenda discreta (frase curta, fonte de texto, fundo escuro leve), no lugar da
  legenda grande de anúncio.
- Um momento forte animado: no corte antes de "achou" a tela vira moldura e aparece uma faixa que representa a fala. Em
  "erro", "pausa" e "ééé" os pedaços correspondentes acendem em vermelho com a etiqueta da palavra; em "cortou" o vermelho some
  e os pedaços que sobraram se juntam (o mesmo objeto muda de estado, sem cartões novos).
- Efeitos só no momento animado (whoosh grande na moldura, bipe em cada achado, whoosh no "cortou") e trilha 24 dB abaixo da
  voz ("muito baixa", como pede a receita), com duck. Volume final -14 LUFS.
- A legenda discreta e a faixa são cenas sob medida (`projeto/compositions/cenas/`).

**O que já existia na entrada**
- Só o vídeo falado.
- Trilha "Electronic Synth", de Pro Sensory (Alex McCulloch, OpenGameArt), CC0, domínio público, a partir do
  segundo 69 da faixa. Efeitos: Woven SFX (CC0), da pasta da skill.

**O que este exemplo NÃO prova**
- A faixa é um esquema ilustrativo: a posição e o tamanho de cada pedaço não são medidas deste vídeo, e não há número na tela.
- Não mede resultado de venda nem de retenção de VSL.
- Não é um antes e depois, e não mostra uma VSL longa: é um momento forte de 7,6 s. Numa VSL de verdade, o resto do vídeo fica
  com a pessoa e a legenda discreta, e as animações entram uma a cada 30 a 60 s.
- Termina logo depois do "cortou" (o resultado fica parado uns 0,3 s); a volta à tela cheia viria na frase seguinte.

**O pedido que a pessoa faria**
"Edita esse trecho da VSL com legenda discreta e, quando eu falo 'achou cada erro, cada pausa, cada ééé e cortou', mostra a
minha fala virando uma faixa que acende o que sai e se fecha no 'cortou'."

**Projeto:** `projeto/` é o projeto HyperFrames usado. A pasta `projeto/edit` tem o corte, a transcrição e o rosto medido, então
`python3 build.py completo` remonta igual.
