#!/bin/zsh

# Copy Contract ABIs to Backend
# Run this after compiling contracts

echo "📋 Copying Contract ABIs to Backend..."
echo "======================================"

# Create abis directory if it doesn't exist
mkdir -p backend/abis

# Copy contract ABIs
cp artifacts/contracts/PatientRecords.sol/PatientRecords.json backend/abis/
cp artifacts/contracts/AccessControl.sol/AccessControl.json backend/abis/
cp artifacts/contracts/ConsentManagement.sol/ConsentManagement.json backend/abis/
cp artifacts/contracts/AuditLog.sol/AuditLog.json backend/abis/

echo "✅ ABIs copied successfully!"
echo ""
echo "Copied files:"
ls -lh backend/abis/
