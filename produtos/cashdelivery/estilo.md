# Estilo de vídeo — CashDelivery

> Escolha a partir de `estilos/catalogo-de-estilos.md`. O que não for definido aqui segue as
> regras de ouro do `CLAUDE.md` (Apple minimalista, legenda em blocos de até 3 palavras).

## Já testado
- Narrado sem rosto com voz sintética, nas versões original, 3D, traço e traço v3 (Brejetuba, 04–06/11/2026).

## Formato principal
- [ ] Pessoa falando para a câmera
- [x] Narrado sem rosto, voz sintética **bem natural** (definido em 12/11/2026)
- [ ] Misto: pessoa + cenas de corte num estilo narrado

## Estilos escolhidos (máx. 3, para criar identidade)
1. **Cartão** (igual a `produtos/private-label-comercial/videos/2026-11-11-cartao-da-sua-loja/`): título no topo,
   cards de interface que se montam passo a passo, legenda embaixo. Usar em tudo que for explicativo.
2. **Foto real da cidade**: abre e fecha o vídeo (identidade local). Só com foto de uso liberado.
3. **Prints reais do app** (`Vídeos/CashDelivery/*.jpg`) dentro de um celular, para mostrar o produto.

## Identidade visual
- Fundo: claro (`#f5f5f7`), como no Private Label
- Cor de destaque (uma só): a definir pela cor do app (ver prints)
- Fontes: Geist + Fraunces itálica na palavra de ênfase
- Elementos proibidos: logos de outros apps (só o nome em texto, se precisar)

## Ritmo e som
- Voz: Edge TTS `en-AU-WilliamMultilingualNeural`, rate +8% (escolhida em 12/11/2026)
- Cidade: mapa do ES com a cidade em amarelo (Wikimedia, CC BY 2.5) + xícara de café ilustrada
- Cores do app: amarelo #F8C02C, grafite #2E2E2E, verde cashback #4CB050
- Duração alvo: ~60 s (explicativo)
- Efeitos sonoros: padrão do kit
- Encerramento: só o slogan, sem @ (ex.: "CashDelivery. O delivery de <cidade>.")

## Tutoriais do app (definido em 13/11/2026)
- Série de treinamento (substitui a playlist "WantCash na Prática"): roteiros e prints em
  `C:\Users\Enzo\Documents\CashDelivery-Treinamento\`; saída em `_VIDEOS\<módulo>\<pasta>.mp4`.
- Formato **horizontal 1920×1080**, estilo cartão: título + passos em cards à esquerda (entram um a um,
  os feitos ganham ✓), celular com o print à direita, **seta desenhada do card até o botão** + anel amarelo
  + zoom até 1,15×, legenda em blocos de até 3 palavras embaixo à esquerda.
- Abertura de 2,4 s (logo + módulo + título) e fecho de 2,6 s ("Próximo vídeo: …").
- Voz **pt-BR-AntonioNeural a −14%** (~128 palavras/min; tudo em português do Brasil, conferido com Whisper — V2, 13/11/2026). Trilha sintetizada suave ~22 LU abaixo
  da voz. Blur nos dados do cliente de teste.
- Motor: `videos/2026-11-13-tutoriais/tutorial.py <ID> tudo`; marcação de cada vídeo em `specs/<ID>.json`.
