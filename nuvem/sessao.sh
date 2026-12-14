#!/bin/bash
# Gancho de início de sessão (.claude/settings.json). Só age na nuvem do Claude Code.
# Confere as ferramentas (instala o que faltar) e deixa as dependências do template no cache do npm.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0

RAIZ="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"
bash "$RAIZ/nuvem/setup-ambiente.sh"

if [ ! -d "$RAIZ/kit/template/node_modules" ]; then
  echo "[preparar] instalando dependências do template (npm ci)"
  (cd "$RAIZ/kit/template" && npm ci -s --no-audit --no-fund >/dev/null 2>&1) \
    || echo "[preparar] FALTOU: npm ci em kit/template"
fi

echo "[preparar] Sessão na nuvem: siga a seção 'Modo nuvem (celular)' do CLAUDE.md."
exit 0
