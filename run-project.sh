#!/bin/zsh

# ChainCare Complete Runner
# This script helps you run all components

# Load Homebrew environment
eval "$(/opt/homebrew/bin/brew shellenv)"

cd /Users/mac/Downloads/ChainCare

echo "🏥 ChainCare - Complete Project Runner"
echo "======================================"
echo ""
echo "This will guide you through running the ChainCare project"
echo ""

# Function to check if port is in use
port_in_use() {
    lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null
}

# Step 1: Check/Start Blockchain
echo "Step 1: Blockchain Node"
echo "-----------------------"
if port_in_use 8545; then
    echo "✅ Blockchain is running on port 8545"
else
    echo "❌ Blockchain is NOT running"
    echo ""
    echo "To start the blockchain:"
    echo "  1. Open a NEW terminal"
    echo "  2. Run: cd /Users/mac/Downloads/ChainCare && ./run-blockchain.sh"
    echo "  3. Keep that terminal running"
    echo ""
    read "?Press ENTER when blockchain is running..."
fi

# Step 2: Deploy Contracts
echo ""
echo "Step 2: Deploy Smart Contracts"
echo "-------------------------------"
read "?Deploy contracts now? (y/n) " deploy
if [[ $deploy == "y" ]]; then
    echo "Deploying contracts..."
    npx hardhat run scripts/deploy.js --network localhost
    echo ""
    echo "✅ Contracts deployed!"
    echo ""
    echo "⚠️  IMPORTANT: Copy the contract addresses above and update backend/.env"
    echo ""
    read "?Press ENTER when you've updated backend/.env..."
fi

# Step 3: Start Backend
echo ""
echo "Step 3: Backend API Server"
echo "--------------------------"
read "?Start backend server? (y/n) " backend
if [[ $backend == "y" ]]; then
    echo "To start the backend:"
    echo "  1. Open a NEW terminal"
    echo "  2. Run: cd /Users/mac/Downloads/ChainCare && ./run-backend.sh"
    echo ""
fi

# Step 4: Open Dashboard
echo ""
echo "Step 4: Visualization Dashboard"
echo "--------------------------------"
read "?Open dashboard in browser? (y/n) " dashboard
if [[ $dashboard == "y" ]]; then
    open visualization/index.html
    echo "✅ Dashboard opened in browser"
fi

echo ""
echo "🎉 ChainCare Setup Complete!"
echo ""
echo "You should now have:"
echo "  ✓ Blockchain running (Terminal 1)"
echo "  ✓ Contracts deployed"
echo "  ✓ Backend API server (Terminal 2 - if started)"
echo "  ✓ Dashboard opened in browser"
echo ""
echo "API Health Check: http://localhost:3000/health"
echo ""
