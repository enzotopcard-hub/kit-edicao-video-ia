# Exemplo 12 · Explicação espacial em 3D

**Tipo:** receita 12 de `references/modelos.md` (Explicação espacial em 3D), montada com `references/3d.md` e o kit
`modelo-projeto/compositions/cenas/3d/`. **Arquivo:** `exemplo.mp4` · 1080x1920 · 30 qps · 8,50 s · -14 LUFS.

## Fonte

- `video-de-teste.mp4` (35 s, vertical, o André contando o que a IA fez), de **20,50 a 24,87 s** e de **30,53 a
  34,43 s** do bruto, em 6 trechos (20,50-21,73 · 22,10-24,00 · 24,27-24,87 · 30,53-32,83 · 33,07-33,73 · 33,83-34,43).
- Fala usada: "Achou cada erro, cada pausa, cada éééé e cortou. Quando eu gravei a mesma frase duas vezes, ela ficou
  com a melhor." Entre 24,9 e 30,5 s a fonte só tem silêncio, que saiu no corte.
- Mais 1,2 s de fim parado (`segura_fim`) depois da última palavra, para o resultado do 3D ficar à vista.
- É a mesma fala do exemplo 09 (diagrama em 2D, 16:9): dá para comparar o mesmo conteúdo explicado em 2D e em 3D.
- **Aceleração: não.** A voz está na velocidade original; só as pausas saíram.

## O que a skill fez neste exemplo

- Corte pela onda: 2 frases, 6 trechos, 7,30 s, nenhum silêncio de 0,25 s ou mais, conferência do corte sem aviso.
- 00:00 a 00:03,7: ele em tela cheia, com a legenda (a situação).
- Em "Quando" ele encolhe para uma janelinha embaixo à direita (moldura) e o 3D aparece na área livre de cima, numa
  janela de cantos redondos, só quando o quadro termina de fechar (assim nada passa na frente do rosto ainda grande).
- A cena 3D é sob medida (`projeto/compositions/cenas/s02_tomadas.html`, feita a partir do kit `k3d_explodida`), com
  geometria, câmera, luz e sombra de verdade (three.js dentro do HyperFrames):
  - a linha do tempo do vídeo é uma fila de peças que continua para fora da janela; no último lugar estão as duas
    tomadas da mesma frase, empilhadas (rótulo "mesma frase");
  - abre parada; em "duas" as tomadas se separam e a câmera gira 18 graus: aparecem as laterais, a espessura e a
    sombra da de cima na de baixo, e os rótulos "1ª vez" e "2ª vez" ficam presos a cada uma;
  - em "ficou" a 1ª sai do lugar, vai para trás da fila e fica cinza; em "melhor" a 2ª desce para o lugar dela na
    fila, encaixa e fica verde, com o rótulo "a melhor";
  - termina parada por 1,1 s.
- A relação que some numa vista plana: as duas tomadas ocupam o mesmo lugar da fila, uma em cima da outra. De frente
  seria uma peça só; o giro e a separação mostram que eram duas e qual voltou para o lugar.
- Os tempos das mudanças foram medidos na onda do áudio (`palavras_na_onda.py`), não tirados do Whisper, que
  adiantava "duas" em 0,14 s e "ficou" em 0,23 s.
- Teste de 5 s renderizado antes do resto (a troca para a moldura, a separação, a peça que passa atrás da outra e o
  encaixe), do mesmo jeito do final, com placa de vídeo: 8,5 s de render (47 s na primeira vez, com o navegador do
  render ainda frio). Dois renders do teste deram a janela do 3D idêntica pixel a pixel em todos os quadros em que ele
  aparece.
- 5 efeitos sonoros, um por movimento, com o pico no quadro em que ele bate: whoosh na troca para a moldura, pop no
  rótulo, whoosh na separação com o giro, whoosh na saída da 1ª tomada e uma batida seca no encaixe da 2ª.
