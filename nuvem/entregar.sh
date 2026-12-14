#!/bin/bash
# Publica arquivos (vídeo final, prévias) num ramo só deles no GitHub, para a pessoa abrir no celular.
#
# Uso: bash nuvem/entregar.sh <nome-da-entrega> arquivo1 [arquivo2 ...]
#   ex.: bash nuvem/entregar.sh 2026-12-14-fiado-farmacia final.mp4 previa.jpg
#
# Cada entrega vira o ramo entregas/<nome>, sem o resto do repositório (o main não recebe vídeo).
# Chamar de novo com o mesmo nome acrescenta ou troca arquivos no mesmo ramo.
# Vídeo acima de 95 MB é recomprimido antes (o GitHub recusa arquivo acima de 100 MB).
set -euo pipefail

if [ $# -lt 2 ]; then
  sed -n '2,9p' "$0"; exit 1
fi

NOME=$(printf '%s' "$1" | tr ' ' '-' | tr -cd '[:alnum:]._-'); shift
[ -n "$NOME" ] || { echo "Nome da entrega vazio."; exit 1; }
RAMO="entregas/$NOME"
RAIZ=$(git rev-parse --show-toplevel)
LIMITE=$(( ${LIMITE_MB:-95} * 1024 * 1024 ))

# owner/repo a partir do origin (na nuvem o origin passa por um proxy, mas termina em /owner/repo)
REPO="${REPO_GITHUB:-$(git -C "$RAIZ" remote get-url origin | sed -E 's#\.git$##; s#/+$##' | awk -F'[/:]' '{print $(NF-1)"/"$NF}')}"

TMP=$(mktemp -d)
W="$TMP/entrega"
LOCAL="entrega-tmp-$$"
limpar() {
  git -C "$RAIZ" worktree remove --force "$W" >/dev/null 2>&1 || true
  git -C "$RAIZ" branch -D "$LOCAL" >/dev/null 2>&1 || true
  rm -rf "$TMP"
}
trap limpar EXIT

if git -C "$RAIZ" fetch -q origin "refs/heads/$RAMO" 2>/dev/null; then
  git -C "$RAIZ" worktree add -q -b "$LOCAL" "$W" FETCH_HEAD
else
  git -C "$RAIZ" worktree add -q --detach "$W" HEAD
  git -C "$W" checkout -q --orphan "$LOCAL"
  git -C "$W" rm -rfq . >/dev/null
  git -C "$W" clean -fdxq
fi

NOMES=()
for ARQ in "$@"; do
  [ -f "$ARQ" ] || { echo "Arquivo não encontrado: $ARQ"; exit 1; }
  BASE=$(basename "$ARQ" | tr ' ' '-')
  TAM=$(stat -c %s "$ARQ" 2>/dev/null || wc -c < "$ARQ")
  if [ "$TAM" -gt "$LIMITE" ]; then
    case "${BASE,,}" in
      *.mp4|*.mov|*.mkv|*.webm)
        DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$ARQ")
        # Taxa para caber em ~90 MB, com 192 kb/s de áudio.
        KBPS=$(awk -v d="$DUR" 'BEGIN { v = int(90*8*1024/d) - 192; if (v < 800) v = 800; print v }')
        BASE="${BASE%.*}.mp4"
        echo "[entregar] $ARQ tem $((TAM / 1024 / 1024)) MB; recomprimindo para ${KBPS} kb/s"
        ffmpeg -v error -y -i "$ARQ" -c:v libx264 -preset medium -b:v "${KBPS}k" -maxrate "$((KBPS * 3 / 2))k" \
          -bufsize "$((KBPS * 2))k" -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$W/$BASE"
        ;;
      *) echo "$ARQ passa de 95 MB e não é vídeo; o GitHub não aceita."; exit 1 ;;
    esac
  else
    cp "$ARQ" "$W/$BASE"
  fi
  git -C "$W" add -f -- "$BASE"
  NOMES+=("$BASE")
done

if git -C "$W" diff --cached --quiet; then
  echo "[entregar] nada mudou em $RAMO"
else
  git -C "$W" -c user.name="${GIT_AUTHOR_NAME:-$(git -C "$RAIZ" config user.name || echo Claude)}" \
    -c user.email="${GIT_AUTHOR_EMAIL:-$(git -C "$RAIZ" config user.email || echo noreply@anthropic.com)}" \
    commit -q -m "Entrega $NOME: ${NOMES[*]}"
  git -C "$W" push -q origin "HEAD:refs/heads/$RAMO"
fi

echo "[entregar] Pronto. Ramo: $RAMO"
echo "Pasta da entrega: https://github.com/$REPO/tree/$RAMO"
for N in "${NOMES[@]}"; do
  echo "$N: https://github.com/$REPO/raw/$RAMO/$N"
done
