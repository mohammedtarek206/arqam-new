
# Arqam Academy Rebrand Script
# Run from project root

$root = "d:\مشاربع\Arqam it spark"

function ReplaceInFile($path) {
    $content = Get-Content -Path $path -Raw -Encoding UTF8
    if ($null -eq $content) { return $false }
    
    $original = $content

    # Brand name replacements
    $content = $content -replace 'IT-SPARK Academy', 'Arqam Academy'
    $content = $content -replace 'IT Spark Academy', 'Arqam Academy'
    $content = $content -replace 'ITSPARK Academy', 'Arqam Academy'
    $content = $content -replace 'IT SPARK Academy', 'Arqam Academy'
    $content = $content -replace 'IT-SPARK', 'Arqam Academy'
    $content = $content -replace 'IT Spark', 'Arqam Academy'
    $content = $content -replace 'ITSPARK', 'Arqam Academy'
    
    # Email replacements
    $content = $content -replace 'admin@it-spark\.com', 'admin@arqamacademy.com'
    $content = $content -replace 'support@it-spark\.com', 'support@arqamacademy.com'
    $content = $content -replace 'contact@it-spark\.com', 'contact@arqamacademy.com'
    $content = $content -replace 'itspark2018@gmail\.com', 'contact@arqamacademy.com'
    
    # URL replacements
    $content = $content -replace 'https://it-spark\.com', 'https://arqamacademy.com'
    $content = $content -replace 'http://it-spark\.com', 'https://arqamacademy.com'
    $content = $content -replace 'it-spark\.com', 'arqamacademy.com'
    
    # Twitter handle
    $content = $content -replace "@itspark'", "@arqamacademy'"
    $content = $content -replace '"@itspark"', '"@arqamacademy"'
    
    # Comment references
    $content = $content -replace '// Default to Arabic for IT-SPARK', '// Default to Arabic for Arqam Academy'
    
    if ($content -ne $original) {
        Set-Content -Path $path -Value $content -Encoding UTF8 -NoNewline
        return $true
    }
    return $false
}

$extensions = @("*.ts", "*.tsx", "*.js", "*.mjs", "*.json", "*.md", "*.txt", "*.css")
$excludeDirs = @(".next", "node_modules", ".git")

$modifiedFiles = @()

Get-ChildItem -Path $root -Recurse -Include $extensions | Where-Object {
    $file = $_
    $skip = $false
    foreach ($ex in $excludeDirs) {
        if ($file.FullName -match [regex]::Escape($ex)) {
            $skip = $true
            break
        }
    }
    -not $skip
} | ForEach-Object {
    if (ReplaceInFile $_.FullName) {
        $modifiedFiles += $_.FullName
        Write-Host "✅ Modified: $($_.Name)"
    }
}

Write-Host ""
Write-Host "================================"
Write-Host "Rebrand Complete"
Write-Host "Files modified: $($modifiedFiles.Count)"
Write-Host "================================"
$modifiedFiles | ForEach-Object { Write-Host "  - $_" }
