# EDIT IA PRO · deixa o Python oficial pronto só para este usuário, sem senha de administrador e sem instalador.
#
# Por que o Python oficial: o Python que o uv baixa sozinho (python-build-standalone) não tem assinatura digital, e o
# Windows 11 com o Controle Inteligente de Aplicativos (Smart App Control) ligado bloqueia ele ("os error 4551"). O
# Python oficial é assinado pela Python Software Foundation.
#
# Como (desde 30/10/2026): baixa o Python oficial em zip (o pacote "python" que a Python Software Foundation publica no
# nuget.org, com os mesmos arquivos assinados do instalador do python.org), confere o sha256 e descompacta em
# %USERPROFILE%\.editor-video\python312. Não passa pelo Windows Installer (MSI): o instalador do python.org falhou em
# PC de aluno ("0x80070003: caminho não encontrado", código 3) e pede senha de administrador quando já existe um
# Python 3.12 "para todos". Esse instalador ficou só como plano B, se o zip não vier.
#
# Rode (PowerShell ou Git Bash):
#   powershell -NoProfile -ExecutionPolicy Bypass -File "%USERPROFILE%\EDIT-IA-PRO\windows\preparar-python.ps1"
# A última linha é PYTHON=<caminho do python.exe>. Use esse caminho para rodar o instalar.py.
#
# Só usa cmdlets e programas do próprio Windows (funciona no PowerShell em modo de linguagem restrita) e não mexe no
# PATH do sistema.
# Saída: 0 pronto · 2 Windows ARM · 3 não baixou · 4 arquivo não confere · 5 não instalou · 6 o instalador do
# python.org ficou esperando uma janela · 7 Codex no modo protegido (ou sem permissão pra gravar na pasta pessoal).

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$versao = '3.12.10'
# o zip: pacote "python" da Python Software Foundation no nuget.org (sha256 conferido em 30/10/2026 com o SHA512 que
# o próprio nuget.org publica; o python.exe de dentro é assinado pela Python Software Foundation)
$zipUrl = "https://api.nuget.org/v3-flatcontainer/python/$versao/python.$versao.nupkg"
$zipSha256 = '0EB85C2DFCCCCF1B17352DE4C397F69194035B7D37149EACC16F1147D93DE3B8'
# o plano B: o instalador do python.org
$exeUrl = "https://www.python.org/ftp/python/$versao/python-$versao-amd64.exe"
$exeSha256 = '67B5635E80EA51072B87941312D00EC8927C4DB9BA18938F7AD2D27B328B95FB'

$base = Join-Path $env:USERPROFILE '.editor-video'
$pastaZip = Join-Path $base 'python312'
$alvoZip = Join-Path $pastaZip 'python.exe'
$pastaMsi = Join-Path $env:LOCALAPPDATA 'Programs\Python\Python312'
$alvoMsi = Join-Path $pastaMsi 'python.exe'

function Testar-Python([string]$exe) {
    # devolve "3.12 64" (versão e bits) ou "" se não roda
    if (-not $exe -or -not (Test-Path -LiteralPath $exe)) { return '' }
    try {
        $saida = & $exe -c "import sys,struct;print('%d.%d %d' % (sys.version_info[0], sys.version_info[1], struct.calcsize('P')*8))" 2>$null
        return ($saida | Select-Object -Last 1)
    } catch { return '' }
}

function Aceito([string]$info) {
    if (-not $info) { return $false }
    $partes = $info.Split(' ')
    if ($partes.Count -lt 2 -or $partes[1] -ne '64') { return $false }
    return @('3.10', '3.11', '3.12', '3.13') -contains $partes[0]
}

