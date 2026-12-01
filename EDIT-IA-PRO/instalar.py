#!/usr/bin/env python3
"""Instalador do EDIT IA PRO: o Chip Editor (skill editor-video, com a direção de edição dentro) e o HyperFrames.

Mac (igual antes), dentro desta pasta:   uv run --no-project python instalar.py
Windows: primeiro o windows/preparar-python.ps1 (deixa o Python oficial pronto só pra este usuário, sem senha e
sem instalador) e depois este arquivo com o Python da última linha dele (PYTHON=...), em geral:
    "%USERPROFILE%\\.editor-video\\python312\\python.exe" instalar.py
    "%USERPROFILE%\\.editor-video\\python312\\python.exe" instalar.py --teste
Não usa sudo e não pede senha de administrador: o que precisa ser baixado vai para ~/.editor-video.

O que ele faz, nesta ordem:
  1. confere se o computador é aceito (no Windows: 64 bits Intel/AMD; ARM é recusado, mesmo emulado);
  2. confere se o app deixa gravar na pasta pessoal e usar a internet (o Codex no modo protegido não deixa);
  3. Windows: uv assinado de uma versão fixa, baixado direto pra ~/.local/bin (sem o script do PowerShell);
  4. ffmpeg e ffprobe: usa os do sistema ou baixa uma versão pronta para ~/.editor-video/bin;
  5. Node (para o HyperFrames): usa o do sistema (20 ou mais novo) ou baixa para ~/.editor-video/node;
  6. deixa essas pastas no PATH dos próximos terminais (perfil do shell no Mac; PATH do usuário no Windows,
     gravado pelo registro, sem PowerShell);
  7. instala o Chip Editor (editor-video) no Claude Code e no Codex, com as dependências (no Windows, com o
     Python oficial assinado, nunca um Python baixado pelo uv);
  8. tira as skills da Sala de Corte de uma instalação antiga;
  9. instala as skills oficiais do HyperFrames;
 10. mostra um resumo com "ok" ou "falta" em cada item.
Com --teste (padrão a pedir no Windows): prova que transcreve e renderiza (ffmpeg, bibliotecas, transcrição
de 8 s com o modelo pequeno, render de 2 s no HyperFrames).
Pode rodar de novo quantas vezes precisar: ele só refaz o que falta.
"""
from __future__ import annotations

import hashlib
import json
import os
import platform
import shutil
import struct
import subprocess
import sys
import tarfile
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HOME = Path.home()
BASE = HOME / ".editor-video"
BIN = BASE / "bin"
NODE_DIR = BASE / "node"
NODE_VERSAO = "22.20.0"
HYPERFRAMES = "hyperframes@0.8.79"
WIN = os.name == "nt"
MARCA = "# EDIT IA PRO (ffmpeg e Node sem senha)"

# Windows: tudo de versão fixa e conferido pelo sha256 (os valores foram conferidos em 15/10/2026 com os
# arquivos .sha256 oficiais do uv, o SHASUMS256.txt do Node e o MD5 do python.org).
WIN_UV = {"versao": "0.12.20",
          "url": "https://github.com/astral-sh/uv/releases/download/0.12.20/uv-x86_64-pc-windows-msvc.zip",
          "sha256": "95f9bc30fbb3574d276e28ac4a6de932d25153645853d13da8c21eec3bc88d06"}   # uv.exe assinado
WIN_NODE_SHA256 = {f"node-v{NODE_VERSAO}-win-x64.zip":
                   "bb819d6eb8f5bfda294bbc83a7e4ec6539da67c4233d54b0d655b9248b15e29d"}       # node.exe assinado
WIN_FFMPEG = {"versao": "7.1.1",
              "url": "https://github.com/GyanD/codexffmpeg/releases/download/7.1.1/ffmpeg-7.1.1-essentials_build.zip",
              "sha256": "04861d3339c5ebe38b56c19a15cf2c0cc97f5de4fa8910e4d47e5e6404e4a2d4"}  # build do gyan.dev
WIN_PY_ACEITO = ((3, 10), (3, 13))   # o pyproject da skill pede >=3.10,<3.14
SITES_TESTE = ("https://pypi.org/simple/", "https://nodejs.org/dist/index.json", "https://github.com/")


def diga(msg: str = "") -> None:
    print(msg, flush=True)


def rodar(cmd: list, **kw) -> subprocess.CompletedProcess:
    if kw.get("capture_output") and "encoding" not in kw:
        kw.setdefault("encoding", "utf-8")
        kw.setdefault("errors", "replace")
    return subprocess.run([str(c) for c in cmd], text=True, **kw)


# ------------------------------------------------------------------ erros que já vimos em alunos

ERROS_CONHECIDOS = (
    (("os error 4551", "winerror 4551", "error 4551", "application control", "controle de aplicativo",
      "smart app control"),
     "SAC", "O Windows bloqueou um programa da instalação (Controle Inteligente de Aplicativos / Smart App "
            "Control, ou uma política da empresa)."),
    (("sec_e_no_credentials", "0x8009030e"),
     "SANDBOX_REDE", "O app da IA está rodando os comandos num modo protegido que não deixa usar a internet "
                     "(no Codex: modo de permissão diferente de \"Full access\" / \"Acesso total\")."),
    (("http 403", "403 forbidden", "(403)", "status 403", "x-proxy-error", "blocked-by-allowlist", "127.0.0.1:9"),
     "SANDBOX_REDE", "A internet foi bloqueada no meio do caminho: modo protegido do app da IA (no Codex, "
                     "permissão diferente de \"Full access\" / \"Acesso total\") ou proxy da empresa."),
    (("access is denied", "acesso negado", "access to the path", "os error 5", "permissionerror",
      "permission denied", "operation not permitted", "codexsandbox"),
     "SANDBOX_ESCRITA", "O app da IA (ou o antivírus) não deixou gravar numa pasta. No Codex isso acontece "
                        "quando o modo de permissão não é \"Full access\" / \"Acesso total\"."),
)


def explicar_erro(texto: str) -> tuple[str | None, str]:
    """(código, explicação em português) para um erro conhecido; (None, '') para o resto."""
    baixo = (texto or "").lower()
    for marcas, codigo, explicacao in ERROS_CONHECIDOS:
        if any(m in baixo for m in marcas):
            return codigo, explicacao
    return None, ""


def nota_de_erro(prefixo: str, texto: str) -> str:
    codigo, explicacao = explicar_erro(texto)
    detalhe = (texto or "").strip()[-300:]
    if codigo:
        return f"{prefixo}. {explicacao} [{codigo}] Detalhe: {detalhe}"
    return f"{prefixo}: {detalhe}"


# ------------------------------------------------------------------ computador

def _maquina_nativa_windows() -> str:
    """Processador de verdade do Windows, mesmo quando este Python é x64 emulado num Windows ARM."""
    try:
        import ctypes
        from ctypes import wintypes
        k32 = ctypes.windll.kernel32  # type: ignore[attr-defined]
        fn = getattr(k32, "IsWow64Process2", None)
        if fn is not None:
            k32.GetCurrentProcess.restype = wintypes.HANDLE
            proc, nativa = wintypes.USHORT(0), wintypes.USHORT(0)
            if fn(k32.GetCurrentProcess(), ctypes.byref(proc), ctypes.byref(nativa)):
                return {0xAA64: "arm64", 0x8664: "x64", 0x014C: "x86"}.get(nativa.value, hex(nativa.value))
    except Exception:  # noqa: BLE001
        pass
    return ""


