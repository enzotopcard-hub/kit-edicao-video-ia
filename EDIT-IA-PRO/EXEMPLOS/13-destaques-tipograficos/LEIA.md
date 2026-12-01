# Exemplo 13 · Fala curta com destaques tipográficos

**Tipo:** receita 13 de `references/modelos.md` (Fala curta com destaques tipográficos), montada só com a peça pronta
`lettering` do catálogo (`references/lettering.md` e `references/animacao-catalogo.md`, peça 12), sem cena própria.
**Arquivo:** `exemplo.mp4` · 1080x1920 · 30 qps · 10,8 s · -14 LUFS.

## Fonte

- `video-de-teste.mp4` (35 s, vertical, o André falando, tirado do bruto do reel "uma IA editou"), de **0,59 a 11,50 s**
  do bruto, em 4 trechos (0,59-2,04 · 2,14-5,63 · 5,82-7,94 · 9,27-11,50).
- Fala usada: "Eu gravei esse vídeo uma vez só, errei, gaguejei, repeti frase e você não viu nada disso, porque quem editou
  esse vídeo não fui eu, foi uma IA que roda aqui no meu computador." Um raciocínio só: começo (uma vez só), problema
  (errei, gaguejei), virada (você não viu nada, não fui eu) e conclusão (foi uma IA no meu computador).
- Saíram no corte: a primeira vez de "foi uma IA," (8,10 a 8,68 s; ele repete a expressão e a segunda é a inteira) e o
  "e" colado no fim de "computador" (puxa a frase seguinte, "olha só o que ela fez").
- Mais 1,5 s de fim parado (`segura_fim`) depois da última palavra, para a conclusão ficar à vista.
- A abertura é a mesma fala do exemplo 07 (resposta com cartão, feita com cenas sob medida). Aqui a letra grande é a peça
  pronta do catálogo e a fala vai até "no meu computador": dá para comparar o sob medida com o pronto.
- **Aceleração: não.** A voz está na velocidade original; só as pausas saíram (9,27 s de fala no corte = soma dos trechos).

## O que a skill fez neste exemplo

- Corte pela onda: 4 trechos, 9,27 s, nenhum silêncio de 0,25 s ou mais (conferido no arquivo final com
  `respiros.py --fim-parado`: nenhum; o fim parado de 1,55 s não conta).
- Três expressões ditas, uma de cada vez, no alto, acima da cabeça, com a peça `lettering` em estilo `bloco`
  (Montserrat 900 em caixa alta, branca, contorno roxo escuro, a palavra que manda no lilás do estilo papelaria):

  | tempo | na tela | destaque |
  |---|---|---|
  | 00:01,50 a 00:03,55 | ERREI, GAGUEJEI | GAGUEJEI |
  | 00:03,76 a 00:05,55 | NÃO VIU NADA | NADA |
  | 00:07,14 ao fim | FOI UMA IA + apoio "no meu computador" (entra em 00:08,46) | IA |

  Lidas sozinhas e em sequência: "errei, gaguejei → não viu nada → foi uma IA, no meu computador".
- Cada expressão se escreve letra por letra já no lugar final (a negação "NÃO" nunca aparece sozinha trocando o sentido),
  dá um pulinho quando termina de chegar e sai subindo com fade antes da próxima entrar. Entre a 1ª e a 2ª o quadro fica
  limpo 0,21 s; entre a 2ª e a 3ª, 1,6 s, só com a legenda.
- Cada uma fica uns 1 s ou mais completa na tela antes de sair (0,96 s, 1,22 s e 1,69 s; a peça confere e não avisou).
- Os tempos de entrada vêm da onda do áudio (`palavras_na_onda.py`), em segundos no `projeto.json`: o Whisper adiantava 16
  das 34 palavras do corte em 0,05 a 0,26 s ("foi" em 0,08 s, "editou" em 0,23 s).
- Legenda `discreta` no peito, só fora dos destaques: "Eu gravei esse vídeo", "uma vez só", "editou esse vídeo", "não fui
  eu". Onde a letra grande está na tela, a legenda sai (nunca a mesma frase grande e pequena ao mesmo tempo).
- Tamanhos: a letra grande tem de 82 a 92 px (o maior que cabe numa linha entre x 164 e 916 sem descer para o rosto), o
  apoio 46 px e a legenda 44 px. Texto entre y 240 e 427 e entre x 164 e 916, dentro da zona segura do Reels. Nada em
  cima dos olhos, da boca ou das mãos (folha de quadros do arquivo final).
- 4 efeitos sonoros (pop-hand, Woven SFX), com o pico no quadro em que cada expressão termina de chegar: -18,5 dBFS nos
  dois primeiros, -15 na conclusão ("IA") e -20 na entrada do apoio. Desvio medido abaixo de 1 ms.
- Trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, a partir do segundo 0,5 da faixa, 23 dB abaixo da
  voz, abaixando 7,6 dB quando ele fala. Volume final -14 LUFS (13,98), pico -1,74 dBTP.
- Montado com o `modelo-projeto` atual da skill (commit `81a13c1`, peças do catálogo sem animação de escala). Render
  final: 33,5 s para os 10,8 s em qualidade de entrega, com placa de vídeo. Lint e check sem nenhum aviso.

## O que já existia na entrada

- Só o vídeo bruto.
- Da skill: a peça `lettering`, as fontes Montserrat (OFL, em `projeto/assets/fontes`) e o efeito pop-hand do Woven SFX
  (CC0, licença em `projeto/assets/sfx`).
- A trilha "City Loop" (CC0), da pasta `exemplos/_trilhas-cc0`.
- Nada foi gerado por IA nem pago.

## O que este exemplo NÃO prova

- Quatro expressões. A fala é rápida: cada expressão precisa de uns 0,6 s para se escrever, 1 s de leitura e 0,25 s para
  sair, e a próxima entra na palavra dela. "Uma vez só" termina 0,16 s antes de "errei" e "não fui eu" termina 0,2 s
  antes de "foi uma IA", então as duas ficaram na legenda.
- Cada palavra da expressão entrando na hora em que é dita. A peça escreve a expressão inteira em uns 0,6 s a partir da
  primeira palavra: "GAGUEJEI" aparece uns 0,4 s antes de ele dizer. O apoio também entra de uma vez só (palavra a
  palavra a cada 0,06 s), e "computador" aparece uns 0,3 s antes da fala.
- Legenda em tudo o que ele fala. Enquanto a letra grande está lendo, a legenda some, e ficam sem texto na tela "repeti
  frase e você", "disso, porque quem" e "que roda aqui" (10 das 34 palavras).
- A legenda com até 3 palavras. Aqui ela vai até 4 ("Eu gravei esse vídeo"): com 3, o "só" de "uma vez só" sumia da
  legenda (o build tira palavra de até 2 letras isolada por pausa).
- O texto parado até o último quadro. A conclusão fica completa de 00:08,8 a 00:10,52 e se apaga nos últimos 0,25 s.
- Que ele disse "uma IA": o Whisper escreve "um IA" (a fala junta as duas palavras). A leitura "uma IA" é a mesma dos
  exemplos 07 e 12; ouça antes de usar como prova de fidelidade.
- O estilo `manuscrito`, a `chamada`, a posição `base` ou `meio` e o lettering dentro da moldura.
- Letra enorme: com o rosto perto da câmera, o espaço livre acima da cabeça limita a uma linha de 82 a 92 px.
- Resultado de anúncio ou de retenção.

## Pedido que a pessoa faria

```
Edita esse vídeo como fala curta com destaques grandes, até 12 segundos: escolhe as expressões que contam a ideia, cada uma grande no alto na hora em que eu falo e saindo antes da próxima, legenda pequena no resto, um pop em cada uma e trilha baixinha.
```

## A pasta projeto/

Projeto HyperFrames usado (criado com `python3 '<SKILL>/modelo-projeto/build.py' novo`). O `index.html` já está montado:
`python3 build.py hf render --quality delivery --output renders/final.mp4` funciona direto nele.

- `projeto.json`: tela cheia, a legenda discreta (`max_palavras` 4, `max_letras` 20), as 3 peças `lettering`, os 4 sons, a
  correção "um IA" → "uma IA" e o `segura_fim` de 1,5 s. O campo `"skill"` está vazio: escreva nele a pasta da skill (o
  build avisa enquanto estiver vazio).
- `compositions/errei.html`, `nada.html` e `ia.html`: as peças que o build gera do `projeto.json` (não edite à mão).
  `compositions/cenas/2d` e `3d`: os kits que vêm com o modelo, sem uso aqui.
- `edit/`: o corte (`cut.mp4`, `edl_manual.json`, `edl.json`, `cut_timeline.json`), a transcrição do corte, o rosto medido,
  as palavras medidas na onda e o `project.md` com as decisões. Com ela, `python3 build.py completo` remonta igual
  (conferido: `index.html` e as três peças saíram idênticos). Para cortar de novo, o `edl_manual.json` aponta para
  `video-de-teste.mp4` dentro de `projeto/edit` (o vídeo bruto não vem no exemplo).
- `eventos.json` (o pop mais forte na conclusão e o pop baixo do apoio), `sons_sugeridos.json` e `plano_sfx.json`: o plano de
  sons. `padrao.json`: o padrão deste vídeo para o próximo.
- A trilha não vem na pasta: ela foi mixada depois do render com o `helpers/mixar_trilha.py` ("City Loop", CC0,
  `--inicio-trilha 0.5 --abaixo-da-voz 23`).
