Set-Location "C:\Users\sreed\.kiro\slambook"

$env:GIT_TERMINAL_PROMPT = "0"

Write-Host "=== Setting remote ==="
# Set your PAT token in the URL below before running
# git remote set-url origin "https://<username>:<token>@github.com/sreedharchintakunta/Kiroween_2026.git"

Write-Host "=== Pushing ==="
git push -u origin master

Write-Host "=== Done ==="
