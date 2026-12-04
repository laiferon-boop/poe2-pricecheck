# Установка расширения «PoE2 Прайсчекер — вход» в Chrome без ручных кликов и без мыши (чтобы не попасть в игру):
# chrome://extensions → «Режим разработчика» → «Загрузить распакованное» → путь к папке → «Выбор папки».
# Только UI Automation (как экранный диктор). Итог — последняя строка: OK или ОШИБКА: …
param([string]$Ext = (Join-Path (Split-Path $PSScriptRoot) 'chrome-extension'))
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, System.Windows.Forms
Add-Type @"
using System; using System.Runtime.InteropServices;
public static class W { [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern void keybd_event(byte v, byte s, uint f, IntPtr e); }
"@
$A = [System.Windows.Automation.AutomationElement]
$T = [System.Windows.Automation.TreeScope]
function All($root, $scope) { $root.FindAll($scope, [System.Windows.Automation.Condition]::TrueCondition) }
function WaitFor([scriptblock]$f, [int]$sec = 10) {
  $end = (Get-Date).AddSeconds($sec)
  while ((Get-Date) -lt $end) { $r = & $f; if ($r) { return $r }; Start-Sleep -Milliseconds 250 }
  $null
}
function Front($el) { [W]::keybd_event(0x12,0,0,[IntPtr]::Zero); [W]::keybd_event(0x12,0,2,[IntPtr]::Zero); [W]::SetForegroundWindow([IntPtr]$el.Current.NativeWindowHandle) | Out-Null }
function ByName($root, [string[]]$names) {
  foreach ($e in (All $root $T::Descendants)) { $n = $e.Current.Name; foreach ($x in $names) { if ($n -like $x) { return $e } } }
  $null
}
function ChromeExt {
  foreach ($w in (All $A::RootElement $T::Children)) {
    if ($w.Current.ClassName -like 'Chrome_WidgetWin*' -and $w.Current.Name -match '^(Расширения|Extensions).*Google Chrome') { return $w }
  }
  $null
}
function Dialog {
  foreach ($w in (All $A::RootElement $T::Children)) {
    if ($w.Current.ClassName -eq '#32770') { return $w }
    if ($w.Current.ClassName -like 'Chrome_WidgetWin*') { foreach ($c in (All $w $T::Children)) { if ($c.Current.ClassName -eq '#32770') { return $c } } }
  }
  $null
}
function Press($el) {
  try { $el.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke(); return } catch {}
  try { $el.GetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern).Toggle(); return } catch {}
  try { $el.SetFocus() } catch {}
  [System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
}

$dlg = Dialog
if (-not $dlg) {
  $win = ChromeExt
  if (-not $win) {
    $chrome = @('C:\Program Files\Google\Chrome\Application\chrome.exe', "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
    if (-not $chrome) { 'ОШИБКА: Chrome не найден'; exit 1 }
    Start-Process $chrome -ArgumentList '--new-window', 'chrome://extensions/'
    $win = WaitFor { ChromeExt } 15
    if (-not $win) { 'ОШИБКА: не открылась страница расширений Chrome'; exit 1 }
  }
  $dev = WaitFor { ByName $win @('Режим разработчика*', 'Developer mode*') } 10
  if (-not $dev) { 'ОШИБКА: не нашёл «Режим разработчика»'; exit 1 }
  $state = 'Off'
  try { $state = $dev.GetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern).Current.ToggleState } catch {}
  if ("$state" -ne 'On') { Press $dev; Start-Sleep -Milliseconds 900 }
  $load = WaitFor { ByName $win @('Загрузить распакованное*', 'Load unpacked*') } 10
  if (-not $load) { 'ОШИБКА: не нашёл «Загрузить распакованное»'; exit 1 }
  Press $load
  $dlg = WaitFor { Dialog } 10
  if (-not $dlg) { 'ОШИБКА: не открылся выбор папки'; exit 1 }
}
Start-Sleep -Milliseconds 400
# поле «Папка:» — вписываем путь через буфер обмена и Enter (ValuePattern этот диалог не принимает)
$edit = WaitFor { foreach ($e in (All $dlg $T::Descendants)) { if ($e.Current.ControlType.ProgrammaticName -eq 'ControlType.Edit' -and $e.Current.AutomationId -eq '1152') { return $e } }; $null } 6
if (-not $edit) { 'ОШИБКА: нет поля пути в выборе папки'; exit 1 }
$old = $null; try { $old = [System.Windows.Forms.Clipboard]::GetText() } catch {}
[System.Windows.Forms.Clipboard]::SetText($Ext)
Front $dlg
Start-Sleep -Milliseconds 300
$edit.SetFocus()
Start-Sleep -Milliseconds 200
[System.Windows.Forms.SendKeys]::SendWait('^a')
[System.Windows.Forms.SendKeys]::SendWait('^v')
Start-Sleep -Milliseconds 300
$ok = $null
foreach ($e in (All $dlg $T::Descendants)) { if ($e.Current.ControlType.ProgrammaticName -eq 'ControlType.Button' -and $e.Current.AutomationId -eq '1') { $ok = $e; break } }
if ($ok) { Press $ok } else { [System.Windows.Forms.SendKeys]::SendWait('{ENTER}') }
Start-Sleep -Milliseconds 800
if (Dialog) { [System.Windows.Forms.SendKeys]::SendWait('{ENTER}'); Start-Sleep -Milliseconds 800 }
if ($old) { try { [System.Windows.Forms.Clipboard]::SetText($old) } catch {} }
if (Dialog) { 'ОШИБКА: выбор папки не закрылся'; exit 1 }
'OK'
