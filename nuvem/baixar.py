#!/usr/bin/env python3
"""Baixa o vídeo que a pessoa mandou por link (Google Drive ou link direto) para entrada/.

Uso: python3 nuvem/baixar.py "<link>" [nome]
Imprime o caminho do arquivo baixado na última linha.

O link do Drive precisa estar como "Qualquer pessoa com o link". A rede do ambiente precisa liberar
drive.google.com, drive.usercontent.google.com e *.googleusercontent.com (veja nuvem/LEIA.md).
"""
import os
import re
import subprocess
import sys
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENTRADA = os.path.join(RAIZ, "entrada")


def id_do_drive(link):
    for padrao in (r"/file/d/([\w-]{10,})", r"[?&]id=([\w-]{10,})", r"/open\?id=([\w-]{10,})"):
        m = re.search(padrao, link)
        if m:
            return m.group(1)
    return None


def nome_seguro(nome):
    nome = re.sub(r"[^\w.-]+", "-", nome, flags=re.UNICODE).strip("-.")
    return nome or "video"


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    link = sys.argv[1].strip()
    nome = nome_seguro(sys.argv[2]) if len(sys.argv) > 2 else None
    os.makedirs(ENTRADA, exist_ok=True)

    if "drive.google.com" in link or "docs.google.com" in link:
        if "/folders/" in link:
            sys.exit("Esse link é de uma pasta. Mande o link do arquivo de vídeo (abrir o vídeo > Compartilhar > Copiar link).")
        arquivo_id = id_do_drive(link)
        if not arquivo_id:
            sys.exit("Não reconheci o link do Google Drive. Mande o link de compartilhamento do arquivo.")
        import gdown
        destino = os.path.join(ENTRADA, nome) if nome else ENTRADA + os.sep
        caminho = gdown.download(id=arquivo_id, output=destino, quiet=True)
        if not caminho:
            sys.exit("O Drive não liberou o arquivo. Confira se está como 'Qualquer pessoa com o link' "
                     "e se a rede do ambiente libera drive.google.com e drive.usercontent.google.com.")
    else:
        nome = nome or nome_seguro(os.path.basename(link.split("?")[0])) or "video.mp4"
        caminho = os.path.join(ENTRADA, nome)
        pedido = urllib.request.Request(link, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(pedido, timeout=120) as r, open(caminho, "wb") as f:
            while bloco := r.read(1 << 20):
                f.write(bloco)

    tamanho = os.path.getsize(caminho)
    if tamanho < 100_000:
        with open(caminho, "rb") as f:
            inicio = f.read(512).lower()
        if b"<html" in inicio or b"<!doctype" in inicio:
            os.remove(caminho)
            sys.exit("O link devolveu uma página em vez do vídeo (arquivo privado ou link errado).")

    # Confere se é vídeo de verdade.
    sonda = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", caminho],
        capture_output=True, text=True,
    )
    if sonda.returncode != 0 or not sonda.stdout.strip():
        sys.exit(f"Baixei {caminho}, mas o ffprobe não reconheceu como vídeo.")
    print(f"{tamanho / 1e6:.1f} MB, {float(sonda.stdout.strip()):.1f} s")
    print(caminho)


if __name__ == "__main__":
    main()
