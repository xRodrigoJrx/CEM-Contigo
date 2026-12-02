$ErrorActionPreference = 'Stop'
$Proyecto = Split-Path -Parent $PSScriptRoot
$Base = Split-Path -Parent $Proyecto
$Python = Join-Path $Base '.venv-cem-consultor\Scripts\python.exe'
$Servidor = Join-Path $PSScriptRoot 'consultor_python.py'
$Url = 'http://127.0.0.1:8766/'

foreach ($Archivo in @($Python, $Servidor)) {
    if (!(Test-Path -LiteralPath $Archivo -PathType Leaf)) {
        throw "No se encuentra $Archivo"
    }
}

function ObtenerConfiguracion {
    Invoke-RestMethod -Uri ($Url + 'api/consultor/config') -TimeoutSec 2
}

$Escucha = Get-NetTCPConnection -LocalPort 8766 -State Listen -ErrorAction SilentlyContinue |
    Where-Object { $_.LocalAddress -in '127.0.0.1','0.0.0.0','::' } |
    Select-Object -First 1

if ($Escucha) {
    $Titular = Get-CimInstance Win32_Process -Filter "ProcessId=$($Escucha.OwningProcess)"
    if (!$Titular.CommandLine -or $Titular.CommandLine.IndexOf($Servidor, [StringComparison]::OrdinalIgnoreCase) -lt 0) {
        throw 'El puerto 8766 ya esta en uso. Cierra el servidor anterior y vuelve a abrir EJECUTAR_DEMO.bat.'
    }
    if (!(ObtenerConfiguracion).groq_configurado) {
        throw 'CEMContigo ya esta iniciado en modo local. Cierra su ventana y abre EJECUTAR_DEMO.bat de nuevo.'
    }
    Start-Process $Url
    return
}

$Privado = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'CEMContigo'
$Almacen = Join-Path $Privado 'groq.dpapi'
if (Test-Path -LiteralPath $Almacen -PathType Leaf) {
    $Secreta = ConvertTo-SecureString (Get-Content -LiteralPath $Almacen -Raw).Trim()
} else {
    Write-Host 'Primera configuracion. Copia tu nueva clave de Groq al portapapeles.'
    [void](Read-Host 'Vuelve a esta ventana y pulsa Enter')
    $Copia = ([string](Get-Clipboard -Raw)).Trim()
    if ($Copia -notmatch '^gsk_\S+$') {
        throw 'Copia solo la clave de Groq que empieza con gsk_ y vuelve a abrir EJECUTAR_DEMO.bat.'
    }
    $Secreta = ConvertTo-SecureString $Copia -AsPlainText -Force
    $Copia = $null
    [void][IO.Directory]::CreateDirectory($Privado)
    ConvertFrom-SecureString $Secreta | Set-Content -LiteralPath $Almacen -Encoding ASCII
    Set-Clipboard -Value ' ' -ErrorAction SilentlyContinue
}

$Anterior = $env:GROQ_API_KEY
$Proceso = $null
try {
    $env:GROQ_API_KEY = [System.Net.NetworkCredential]::new('', $Secreta).Password
    $Argumentos = '-X utf8 "{0}"' -f $Servidor
    try {
        $Proceso = Start-Process -FilePath $Python -WorkingDirectory $Proyecto -ArgumentList $Argumentos -NoNewWindow -PassThru
    }
    finally {
        $env:GROQ_API_KEY = $Anterior
        $Secreta.Dispose()
    }

    $Listo = $false
    $Limite = [Diagnostics.Stopwatch]::StartNew()
    while ($Limite.Elapsed.TotalSeconds -lt 45) {
        if ($Proceso.HasExited) {
            throw "El servidor termino antes de iniciar. Codigo de salida: $($Proceso.ExitCode)."
        }
        try {
            $Listo = (ObtenerConfiguracion).groq_configurado -eq $true
        } catch {
            $Listo = $false
        }
        if ($Listo) { break }
        Start-Sleep -Milliseconds 350
    }
    if (!$Listo) { throw 'El servidor no estuvo listo con Groq en el puerto 8766.' }

    Write-Host "Abriendo $Url. Deja abierta esta ventana mientras uses CEMContigo."
    Start-Process $Url
    while (!$Proceso.WaitForExit(500)) {}
    if ($Proceso.ExitCode -ne 0) {
        throw "El servidor termino. Codigo de salida: $($Proceso.ExitCode)."
    }
}
finally {
    if ($Proceso -and !$Proceso.HasExited) {
        Stop-Process -Id $Proceso.Id -ErrorAction SilentlyContinue
    }
}