# Exemplo 04 · Promo horizontal com objetos na mão

**Tipo:** modelo 4 de `references/modelos.md` (promo 16:9 com a pessoa gesticulando e coisas aparecendo nas mãos).
**Arquivo:** `exemplo.mp4` · 1920x1080 · 30 qps · 9,30 s · -14 LUFS.

## Fonte

- `DJI_0033.MP4` do André (pasta `Criativos/Anúncios/DJI_0033`), de **15,97 s a 27,46 s** do bruto.
- Fala usada: "Aqui você consegue ver animações, efeitos sonoros. Eu posso colocar aqui a logo do ChatGPT e ele vai
  acompanhar. Eu consigo também colocar uma trilha sonora no fundo,"
- **Aceleração: não.** A voz está na velocidade original; só os respiros saíram.

## O que a skill fez neste exemplo

- Corte pela onda: 3 frases, 5 trechos, 9,30 s, nenhum silêncio de 0,25 s ou mais, conferência do corte sem aviso.
- Blocos numerados 01/03, 02/03, 03/03 no lado livre da tela, com kicker em caixa alta e título com ponto laranja.
- 01/03: "Animações" entra letra por letra na palavra; em "efeitos" a mesma peça muda de estado para
  "Efeitos sonoros." com barras que seguem o espectro medido da própria voz naquele trecho.
- Punch-in no corte de "efeitos sonoros" (1,08 para 1,2) e um recuo no corte de "e ele vai acompanhar" (esconde as
  emendas).
- 02/03: a logo nasce na mão em "logo" e segue a palma quadro a quadro (rastreio de mãos do MediaPipe, com mola).
- 03/03: a pessoa encolhe para uma moldura à direita, o vídeo fora dela fica desfocado, e o painel "Trilha sonora."
  acende em "trilha"; as barras seguem o espectro medido da própria City Loop a partir do quadro em que ela entra
  (7,95 s do vídeo, segundo 44,06 da faixa).
- Legenda só no trecho da logo (nos outros a cena já escreve a fala).
- 6 efeitos sonoros (Woven, CC0), um por animação, com o pico no quadro do movimento.
- Trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, entrando em "trilha"
  (7,95 s), 22 dB abaixo da voz, com duck.

## O que já existia na entrada

- O vídeo bruto e a ideia da logo acompanhando a mão (pedido original do André para o DJI_0033).
- A logo do ChatGPT em PNG, que o André já tinha usado antes. Ela aparece no vídeo, mas o arquivo não vai junto
  (é marca da OpenAI).
- A trilha "City Loop" (CC0), baixada do OpenGameArt. Nada foi gerado ou pago neste exemplo.

## O que este exemplo NÃO prova

- O vídeo inteiro de 60 a 120 s, a abertura com título grande e o cartão final: é um trecho do meio.
- A saída da moldura e a volta para a tela cheia: o exemplo termina dentro do bloco 03, que continua no vídeo inteiro.
- A moldura aqui dura 2,7 s porque o trecho acaba; no vídeo inteiro ela fica de 4 a 12 s.
- Objeto preso na mão com a mão saindo do quadro: neste trecho a mão fica sempre visível.

## Pedido que a pessoa faria

```
Edita o vídeo da pasta [PASTA DO VÍDEO] em 16:9, formato original, dinâmico: zooms nas ênfases, blocos numerados, e quando eu falo da logo ela aparece na minha mão e acompanha; a logo está em [PASTA DAS LOGOS]; trilha baixinha entrando quando eu falo "trilha". Amostra primeiro.
```

## A pasta projeto/

Projeto HyperFrames usado (cópia do `modelo-projeto` da skill). O `index.html` já está montado: `npx hyperframes
render` funciona direto nele. Para montar de novo com o `build.py` é preciso a pasta `edit` do corte ao lado
(`"edit": "../edit"`), que não vem no exemplo.

- `projeto.json`: blocos, legenda, logo na mão e os 6 sons.
- `compositions/cenas/`: as 3 cenas sob medida; `gerar_cenas.py` escreve essas cenas com as barras medidas.
- `eventos.json` e `plano_sfx.json`: o plano de sons.
- A trilha não vem na pasta: ela foi mixada depois do render com o `helpers/mixar_trilha.py` ("City Loop", CC0,
  `--entrada-em 7.95 --inicio-trilha 44.06`).
- A logo do ChatGPT aparece no vídeo, mas o arquivo dela não vai junto (marca da OpenAI). O `projeto.json` e o
  `compositions/logo.html` continuam apontando para `assets/logo-chatgpt.png`: para renderizar de novo, ponha ali
  uma logo sua em PNG quadrado (ou troque o nome nos dois arquivos).
