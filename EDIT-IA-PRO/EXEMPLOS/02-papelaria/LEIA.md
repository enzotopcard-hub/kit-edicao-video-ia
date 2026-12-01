# Exemplo 02 · Anúncio papelaria

**Tipo:** receita 2 de `references/modelos.md` (Anúncio papelaria). 9:16, 1080x1920, 8,2 s.

**Fonte**
- `video-de-teste.mp4` (35 s, o André falando, tirado do bruto do reel "uma IA editou"), de 0,45 a 8,79 s, em 4 trechos
  (0,45-2,08 · 2,14-5,70 · 5,81-8,07 · 8,07-8,79). Fala: "Eu gravei esse vídeo uma vez só, errei, gaguejei, repeti frase e
  você não viu nada disso, porque quem editou esse vídeo não fui eu, foi uma IA."

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda: tirou o silêncio do começo e os respiros entre as frases (8,3 s da fonte viraram 8,2 s), sem cortar palavra.
- Gancho: etiqueta de papel em cima da cabeça, com a frase se escrevendo à mão palavra por palavra ("eu gravei esse vídeo
  / uma vez só") e marca-texto amarelo em "uma vez só". É a legenda papelaria deste trecho.
- Explicação: no corte a tela vira moldura com papel quadriculado lilás e a pessoa num quadro. Num papel, "Errei",
  "Gaguejei" e "Repeti frase" entram cada um na sua palavra; a nota à mão "e você não viu nada disso" se escreve junto com a
  fala e, em "nada disso", os três itens são riscados (o mesmo papel muda de estado).
- Volta à tela cheia no corte, com uma segunda etiqueta à mão: "quem editou?", o "eu" entra riscado em "não fui eu" e "uma IA"
  é escrito ao lado com marca-texto.
- 5 efeitos sonoros casados com o movimento (pop nas etiquetas, whoosh grande na moldura, risco nos itens riscados, pop em
  "uma IA") e trilha 22 dB abaixo da voz, com duck. Volume final -14 LUFS.
- As três peças são cenas sob medida (`projeto/compositions/cenas/`), no visual papelaria do modelo (Montserrat e Caveat).

**O que já existia na entrada**
- Só o vídeo falado. Nenhuma foto, print ou notificação.
- Trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, a partir do segundo 31 da faixa. Efeitos:
  Woven SFX (CC0), da pasta da skill.

**O que este exemplo NÃO prova**
- Não mede resultado de anúncio.
- Não é um antes e depois.
- Não mostra as polaroides nem as notificações da receita: não havia fotos reais nem prints da vida dele no material do
  exemplo, e a receita proíbe foto de banco. Também não tem chamada (a fala do trecho não tem).

**O pedido que a pessoa faria**
"Edita esse vídeo no estilo papelaria: escreve à mão em cima da minha cabeça, e quando eu listo o que errei me põe numa
moldura com papel quadriculado e risca a lista quando eu falo 'nada disso'."

**Projeto:** `projeto/` é o projeto HyperFrames usado. A pasta `projeto/edit` tem o corte, a transcrição e o rosto medido, então
`python3 build.py completo` remonta igual.