- Trilha "Electronic Synth", de Pro Sensory (Alex McCulloch, OpenGameArt), CC0, domínio público, a partir do
  segundo 16,42 da faixa, 23 dB abaixo da voz, com duck. Volume final -14 LUFS.
- Render final neste Mac (M4 Pro, placa de vídeo, com outros trabalhos rodando): 40 s para os 8,5 s em qualidade de
  entrega (26,9 s numa rodada anterior, com o Mac menos ocupado).

## O que já existia na entrada

- Só o vídeo bruto.
- Da skill: o motor 3D e a cena `k3d_explodida` do kit, o three.js r181 (licença MIT, em `projeto/assets/three`), os
  efeitos do Woven SFX (CC0) e do kit (`projeto/assets/sfx/LICENCAS.txt`).
- A trilha "Electronic Synth" (CC0), baixada do OpenGameArt.
- Nada foi gerado por IA nem pago. Nenhum modelo 3D de fora: as peças são sólidos feitos no código da cena.

## O que este exemplo NÃO prova

- A volta para a pessoa em tela cheia depois do 3D (o último bloco da receita): a fala acaba em "melhor", então o
  exemplo termina parado no 3D.
- As outras cenas do kit: caminho entre obstáculos, palavra em volume, aparelho com o vídeo na tela, modelo `.glb`
  da pessoa. Aqui é só a vista explodida com sólidos simples.
- Escala: a cena é esquemática. O tamanho das peças não representa a duração das frases.
- Que "a melhor" é a segunda: a fala não diz qual das duas era a melhor. A cena segue a regra da skill (a última
  tomada inteira é a certa), como ilustração.
- Render sem placa de vídeo: não foi testado aqui (o guia fala em uns 5 min 40 s para 5 s de cena em software).
- Arquivo idêntico byte a byte em dois renders: o 3D sai igual, mas a janelinha da pessoa varia um tico de um render
  para outro (diferença que não se vê), então o arquivo inteiro muda.

## Pedido que a pessoa faria

```
Nesse vídeo, quando eu falo que gravei a mesma frase duas vezes, monta uma cena 3D de verdade com as duas tomadas empilhadas no lugar da frase, que se separam em "duas vezes" e a melhor volta pro lugar em "melhor", comigo numa janelinha durante o 3D; me mostra o teste de 5 segundos antes.
```

## A pasta projeto/

Projeto HyperFrames usado (criado com `python3 '<SKILL>/modelo-projeto/build.py' novo`). O `index.html` já está
montado: `python3 build.py hf render --quality delivery --output renders/final.mp4` funciona direto nele.

- `projeto.json`: os blocos (tela cheia e moldura), a legenda, a cena 3D, os 5 sons e o `segura_fim`. O campo
  `"skill"` está vazio: escreva nele a pasta da skill (o build avisa enquanto estiver vazio).
- `compositions/cenas/s02_tomadas.html`: a cena 3D, com os parâmetros comentados no topo (peças, tempos em segundos
  da cena, câmera, área da janela). `compositions/cenas/3d/`: o motor e as quatro cenas do kit.
- `edit/`: o corte (`cut.mp4`, `edl_manual.json`, `edl.json`, `cut_timeline.json`), a transcrição do corte, o rosto
  medido, as palavras medidas na onda e o `project.md`. Com ela, `python3 build.py completo` remonta igual
  (conferido). Para cortar de novo, o `edl_manual.json` aponta para `video-de-teste.mp4` dentro de `projeto/edit`
  (o vídeo bruto não vem no exemplo).
- `eventos.json` e `plano_sfx.json`: o plano de sons. `padrao.json`: o padrão deste vídeo para o próximo.
- A trilha não vem na pasta: ela foi mixada depois do render com o `helpers/mixar_trilha.py` ("Electronic Synth",
  CC0, `--inicio-trilha 16.42 --abaixo-da-voz 23`).
