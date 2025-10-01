#!/bin/zsh

# ChainCare Run Script
# This script properly sets up the environment and runs the project

# Load Homebrew environment
eval "$(/opt/homebrew/bin/brew shellenv)"

echo "🏥 ChainCare - Blockchain Healthcare System"
echo "==========================================="
echo ""

# Check if blockchain is running
if lsof -Pi :8545 -sTCP:LISTEN -t >/dev/null ; then
    echo "✅ Blockchain node is already running on port 8545"
else
    echo "⚠️  Blockchain node is not running. Please start it first:"
    echo "   Run in a separate terminal: ./run-blockchain.sh"
    exit 1
fi

# Deploy contracts
echo "📝 Deploying smart contracts..."
npx hardhat run scripts/deploy.js --network localhost

echo ""
echo "📋 Copying ABIs to backend..."
./copy-abis.sh

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Copy the contract addresses above"
echo "2. Update backend/.env with those addresses"
echo "3. Run: ./run-backend.sh to start the API server"
echo "4. Open: visualization/index.html in your browser"