def plataforma(sistema: str | None = None, maq: str | None = None, env: dict | None = None,
               nativa: str | None = None) -> tuple[str, str | None]:
    """(chave, problema). Chave: mac-arm, mac-intel, win-x64, win-arm. Problema = motivo em português ou None.
    Os argumentos só existem pros testes simularem outro computador."""
    sistema = sistema or platform.system()
    maq = (maq if maq is not None else platform.machine()).lower()
    env = os.environ if env is None else env
    if sistema == "Darwin":
        ver = platform.mac_ver()[0] or "0"
        maior = int(ver.split(".")[0] or 0)
        if maq in ("arm64", "aarch64"):
            return "mac-arm", None if maior >= 13 else f"este Mac está no macOS {ver}; precisa do 13 ou mais novo"
        return "mac-intel", None if maior >= 14 else f"este Mac Intel está no macOS {ver}; precisa do 14 ou mais novo"
    if sistema == "Windows":
        if nativa is None:
            nativa = _maquina_nativa_windows()
        arq = " ".join(str(env.get(k, "")) for k in
                       ("PROCESSOR_ARCHITECTURE", "PROCESSOR_ARCHITEW6432", "PROCESSOR_IDENTIFIER")).upper()
        if nativa == "arm64" or "ARM" in arq or maq in ("arm64", "aarch64"):
            return "win-arm", ("Windows em processador ARM (como Snapdragon) não é aceito: a biblioteca de "
                               "transcrição não tem versão pra ele")
        if nativa == "x86" or (maq in ("x86", "i386", "i686") and "64" not in arq):
            return "win-x86", "Windows de 32 bits não é aceito; precisa do Windows 10 ou 11 de 64 bits"
        return "win-x64", None
    return "outro", "só Mac e Windows são aceitos"


def pastas_no_path() -> list[Path]:
    pastas = [NODE_DIR if WIN else NODE_DIR / "bin", BIN]
    if WIN:
        pastas.append(HOME / ".local" / "bin")   # onde fica o uv (mesmo lugar do instalador oficial)
    return pastas


def por_no_path() -> None:
    atual = os.environ.get("PATH", "").split(os.pathsep)
    for pasta in pastas_no_path():
        if str(pasta) not in atual:
            os.environ["PATH"] = str(pasta) + os.pathsep + os.environ.get("PATH", "")


def achar_uv() -> str | None:
    achado = shutil.which("uv")
    if achado:
        return achado
    exe = "uv.exe" if WIN else "uv"
    for cand in (HOME / ".local" / "bin" / exe, HOME / ".cargo" / "bin" / exe,
                 Path("/opt/homebrew/bin/uv"), Path("/usr/local/bin/uv")):
        if cand.is_file():
            return str(cand)
    return None


def baixar(url: str, destino: Path) -> None:
    """Mac: baixa com o curl do sistema, que usa os certificados do sistema (igual antes)."""
    curl = shutil.which("curl") or ("curl.exe" if WIN else "curl")
    r = rodar([curl, "-fL", "--retry", "3", "-o", destino, url], capture_output=True)
    if r.returncode != 0 or not destino.is_file():
        raise RuntimeError(f"não consegui baixar {url}: {(r.stderr or '').strip()[-300:]}")


def sha256_de(arquivo: Path) -> str:
    h = hashlib.sha256()
    with arquivo.open("rb") as f:
        for bloco in iter(lambda: f.read(1 << 20), b""):
            h.update(bloco)
    return h.hexdigest()


