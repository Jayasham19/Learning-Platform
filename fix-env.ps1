# Fix .env file script
# Run this in PowerShell: .\fix-env.ps1

Write-Host "=== Fixing .env file ===" -ForegroundColor Cyan

$envFile = Join-Path $PSScriptRoot ".env"

# Check if .env exists
if (Test-Path $envFile) {
    Write-Host "Found .env file" -ForegroundColor Green
    $content = Get-Content $envFile -Raw
    
    # Extract API key
    if ($content -match 'VITE_ANTHROPIC_API_KEY\s*=\s*(.+)') {
        $apiKey = $matches[1].Trim()
        Write-Host "Found API key: $($apiKey.Substring(0, [Math]::Min(20, $apiKey.Length)))..." -ForegroundColor Green
        
        # Create clean .env file
        $cleanContent = "VITE_ANTHROPIC_API_KEY=$apiKey"
        [System.IO.File]::WriteAllText($envFile, $cleanContent, [System.Text.Encoding]::UTF8)
        
        Write-Host "✓ .env file cleaned and fixed" -ForegroundColor Green
        Write-Host ""
        Write-Host "⚠️  IMPORTANT: Restart your dev server!" -ForegroundColor Yellow
        Write-Host "   1. Stop the server (Ctrl+C)" -ForegroundColor Yellow
        Write-Host "   2. Run: npm run dev" -ForegroundColor Yellow
    } else {
        Write-Host "✗ Could not find VITE_ANTHROPIC_API_KEY in .env file" -ForegroundColor Red
        Write-Host "Please add: VITE_ANTHROPIC_API_KEY=your-api-key" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ .env file not found" -ForegroundColor Red
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    
    $apiKey = Read-Host "Enter your Anthropic API key"
    if ($apiKey) {
        $content = "VITE_ANTHROPIC_API_KEY=$apiKey"
        [System.IO.File]::WriteAllText($envFile, $content, [System.Text.Encoding]::UTF8)
        Write-Host "✓ .env file created" -ForegroundColor Green
        Write-Host "⚠️  Now restart your dev server!" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "=== Verification ===" -ForegroundColor Cyan
if (Test-Path $envFile) {
    $content = Get-Content $envFile -Raw
    Write-Host "File content:" -ForegroundColor Cyan
    Write-Host $content -ForegroundColor Gray
    Write-Host ""
    Write-Host "File size: $((Get-Item $envFile).Length) bytes" -ForegroundColor Cyan
    Write-Host "Encoding: UTF-8" -ForegroundColor Cyan
}

