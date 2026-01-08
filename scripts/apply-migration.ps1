# Script to apply database migration to Supabase
# Usage: Run this in PowerShell after configuring your Supabase credentials

# Configuration
$SUPABASE_URL = "https://wjsxezukoucsrbyskrqy.databasepad.com"
$SUPABASE_SERVICE_KEY = Read-Host "Enter your Supabase Service Role Key" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($SUPABASE_SERVICE_KEY)
$SERVICE_KEY = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

# SQL Migration File
$SQL_FILE = Join-Path $PSScriptRoot "supabase\migrations\001_initial_schema.sql"

if (-not (Test-Path $SQL_FILE)) {
    Write-Error "Migration file not found: $SQL_FILE"
    exit 1
}

Write-Host "Reading migration file..." -ForegroundColor Cyan
$SQL_CONTENT = Get-Content $SQL_FILE -Raw

Write-Host "Applying migration to Supabase..." -ForegroundColor Cyan

try {
    $headers = @{
        "apikey" = $SERVICE_KEY
        "Authorization" = "Bearer $SERVICE_KEY"
        "Content-Type" = "application/json"
        "Prefer" = "return=minimal"
    }

    $body = @{
        query = $SQL_CONTENT
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$SUPABASE_URL/rest/v1/rpc/exec_sql" -Method Post -Headers $headers -Body $body

    Write-Host "Migration applied successfully!" -ForegroundColor Green
    Write-Host "All tables, indexes, and policies have been created." -ForegroundColor Green
}
catch {
    Write-Error "Failed to apply migration: $_"
    Write-Host @"

ALTERNATIVE METHOD:
1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Navigate to SQL Editor
3. Copy the contents of: $SQL_FILE
4. Paste and execute in SQL Editor

"@ -ForegroundColor Yellow
    exit 1
}