def baixar_conferido(url: str, destino: Path, sha256: str, tentativas: int = 3) -> None:
    """Windows: baixa pelo Python (certificados do Windows, proxy do sistema) e confere o sha256.
    Não depende do curl.exe nem do PowerShell (o modo protegido do Codex quebra os dois com SEC_E_NO_CREDENTIALS)."""
    destino.parent.mkdir(parents=True, exist_ok=True)
    ultimo = ""
    for tentativa in range(tentativas):
        parcial = destino.with_name(destino.name + ".parcial")
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "edit-ia-pro-instalador"})
            with urllib.request.urlopen(req, timeout=60) as r, parcial.open("wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            achado = sha256_de(parcial)
            if achado != sha256:
                raise RuntimeError(f"o arquivo baixado não confere (sha256 {achado[:12]}…, esperado {sha256[:12]}…)")
            os.replace(parcial, destino)
            return
        except (urllib.error.URLError, OSError, RuntimeError) as e:
            ultimo = f"{type(e).__name__}: {e}"
            parcial.unlink(missing_ok=True)
            if tentativa < tentativas - 1:
                time.sleep(3 * (tentativa + 1))
    raise RuntimeError(nota_de_erro(f"não consegui baixar {url}", ultimo))


def tem_assinatura(exe: Path) -> bool | None:
    """True se o .exe/.dll tem assinatura Authenticode embutida (não confere a cadeia, só a presença).
    None se não deu pra ler. Serve pra explicar o Controle Inteligente de Aplicativos."""
    try:
        with exe.open("rb") as f:
            d = f.read(4096)
            pe = struct.unpack_from("<I", d, 0x3C)[0]
            if d[pe:pe + 4] != b"PE\0\0":
                return None
            opt = pe + 24
            magic = struct.unpack_from("<H", d, opt)[0]
            dd = opt + (96 if magic == 0x10B else 112)
            _off, tamanho = struct.unpack_from("<II", d, dd + 4 * 8)
            return tamanho > 0
    except (OSError, struct.error):
        return None


def estado_smart_app_control() -> str | None:
    """'ligado', 'avaliacao', 'desligado' ou None (não é Windows ou não deu pra ler). Lê o registro sem admin."""
    if not WIN:
        return None
    try:
        import winreg
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Control\CI\Policy") as k:
            valor, _ = winreg.QueryValueEx(k, "VerifiedAndReputablePolicyState")
        return {0: "desligado", 1: "ligado", 2: "avaliacao"}.get(int(valor), f"desconhecido ({valor})")
    except (OSError, ValueError):
        return None


TEXTO_SAC = (
    "O Windows deste computador está com o Controle Inteligente de Aplicativos (Smart App Control) ligado, ou com "
    "uma política de controle de aplicativos da empresa. Ele bloqueia programas que não têm assinatura digital nem "
    "fama boa na Microsoft, e peças da edição de vídeo (as bibliotecas de transcrição e de imagem e o navegador "
    "que monta o vídeo) estão nesse caso. Não existe exceção por programa: com ele ligado, o EDIT IA PRO não "
    "transcreve nem renderiza neste computador.\n"
    "A IA NÃO deve desligar isso. A decisão é da pessoa, no app Segurança do Windows > Controle de aplicativos e "
    "navegador > Configurações do Controle Inteligente de Aplicativos > Desativado. Em Windows atualizado dá pra "
    "ligar de novo depois; em Windows sem as atualizações recentes, desligar não tem volta sem reinstalar o "
    "Windows. Computador da empresa: não mexa, use outro computador.\n"
    "Se ela preferir não desligar, o caminho é usar outro computador ou pedir o reembolso.")


# ------------------------------------------------------------------ permissão do app (Codex)

def usuario_do_processo() -> str:
    """Windows: o usuário dono deste processo. O modo protegido do Codex roda os comandos como CodexSandboxOnline ou
    CodexSandboxOffline, mesmo quando a variável USERNAME (herdada do app) mostra o nome da pessoa."""
    if not WIN:
        return ""
    try:
        import ctypes
        buf = ctypes.create_unicode_buffer(257)
        tamanho = ctypes.c_ulong(257)
        if ctypes.windll.advapi32.GetUserNameW(buf, ctypes.byref(tamanho)):  # type: ignore[attr-defined]
            return buf.value
    except Exception:  # noqa: BLE001
        pass
    return os.environ.get("USERNAME", "")


def conferir_acesso(sites: tuple[str, ...] = SITES_TESTE, usuario: str | None = None) -> tuple[str | None, str]:
    """(código, explicação) se o app da IA não deixa gravar na pasta pessoal ou usar a internet; (None, '') se ok.
    Só para quando tem certeza: o comando roda como o usuário do modo protegido do Codex, gravar na pasta pessoal
    falhou, ou nenhum dos sites respondeu."""
    usuario = usuario_do_processo() if usuario is None else usuario
    if "codexsandbox" in usuario.lower():
        return "SANDBOX_ESCRITA", (f"os comandos estão rodando como o usuário {usuario}, do modo protegido do Codex, "
                                   "que não deixa instalar nas pastas da pessoa nem nas pastas de skills. "
                                   + explicar_erro("access is denied")[1])
    teste = BASE / ".teste-de-escrita"
    try:
        BASE.mkdir(parents=True, exist_ok=True)
        teste.write_text("ok", encoding="utf-8")
        teste.unlink()
    except OSError as e:
        return "SANDBOX_ESCRITA", (f"não consegui gravar em {BASE} ({type(e).__name__}: {e}). "
                                   + explicar_erro("access is denied")[1])
    # as skills vão pra essas pastas; o modo protegido do Codex deixa .codex e .agents só pra leitura, mesmo quando a
    # pasta do projeto é a pasta pessoal (e aí o teste de cima passa)
    for pasta in pastas_dos_apps():
        teste = pasta / ".teste-de-escrita-edit-ia-pro"
        try:
            teste.write_text("ok", encoding="utf-8")
            teste.unlink()
        except OSError as e:
            return "SANDBOX_ESCRITA", (f"não consegui gravar em {pasta}, onde as skills são instaladas "
                                       f"({type(e).__name__}: {e}). " + explicar_erro("access is denied")[1])
    erros = []
    for url in sites:
        try:
            req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "edit-ia-pro-instalador"})
            with urllib.request.urlopen(req, timeout=20):
                return None, ""
        except urllib.error.HTTPError as e:
            if e.code < 400 or e.code in (404, 405):
                return None, ""          # o site respondeu: tem internet
            erros.append(f"{url} HTTP {e.code} {e.headers.get('x-proxy-error', '') if e.headers else ''}")
        except (urllib.error.URLError, OSError) as e:
            erros.append(f"{url} {type(e).__name__}: {getattr(e, 'reason', e)}")
    # o Codex avisa nos comandos que rodam no modo protegido; o proxy falso dele (127.0.0.1:9) também denuncia
    sinais = " ".join(f"{k}={os.environ.get(k, '')}" for k in
                      ("CODEX_SANDBOX", "CODEX_SANDBOX_NETWORK_DISABLED", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY")
                      if os.environ.get(k))
    texto = " | ".join(erros) + (f" | ambiente: {sinais}" if sinais else "")
    codigo, explicacao = explicar_erro(texto)
    if not codigo and ("CODEX_SANDBOX" in sinais):
        codigo, explicacao = "SANDBOX_REDE", explicar_erro("sec_e_no_credentials")[1]
    return (codigo or "SEM_INTERNET"), ((explicacao or "Sem internet neste computador agora.") + " Detalhe: "
                                        + texto[-400:])


# ------------------------------------------------------------------ Python (Windows)

def python_base() -> Path:
    """O Python de verdade (fora de venv) que está rodando este arquivo."""
    base = Path(sys.base_prefix) / ("python.exe" if WIN else "bin/python3")
    return base if base.is_file() else Path(sys.executable)


def conferir_python_windows(versao: tuple = tuple(sys.version_info[:2]), bits: int = struct.calcsize("P") * 8,
                            exe: Path | None = None) -> tuple[bool, str]:
    """No Windows este arquivo roda com o Python que vai virar a base das bibliotecas da skill."""
    (minimo, maximo) = WIN_PY_ACEITO
    if not (minimo <= versao <= maximo) or bits != 64:
        return False, (f"este Python é {versao[0]}.{versao[1]} de {bits} bits; o Chip precisa do Python "
                       f"{minimo[0]}.{minimo[1]} a {maximo[0]}.{maximo[1]} de 64 bits. Rode antes o "
                       "windows\\preparar-python.ps1 e use o Python que ele mostrar")
    exe = exe or python_base()
    assinado = tem_assinatura(exe)
    nota = f"Python {versao[0]}.{versao[1]} em {exe}"
    if assinado is False:
        nota += " (sem assinatura; se o Windows bloquear, use o do windows\\preparar-python.ps1)"
    return True, nota


def garantir_uv_windows() -> tuple[str | None, str]:
    """uv assinado de versão fixa em ~/.local/bin (o mesmo lugar do instalador oficial), sem PowerShell."""
    pasta = HOME / ".local" / "bin"
    alvo = pasta / "uv.exe"
    existente = achar_uv()
    if existente:
        r = rodar([existente, "--version"], capture_output=True, timeout=30)
        if r.returncode == 0:
            return existente, f"{(r.stdout or '').strip()} já instalado"
        diga(nota_de_erro("O uv que já existe não roda", (r.stderr or r.stdout or "")))
    diga(f"Baixando o uv {WIN_UV['versao']} (uns 20 MB)...")
    pacote = BASE / "uv-windows.zip"
    baixar_conferido(WIN_UV["url"], pacote, WIN_UV["sha256"])
    pasta.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(pacote) as z:
        for nome in ("uv.exe", "uvx.exe", "uvw.exe"):
            if nome in z.namelist():
                (pasta / nome).write_bytes(z.read(nome))
    pacote.unlink(missing_ok=True)
    r = rodar([alvo, "--version"], capture_output=True, timeout=30)
    if r.returncode != 0:
        return None, nota_de_erro("baixei o uv mas ele não roda", (r.stderr or r.stdout or ""))
    return str(alvo), f"{(r.stdout or '').strip()} em {pasta}"


def env_uv_windows() -> dict:
    """O uv usa o Python oficial assinado e nunca baixa um Python dele (é esse que o Windows bloqueia)."""
    env = dict(os.environ)
    env["UV_PYTHON"] = str(python_base())
    env["UV_PYTHON_DOWNLOADS"] = "never"
    env.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    env.update(WIN_HF_AMBIENTE)
    return env


# Windows: a huggingface_hub 1.31 marca "dá pra criar atalho" como sim ANTES de testar; como baixa os arquivos do modelo
# em paralelo, outro download pega esse sim e quebra com "[WinError 1314] A required privilege is not held by the
# client" (Windows sem Modo de desenvolvedor). Visto no teste do GitHub em 30/10/2026, de vez em quando. Sem atalhos,
# ela copia os arquivos: o resultado é o mesmo.
WIN_HF_AMBIENTE = {"HF_HUB_DISABLE_SYMLINKS": "1"}


def criar_atalhos_python_windows(py: Path) -> str:
    """O SKILL.md roda o build.py com `python3`. No Windows esse comando não existe (ou abre a Microsoft Store):
    cria python3.cmd (PowerShell e cmd) e python3 (Git Bash) em ~/.editor-video/bin apontando pro Python oficial."""
    BIN.mkdir(parents=True, exist_ok=True)
    texto_cmd, texto_sh = _atalhos_python(py, os.environ)
    try:
        import ctypes
        oem = f"cp{ctypes.windll.kernel32.GetOEMCP()}"  # type: ignore[attr-defined]
    except Exception:  # noqa: BLE001
        oem = "cp850"
    try:
        (BIN / "python3.cmd").write_bytes(texto_cmd.encode(oem))
    except (UnicodeEncodeError, LookupError):
        return "não criei o atalho python3 (o caminho do Python tem letra que o cmd não lê)"
    (BIN / "python3").write_bytes(texto_sh.encode("utf-8"))
    return "atalho python3 criado"


def _atalhos_python(py: Path, env) -> tuple[str, str]:
    """(conteúdo do .cmd, conteúdo do script do Git Bash). O caminho vai pela variável do Windows quando dá,
    pra nome de usuário com acento ou espaço não quebrar o .cmd."""
    alvo_cmd = str(py)
    for var in ("LOCALAPPDATA", "USERPROFILE"):
        raiz = env.get(var)
        if raiz and alvo_cmd.lower().startswith(raiz.lower().rstrip("\\") + "\\"):
            alvo_cmd = f"%{var}%" + alvo_cmd[len(raiz.rstrip("\\")):]
            break
    texto_cmd = f'@echo off\r\n"{alvo_cmd}" %*\r\n'
    texto_sh = ("#!/bin/sh\n"
                "# EDIT IA PRO: python3 no Git Bash do Windows (aponta pro Python oficial)\n"
                f"PY='{str(py)}'\n"
                'if command -v cygpath >/dev/null 2>&1; then PY="$(cygpath -u "$PY")"; fi\n'
                'exec "$PY" "$@"\n')
    return texto_cmd, texto_sh


# ------------------------------------------------------------------ ffmpeg

def garantir_ffmpeg(uv: str) -> tuple[bool, str]:
    por_no_path()
    if shutil.which("ffmpeg") and shutil.which("ffprobe"):
        if WIN:
            ok, nota = ffmpeg_roda()
            if not ok:
                return False, nota
        return True, "já estava instalado"
    if WIN:
        return garantir_ffmpeg_windows()
    diga("Baixando o ffmpeg (uns 30 segundos)...")
    codigo = ("from static_ffmpeg import run; a, b = run.get_or_fetch_platform_executables_else_raise(); "
              "print(a); print(b)")
    r = rodar([uv, "run", "--no-project", "--with", "static-ffmpeg", "python", "-c", codigo], capture_output=True)
    linhas = [l.strip() for l in (r.stdout or "").splitlines() if l.strip()]
    if r.returncode != 0 or len(linhas) < 2:
        return False, "o download do ffmpeg falhou: " + (r.stderr or "").strip()[-300:]
    BIN.mkdir(parents=True, exist_ok=True)
    for origem in linhas[-2:]:
        o = Path(origem)
        alvo = BIN / o.name
        shutil.copy2(o, alvo)
        alvo.chmod(alvo.stat().st_mode | 0o755)
    por_no_path()
    if shutil.which("ffmpeg") and shutil.which("ffprobe"):
        return True, f"baixado em {BIN}"
    return False, "baixei o ffmpeg mas ele não roda neste computador"


def ffmpeg_roda() -> tuple[bool, str]:
    try:
        r = rodar(["ffmpeg", "-hide_banner", "-version"], capture_output=True, timeout=60)
    except OSError as e:
        return False, nota_de_erro("o ffmpeg não abre", str(e))
    if r.returncode != 0:
        return False, nota_de_erro("o ffmpeg não abre", (r.stderr or r.stdout or ""))
    return True, ((r.stdout or "").splitlines() or ["ffmpeg"])[0][:60]


def garantir_ffmpeg_windows() -> tuple[bool, str]:
    diga(f"Baixando o ffmpeg {WIN_FFMPEG['versao']} (uns 90 MB, 1 ou 2 minutos)...")
    pacote = BASE / "ffmpeg-windows.zip"
    baixar_conferido(WIN_FFMPEG["url"], pacote, WIN_FFMPEG["sha256"])
    BIN.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(pacote) as z:
        for nome in z.namelist():
            if nome.endswith(("/bin/ffmpeg.exe", "/bin/ffprobe.exe")):
                (BIN / nome.rsplit("/", 1)[1]).write_bytes(z.read(nome))
    pacote.unlink(missing_ok=True)
    por_no_path()
    if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
        return False, "baixei o ffmpeg mas não achei o ffmpeg.exe e o ffprobe.exe"
    ok, nota = ffmpeg_roda()
    return (True, f"{WIN_FFMPEG['versao']} baixado em {BIN}") if ok else (False, nota)


# ------------------------------------------------------------------ Node

def versao_node(node: str) -> int:
    try:
        v = rodar([node, "--version"], capture_output=True, timeout=20).stdout.strip().lstrip("v")
        return int(v.split(".")[0])
    except (OSError, ValueError, subprocess.SubprocessError, AttributeError):
        return 0


def garantir_node(chave: str) -> tuple[bool, str]:
    por_no_path()
    node = shutil.which("node")
    if node and versao_node(node) >= 20:
        return True, f"versão {versao_node(node)} já instalada ({node})"
    arquivo = {"mac-arm": f"node-v{NODE_VERSAO}-darwin-arm64.tar.gz",
               "mac-intel": f"node-v{NODE_VERSAO}-darwin-x64.tar.gz",
               "win-x64": f"node-v{NODE_VERSAO}-win-x64.zip"}.get(chave)
    if not arquivo:
        return False, "sem Node pronto para este computador"
    diga("Baixando o Node (uns 35 a 50 MB, 1 ou 2 minutos)...")
    BASE.mkdir(parents=True, exist_ok=True)
    pacote = BASE / arquivo
    url = f"https://nodejs.org/dist/v{NODE_VERSAO}/{arquivo}"
    if WIN and arquivo in WIN_NODE_SHA256:
        baixar_conferido(url, pacote, WIN_NODE_SHA256[arquivo])
    else:
        baixar(url, pacote)
    temp = BASE / "node_novo"
    shutil.rmtree(temp, ignore_errors=True)
    temp.mkdir()
    if arquivo.endswith(".zip"):
        with zipfile.ZipFile(pacote) as z:
            z.extractall(temp)
    else:
        with tarfile.open(pacote) as t:
            t.extractall(temp)
    dentro = next(temp.iterdir())
    shutil.rmtree(NODE_DIR, ignore_errors=True)
    shutil.move(str(dentro), str(NODE_DIR))
    shutil.rmtree(temp, ignore_errors=True)
    pacote.unlink(missing_ok=True)
    por_no_path()
    node = shutil.which("node")
    if node and versao_node(node) >= 20:
        return True, f"versão {NODE_VERSAO} baixada em {NODE_DIR}"
    if WIN and node:
        r = rodar([node, "--version"], capture_output=True, timeout=20)
        return False, nota_de_erro("baixei o Node mas ele não roda", (r.stderr or r.stdout or ""))
    return False, "baixei o Node mas ele não roda"


# ------------------------------------------------------------------ PATH permanente

def novo_path_usuario(atual: str, pastas: list[str]) -> str:
    """PATH do usuário com as pastas na frente, sem repetir (comparação sem diferenciar maiúscula)."""
    partes = [p for p in (atual or "").split(";") if p]
    baixo = [p.lower().rstrip("\\") for p in partes]
    for pasta in reversed(pastas):
        if pasta.lower().rstrip("\\") not in baixo:
            partes.insert(0, pasta)
            baixo.insert(0, pasta.lower())
    return ";".join(partes)


def gravar_path_windows() -> tuple[bool, str]:
    """PATH do usuário pelo registro (HKCU\\Environment), sem PowerShell (no modo restrito do PowerShell o
    [Environment]::SetEnvironmentVariable não roda) e sem o limite de 1024 letras do setx."""
    try:
        import winreg
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment", 0,
                            winreg.KEY_READ | winreg.KEY_WRITE) as k:
            try:
                atual, tipo = winreg.QueryValueEx(k, "Path")
            except FileNotFoundError:
                atual, tipo = "", winreg.REG_EXPAND_SZ
            novo = novo_path_usuario(atual, [str(p) for p in pastas_no_path()])
            if novo == atual:
                return True, "PATH do usuário já estava certo"
            winreg.SetValueEx(k, "Path", 0, tipo if tipo in (winreg.REG_SZ, winreg.REG_EXPAND_SZ)
                              else winreg.REG_EXPAND_SZ, novo)
    except OSError as e:
        return False, nota_de_erro("não consegui gravar o PATH do usuário", f"{type(e).__name__}: {e}")
    avisar_windows_que_mudou_o_ambiente()
    return True, "PATH do usuário atualizado (vale para apps abertos depois)"


