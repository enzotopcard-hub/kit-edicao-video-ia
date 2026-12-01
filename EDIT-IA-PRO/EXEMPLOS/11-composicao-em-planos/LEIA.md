# Exemplo 11 · Composição em planos (2,5D)

**Tipo:** receita 11 de `references/modelos.md` (Composição em planos). 9:16, 1080x1920, 9,5 s.

**Fonte**
- `video-de-teste.mp4` (35 s, o André falando, tirado do bruto do reel "uma IA editou").
- Fala de 2,13 a 13,30 s, em 4 trechos (2,13-5,70 · 5,80-8,07 · 9,23-11,73 · 12,10-13,30): "Errei, gaguejei, repeti
  frase e você não viu nada disso, porque quem editou esse vídeo não fui eu, foi uma IA que roda aqui no meu computador
  e olha só o que ela fez." A primeira tomada de "foi uma IA," (8,1 s), que parou no meio, saiu; ficou a última inteira.

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda, com a tomada repetida tirada.
- Portão do recorte: teste de 5 s (00:04,5 a 00:09,5 do corte, com as mãos se mexendo) antes de pôr qualquer coisa
  atrás dele, conferido em fundo branco, preto e na própria cena, e o canal de transparência medido no arquivo. Está
  em `teste-do-recorte/`.
- 00:00 a 00:05: tela cheia com legenda (presença).
- Em "foi uma IA" (00:06): "UMA IA" entra letra por letra atrás da cabeça, entre o vídeo e a pessoa recortada, e
  desliza devagar de lado (peça `atras_da_pessoa` do catálogo).
- Em "aqui no meu computador" (00:07): um computador desenhado entra no plano da frente, na frente do corpo, longe do
  rosto e da mão que aponta, e anda mais que a palavra de trás (a diferença de movimento é o que dá profundidade). Cena
  sob medida `projeto/compositions/cenas/s03_frente.html`.
- As camadas saem uma de cada vez (primeiro o computador, depois a palavra) e em "olha só o que ela fez" volta a câmera
  original com legenda. A legenda some enquanto os planos estão na tela.
- 3 efeitos sonoros (batida no pouso da palavra, pop no computador, whoosh na saída) e trilha 23 dB abaixo da voz, com
  duck. Volume final -14 LUFS.

**O que já existia na entrada**
- Só o vídeo bruto. O recorte da pessoa foi feito aqui, no computador, sem serviço pago.
- Trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, a partir do segundo 9,2 da faixa. Efeitos:
  Woven SFX (CC0), da pasta da skill.

**O que este exemplo NÃO prova**
- Não é 3D: é composição 2,5D em camadas (vídeo, palavra, pessoa recortada, objeto na frente). O fundo e a pessoa são o
  mesmo vídeo, então eles se mexem juntos; só a palavra e o objeto andam em medidas diferentes.
- O recorte aguentou este fundo (parede rosa, cabelo curto, camiseta escura). Cabelo comprido e solto, fundo parecido
  com a pele ou pessoa andando não foram testados.
- O computador é um desenho que ilustra a fala, não é o computador dele.
- Não mede resultado de anúncio.

**O pedido que a pessoa faria**
"No vídeo da pasta, quando eu falo 'foi uma IA', põe UMA IA grande atrás de mim, com profundidade, e quando eu falo 'no
meu computador' um computador na frente. Primeiro me mostra o teste do recorte de uns 5 segundos. Depois volta pra
câmera normal."

**Projeto:** `projeto/` é o projeto HyperFrames usado (`projeto.json`, a cena da frente, a pessoa recortada em
`assets/pessoa.webm`, `eventos.json` e `plano_sfx.json`). A pasta `projeto/edit` tem o corte, a transcrição e o rosto
medido, então `python3 build.py amostra 0 9.53` remonta igual. O `edl_manual.json` aponta para
`video-de-teste.mp4` dentro de `projeto/edit` (o vídeo bruto não vem no exemplo; para cortar de novo, ponha ele ali).
