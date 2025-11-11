# Fix Port 3001 Conflict - PowerShell Script
# This script finds and kills processes using port 3001

Write-Host "🔍 Checking port 3001..." -ForegroundColor Cyan

# Method 1: Using Get-NetTCPConnection (PowerShell 5.1+)
$processes = @()

try {
    $connections = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue
    if ($connections) {
        $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    }
} catch {
    Write-Host "⚠️  Get-NetTCPConnection not available, trying alternative method..." -ForegroundColor Yellow
}

# Method 2: Using netstat (fallback)
if ($processes.Count -eq 0) {
    Write-Host "🔍 Using netstat to find processes..." -ForegroundColor Cyan
    $netstatOutput = netstat -ano | Select-String ":3001"
    
    if ($netstatOutput) {
        $pids = @()
        foreach ($line in $netstatOutput) {
            if ($line -match '\s+(\d+)\s*$') {
                $pid = [int]$matches[1]
                if ($pid -gt 0 -and $pid -notin $pids) {
                    $pids += $pid
                }
            }
        }
        $processes = $pids
    }
}

if ($processes.Count -gt 0) {
    Write-Host "`n✅ Found $($processes.Count) process(es) using port 3001:" -ForegroundColor Yellow
    
    foreach ($pid in $processes) {
        try {
            $proc = Get-Process -Id $pid -ErrorAction Stop
            Write-Host "`n   PID: $pid" -ForegroundColor Cyan
            Write-Host "   Name: $($proc.ProcessName)" -ForegroundColor White
            Write-Host "   Path: $($proc.Path)" -ForegroundColor Gray
            
            # Ask for confirmation
            $response = Read-Host "`n   Kill this process? (Y/N)"
            if ($response -eq 'Y' -or $response -eq 'y') {
                Stop-Process -Id $pid -Force -ErrorAction Stop
                Write-Host "   ✅ Process $pid killed successfully!" -ForegroundColor Green
            } else {
                Write-Host "   ⏭️  Skipped process $pid" -ForegroundColor Yellow
            }
        } catch {
            Write-Host "   ❌ Error with PID $pid : $_" -ForegroundColor Red
        }
    }
    
    Write-Host "`n✅ Done! Port 3001 should now be available." -ForegroundColor Green
} else {
    Write-Host "`n✅ No processes found using port 3001!" -ForegroundColor Green
    Write-Host "   The port is available." -ForegroundColor Green
}

Write-Host "`n🚀 You can now run: npm run dev:server" -ForegroundColor Cyan
Write-Host "`nPress any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