function Baixar([string]$url, [string]$destino) {
    # $true se baixou. Tenta 2 vezes com o curl.exe do Windows e a 3ª com o Invoke-WebRequest, outro jeito de falar
    # com a internet, que passa em alguns proxies e antivírus que barram o curl.
    # Não escreve nada na tela: o motivo da última falha fica em $script:erroBaixar.
    $script:erroBaixar = ''
    $curl = Join-Path $env:SystemRoot 'System32\curl.exe'
    for ($i = 1; $i -le 3; $i++) {
        try {
            if (Test-Path -LiteralPath $destino) { Remove-Item -LiteralPath $destino -Force }
            if ($i -lt 3 -and (Test-Path -LiteralPath $curl)) {
                $null = & $curl -fsSL --retry 2 -o $destino $url
                if ($LASTEXITCODE -ne 0) { throw "curl saiu com o código $LASTEXITCODE" }
            } else {
                Invoke-WebRequest -Uri $url -OutFile $destino -UseBasicParsing
            }
            if (Test-Path -LiteralPath $destino) { return $true }
            throw 'o arquivo baixado não apareceu'
        } catch {
            $script:erroBaixar = $_.Exception.Message
            if ($i -lt 3) { Start-Sleep -Seconds (3 * $i) }
        }
    }
    return $false
}

function Descompactar-Python([string]$zip, [string]$destino) {
    # $true se $destino\python.exe ficou no lugar. Usa o tar.exe do Windows (vem no 10 e no 11) e, se ele faltar ou
    # falhar, o Expand-Archive. Não escreve nada na tela: o motivo fica em $script:erroDescompactar.
    $script:erroDescompactar = ''
    try {
        if (Test-Path -LiteralPath $destino) { Remove-Item -LiteralPath $destino -Recurse -Force }
        $null = New-Item -ItemType Directory -Force -Path $destino
        $tar = Join-Path $env:SystemRoot 'System32\tar.exe'
        if (Test-Path -LiteralPath $tar) {
            # só a pasta tools do pacote, que é o Python inteiro (python.exe, Lib, DLLs)
            $null = & $tar -xf $zip -C $destino --strip-components=1 tools
            if (($LASTEXITCODE -eq 0) -and (Test-Path -LiteralPath (Join-Path $destino 'python.exe'))) { return $true }
            $script:erroDescompactar = "tar saiu com o código $LASTEXITCODE"
        }
    } catch {
        $script:erroDescompactar = $_.Exception.Message
    }
    $temp = "$destino.novo"
    try {
        foreach ($p in @($destino, $temp)) {
            if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Recurse -Force }
        }
        Expand-Archive -LiteralPath $zip -DestinationPath $temp -Force
        Move-Item -LiteralPath (Join-Path $temp 'tools') -Destination $destino
        Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue
        if (Test-Path -LiteralPath (Join-Path $destino 'python.exe')) { return $true }
        throw 'o python.exe não apareceu'
    } catch {
        $script:erroDescompactar = "$script:erroDescompactar / Expand-Archive: $($_.Exception.Message)"
        Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue
        return $false
    }
}

# 0. Windows de 64 bits Intel/AMD (ARM fica de fora: a transcrição não tem versão pra ele)
$arq = "$env:PROCESSOR_ARCHITECTURE $env:PROCESSOR_ARCHITEW6432 $env:PROCESSOR_IDENTIFIER".ToUpper()
if ($arq.Contains('ARM')) {
    Write-Output 'PARADA: este Windows roda em processador ARM. O EDIT IA PRO não roda nele.'
    exit 2
}

