# Exemplo 07 · Resposta a uma pergunta com cartão

**Tipo:** receita 7 de `references/modelos.md` (Resposta a uma pergunta). 9:16, 1080x1920, 8,2 s.

**Fonte**
- `video-de-teste.mp4` (35 s, o André falando, tirado do bruto do reel "uma IA editou"), de 0,45 a 8,79 s, em 4 trechos
  (0,45-2,08 · 2,14-5,70 · 5,81-8,07 · 8,07-8,79). Resposta: "Eu gravei esse vídeo uma vez só, errei, gaguejei, repeti frase e
  você não viu nada disso, porque quem editou esse vídeo não fui eu, foi uma IA."
- **A pergunta do cartão ("Você grava várias vezes?") foi escrita para este exemplo.** Não é pergunta de um seguidor: os
  comentários baixados do reel dele (`reel-DdxkNFnNC6L`) só têm "Edit pro", nenhuma pergunta. Por isso o cartão diz só
  "PERGUNTA", sem nome, foto ou @.

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda: tirou o silêncio do começo e os respiros entre as frases (8,3 s da fonte viraram 8,2 s), sem cortar palavra.
- Cartão branco com sombra leve e a pergunta em fonte de texto, no alto, longe de olhos, boca e mãos; fica parado enquanto
  ele começa a responder e se recolhe para o alto antes da primeira lista.
- A resposta em tela cheia, com dois destaques da própria fala, um de cada vez, em lettering no estilo aprovado do André
  (Montserrat 900 branca e lilás com contorno, Caveat amarela): "ERREI, GAGUEJEI, REPETI FRASE" (cada palavra bate na sua
  hora) e a síntese "NÃO FUI EU, foi uma IA" (a negação entra junto com a palavra). A legenda normal fica no miolo e some onde
  o lettering escreve a fala.
- 5 efeitos sonoros casados com o movimento (som de mensagem no cartão, whoosh na saída dele, batidas no lettering, impacto no
  "IA") e trilha 22 dB abaixo da voz, com duck. Volume final -14 LUFS.
- Cartão e letterings são cenas sob medida (`projeto/compositions/cenas/`).

**O que já existia na entrada**
- Só o vídeo falado.
- Trilha "Electronic Synth", de Pro Sensory (Alex McCulloch, OpenGameArt), CC0, domínio público, a partir do
  segundo 99 da faixa. Efeitos: Woven SFX (CC0), da pasta da skill.

**O que este exemplo NÃO prova**
- Não é resposta a uma pergunta real de cliente: a pergunta foi escrita para o exemplo.
- Não mede resultado de engajamento.
- Não é um antes e depois. A síntese "foi uma IA" chega no fim da fala e fica pouco tempo parada (o vídeo acaba ali).

**O pedido que a pessoa faria**
"Edita esse vídeo como resposta à pergunta 'Você grava várias vezes?': mostra a pergunta num cartão no começo, depois me deixa
em tela cheia e destaca 'errei, gaguejei, repeti frase' e 'não fui eu, foi uma IA', um de cada vez."

**Projeto:** `projeto/` é o projeto HyperFrames usado. A pasta `projeto/edit` tem o corte, a transcrição e o rosto medido, então
`python3 build.py completo` remonta igual.
