# Exemplo 09 · Aula com diagrama que cresce

**Tipo:** receita 9 de `references/modelos.md` (Aula com diagrama que cresce). 16:9, 1920x1080 (o formato que a receita
pede), 8,0 s.

**Fonte**
- `video-de-teste.mp4` (35 s, vertical, o André falando, tirado do bruto do reel "uma IA editou").
- Fala de 20,50 a 34,50 s, em 5 trechos (20,50-21,77 · 22,10-24,03 · 24,27-24,93 · 30,50-32,87 · 33,07-34,50): "Achou
  cada erro, cada pausa, cada éééé e cortou. Quando eu gravei a mesma frase duas vezes, ela ficou com a melhor."
  Entre 24,9 e 30,5 s a fonte só tem silêncio, que saiu no corte.
- Mais 34,63-35,00 s sem fala (ele parado olhando pra câmera), para o diagrama inteiro ficar à vista no fim.

**Aceleração:** não. A voz está na velocidade original.

**O que a skill fez neste exemplo**
- Corte pela onda: tirou as pausas e os 5,8 s de silêncio do meio, sem cortar palavra.
- A pessoa numa moldura à direita, o diagrama no lado livre, sem legenda na moldura (quem explica ali é o diagrama).
- O diagrama cresce com a fala, cada parte na palavra que a explica (tempos medidos na onda): ACHOU, erro, pausa,
  éééé; em "cortou" as setas levam os três até CORTOU e cada item é riscado; "a mesma frase" duas vezes; FICOU COM A
  MELHOR. Em "melhor" o caminho da melhor acende em verde dentro do mesmo diagrama e a outra vez é riscada. Nada se
  reorganiza: cada parte nasce no lugar final.
- Cores com função fixa: lilás é o que a IA faz, branco é o que está na gravação, vermelho saiu, verde ficou.
- 9 efeitos sonoros (um clique suave em cada parte nova, um risco em "cortou", um som de acerto em "melhor") e trilha
  23 dB abaixo da voz, com duck. Volume final -14 LUFS.
- O diagrama é uma cena sob medida (`projeto/compositions/cenas/s02_diagrama.html`).

**O que já existia na entrada**
- Só o vídeo bruto.
- Trilha "Electronic Synth", de Pro Sensory (Alex McCulloch, OpenGameArt), CC0, domínio público, a partir do
  segundo 131 da faixa. Efeitos: Woven SFX (CC0) e o kit da skill.

**O que este exemplo NÃO prova**
- Não é uma aula gravada em horizontal: a fonte é vertical, então no 16:9 a pessoa aparece bem de perto (só cabeça e
  pescoço cabem no corte deitado) e a imagem dela é ampliada uns 40%. Com uma câmera deitada a moldura mostra mais.
- É um trecho de 8 s do meio de uma explicação: não tem a abertura em tela cheia nem os 2 s de revisão no fim que a
  receita pede (sobraram uns 0,6 s depois da última palavra).
- "A melhor" acende a segunda vez que a frase foi dita só como ilustração: a fala não diz qual das duas era a melhor.
- Não mede nada sobre aprendizado do aluno.

**O pedido que a pessoa faria**
"Edita esse trecho da aula em 16:9, com um diagrama que vai crescendo enquanto eu explico o que a IA acha e corta: cada
parte entra quando eu falo dela, e no exemplo da frase repetida acende o caminho da melhor."

**Projeto:** `projeto/` é o projeto HyperFrames usado (`projeto.json`, a cena, `eventos.json` e `plano_sfx.json`). A
pasta `projeto/edit` tem o corte, a transcrição e o rosto medido, então `python3 build.py amostra 0 8.03` remonta
igual. O `edl_manual.json` aponta para `video-de-teste.mp4` dentro de `projeto/edit` (o vídeo bruto não vem no exemplo; para cortar de novo, ponha ele ali).