# 1. Codex no modo protegido? Nele os comandos rodam como outro usuário do Windows (CodexSandboxOnline ou
#    CodexSandboxOffline), sem acesso às pastas da pessoa, e o instalador do Python falha com "0x80070003".
$quem = ''
try { $quem = [string](& (Join-Path $env:SystemRoot 'System32\whoami.exe') | Select-Object -First 1) } catch { }
if ($quem.ToLower().Contains('codexsandbox') -or $env:CODEX_SANDBOX_NETWORK_DISABLED -eq '1') {
    Write-Output "PARADA: o Codex está rodando os comandos no modo protegido (sandbox; usuário do Windows: $quem). Nesse modo a instalação não funciona."
    Write-Output 'Peça pra pessoa trocar a permissão do Codex para "Full access" (Acesso total), no seletor embaixo da caixa de mensagem, abrir uma conversa nova e colar a mensagem de instalação de novo.'
    exit 7
}
# Nos outros modos protegidos do Codex ("unelevated" e "mxc") o usuário é o da pessoa, mas as pastas .codex e .agents
# ficam só pra leitura, mesmo quando a pasta do projeto é a pasta pessoal. As skills são instaladas nelas.
foreach ($pastaApp in @((Join-Path $env:USERPROFILE '.codex'), (Join-Path $env:USERPROFILE '.agents'))) {
    if (-not (Test-Path -LiteralPath $pastaApp)) { continue }
    $teste = Join-Path $pastaApp '.teste-edit-ia-pro'
    try {
        Set-Content -LiteralPath $teste -Value 'ok'
        Remove-Item -LiteralPath $teste -Force
    } catch {
        Write-Output "PARADA: não consegui gravar na pasta $pastaApp, onde as skills são instaladas ($($_.Exception.Message)). É o modo protegido do Codex."
        Write-Output 'Peça pra pessoa trocar a permissão do Codex para "Full access" (Acesso total), no seletor embaixo da caixa de mensagem, abrir uma conversa nova e colar a mensagem de instalação de novo.'
        exit 7
    }
}