def gravar_variavel_usuario_windows(nome: str, valor: str) -> bool:
    try:
        import winreg
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment", 0, winreg.KEY_WRITE) as k:
            winreg.SetValueEx(k, nome, 0, winreg.REG_SZ, valor)
        avisar_windows_que_mudou_o_ambiente()
        return True
    except OSError:
        return False


def avisar_windows_que_mudou_o_ambiente() -> None:
    try:
        import ctypes
        resultado = ctypes.c_ulong(0)
        ctypes.windll.user32.SendMessageTimeoutW(  # type: ignore[attr-defined]
            0xFFFF, 0x001A, 0, "Environment", 0x0002, 5000, ctypes.byref(resultado))
    except Exception:  # noqa: BLE001
        pass


def gravar_path() -> str:
    if WIN:
        return gravar_path_windows()[1]
    linha = 'export PATH="$HOME/.editor-video/bin:$HOME/.editor-video/node/bin:$PATH"'
    gravados = []
    for nome in (".zshrc", ".zprofile", ".bash_profile"):
        arq = HOME / nome
        if nome == ".bash_profile" and not arq.exists():
            continue
        texto = arq.read_text(encoding="utf-8") if arq.exists() else ""
        if MARCA in texto:
            continue
        with arq.open("a", encoding="utf-8") as f:
            f.write(("\n" if texto and not texto.endswith("\n") else "") + f"\n{MARCA}\n{linha}\n")
        gravados.append(nome)
    return ("PATH gravado em " + ", ".join(gravados)) if gravados else "PATH já estava gravado"


