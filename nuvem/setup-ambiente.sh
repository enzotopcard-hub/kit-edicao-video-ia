#!/bin/bash
# Instala as ferramentas de edição de vídeo na máquina da nuvem do Claude Code.
#
# Uso 1 (recomendado): cole este arquivo inteiro no "Setup script" do ambiente em claude.ai/code.
#   A nuvem guarda o resultado e as próximas sessões já começam com tudo instalado.
# Uso 2: o gancho .claude/settings.json roda este script sozinho no começo da sessão se faltar algo.
#
# Pode rodar quantas vezes quiser: o que já está instalado é pulado.
# Nunca sai com erro, para não derrubar a sessão. No fim, imprime o que ficou faltando.

HF_VERSAO="0.8.81"                       # mesma versão de kit/template/package.json
MODELO_WHISPER="${MODELO_WHISPER:-large-v3-turbo}"
FALTOU=()

passo() { echo "[preparar] $*"; }

# 1. ffmpeg e fontes
if ! command -v ffmpeg >/dev/null 2>&1; then
  passo "instalando ffmpeg"
  SUDO=""; [ "$(id -u)" != "0" ] && command -v sudo >/dev/null 2>&1 && SUDO="sudo"
  export DEBIAN_FRONTEND=noninteractive
  $SUDO apt-get update -qq >/dev/null 2>&1
  $SUDO apt-get install -y -qq ffmpeg fonts-dejavu-core >/dev/null 2>&1
fi
command -v ffmpeg >/dev/null 2>&1 || FALTOU+=("ffmpeg (apt bloqueado?)")

# 2. Python: transcrição e download do Google Drive
pip_instalar() {
  python3 -m pip install -q "$@" 2>/dev/null \
    || python3 -m pip install -q --break-system-packages "$@" 2>/dev/null \
    || python3 -m pip install -q --user --break-system-packages "$@" 2>/dev/null
}
if ! python3 -c "import faster_whisper, gdown" >/dev/null 2>&1; then
  passo "instalando faster-whisper e gdown"
  pip_instalar faster-whisper gdown
fi
python3 -c "import faster_whisper" >/dev/null 2>&1 || FALTOU+=("faster-whisper (pypi bloqueado?)")
python3 -c "import gdown" >/dev/null 2>&1 || FALTOU+=("gdown")

# 3. Modelo de transcrição (vem do Hugging Face: precisa de huggingface.co liberado na rede)
if python3 -c "import faster_whisper" >/dev/null 2>&1; then
  if ! python3 - "$MODELO_WHISPER" >/dev/null 2>&1 <<'EOF'
import sys
from faster_whisper.utils import download_model
download_model(sys.argv[1], local_files_only=True)
EOF
  then
    passo "baixando o modelo de transcrição $MODELO_WHISPER (uns 1,6 GB)"
    python3 - "$MODELO_WHISPER" >/dev/null 2>&1 <<'EOF' || FALTOU+=("modelo $MODELO_WHISPER (libere huggingface.co, *.huggingface.co e *.hf.co na rede)")
import sys
from faster_whisper.utils import download_model
download_model(sys.argv[1])
EOF
  fi
fi

# 4. HyperFrames e o Chrome de renderização
if ! command -v hyperframes >/dev/null 2>&1; then
  passo "instalando hyperframes $HF_VERSAO"
  npm install -g -s "hyperframes@$HF_VERSAO" >/dev/null 2>&1
fi
if command -v hyperframes >/dev/null 2>&1; then
  # A nuvem já tem Chrome comum, mas o render é mais rápido com o chrome-headless-shell (captura por beginFrame).
  if ! hyperframes browser path 2>/dev/null | grep -q headless-shell; then
    passo "baixando o Chrome de renderização (headless shell)"
    npx -y -s @puppeteer/browsers install chrome-headless-shell@stable --path "$HOME/.cache/puppeteer" >/dev/null 2>&1 \
      || hyperframes browser ensure >/dev/null 2>&1
  fi
  hyperframes browser path >/dev/null 2>&1 || FALTOU+=("Chrome do HyperFrames")
else
  FALTOU+=("hyperframes (npm bloqueado?)")
fi

if [ ${#FALTOU[@]} -eq 0 ]; then
  passo "ferramentas prontas: ffmpeg, faster-whisper ($MODELO_WHISPER), gdown, hyperframes e Chrome"
else
  passo "FALTOU: ${FALTOU[*]}"
  passo "Veja nuvem/LEIA.md, parte 'Se der erro'."
fi
exit 0
