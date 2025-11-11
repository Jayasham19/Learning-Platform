# Stop server on port 3001
Write-Host "🛑 Stopping server on port 3001..." -ForegroundColor Cyan

$output = netstat -ano | findstr ":3001" | findstr "LISTENING"
if ($output) {
    # Extract PID (last number)
    $lines = $output -split "`n"
    foreach ($line in $lines) {
        if ($line -match '\s+(\d+)\s*$') {
            $processId = $matches[1]
            try {
                $proc = Get-Process -Id $processId -ErrorAction Stop
                Write-Host "Found process: $($proc.ProcessName) (PID: $processId)" -ForegroundColor Yellow
                Stop-Process -Id $processId -Force
                Write-Host "✅ Process stopped successfully!" -ForegroundColor Green
            } catch {
                Write-Host "❌ Error stopping process: $_" -ForegroundColor Red
            }
        }
    }
} else {
    Write-Host "✅ No process found on port 3001" -ForegroundColor Green
}

Write-Host "`n✅ Done! Port 3001 is now free." -ForegroundColor Green