# ------------------------------------------------------------------ skills

def destinos() -> list[Path]:
    claude = Path(os.environ["CLAUDE_CONFIG_DIR"]).expanduser() if os.environ.get("CLAUDE_CONFIG_DIR") else HOME / ".claude"
    codex = Path(os.environ["CODEX_HOME"]).expanduser() if os.environ.get("CODEX_HOME") else HOME / ".codex"
    return [base / "skills" for base in (claude, codex) if base.is_dir()]


def pastas_dos_apps() -> list[Path]:
    """As pastas do Claude Code, do Codex e a ~/.agents que existem: é dentro delas que as skills são instaladas."""
    return [d.parent for d in destinos()] + ([HOME / ".agents"] if (HOME / ".agents").is_dir() else [])


def instalar_chip(uv: str) -> tuple[bool, str]:
    diga("Instalando o Chip Editor e as dependências (5 a 10 minutos na primeira vez)...")
    if WIN:
        # o install.py só usa a biblioteca padrão: roda direto no Python oficial, e o `uv sync` dele herda o
        # UV_PYTHON (venv criado a partir do Python assinado, sem baixar outro).
        r = rodar([python_base(), AQUI / "editor-video" / "install.py"], cwd=AQUI / "editor-video",
                  env=env_uv_windows())
    else:
        r = rodar([uv, "run", "--no-project", "python", AQUI / "editor-video" / "install.py"], cwd=AQUI / "editor-video")
    return (r.returncode == 0, "instalado" if r.returncode == 0 else "o instalador do Chip avisou um problema (veja acima)")


# Skills que as versões de 27/09/2026 instalavam separadas e que agora estão dentro do editor-video.
SALA_ANTIGA = ("sala-de-corte", "sc-animacao-no-momento", "sc-aplicar-referencia", "sc-corte-seco",
               "sc-direcao-por-blocos", "sc-moldura-e-tela-verde", "sc-referencia-medida", "sc-som-e-trilha")


def tirar_sala_antiga(dests: list[Path]) -> tuple[bool, str]:
    """Apaga as skills da Sala de Corte de uma instalação antiga, pra IA não ter duas instruções pro mesmo
    trabalho. Só apaga pasta com esse nome E com o SKILL.md dela (name: igual ao nome da pasta)."""
    tiradas = 0
    for dest in dests:
        for nome in SALA_ANTIGA:
            alvo = dest / nome
            skill = alvo / "SKILL.md"
            if not skill.is_file():
                continue
            cabeca = skill.read_text(encoding="utf-8", errors="replace")[:400]
            if f"name: {nome}" not in cabeca:
                continue
            shutil.rmtree(alvo, ignore_errors=True)
            tiradas += 1
    return True, (f"{tiradas} skills antigas tiradas (agora estão dentro do Chip Editor)" if tiradas
                  else "nada antigo pra tirar")


def achar_npx() -> str | None:
    if WIN:
        for nome in ("npx.cmd", "npx.exe"):
            if (NODE_DIR / nome).is_file():
                return str(NODE_DIR / nome)
    return shutil.which("npx") or shutil.which("npx.cmd")


