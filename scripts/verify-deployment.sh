#!/usr/bin/env bash
# Deployment verification checklist for Rasid Platform
# Run this script to verify all deployment steps are completed

set -e

echo "======================================"
echo "Rasid Platform - Deployment Verification"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to print check result
check_result() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✓${NC} $2"
    else
        echo -e "${RED}✗${NC} $2"
    fi
}

# Check Node.js
echo "Checking environment..."
if command_exists node; then
    NODE_VERSION=$(node --version)
    check_result 0 "Node.js installed: $NODE_VERSION"
else
    check_result 1 "Node.js not found"
fi

# Check npm
if command_exists npm; then
    NPM_VERSION=$(npm --version)
    check_result 0 "npm installed: $NPM_VERSION"
else
    check_result 1 "npm not found"
fi

echo ""
echo "Checking project files..."

# Check .env.local
if [ -f ".env.local" ]; then
    check_result 0 ".env.local exists"
    
    # Check required environment variables
    if grep -q "VITE_SUPABASE_URL" .env.local; then
        check_result 0 "VITE_SUPABASE_URL configured"
    else
        check_result 1 "VITE_SUPABASE_URL missing"
    fi
    
    if grep -q "VITE_ZHIPU_API_KEY" .env.local; then
        check_result 0 "VITE_ZHIPU_API_KEY configured"
    else
        check_result 1 "VITE_ZHIPU_API_KEY missing"
    fi
else
    check_result 1 ".env.local not found (copy from .env.example)"
fi

# Check node_modules
if [ -d "node_modules" ]; then
    check_result 0 "Dependencies installed"
else
    check_result 1 "Dependencies not installed (run: npm install)"
fi

# Check database migration file
if [ -f "supabase/migrations/001_initial_schema.sql" ]; then
    check_result 0 "Database migration file exists"
else
    check_result 1 "Database migration file missing"
fi

# Check Edge Functions
if [ -f "supabase/functions/rasid-auth/index.ts" ]; then
    check_result 0 "rasid-auth Edge Function exists"
else
    check_result 1 "rasid-auth Edge Function missing"
fi

if [ -f "supabase/functions/rasid-chat/index.ts" ]; then
    check_result 0 "rasid-chat Edge Function exists"
else
    check_result 1 "rasid-chat Edge Function missing"
fi

echo ""
echo "======================================"
echo "Next Steps:"
echo "======================================"
echo ""
echo "1. Apply database migration:"
echo "   - Go to Supabase Dashboard > SQL Editor"
echo "   - Execute supabase/migrations/001_initial_schema.sql"
echo ""
echo "2. Deploy Edge Functions:"
echo "   supabase functions deploy rasid-auth"
echo "   supabase functions deploy rasid-chat"
echo ""
echo "3. Set environment secrets in Supabase:"
echo "   supabase secrets set ZHIPU_API_KEY=your-key"
echo ""
echo "4. Run development server:"
echo "   npm run dev"
echo ""
echo "5. Build for production:"
echo "   npm run build"
echo ""
echo "======================================"
