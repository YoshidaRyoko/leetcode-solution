# LeetCode-Solution

My LeetCode solutions

Command used to generate commit message

```pwsh
$commitTime = Get-Date
$stagedFiles = (git status -s) -replace '^A\s+', ''
$sortedFiles = $stagedFiles | ForEach-Object { Get-Item $_ } | Sort-Object LastWriteTime
$commitMessage = "Solution of $(($sortedFiles | ForEach-Object { $_.Name.Split('.')[0] }) -Join ', ')`n`n"
foreach ($file in $sortedFiles) {
   $commitMessage += "$(Get-Date $file.LastWriteTime -Format 'yyyy-MM-ddTHH:mm:ssK') $($file.Name)`n"
}
git commit -m "$commitMessage" 
```
