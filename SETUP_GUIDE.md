# ChainCare - Complete Setup & Run Guide

## Prerequisites Installation

### Step 1: Install Homebrew (if not installed)
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Step 2: Install Node.js and npm
```bash
brew install node
```

Verify installation:
```bash
node --version
npm --version
```

---

## Project Setup

### Step 3: Install Project Dependencies

```bash
# Navigate to project directory
cd /Users/mac/Downloads/ChainCare

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 4: Compile Smart Contracts

```bash
npx hardhat compile
```

### Step 5: Run Tests (Optional but Recommended)

```bash
npx hardhat test
```

---

## Running the Project

### Method 1: Complete Local Setup (Recommended)

#### Terminal 1: Start Local Blockchain
```bash
cd /Users/mac/Downloads/ChainCare
npx hardhat node
```
**Keep this terminal running!**

#### Terminal 2: Deploy Smart Contracts
```bash
cd /Users/mac/Downloads/ChainCare
npx hardhat run scripts/deploy.js --network localhost
```

**Important**: Copy the contract addresses from the output and update `backend/.env`

#### Terminal 3: Start Backend Server
```bash
cd /Users/mac/Downloads/ChainCare/backend

# Copy environment template
cp .env.example .env

# Edit .env with the contract addresses from deployment
# Update these lines with actual addresses:
# PATIENT_RECORDS_ADDRESS=0x...
# ACCESS_CONTROL_ADDRESS=0x...
# CONSENT_MANAGEMENT_ADDRESS=0x...
# AUDIT_LOG_ADDRESS=0x...

# Start the server
npm start
```

#### Step 4: Open Dashboard
```bash
# Open the visualization dashboard in your default browser
open /Users/mac/Downloads/ChainCare/visualization/index.html
```

---

### Method 2: Quick Test (Without Backend)

#### 1. Start Local Blockchain
```bash
cd /Users/mac/Downloads/ChainCare
npx hardhat node
```

#### 2. Run Tests
```bash
# In another terminal
cd /Users/mac/Downloads/ChainCare
npx hardhat test
```

#### 3. View Dashboard (Static)
```bash
open /Users/mac/Downloads/ChainCare/visualization/index.html
```

---

## Alternative: Using Automated Setup Script

Once Node.js is installed, you can use the automated setup:

```bash
cd /Users/mac/Downloads/ChainCare
chmod +x setup.sh
./setup.sh
```

---

## Accessing the Application

### Backend API
- **URL**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

### Visualization Dashboard
- **File**: `/Users/mac/Downloads/ChainCare/visualization/index.html`
- Open directly in browser (Chrome/Safari/Firefox)

### Local Blockchain
- **RPC URL**: http://localhost:8545
- **Chain ID**: 1337

---

## Quick Start Commands Summary

```bash
# 1. Install dependencies
npm install
cd backend && npm install && cd ..

# 2. Compile contracts
npx hardhat compile

# 3. Terminal 1 - Start blockchain
npx hardhat node

# 4. Terminal 2 - Deploy contracts
npx hardhat run scripts/deploy.js --network localhost

# 5. Terminal 3 - Configure and start backend
cd backend
cp .env.example .env
# Edit .env with contract addresses
npm start

# 6. Open dashboard
open visualization/index.html
```

---

## Testing Commands

```bash
# Run all tests
npx hardhat test

# Run with coverage
npx hardhat coverage

# Run with gas reporting
REPORT_GAS=true npx hardhat test
```

---

## Common Issues & Solutions

### Issue: "npm: command not found"
**Solution**: Install Node.js using Homebrew (see Step 2 above)

### Issue: "hardhat: command not found"
**Solution**: Install dependencies first with `npm install`

### Issue: "Error: Cannot find module"
**Solution**: Make sure you've run `npm install` in both root and backend directories

### Issue: "Error connecting to blockchain"
**Solution**: Make sure `npx hardhat node` is running in a separate terminal

### Issue: Contract addresses not set
**Solution**: After deployment, copy addresses from terminal output to `backend/.env`

---

## Project Structure Reminder

```
ChainCare/
├── contracts/              # Solidity smart contracts
├── backend/               # API server
│   ├── server.js         # Main server file
│   ├── .env.example      # Environment template
│   └── package.json      # Backend dependencies
├── visualization/         # Dashboard
│   ├── index.html        # Dashboard UI
│   └── dashboard.js      # Visualization logic
├── scripts/              # Deployment scripts
├── test/                 # Test files
└── hardhat.config.js     # Blockchain configuration
```

---

## Next Steps After Installation

1. ✅ Install Node.js and npm
2. ✅ Install project dependencies
3. ✅ Compile smart contracts
4. ✅ Run tests to verify everything works
5. ✅ Start local blockchain
6. ✅ Deploy contracts
7. ✅ Configure backend with contract addresses
8. ✅ Start backend server
9. ✅ Open visualization dashboard

---

## Need Help?

- Check `README.md` for project overview
- Check `docs/DOCUMENTATION.md` for technical details
- Check `backend/README.md` for API documentation
- Review test files in `test/` for usage examples

---

**Happy Coding! 🚀**
