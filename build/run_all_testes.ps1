# Equivalente do testes.py para Windows
$ErrorActionPreference = "Continue"
Set-Location $PSScriptRoot

# 1) Gera o arquivo único (bundle.py)
Write-Host "Gerando bundle..."
python3 bundle.py | Out-Null

# 2) Inicia servidores
Write-Host "Iniciando servidores (http.server 8123 + mockfb 8124)..."
$h = Start-Process python3 -ArgumentList '-m','http.server','8123' -WorkingDirectory (Join-Path $PSScriptRoot '..') -WindowStyle Hidden -PassThru
$m = Start-Process python3 -ArgumentList 'mockfb.py','8124' -WindowStyle Hidden -PassThru
Start-Sleep -Seconds 2

# 3) Roda cada teste
$testes = Get-ChildItem t_*.py | Sort-Object Name
$falhas = 0
$ignorar = @('Clipboard API has been blocked',"reading 'textContent'")

foreach ($t in $testes) {
    $nome = $t.Name
    $t0 = Get-Date
    try {
        $saida = python3 $nome 2>&1
    } catch {
        $saida = $_.Exception.Message
    }
    $t1 = Get-Date
    $segundos = [int]($t1 - $t0).TotalSeconds

    $linhas = $saida -split "`n" | Where-Object { $_ -notmatch 'Clipboard API has been blocked' -and $_ -notmatch "reading 'textContent'" }
    $ruim = $linhas | Where-Object { $_ -match 'Traceback|TIMEOUT|err|falha|FALHOU:|Error:|AssertionError' -and $_ -notmatch '^ERROS:' }
    $ok = ($LASTEXITCODE -eq 0) -and ($ruim.Count -eq 0)
    if (-not $ok) { $falhas++ }

    $status = if ($ok) { "OK   " } else { "FALHA" }
    Write-Host ("{0} {1} ({2}s)" -f $status, $nome, $segundos)
    if (-not $ok) {
        $linhas[-4..-1] | Where-Object { $_ } | ForEach-Object { Write-Host ("    {0}" -f $_.Substring(0,[math]::Min($_.Length,200))) }
    }
}

# 4) Limpa servidores
Stop-Process -Id $h.Id -ErrorAction SilentlyContinue
Stop-Process -Id $m.Id -ErrorAction SilentlyContinue
Get-Process python3 -ErrorAction SilentlyContinue | Where-Object { $_.Path -like '*pythoncore*' } | Stop-Process -Force -ErrorAction SilentlyContinue

Write-Host ""
if ($falhas -gt 0) {
    Write-Host ("{0} teste(s) com falha." -f $falhas)
    exit 1
} else {
    Write-Host "Todos os testes passaram."
    exit 0
}
