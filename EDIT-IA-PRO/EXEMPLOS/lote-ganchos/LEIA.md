# Exemplo · Lote de ganchos

**Tipo:** "Lote de ganchos" de `references/variacoes.md` (mesmo corpo, só o gancho muda).
**Arquivo:** `exemplo.mp4` · 1080x1920 · 30 qps · 17,80 s · -14 LUFS. As 3 versões vêm uma depois da outra, com o
rótulo "GANCHO 1/3", "2/3", "3/3" no alto.

| versão | tempo no exemplo | gancho |
|---|---|---|
| G01 | 00:00,0 a 00:05,2 | "Esse é o fim dos editores de vídeo." |
| G02 | 00:05,2 a 00:12,1 | "3 mil no editor que demora uma semana pra entregar? Nunca mais." |
| G03 | 00:12,1 a 00:17,8 | "Se o editor sumiu de novo, então olha isso aqui." |

Corpo igual nas três: "Sabe a pior parte de ter editor? A correção."

## Fonte

- G01: `HOOKS/H01b` (tomada contínua do `DJI_20260928175313_0040_D.MP4`), de 0,37 s a 2,37 s do arquivo do gancho
  (3,98 s a 5,98 s do bruto 0040).
- G02: `HOOKS/H03`, de 0,02 s a 3,62 s do arquivo (48,29 s a 51,89 s do bruto 0041).
- G03: `HOOKS/H04`, de 0,30 s a 2,80 s do arquivo (56,35 s a 58,85 s do bruto 0041).
- Corpo: `B02_0043.MP4` (o mesmo `BODIES/B02`; a cópia do `TESTE_H01_B02/fonte`), de 1,52 s a 3,79 s e de 5,47 s a
  6,44 s.
- **Aceleração: não.** Só os respiros saíram (a pausa de 2 s entre "editor?" e "A correção." virou uma emenda).

## O que a skill fez neste exemplo

- Um corte só, pela onda, com gancho + corpo três vezes; nenhum silêncio de 0,25 s ou mais; conferência sem aviso.
- O corpo tem a mesma edição nas três versões: legenda, punch-in no corte de "A correção" e o carimbo "A CORREÇÃO"
  com impacto, no mesmo tempo relativo.
- Só a abertura muda: a fala do gancho e o texto na tela que escreve essa fala, palavra por palavra na hora em que
  ela é dita (no G02, "NUNCA MAIS." bate grande no lugar do resto). A legenda some no gancho porque o texto já é a fala.
- Gancho e corpo foram gravados em cenários diferentes (boné escuro e parede roxa, boné bege e monitor azul): a
  passagem é marcada com uma faixa laranja que cruza a tela no quadro do corte, com whoosh.
- 10 efeitos sonoros (Woven, CC0) casados com cada animação; trilha 22,0 dB abaixo da voz, com duck.
- `projeto/matriz-de-ganchos.csv`: a planilha do lote (ficha `fichas/matriz-de-ganchos.csv`) preenchida.

## O que já existia na entrada

- Os ganchos já recortados um por arquivo e o `INDICE.txt` com a fala de cada um.
- O primeiro teste do André (`TESTE_H01_B02`), de onde veio a escolha do H01 na tomada contínua e o corpo B02.
- A trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, a partir do
  segundo 0,4 da faixa. Nada foi gerado ou pago.

## O que este exemplo NÃO prova

- O anúncio inteiro: aqui cada versão tem só o começo do corpo (sem a demonstração e sem a chamada).
- Que o corpo usado é um anúncio aprovado: é o começo do teste H01+B02, tratado como base só para mostrar o lote.
- Arquivos separados por versão: no lote de verdade cada gancho sai num arquivo próprio
  (`EDITIAPRO_G01_fim-dos-editores.mp4` e assim por diante). Aqui estão juntos para caber num exemplo só, e por
  isso a trilha corre contínua pelas três versões em vez de recomeçar em cada uma.
- Qual gancho funciona melhor: nenhum foi medido em campanha.

## Pedido que a pessoa faria

```
Faz uma versão pra cada gancho da pasta [PASTA DOS GANCHOS], com o mesmo corpo e a mesma edição, só o gancho muda, e me mostra primeiro o G01.
```

## A pasta projeto/

Projeto HyperFrames usado (cópia do `modelo-projeto` da skill). O `index.html` já está montado: `npx hyperframes
render` funciona direto nele. Para montar de novo com o `build.py` é preciso a pasta `edit` do corte ao lado.

- `compositions/cenas/g1_gancho.html` a `g3_gancho.html`: o texto de cada gancho e a passagem;
  `s_lote.html`: o rótulo "GANCHO n/3". `gerar_cenas.py` escreve essas cenas (a lista `VERSOES` é tudo o que muda).
- `projeto.json`: blocos, legenda, os 3 carimbos e os 10 sons. `eventos.json` e `plano_sfx.json`: o plano de sons.
- A trilha não vem na pasta; foi mixada depois do render com o `helpers/mixar_trilha.py`.
- Nota de fala: o Whisper ouviu "no editor" (G02) e "Seu editor" (G03). O `INDICE.txt` diz "num editor" e "Se o
  editor". No G03 ficou "Se o editor" (o "então" pede a condição); no G02 ficou "no editor", como foi ouvido duas
  vezes. Vale o André ouvir e confirmar.
