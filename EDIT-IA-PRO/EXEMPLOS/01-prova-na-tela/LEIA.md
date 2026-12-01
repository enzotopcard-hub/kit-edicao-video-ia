# Exemplo 01 · Anúncio com prova na tela

**Tipo:** receita 1 de `references/modelos.md` (Anúncio com prova na tela). 9:16, 1080x1920, 7,6 s.

**Fonte**
- Fala: `video-de-teste.mp4` (35 s, o André falando, tirado do bruto do reel "uma IA editou"), de 9,20 a 19,76 s, em 5 trechos
  (9,20-11,94 · 12,10-13,35 · 15,03-16,12 · 16,23-17,25 · 18,11-19,76). Fala: "Foi uma IA que roda aqui no meu computador e
  olha só o que ela fez. Primeiro, ela ouviu tudo o que eu falei, palavra por palavra."
- Prova: o reel publicado do André (`REEL_IA_EDITOU_FINAL_v3_musica.mp4`), de 9,92 a 13,52 s, sem o som dele.

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda: tirou os respiros entre as frases (10,6 s da fonte viraram 7,6 s), sem cortar palavra.
- Tela cheia com o rosto enquadrado, legenda, rótulo "Uma IA" na palavra.
- Em "olha só o que ela fez" a tela vira a prova: o reel publicado ocupa a tela inteira com o rótulo "O reel publicado".
  O trecho do reel foi escolhido para bater com a fala: o painel dele mostra as mesmas palavras que o André está dizendo.
  A legenda some durante a prova (o painel já escreve a fala) e volta com o rosto em "palavra por palavra".
- 3 efeitos sonoros casados com o movimento (pop no rótulo, whoosh grande na entrada da prova, whoosh na volta) e trilha
  22 dB abaixo da voz, com duck. Volume final -14 LUFS.

**O que já existia na entrada**
- O reel usado como prova já era um vídeo editado e publicado (edição feita antes, em outra sessão). Tudo o que aparece dentro
  da prova (painel, transcrição, HUD) é do reel, não desta skill.
- Trilha "City Loop", de wipics (OpenGameArt), CC0, domínio público, a partir do segundo 4,8 da faixa. Efeitos:
  Woven SFX (CC0), da pasta da skill.

**O que este exemplo NÃO prova**
- Não mede resultado de anúncio (clique, venda, retenção).
- Não é um antes e depois: a prova é o reel já editado, não uma comparação com o bruto.
- Não mostra o anúncio inteiro (gancho e chamada): é um momento de 7,6 s com a prova e a volta à pessoa.

**O pedido que a pessoa faria**
"Edita esse vídeo como anúncio com prova na tela: quando eu falo 'olha só o que ela fez', mostra o meu reel publicado em tela
cheia com o rótulo 'O reel publicado' e volta pra mim depois."

**Projeto:** `projeto/` é o projeto HyperFrames usado (`projeto.json`, cenas, `eventos.json` e `plano_sfx.json` dos sons). A
pasta `projeto/edit` tem o corte, a transcrição e o rosto medido, então `python3 build.py completo` remonta igual.