# 2. já tem um Python oficial aceito? (o nosso primeiro, depois o do instalador do python.org e os registrados por
#    ele, do usuário e da máquina)
$candidatos = @($alvoZip, $alvoMsi)
$raizes = @('HKCU:\Software\Python\PythonCore', 'HKLM:\Software\Python\PythonCore')
if ($env:EDITIAPRO_IGNORAR_PYTHON_EXISTENTE -eq '1') { $raizes = @() }   # só no teste automático (CI)
foreach ($raiz in $raizes) {
    foreach ($v in @('3.13', '3.12', '3.11', '3.10')) {
        $chave = "$raiz\$v\InstallPath"
        if (Test-Path -LiteralPath $chave) {
            $item = Get-ItemProperty -LiteralPath $chave -ErrorAction SilentlyContinue
            if ($item.ExecutablePath) { $candidatos += $item.ExecutablePath }
            elseif ($item.'(default)') { $candidatos += (Join-Path $item.'(default)' 'python.exe') }
        }
    }
}
foreach ($c in $candidatos) {
    if ($c -and $c.ToLower().Contains('\windowsapps\')) { continue }   # o da Microsoft Store fica de fora
    $info = Testar-Python $c
    if (Aceito $info) {
        Write-Output "Python $info já instalado."
        Write-Output "PYTHON=$c"
        exit 0
    }
}

# 3. o Python oficial em zip: baixa, confere o sha256 e descompacta na pasta do EDIT IA PRO
try {
    $null = New-Item -ItemType Directory -Force -Path $base
} catch {
    Write-Output "PARADA: não consegui criar a pasta $base ($($_.Exception.Message))."
    Write-Output 'Se for o Codex, troque a permissão para "Full access" (Acesso total), abra uma conversa nova e cole a mensagem de novo.'
    exit 7
}
$zip = Join-Path $base "python-$versao.zip"
Write-Output "Baixando o Python oficial $versao em zip (uns 15 MB)..."
$motivo = ''
if (Baixar $zipUrl $zip) {
    $hash = (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash
    if ($hash -ne $zipSha256) {
        $motivo = "o arquivo baixado não confere (sha256 $hash)"
    } else {
        Write-Output 'Descompactando o Python (sem instalador e sem senha, menos de 1 minuto)...'
        if (Descompactar-Python $zip $pastaZip) {
            $info = Testar-Python $alvoZip
            if (Aceito $info) {
                Remove-Item -LiteralPath $zip -Force -ErrorAction SilentlyContinue
                Write-Output "Python $info pronto em $pastaZip."
                Write-Output "PYTHON=$alvoZip"
                exit 0
            }
            $motivo = 'o Python descompactado não abriu'
        } else {
            $motivo = "não consegui descompactar: $script:erroDescompactar"
        }
    }
} else {
    $motivo = "não consegui baixar: $script:erroBaixar"
}
Remove-Item -LiteralPath $zip -Force -ErrorAction SilentlyContinue
Write-Output "O Python em zip não deu certo ($motivo). Plano B: o instalador do python.org."

# 4. plano B: o instalador do python.org, só pra este usuário, em silêncio, sem o lançador "py" (o lançador pra todos
#    pediria administrador)
$baixado = Join-Path $base "python-$versao-amd64.exe"
Write-Output "Baixando o instalador do Python $versao do python.org (uns 27 MB)..."
if (-not (Baixar $exeUrl $baixado)) {
    Write-Output "PARADA: não consegui baixar o Python (zip: $motivo; python.org: $script:erroBaixar)."
    Write-Output 'Se for o Codex, troque a permissão para "Full access" (Acesso total).'
    Write-Output 'Se aparecer SEC_E_NO_CREDENTIALS ou 403, é o modo protegido do app (ou proxy da empresa).'
    exit 3
}
$hash = (Get-FileHash -LiteralPath $baixado -Algorithm SHA256).Hash
if ($hash -ne $exeSha256) {
    Remove-Item -LiteralPath $baixado -Force -ErrorAction SilentlyContinue
    Write-Output "PARADA: o arquivo baixado não confere (sha256 $hash). Rode de novo; se repetir, mande pro suporte."
    exit 4
}
Write-Output 'Instalando o Python só pra este usuário (1 ou 2 minutos, sem senha)...'
$argumentos = @('/quiet', 'InstallAllUsers=0', 'Include_launcher=0', 'InstallLauncherAllUsers=0',
                'Include_test=0', 'Include_doc=0', 'Include_tcltk=0', 'Shortcuts=0', 'AssociateFiles=0',
                'PrependPath=0', "TargetDir=`"$pastaMsi`"")
try {
    $proc = Start-Process -FilePath $baixado -ArgumentList $argumentos -PassThru
    $null = $proc.Handle   # sem isso o PowerShell perde o código de saída
} catch {
    Write-Output "PARADA: o Windows não deixou abrir o instalador do Python: $($_.Exception.Message)"
    Write-Output 'Se falar em Controle de Aplicativo ou Smart App Control, mande essa mensagem pro suporte.'
    exit 5
}
# Só pra este usuário leva 1 ou 2 minutos. Passou de 8: o Windows está esperando uma janela que a IA não vê
# (o pedido de senha de administrador aparece quando já existe um Python 3.12 "para todos os usuários" com defeito).
Wait-Process -Id $proc.Id -Timeout 480 -ErrorAction SilentlyContinue
if (Get-Process -Id $proc.Id -ErrorAction SilentlyContinue) {
    Stop-Process -Name "python-$versao-amd64" -Force -ErrorAction SilentlyContinue
    Write-Output 'PARADA: a instalação do Python ficou parada esperando uma janela do Windows (provavelmente pedindo a senha de administrador).'
    Write-Output 'Isso acontece quando já existe um Python 3.12 instalado "para todos os usuários" com defeito. Feche essa janela se ela estiver aberta e mande esta mensagem pro suporte.'
    exit 6
}
$codigo = $proc.ExitCode
Remove-Item -LiteralPath $baixado -Force -ErrorAction SilentlyContinue
$info = Testar-Python $alvoMsi
if (-not (Aceito $info)) {
    Write-Output "PARADA: o Python não ficou pronto. Zip: $motivo. Instalador do python.org: terminou com o código $codigo e o Python não abriu."
    if ($codigo -eq 3) { Write-Output 'O código 3 é "caminho não encontrado" (0x80070003) do Windows Installer. No Codex, confira se a permissão está em "Full access" (Acesso total).' }
    if ($codigo -eq 1602 -or $codigo -eq 1223) { Write-Output 'A instalação foi cancelada na tela do Windows.' }
    if ($codigo -eq 1625 -or $codigo -eq 1260) { Write-Output 'Uma política do Windows (computador da empresa) bloqueou a instalação.' }
    Write-Output 'Mande essa mensagem pro suporte.'
    exit 5
}
Write-Output "Python $info instalado em $pastaMsi."
Write-Output "PYTHON=$alvoMsi"
exit 0
