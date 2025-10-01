#!/bin/zsh

# ChainCare Blockchain Node Starter
# Run this in a separate terminal and keep it running

# Load Homebrew environment
eval "$(/opt/homebrew/bin/brew shellenv)"

cd /Users/mac/Downloads/ChainCare

echo "🔗 Starting Hardhat Blockchain Node..."
echo "======================================="
echo ""
echo "⚠️  KEEP THIS TERMINAL RUNNING!"
echo ""

npx hardhat node
