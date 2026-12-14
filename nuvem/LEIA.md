# Editar vídeo pelo celular (Claude Code na nuvem)

Você grava no celular, manda o link do vídeo para o Claude no app (aba **Code**) e recebe um link do vídeo pronto.
A edição roda num computador da nuvem. O celular só manda mensagens e baixa o resultado, então não trava.

---

## Configuração (uma vez só, de preferência no computador)

Abra **claude.ai/code** no navegador.

1. **GitHub:** conecte sua conta do GitHub e dê acesso ao repositório `enzotopcard-hub/kit-edicao-video-ia`.
2. **Ambiente:** crie um ambiente (ou edite o padrão) com o nome `Vídeos`.
   - **Acesso à rede:** *Limitado*, com "Allow package managers" marcado. Em **domínios permitidos**, acrescente:
     ```
     huggingface.co
     *.huggingface.co
     *.hf.co
     drive.google.com
     drive.usercontent.google.com
     *.googleusercontent.com
     api.elevenlabs.io
     ```
     Os 3 primeiros baixam o modelo que transcreve a fala. Os 3 do meio baixam o seu vídeo do Drive. O último só
     serve para efeitos sonoros. Se preferir não manter lista, escolha *Completo*.
   - **Setup script:** cole o conteúdo inteiro de [`setup-ambiente.sh`](setup-ambiente.sh). A nuvem guarda as
     ferramentas instaladas e as próximas sessões começam prontas, em vez de instalar tudo de novo.
   - **Variáveis de ambiente (opcional):** `ELEVENLABS_API_KEY=sua-chave`, para os efeitos sonoros.

Se pular o setup script, funciona do mesmo jeito: o repositório instala o que faltar no começo de cada sessão. Só
demora mais, uns 5 a 10 minutos a cada vez.

---

## Cada vídeo

1. **Suba o vídeo no Google Drive** pelo app do Drive (**+** → **Enviar**). Use o arquivo original da galeria, não o
   que passou pelo WhatsApp.
2. No Drive, toque nos três pontos do vídeo → **Compartilhar** → **Acesso geral: Qualquer pessoa com o link** →
   **Copiar link**.
3. No app do Claude, abra **Code**, escolha o repositório `kit-edicao-video-ia`, o ramo `main` e o ambiente `Vídeos`.
4. Mande o pedido. Exemplo:
   ```
   Edita este vídeo: <cole o link do Drive>
   Produto: Private Label comercial. Tema: fiado na farmácia.
   Estilo minimalista, legendas bonitas. Meu @ é @topcard.
   ```
5. O Claude responde com o plano de cortes e manda **links de prévia** (imagens das cenas). Abra, aprove ou peça
   ajuste ("entre 3 e 5 segundos tira essa parte").
6. No fim ele manda o **link do vídeo pronto**. Abra com a sua conta do GitHub logada (no navegador ou no app do
   GitHub), baixe e salve na galeria.

Você pode fechar o app enquanto ele edita. A sessão continua na nuvem e você volta depois para ver.

Depois de postar, tire o compartilhamento do vídeo no Drive (volte para *Restrito*), porque qualquer pessoa com o
link consegue abrir.

---

## O que muda em relação ao computador

- **Mais lento:** a nuvem não tem placa de vídeo. Um Reel de 1 minuto leva uns 10 a 30 minutos para renderizar.
- **Sem estúdio com linha do tempo:** a aprovação é por imagens das cenas e por uma prévia do corte.
- **Recorte da pessoa** (texto atrás de você, tela verde): funciona, mas pode levar mais de 30 minutos. O Claude
  pergunta antes de usar.
- **Tamanho:** até uns 90 segundos vai bem. O GitHub aceita arquivo de até 100 MB; se passar, o vídeo é
  recomprimido sozinho antes da entrega.

---

## Onde ficam as entregas

Cada vídeo vira um ramo `entregas/<data-tema>` no GitHub, só com o vídeo e as prévias. O `main` não recebe vídeo.
De vez em quando apague os ramos antigos em **GitHub → kit-edicao-video-ia → Branches**.

---

## Se der erro

No começo da sessão aparece uma linha `[preparar]`. Se ela disser **FALTOU**:

| Mensagem | O que fazer |
|---|---|
| `modelo large-v3-turbo (libere huggingface.co...)` | Acrescente `huggingface.co`, `*.huggingface.co` e `*.hf.co` aos domínios do ambiente |
| `ffmpeg (apt bloqueado?)`, `faster-whisper (pypi bloqueado?)`, `hyperframes (npm bloqueado?)` | Marque "Allow package managers" no acesso à rede |
| `Chrome do HyperFrames` | Confira se `storage.googleapis.com` não foi bloqueado. Ele está liberado no padrão |

Se o Claude disser que **o Drive não liberou o arquivo**, confira se o compartilhamento está em *Qualquer pessoa com o
link* e se os domínios do Drive estão na lista.
