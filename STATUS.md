# ✅ ChainCare Project - Installation Complete!

## 📊 Current Status

### ✅ **Installed Components:**
- **Homebrew**: v4.6.15 ✓
- **Node.js**: v24.9.0 ✓
- **npm**: v11.6.0 ✓
- **Project Dependencies**: ✓ Installed
- **Backend Dependencies**: ✓ Installed
- **Smart Contracts**: ✓ Compiled
- **Tests**: ✓ All 12 tests passing

---

## 🚀 How to Run ChainCare

### **Option 1: Using Helper Scripts (Recommended)**

#### Step 1: Start Blockchain (Terminal 1)
```bash
cd /Users/mac/Downloads/ChainCare
./run-blockchain.sh
```
**Keep this terminal running!**

#### Step 2: Deploy Contracts (Terminal 2)
Wait until Terminal 1 shows "Started HTTP and WebSocket JSON-RPC server", then:
```bash
cd /Users/mac/Downloads/ChainCare
./run-deploy.sh
```

**Copy the contract addresses** from the output!

#### Step 3: Configure Backend
Update `backend/.env` with the deployed addresses:
```bash
cd /Users/mac/Downloads/ChainCare/backend
nano .env
```

Update these lines:
```
PATIENT_RECORDS_ADDRESS=<address_from_deployment>
ACCESS_CONTROL_ADDRESS=<address_from_deployment>
CONSENT_MANAGEMENT_ADDRESS=<address_from_deployment>
AUDIT_LOG_ADDRESS=<address_from_deployment>
```

#### Step 4: Start Backend (Terminal 3)
```bash
cd /Users/mac/Downloads/ChainCare
./run-backend.sh
```

#### Step 5: Open Dashboard
```bash
open /Users/mac/Downloads/ChainCare/visualization/index.html
```

---

### **Option 2: Manual Commands**

#### Terminal 1 - Blockchain:
```bash
cd /Users/mac/Downloads/ChainCare
eval "$(/opt/homebrew/bin/brew shellenv)"
npx hardhat node
```

#### Terminal 2 - Deploy:
```bash
cd /Users/mac/Downloads/ChainCare
eval "$(/opt/homebrew/bin/brew shellenv)"
npx hardhat run scripts/deploy.js --network localhost
```

#### Terminal 3 - Backend:
```bash
cd /Users/mac/Downloads/ChainCare/backend
eval "$(/opt/homebrew/bin/brew shellenv)"
npm start
```

---

## 📋 Available Scripts

| Script | Purpose |
|--------|---------|
| `./run-blockchain.sh` | Start local blockchain |
| `./run-deploy.sh` | Deploy smart contracts |
| `./run-backend.sh` | Start API server |
| `./run-project.sh` | Interactive setup guide |
| `./setup.sh` | Initial project setup |

---

## 🧪 Testing

### Run Smart Contract Tests:
```bash
cd /Users/mac/Downloads/ChainCare
eval "$(/opt/homebrew/bin/brew shellenv)"
npx hardhat test
```

### Test Coverage:
```bash
npx hardhat coverage
```

### Gas Reporting:
```bash
REPORT_GAS=true npx hardhat test
```

---

## 🌐 Access Points

Once everything is running:

- **Blockchain RPC**: http://localhost:8545
- **Backend API**: http://localhost:3000
- **API Health Check**: http://localhost:3000/health
- **Dashboard**: Open `visualization/index.html` in browser

---

## 📦 Project Structure

```
ChainCare/
├── contracts/              # ✅ 4 Smart Contracts (Compiled)
│   ├── PatientRecords.sol
│   ├── AccessControl.sol
│   ├── ConsentManagement.sol
│   └── AuditLog.sol
│
├── backend/                # ✅ API Server (Ready)
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── visualization/          # ✅ Dashboard (Ready)
│   ├── index.html
│   └── dashboard.js
│
├── scripts/                # ✅ Deployment Scripts
│   └── deploy.js
│
├── test/                   # ✅ Tests (12/12 Passing)
│   └── ChainCare.test.js
│
├── run-blockchain.sh       # 🆕 Helper: Start blockchain
├── run-deploy.sh           # 🆕 Helper: Deploy contracts
├── run-backend.sh          # 🆕 Helper: Start backend
└── run-project.sh          # 🆕 Helper: Interactive setup
```

---

## ⚠️ Important Notes

### PATH Configuration
The helper scripts automatically load Homebrew into PATH. If you run commands manually, always start with:
```bash
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Or add this to your `~/.zshrc`:
```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zshrc
source ~/.zshrc
```

### Running Order
**Always start in this order:**
1. Blockchain (Terminal 1)
2. Deploy Contracts (Terminal 2)
3. Configure backend/.env
4. Start Backend (Terminal 3)
5. Open Dashboard (Browser)

### Keep Blockchain Running
The blockchain node must stay running in Terminal 1 for everything to work. Don't close that terminal!

---

## 🎯 Quick Start (Copy-Paste Ready)

### Terminal 1:
```bash
cd /Users/mac/Downloads/ChainCare && ./run-blockchain.sh
```

### Terminal 2 (after blockchain starts):
```bash
cd /Users/mac/Downloads/ChainCare && ./run-deploy.sh
```

### Terminal 3 (after updating .env):
```bash
cd /Users/mac/Downloads/ChainCare && ./run-backend.sh
```

### Browser:
```bash
open /Users/mac/Downloads/ChainCare/visualization/index.html
```

---

## ✅ Verification Checklist

- [x] Homebrew installed
- [x] Node.js v24.9.0 installed
- [x] npm v11.6.0 installed
- [x] Root dependencies installed
- [x] Backend dependencies installed
- [x] Smart contracts compiled
- [x] All 12 tests passing
- [x] Helper scripts created and executable
- [ ] Blockchain running (run `./run-blockchain.sh`)
- [ ] Contracts deployed (run `./run-deploy.sh`)
- [ ] Backend configured (update `backend/.env`)
- [ ] Backend running (run `./run-backend.sh`)
- [ ] Dashboard opened (open `visualization/index.html`)

---

## 🆘 Troubleshooting

### "command not found: npx"
Run: `eval "$(/opt/homebrew/bin/brew shellenv)"` first

### "Cannot connect to network localhost"
Make sure blockchain is running in Terminal 1

### "Port 8545 already in use"
Another blockchain instance is running. Find and stop it:
```bash
lsof -ti:8545 | xargs kill -9
```

### Backend won't start
1. Check if `.env` exists in `backend/` folder
2. Verify contract addresses are set in `.env`
3. Ensure blockchain is running

---

## 📚 Documentation

- **README.md** - Project overview
- **SETUP_GUIDE.md** - Detailed setup instructions  
- **INSTALLATION_GUIDE.md** - Manual installation steps
- **DELIVERABLES.md** - Complete deliverables summary
- **docs/DOCUMENTATION.md** - Technical documentation
- **backend/README.md** - API documentation

---

**Everything is installed and ready to run! 🎉**

Just follow the Quick Start guide above to launch the project.