HF_SKILLS_TARBALL = "https://codeload.github.com/heygen-com/hyperframes/tar.gz/refs/tags/v" + HYPERFRAMES.split("@")[1]


def tem_git() -> bool:
    git = shutil.which("git")
    if not git:
        return False
    try:
        return rodar([git, "--version"], capture_output=True, timeout=20).returncode == 0
    except (OSError, subprocess.SubprocessError):
        return False


def _marca_hf_sem_git() -> Path:
    return BASE / "hyperframes-skills.json"


def hyperframes_sem_git_pronto(versao: str, alvos: list[Path]) -> int:
    """Quantas skills do HyperFrames desta versão já estão em todos os alvos (0 = falta baixar). Assim rodar o
    instalador de novo não baixa os 125 MB outra vez."""
    try:
        marca = json.loads(_marca_hf_sem_git().read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return 0
    nomes = marca.get("skills") or []
    if marca.get("versao") != versao or not nomes:
        return 0
    for i, alvo in enumerate(alvos):
        for nome in nomes:
            if i and not (nome.startswith("hyperframes") or nome == "media-use"):
                continue
            if not (alvo / nome / "SKILL.md").is_file():
                return 0
    return len(nomes)


def instalar_hyperframes_sem_git() -> tuple[bool, str]:
    """O `hyperframes skills update` precisa do git (ele clona o repositório). No Windows sem o Git for Windows
    ele só diz "Skipping AI coding skills". Aqui: baixa o pacote da mesma versão do GitHub (uns 125 MB) e copia
    a pasta skills/ dele pra ~/.agents/skills (o Codex lê) e as hyperframes* e media-use pro Claude Code."""
    versao = HYPERFRAMES.split("@")[1]
    agentes = HOME / ".agents" / "skills"
    claude = Path(os.environ["CLAUDE_CONFIG_DIR"]).expanduser() if os.environ.get("CLAUDE_CONFIG_DIR") else HOME / ".claude"
    alvos = [agentes] + ([claude / "skills"] if claude.is_dir() else [])
    prontas = hyperframes_sem_git_pronto(versao, alvos)
    if prontas:
        return True, f"{prontas} skills oficiais já instaladas (versão {versao})"
    diga("Sem git neste computador: baixando as skills do HyperFrames direto do GitHub (uns 125 MB)...")
    pacote = BASE / "hyperframes-skills.tar.gz"
    pacote.parent.mkdir(parents=True, exist_ok=True)
    ultimo = ""
    for _tentativa in range(3):
        try:
            req = urllib.request.Request(HF_SKILLS_TARBALL, headers={"User-Agent": "edit-ia-pro-instalador"})
            with urllib.request.urlopen(req, timeout=120) as r, pacote.open("wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            break
        except (urllib.error.URLError, OSError) as e:
            ultimo = f"{type(e).__name__}: {e}"
            time.sleep(5)
    else:
        return False, nota_de_erro("não consegui baixar as skills do HyperFrames", ultimo)
    temp = BASE / "hyperframes-skills"
    shutil.rmtree(temp, ignore_errors=True)
    nomes = extrair_skills_do_tarball(pacote, temp)
    pacote.unlink(missing_ok=True)
    if not nomes:
        shutil.rmtree(temp, ignore_errors=True)
        return False, "baixei o pacote do HyperFrames mas não achei a pasta skills dentro dele"
    for alvo in alvos:
        alvo.mkdir(parents=True, exist_ok=True)
        for nome in nomes:
            if alvo != agentes and not (nome.startswith("hyperframes") or nome == "media-use"):
                continue
            shutil.rmtree(alvo / nome, ignore_errors=True)
            shutil.copytree(temp / nome, alvo / nome)
    shutil.rmtree(temp, ignore_errors=True)
    _marca_hf_sem_git().write_text(json.dumps({"versao": versao, "skills": nomes}), encoding="utf-8")
    return True, f"{len(nomes)} skills oficiais (baixadas sem git, versão {versao})"


def extrair_skills_do_tarball(pacote: Path, destino: Path) -> list[str]:
    """Extrai só <raiz>/skills/<nome>/... de um .tar.gz do GitHub, sem link, sem caminho absoluto e sem '..'.
    Devolve os nomes das skills que têm SKILL.md."""
    nomes: set[str] = set()
    with tarfile.open(pacote, "r:gz") as t:
        for m in t:
            partes = m.name.split("/")
            if len(partes) < 4 or partes[1] != "skills" or not (m.isfile() or m.isdir()):
                continue
            rel = partes[2:]
            if any(p in ("", ".", "..") for p in rel) or m.name.startswith("/") or ":" in m.name:
                continue
            alvo = destino.joinpath(*rel)
            if m.isdir():
                alvo.mkdir(parents=True, exist_ok=True)
                continue
            alvo.parent.mkdir(parents=True, exist_ok=True)
            arq = t.extractfile(m)
            if arq is None:
                continue
            with alvo.open("wb") as f:
                shutil.copyfileobj(arq, f)
            if len(rel) == 2 and rel[1] == "SKILL.md":
                nomes.add(rel[0])
    return sorted(nomes)


def instalar_hyperframes() -> tuple[bool, str]:
    npx = achar_npx()
    if not npx:
        return False, "sem npx (o Node não ficou pronto)"
    if WIN and not tem_git():
        return instalar_hyperframes_sem_git()
    diga("Instalando as skills do HyperFrames (1 ou 2 minutos)...")
    # o HyperFrames baixa as skills do GitHub; uma queda de rede no meio dá erro de "clone". Tenta 3 vezes.
    for tentativa in range(3):
        r = rodar([npx, "--yes", HYPERFRAMES, "skills", "update"], capture_output=True, cwd=HOME, timeout=900,
                  input="\n")
        saida = ((r.stdout or "") + (r.stderr or "")).strip()
        if r.returncode == 0:
            break
        if tentativa < 2:
            diga("A internet oscilou no download das skills do HyperFrames. Tentando de novo...")
            time.sleep(10)
    if r.returncode != 0:
        return False, nota_de_erro("não consegui baixar as skills do HyperFrames do GitHub depois de 3 tentativas "
                                   "(internet ou GitHub fora do ar). Rode o instalador de novo daqui a pouco", saida)
    # Sem o comando `claude` no PATH, o HyperFrames instala só em ~/.agents/skills (que o Codex lê).
    # O Claude Code só lê ~/.claude/skills: copia pra lá o que não estiver.
    agentes = HOME / ".agents" / "skills"
    nomes = sorted(p.name for p in agentes.iterdir()
                   if p.is_dir() and (p.name.startswith("hyperframes") or p.name == "media-use")) if agentes.is_dir() else []
    claude = Path(os.environ["CLAUDE_CONFIG_DIR"]).expanduser() if os.environ.get("CLAUDE_CONFIG_DIR") else HOME / ".claude"
    copiadas = 0
    if nomes and claude.is_dir():
        destino = claude / "skills"
        destino.mkdir(parents=True, exist_ok=True)
        for nome in nomes:
            if not (destino / nome / "SKILL.md").is_file():
                shutil.rmtree(destino / nome, ignore_errors=True)
                shutil.copytree(agentes / nome, destino / nome, symlinks=False)
                copiadas += 1
    if not nomes:
        # acontece sem git (o HyperFrames pula as skills e sai com sucesso): plano B, baixar direto
        return instalar_hyperframes_sem_git()
    return True, f"{len(nomes)} skills oficiais" + (f" (copiei {copiadas} pro Claude Code)" if copiadas else "")


# ------------------------------------------------------------------ teste de fumaça (--teste)

COMPOSICAO_TESTE = """<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=540, height=960" />
<style>
  html, body { margin: 0; width: 540px; height: 960px; overflow: hidden;
               background: linear-gradient(160deg, #15161d 0%, #2a2c38 55%, #ff7a1a 140%); }
  #root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
  #titulo { color: #ff7a1a; font: 700 64px sans-serif; text-shadow: 0 4px 18px #000; }
</style>
</head>
<body>
  <div id="root" data-composition-id="main" data-no-timeline data-start="0" data-duration="2"
       data-width="540" data-height="960">
    <h1 id="titulo" class="clip" data-start="0" data-duration="2" data-track-index="0">EDIT IA PRO</h1>
  </div>
</body>
</html>
"""

IMPORTS_TESTE_WIN = "import numpy, PIL, cv2, onnxruntime, ctranslate2, faster_whisper; print('ok')"


def caminhos_de_navegador_windows(env=None) -> list[Path]:
    """Chrome e Edge instalados (assinados pela Google e pela Microsoft): plano B se o Windows bloquear o
    chrome-headless-shell que o HyperFrames baixa (ele não tem assinatura)."""
    env = os.environ if env is None else env
    cands = []
    for var in ("ProgramW6432", "PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"):
        raiz = env.get(var)
        if not raiz:
            continue
        cands.append(Path(raiz) / "Google" / "Chrome" / "Application" / "chrome.exe")
        cands.append(Path(raiz) / "Microsoft" / "Edge" / "Application" / "msedge.exe")
    vistos, saida = set(), []
    for c in cands:
        if str(c).lower() not in vistos:
            vistos.add(str(c).lower())
            saida.append(c)
    return saida


def _ambiente_node() -> dict:
    env = dict(os.environ)
    extras = [str(p) for p in (NODE_DIR if WIN else NODE_DIR / "bin", BIN) if p.is_dir()]
    env["PATH"] = os.pathsep.join(extras + [env.get("PATH", "")])
    env.setdefault("NO_COLOR", "1")
    env.setdefault("HYPERFRAMES_NO_TELEMETRY", "1")
    return env


def renderizar_teste(npx: str, pasta: Path, navegador: Path | None = None) -> tuple[bool, str]:
    pasta.mkdir(parents=True, exist_ok=True)
    (pasta / "index.html").write_text(COMPOSICAO_TESTE, encoding="utf-8")
    saida = pasta / "teste.mp4"
    saida.unlink(missing_ok=True)
    env = _ambiente_node()
    if navegador:
        env["HYPERFRAMES_BROWSER_PATH"] = str(navegador)
    r = rodar([npx, "--yes", HYPERFRAMES, "render", "--output", "teste.mp4", "--quality", "draft"],
              capture_output=True, cwd=pasta, env=env, timeout=900, input="\n")
    texto = (r.stdout or "") + (r.stderr or "")
    if r.returncode != 0 or not saida.is_file():
        return False, texto
    dur = duracao(saida)
    if dur < 1.5:
        return False, f"o vídeo de teste saiu com {dur:.1f} s (esperava 2 s)"
    return True, f"render de {dur:.1f} s ok"


def duracao(arquivo: Path) -> float:
    r = rodar(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", arquivo],
              capture_output=True, timeout=60)
    try:
        return float((r.stdout or "0").strip() or 0)
    except ValueError:
        return 0.0


def teste_de_fumaca(dests: list[Path] | None = None) -> list[tuple[str, bool, str]]:
    """Prova que o computador transcreve e renderiza. Cada item: (nome, ok, nota)."""
    por_no_path()
    itens: list[tuple[str, bool, str]] = []
    pasta = BASE / "teste-de-fumaca"
    shutil.rmtree(pasta, ignore_errors=True)
    pasta.mkdir(parents=True, exist_ok=True)

    # 1. ffmpeg grava um vídeo
    ok, nota = ffmpeg_roda()
    if ok:
        r = rodar(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=320x240:rate=30",
                   "-t", "1", "-c:v", "libx264", "-pix_fmt", "yuv420p", pasta / "ffmpeg.mp4"],
                  capture_output=True, timeout=120)
        ok = r.returncode == 0 and duracao(pasta / "ffmpeg.mp4") > 0.5
        nota = "grava vídeo" if ok else nota_de_erro("o ffmpeg não gravou o vídeo de teste", r.stderr or "")
    itens.append(("ffmpeg", ok, nota))

    # 2. bibliotecas da skill abrem (é aqui que o Controle Inteligente de Aplicativos barra .pyd/.dll)
    skill = next((d / "editor-video" for d in (dests if dests is not None else destinos())
                  if (d / "editor-video" / "helpers" / "transcribe.py").is_file()), None)
    uv = achar_uv()
    if not skill or not uv:
        itens.append(("Bibliotecas", False, "o Chip Editor não está instalado (rode o instalador sem --teste antes)"))
        return itens
    env = env_uv_windows() if WIN else dict(os.environ)
    if WIN:
        imports = IMPORTS_TESTE_WIN
    elif platform.machine() == "arm64":
        imports = "import numpy, PIL, cv2, onnxruntime, mlx_whisper; print('ok')"
    else:
        imports = "import numpy, PIL, cv2, onnxruntime, faster_whisper; print('ok')"
    r = rodar([uv, "run", "--directory", skill, "python", "-c", imports], capture_output=True, env=env, timeout=600)
    ok = r.returncode == 0 and "ok" in (r.stdout or "")
    itens.append(("Bibliotecas", ok, "abrem" if ok else nota_de_erro("uma biblioteca não abre", r.stderr or r.stdout)))

    # 3. transcrição de 8 s com o modelo pequeno (uns 75 MB; o grande, de 1,6 GB, fica pra primeira edição)
    video = AQUI / "teste" / "video-de-teste.mp4"
    if ok and video.is_file():
        trecho = pasta / "trecho.mp4"
        rodar(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", video, "-t", "8", "-c:v", "libx264",
               "-preset", "ultrafast", "-c:a", "aac", trecho], capture_output=True, timeout=300)
        diga("Teste: transcrevendo 8 segundos do vídeo de teste (baixa um modelo pequeno, uns 75 MB)...")
        r = rodar([uv, "run", "--directory", skill, "python", "helpers/transcribe.py", trecho,
                   "--edit-dir", pasta / "edit", "--model", "tiny", "--force"],
                  capture_output=True, env=env, timeout=1800)
        palavras = 0
        try:
            dados = json.loads((pasta / "edit" / "transcripts" / "trecho.json").read_text(encoding="utf-8"))
            palavras = len(dados.get("words") or [])
        except (OSError, ValueError):
            pass
        ok_t = r.returncode == 0 and palavras >= 3
        itens.append(("Transcrição", ok_t, f"{palavras} palavras em 8 s" if ok_t else
                      nota_de_erro("a transcrição falhou", (r.stderr or r.stdout or ""))))
    else:
        itens.append(("Transcrição", False, "pulada (as bibliotecas não abriram ou falta o teste/video-de-teste.mp4)"))

    # 4. render de 2 s no HyperFrames (baixa o navegador sem tela na primeira vez, uns 120 MB)
    npx = achar_npx()
    if not npx:
        itens.append(("Render", False, "sem npx (o Node não ficou pronto)"))
        return itens
    diga("Teste: renderizando 2 segundos no HyperFrames (a primeira vez baixa o navegador, uns 120 MB)...")
    ok_r, texto = renderizar_teste(npx, pasta / "render")
    nota_r = texto if ok_r else nota_de_erro("o render falhou", texto)
    if not ok_r and WIN:
        # plano B: o chrome-headless-shell não tem assinatura; Chrome e Edge instalados têm
        for nav in caminhos_de_navegador_windows():
            if not nav.is_file():
                continue
            diga(f"Teste: tentando o render de novo com o navegador já instalado ({nav.name})...")
            ok_r, texto = renderizar_teste(npx, pasta / "render", nav)
            if ok_r:
                gravado = gravar_variavel_usuario_windows("HYPERFRAMES_BROWSER_PATH", str(nav))
                nota_r = (f"{texto} com {nav.name}" + (" (gravei HYPERFRAMES_BROWSER_PATH no usuário)" if gravado
                                                       else " (não consegui gravar HYPERFRAMES_BROWSER_PATH)"))
                break
            nota_r = nota_de_erro(f"o render falhou também com {nav.name}", texto)
    itens.append(("Render", ok_r, nota_r))
    return itens


