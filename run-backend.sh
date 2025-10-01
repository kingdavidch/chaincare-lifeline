#!/bin/zsh

# ChainCare Backend Server Starter

# Load Homebrew environment
eval "$(/opt/homebrew/bin/brew shellenv)"

cd /Users/mac/Downloads/ChainCare/backend

echo "🖥️  Starting ChainCare Backend API Server..."
echo "==========================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo ""
    echo "⚠️  IMPORTANT: You need to update backend/.env with deployed contract addresses!"
    echo "   See the output from run-deploy.sh"
    echo ""
fi

npm start
