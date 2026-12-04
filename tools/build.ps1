# Сборка программы для раздачи: ..\poe2-pricecheck-build\PoE2-Pricecheck.zip (папка с PoE2 Pricecheck.exe).
# Нужно один раз: python -m pip install pyinstaller pystray pillow
$ErrorActionPreference = 'Stop'
$src = Split-Path $PSScriptRoot
$out = Join-Path (Split-Path $src) 'poe2-pricecheck-build'
Set-Location $src
python -m PyInstaller pricecheck.spec --noconfirm --distpath "$out\dist" --workpath "$out\work"
Copy-Item 'assets\README.txt' "$out\dist\PoE2 Pricecheck\Прочитай меня.txt" -Force
Remove-Item "$out\PoE2-Pricecheck.zip" -ErrorAction SilentlyContinue
Compress-Archive -Path "$out\dist\PoE2 Pricecheck" -DestinationPath "$out\PoE2-Pricecheck.zip" -CompressionLevel Optimal
Write-Host "Готово: $out\PoE2-Pricecheck.zip"
