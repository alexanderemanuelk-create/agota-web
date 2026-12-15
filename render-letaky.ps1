# Vygeneruje PNG letáky (Instagram príspevok + story) pre všetky podujatia z events.js
# do priečinka letaky/. Spustenie:  powershell -ExecutionPolicy Bypass -File render-letaky.ps1
$ErrorActionPreference = 'Stop'
$root = ($PSScriptRoot -replace '\\', '/')
$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Nenašiel som Edge ani Chrome.' }

$profile = Join-Path $env:TEMP 'agota-letaky-profile'
New-Item -ItemType Directory -Force "$PSScriptRoot\letaky" | Out-Null

$ids = Select-String -Path "$PSScriptRoot\events.js" -Pattern "^\s*id:\s*'([^']+)'" |
  ForEach-Object { $_.Matches[0].Groups[1].Value }

# Edge vypisuje neškodné hlásenia na stderr; v PS 5.1 by to pri 'Stop' skončilo chybou.
$ErrorActionPreference = 'Continue'
foreach ($id in $ids) {
  foreach ($f in @(@{ n = 'post'; h = 1350; q = '' }, @{ n = 'story'; h = 1920; q = '&f=story' })) {
    $out = "$root/letaky/$id-$($f.n).png"
    & $edge --headless=new --disable-gpu --hide-scrollbars "--user-data-dir=$profile" `
      --force-device-scale-factor=1 --virtual-time-budget=6000 "--window-size=1080,$($f.h)" `
      "--screenshot=$out" "file:///$root/letak/index.html?e=$id&render$($f.q)" 2>$null | Out-Null
    Write-Host "OK  $out"
  }
}
