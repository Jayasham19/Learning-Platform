# PowerShell script to kill process using port 3001
# Usage: .\kill-port.ps1 [port]
# Example: .\kill-port.ps1 3001

param(
    [int]$Port = 3001
)

Write-Host "🔍 Finding process using port $Port..." -ForegroundColor Cyan

# Find process using the port
$connection = netstat -ano | findstr ":$Port"

if ($connection) {
    Write-Host "Found process using port $Port:" -ForegroundColor Green
    Write-Host $connection -ForegroundColor Yellow
    
    # Extract PID
    $lines = $connection -split "`n"
    $pids = @()
    
    foreach ($line in $lines) {
        if ($line -match '\s+(\d+)\s*$') {
            $pid = $matches[1]
            if ($pid -notin $pids) {
                $pids += $pid
            }
        }
    }
    
    if ($pids.Count -gt 0) {
        Write-Host "`n🔄 Killing process(es): $($pids -join ', ')" -ForegroundColor Yellow
        
        foreach ($pid in $pids) {
            try {
                $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
                if ($process) {
                    Write-Host "   Killing PID $pid ($($process.ProcessName))..." -ForegroundColor Yellow
                    Stop-Process -Id $pid -Force
                    Write-Host "   ✅ Process $pid killed" -ForegroundColor Green
                } else {
                    Write-Host "   ⚠️  Process $pid not found (may have already ended)" -ForegroundColor Gray
                }
            } catch {
                Write-Host "   ❌ Error killing PID $pid : $_" -ForegroundColor Red
            }
        }
        
        Write-Host "`n✅ Done! Port $Port should now be available." -ForegroundColor Green
        Write-Host "🚀 You can now run: npm run dev:server" -ForegroundColor Cyan
    } else {
        Write-Host "⚠️  Could not extract PID from connection info" -ForegroundColor Yellow
    }
} else {
    Write-Host "✅ No process found using port $Port" -ForegroundColor Green
    Write-Host "🚀 Port is available! You can run: npm run dev:server" -ForegroundColor Cyan
}

Write-Host "`nPress any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

