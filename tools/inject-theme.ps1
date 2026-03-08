$root = Split-Path -Parent $MyInvocation.MyCommand.Path | Split-Path -Parent
Set-Location -LiteralPath $root

$htmlFiles = Get-ChildItem -Recurse -Filter *.html | Where-Object { $_.FullName -notmatch "\\theme\\" }

foreach($file in $htmlFiles){
  try {
    $content = Get-Content -LiteralPath $file.FullName -Raw -ErrorAction Stop
  } catch {
    continue
  }
  if($content -match 'theme/theme.js'){ continue }
  $inject = "`n<script src='/6BallPool/6BallPoolHack/theme/theme.js'></script>"
  if($content -match '</body>'){
    $newContent = [regex]::Replace($content, '</body>', ($inject + "`n</body>"), 1)
  } else {
    $newContent = $content + $inject
  }
  Set-Content -LiteralPath $file.FullName -Value $newContent -NoNewline
}

Write-Output "Injected theme loader into $($htmlFiles.Count) HTML files."


