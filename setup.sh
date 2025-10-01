#!/bin/bash

# ChainCare Setup Script
# This script sets up the entire ChainCare project

echo "🏥 ChainCare - Blockchain Healthcare System Setup"
echo "=================================================="
echo ""

# Check Node.js version
echo "📋 Checking Node.js version..."
NODE_VERSION=$(node -v)
echo "Node.js version: $NODE_VERSION"
echo ""

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..
echo ""

# Compile smart contracts
echo "🔨 Compiling smart contracts..."
npx hardhat compile
echo ""

# Run tests
echo "🧪 Running smart contract tests..."
npx hardhat test
echo ""

# Setup environment file
echo "⚙️  Setting up environment configuration..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env file"
    echo "⚠️  Please update backend/.env with your configuration"
else
    echo "ℹ️  backend/.env already exists"
fi
echo ""

echo "✅ Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your configuration"
echo "2. Start local blockchain: npx hardhat node"
echo "3. Deploy contracts: npx hardhat run scripts/deploy.js --network localhost"
echo "4. Start backend server: cd backend && npm start"
echo "5. Open visualization/index.html in your browser"
echo ""
echo "Happy coding! 🚀"