# ------------------------------------------------------------------ principal

def resumo(itens: list[tuple[str, bool, str]]) -> bool:
    diga("")
    diga("Resumo")
    for nome, ok, nota in itens:
        diga(f"  {'ok   ' if ok else 'falta'} {nome}: {nota}")
    diga("")
    tudo = all(ok for _, ok, _ in itens)
    if not tudo and any(explicar_erro(nota)[0] == "SAC" for _, ok, nota in itens if not ok):
        diga(TEXTO_SAC)
        diga("")
    return tudo


def main(argv: list[str] | None = None) -> int:
    args = sys.argv[1:] if argv is None else argv
    so_teste = "--teste" in args
    for fluxo in (sys.stdout, sys.stderr):
        try:
            fluxo.reconfigure(errors="replace")  # type: ignore[attr-defined]
        except (AttributeError, ValueError):
            pass
    diga("EDIT IA PRO · instalador" + (" · teste" if so_teste else ""))
    diga("")
    chave, problema = plataforma()
    if problema:
        diga(f"Este computador não é aceito: {problema}.")
        diga("Se você comprou e não consegue usar, peça o reembolso pela plataforma de pagamento.")
        return 2
    if WIN:
        ok_py, nota_py = conferir_python_windows()
        if not ok_py:
            diga(f"Falta o Python certo: {nota_py}.")
            return 2
        sac = estado_smart_app_control()
        if sac in ("ligado", "avaliacao"):
            diga(f"Aviso: o Controle Inteligente de Aplicativos do Windows está {sac.replace('avaliacao', 'em avaliação')}."
                 " Se algum passo for bloqueado, o resumo explica o que fazer.")
    codigo, explicacao = conferir_acesso()
    if codigo:
        diga("PAREI ANTES DE COMEÇAR: o app da IA não está deixando a instalação trabalhar.")
        diga(explicacao)
        diga("Como resolver: no Codex, embaixo da caixa de mensagem, troque a permissão para \"Full access\" "
             "(Acesso total) e mande a mensagem de instalação de novo numa conversa nova. No Claude, aceite os "
             "pedidos de permissão. Rede da empresa ou escola com bloqueio: use outra internet.")
        return 3
    if so_teste:
        tudo = resumo(teste_de_fumaca())
        diga("Teste aprovado: este computador transcreve e renderiza." if tudo else
             "O teste não passou: leia a nota do item marcado como \"falta\".")
        return 0 if tudo else 1

    itens: list[tuple[str, bool, str]] = []
    if WIN:
        try:
            uv, nota_uv = garantir_uv_windows()
        except Exception as e:  # noqa: BLE001
            uv, nota_uv = None, str(e)[-400:]
        itens.append(("uv", bool(uv), nota_uv))
    else:
        uv = achar_uv()
    if not uv:
        if not WIN:
            diga("Falta o uv. Instale com o comando do INSTALAR.md (etapa 3) e rode de novo.")
            return 2
        resumo(itens)
        return 1
    if not destinos():
        diga("Não achei o Claude Code (pasta .claude) nem o Codex (pasta .codex) neste computador.")
        diga("Abra o Claude Code ou o Codex pelo menos uma vez e rode o instalador de novo.")
        return 2

    for nome, passo in (("ffmpeg", lambda: garantir_ffmpeg(uv)), ("Node", lambda: garantir_node(chave))):
        try:
            ok, nota = passo()
        except Exception as e:  # noqa: BLE001  (explicar em português em vez de despejar o erro)
            ok, nota = False, str(e)[-400:]
        itens.append((nome, ok, nota))
    if WIN:
        ok_path, nota_path = gravar_path_windows()
        nota_path += "; " + criar_atalhos_python_windows(python_base())
        for nome, valor in WIN_HF_AMBIENTE.items():   # vale pras transcrições dos apps abertos depois
            if not gravar_variavel_usuario_windows(nome, valor):
                nota_path += f"; não consegui gravar {nome}"
        itens.append(("PATH", ok_path, nota_path))
    else:
        itens.append(("PATH", True, gravar_path()))
    dests = destinos()
    ok_chip, nota_chip = instalar_chip(uv)
    itens.append(("Chip Editor", ok_chip, nota_chip))
    ok_sala, nota_sala = tirar_sala_antiga(dests)
    itens.append(("Versão antiga", ok_sala, nota_sala))
    try:
        ok_hf, nota_hf = instalar_hyperframes()
    except Exception as e:  # noqa: BLE001
        ok_hf, nota_hf = False, str(e)[-300:]
    itens.append(("HyperFrames", ok_hf, nota_hf))

    if resumo(itens):
        if WIN:
            diga("Instalado. Falta o teste: rode este mesmo arquivo com --teste (uns 5 minutos).")
            diga("Depois do teste: feche o app da IA INTEIRO (não só a conversa) e abra de novo, porque o Windows só "
                 "passa o PATH novo pra app aberto depois. Aí abra uma conversa NOVA e peça: \"edita o vídeo de "
                 "teste que está na pasta EDIT-IA-PRO/teste\".")
        else:
            diga("Pronto. Abra uma conversa NOVA e peça: \"edita o vídeo de teste que está na pasta EDIT-IA-PRO/teste\".")
        diga("A primeira transcrição de verdade baixa o modelo de voz (uns 1,6 GB), só uma vez.")
        return 0
    diga("Falta pouco: resolva os itens marcados como \"falta\" e rode o instalador de novo.")
    return 1


if __name__ == "__main__":
    sys.exit(main())
