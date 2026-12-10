<#
.SYNOPSIS
  Generate Ngerti Finansial Finfluencer VO (Gemini 3.8 Flash TTS, id-id-podcaster-1, ~1.05x punchy style)
  and print exact silence/pause timestamps for frame-accurate syncing.

.EXAMPLE
  .\scripts\generate-vo.ps1 -ScriptFile ".\scripts\ep2.txt" -OutFile ".\public\ep2_vo.wav"
#>
param(
  [Parameter(Mandatory = $true)][string]$ScriptFile,
  [Parameter(Mandatory = $true)][string]$OutFile,
  [string]$Voice = "id-id-podcaster-1",
  [string]$Style = "Confident, firm, sharp Indonesian male finfluencer style, slightly brisk pace (about 1.05x speed), neutral Jakarta accent, neutral pitch, punchy short-form video delivery with crisp articulation and strong emphasis on key numbers and punchlines."
)

$key = $env:GEMINI_API_KEY
if (-not $key) { $key = [Environment]::GetEnvironmentVariable("GEMINI_API_KEY", "User") }
if (-not $key) {
  Write-Error "GEMINI_API_KEY tidak ditemukan! Set dulu lewat: [Environment]::SetEnvironmentVariable('GEMINI_API_KEY', 'API_KEY_KAMU', 'User')"
  exit 1
}

$scriptText = Get-Content -Path $ScriptFile -Raw -Encoding UTF8

$bodyObj = @{
  model = "gemini-3.8-flash-tts"
  input = @(
    @{
      type = "user_input"
      content = @(
        @{
          type = "text"
          text = $scriptText
          annotations = @(
            @{
              type = "speech_metadata"
              style = $Style
            }
          )
        }
      )
    }
  )
  response_format = @{ type = "audio" }
  generation_config = @{
    speech_config = @(
      @{ voice = $Voice }
    )
  }
}

$json = $bodyObj | ConvertTo-Json -Depth 10
$utf8Bytes = [System.Text.Encoding]::UTF8.GetBytes($json)

$resp = Invoke-RestMethod -Uri "https://generativelanguage.googleapis.com/v1beta/interactions" `
  -Method Post `
  -Headers @{ "x-goog-api-key" = $key } `
  -ContentType "application/json; charset=utf-8" `
  -Body $utf8Bytes

$audioPart = $null
foreach ($step in $resp.steps) {
  if ($step.type -eq "model_output") {
    foreach ($c in $step.content) {
      if ($c.type -eq "audio") { $audioPart = $c }
    }
  }
}

if ($null -eq $audioPart -or -not $audioPart.data) {
  Write-Error "No audio returned by Gemini TTS."
  exit 1
}

$parent = Split-Path -Parent $OutFile
if ($parent) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
$audioBytes = [Convert]::FromBase64String($audioPart.data)
[System.IO.File]::WriteAllBytes($OutFile, $audioBytes)

$sr = 24000
$totalSamples = ($audioBytes.Length - 44) / 2
$dur = [Math]::Round($totalSamples / [double]$sr, 2)
Write-Host "VO OK: $OutFile | voice=$Voice | dur=${dur}s"

# Detect exact pauses from waveform RMS
$winSamples = 1800 # 75ms
$inSil = $false
$silStart = 0.0
for ($i = 0; $i -lt $totalSamples; $i += $winSamples) {
  $sumSq = 0.0
  $count = [Math]::Min($winSamples, $totalSamples - $i)
  for ($j = 0; $j -lt $count; $j++) {
    $s = [BitConverter]::ToInt16($audioBytes, 44 + ($i + $j) * 2) / 32768.0
    $sumSq += $s * $s
  }
  $rms = [Math]::Sqrt($sumSq / $count)
  $t = $i / [double]$sr
  if ($rms -lt 0.015) {
    if (-not $inSil) { $inSil = $true; $silStart = $t }
  } else {
    if ($inSil) {
      $d = $t - $silStart
      if ($d -ge 0.25) {
        Write-Host ("PAUSE: {0:F2}s -> {1:F2}s (dur={2:F2}s)" -f $silStart, $t, $d)
      }
      $inSil = $false
    }
  }
}
