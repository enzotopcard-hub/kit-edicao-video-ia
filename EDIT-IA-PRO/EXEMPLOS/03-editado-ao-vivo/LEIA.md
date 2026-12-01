# Exemplo 03 · Reel "editado ao vivo"

**Tipo:** receita 3 de `references/modelos.md` (Reel "editado ao vivo"). 9:16, 1080x1920, 8,8 s.

**Fonte**
- `video-de-teste.mp4` (35 s, o André falando, tirado do bruto do reel "uma IA editou").
- Fala de 15,03 a 24,93 s, em 7 trechos (15,03-16,13 · 16,23-17,27 · 18,10-18,93 · 18,97-19,77 · 20,50-21,77 ·
  22,10-24,03 · 24,27-24,93): "Primeiro, ela ouviu tudo o que eu falei, palavra por palavra, achou cada erro, cada
  pausa, cada éééé e cortou."
- Mais 25,07-26,23 s sem fala, só para segurar o resultado na tela 1,2 s no fim (a imagem fica escondida atrás do
  cartão; nesse pedaço ele põe a mão na boca).

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda: 9,9 s de fala gravada viraram 7,6 s (6 cortes, só pausas), sem cortar palavra.
- 00:00 a 00:01: tela cheia com legenda curta e a pílula "EDITANDO AO VIVO" com o timecode do quadro (peça `hud`).
- 00:01: a pessoa vai para a moldura e a etapa "01 TRANSCRIÇÃO" mostra a transcrição real deste corte: cada palavra
  entra quando é dita, com o tempo dela, e uma cabeça de leitura anda pela onda do áudio (pulando o que o corte tirou).
  O contador ao lado conta as palavras.
- Em "achou" a pílula vira "02 CORTES": a mesma onda sobe para o meio do painel, uma varredura acha as 6 pausas
  (marcas vermelhas) e o mesmo contador passa a contar pausas. Em "cortou" as pausas somem e a onda encolhe.
- No fim, um cartão com os números medidos neste vídeo: 9,9 s gravados, 7,6 s editados, 6 cortes.
- 9 efeitos sonoros casados com o movimento (clique na pílula, whoosh grande na moldura, teclado baixinho na
  transcrição, whoosh na troca de etapa, tique nas pausas achadas, whoosh no corte, impacto no número final) e trilha
  23 dB abaixo da voz, com duck. Volume final -14 LUFS.
- A cena do painel é sob medida (`projeto/compositions/cenas/s01_ao_vivo.html`), com os dados medidos por
  `projeto/ferramentas/dados_da_onda.py` a partir do corte.

**O que já existia na entrada**
- Só o vídeo bruto. A pílula é a peça `hud` do catálogo da skill.
- Trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, a partir do segundo 17,9 da faixa. Efeitos:
  Woven SFX (CC0), da pasta da skill.

**O que este exemplo NÃO prova**
- Não mede resultado de anúncio nem de alcance.
- Os números na tela são deste corte de 8 s, não do reel original de 45 a 60 s: o exemplo mostra duas etapas, não o
  reel inteiro (sem gancho, sem caixas de detecção no rosto, sem carimbo de concluído e chamada).
- "Erro" e "éééé" são ditos na fala, mas neste trecho o corte só tirou pausas: a tela não marca erro nenhum.
- Os 1,2 s finais sem fala existem só para dar tempo de ler o cartão; num reel inteiro a próxima frase ocuparia esse
  tempo.

**O pedido que a pessoa faria**
"Edita esse vídeo no formato editado ao vivo: pílula EDITANDO AO VIVO com a etapa que eu cito (transcrição e cortes),
mostrando os números de verdade deste vídeo. Pode fazer tudo e me mostrar pronto."

**Projeto:** `projeto/` é o projeto HyperFrames usado (`projeto.json`, a cena, `eventos.json` e `plano_sfx.json` dos
sons). A pasta `projeto/edit` tem o corte, a transcrição e o rosto medido, então `python3 build.py amostra 0 8.8`
remonta igual. O `edl_manual.json` aponta para `video-de-teste.mp4` dentro de `projeto/edit` (o vídeo bruto
não vem no exemplo; para cortar de novo, ponha ele ali).
