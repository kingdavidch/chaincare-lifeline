# ChainCare: A Blockchain-Powered Healthcare Ecosystem

## Project Overview

ChainCare is a comprehensive blockchain-based healthcare data management system that leverages distributed ledger technology to ensure secure, transparent, and patient-controlled access to medical records.

## Architecture

### System Components

1. **Smart Contracts Layer**
   - PatientRecords.sol: Core patient data management
   - AccessControl.sol: Role-based permissions
   - ConsentManagement.sol: Patient consent tracking
   - AuditLog.sol: Immutable audit trail

2. **Backend API**
   - RESTful API server
   - Blockchain interaction layer
   - IPFS integration
   - Encryption services

3. **Data Visualization**
   - Real-time analytics dashboard
   - Transaction monitoring
   - Network visualization
   - Performance metrics

## Features

### Core Functionality

✅ **Patient Registration**
- Decentralized identity management
- Self-sovereign data ownership
- Encrypted health records

✅ **Access Control**
- Granular permission management
- Time-based access grants
- Emergency access protocols

✅ **Medical Records**
- Immutable record storage
- IPFS-based decentralized storage
- End-to-end encryption

✅ **Consent Management**
- Purpose-specific consent
- Research data sharing
- Revocable permissions

✅ **Audit Logging**
- Complete activity trail
- Tamper-proof records
- Compliance reporting

### Security Features

🔒 **Encryption**
- RSA public-key encryption
- SHA-256 data hashing
- Secure key management

🔒 **Access Control**
- Multi-level permissions
- Role-based access (RBAC)
- Provider verification

🔒 **Data Privacy**
- HIPAA compliance ready
- GDPR compatible
- Patient data ownership

## Technology Stack

### Blockchain
- **Platform**: Ethereum / Polygon
- **Smart Contracts**: Solidity 0.8.19
- **Development**: Hardhat
- **Libraries**: OpenZeppelin

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Blockchain SDK**: Ethers.js
- **Storage**: IPFS

### Frontend Visualization
- **Charts**: Chart.js
- **Network Graphs**: D3.js
- **Styling**: CSS3

## Installation & Setup

### Prerequisites
```bash
node >= 16.0.0
npm >= 8.0.0
```

### 1. Clone Repository
```bash
cd /Users/mac/Downloads/ChainCare
```

### 2. Install Dependencies
```bash
# Install smart contract dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 3. Configure Environment
```bash
# Copy environment template
cp backend/.env.example backend/.env

# Edit .env with your configuration
# - Set RPC_URL
# - Set PRIVATE_KEY
# - Configure IPFS settings
```

### 4. Compile Smart Contracts
```bash
npx hardhat compile
```

### 5. Deploy Contracts

**Local Development:**
```bash
# Start local blockchain
npx hardhat node

# Deploy contracts (in another terminal)
npx hardhat run scripts/deploy.js --network localhost
```

**Testnet Deployment:**
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### 6. Run Tests
```bash
npx hardhat test
npx hardhat coverage
```

### 7. Start Backend Server
```bash
cd backend
npm start
```

### 8. Open Visualization Dashboard
```bash
# Open in browser
open visualization/index.html
```

## Smart Contract Addresses

After deployment, update these addresses in `backend/.env`:

```
PATIENT_RECORDS_ADDRESS=0x...
ACCESS_CONTROL_ADDRESS=0x...
CONSENT_MANAGEMENT_ADDRESS=0x...
AUDIT_LOG_ADDRESS=0x...
```

## API Documentation

Full API documentation available in `backend/README.md`

### Quick Start Example

**Register a Patient:**
```bash
curl -X POST http://localhost:3000/api/patient/register \
  -H "Content-Type: application/json" \
  -d '{
    "address": "0x...",
    "healthData": {
      "name": "John Doe",
      "dateOfBirth": "1990-01-01"
    },
    "publicKey": "-----BEGIN PUBLIC KEY-----..."
  }'
```

## Testing

### Run Smart Contract Tests
```bash
npx hardhat test
```

### Test Coverage
```bash
npx hardhat coverage
```

### Expected Test Results
- ✓ Patient Registration
- ✓ Access Control Management
- ✓ Medical Record Operations
- ✓ Consent Management
- ✓ Audit Logging
- ✓ Provider Management

## Gas Optimization

Contract deployment costs (estimated):
- AccessControl: ~800,000 gas
- AuditLog: ~1,200,000 gas
- ConsentManagement: ~1,500,000 gas
- PatientRecords: ~2,000,000 gas

## Security Considerations

1. **Private Key Management**: Never commit private keys to version control
2. **Access Control**: Implement proper authentication in production
3. **Rate Limiting**: Enable API rate limiting for production
4. **Encryption**: Use secure key storage (HSM in production)
5. **Audit**: Regular security audits recommended

## Compliance

- **HIPAA**: Health Insurance Portability and Accountability Act
- **GDPR**: General Data Protection Regulation
- **HITECH**: Health Information Technology for Economic and Clinical Health

## Project Structure

```
ChainCare/
├── contracts/              # Solidity smart contracts
│   ├── PatientRecords.sol
│   ├── AccessControl.sol
│   ├── ConsentManagement.sol
│   └── AuditLog.sol
├── scripts/                # Deployment scripts
│   └── deploy.js
├── test/                   # Contract tests
│   └── ChainCare.test.js
├── backend/                # API server
│   ├── server.js
│   ├── package.json
│   └── README.md
├── visualization/          # Dashboard
│   ├── index.html
│   └── dashboard.js
├── hardhat.config.js       # Hardhat configuration
└── package.json            # Project dependencies
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is licensed under the MIT License.

## Research & Development

This project is part of a research initiative to explore blockchain applications in healthcare. For academic references and research methodology, see the full research proposal.

## Contact

For questions or collaboration:
- Project Repository: ChainCare
- Documentation: See `/docs` folder
- Issues: GitHub Issues

## Roadmap

### Phase 1 (Current)
- ✅ Core smart contracts
- ✅ Basic API implementation
- ✅ Visualization dashboard
- ✅ Testing suite

### Phase 2 (Planned)
- [ ] Mobile application
- [ ] Advanced analytics
- [ ] Machine learning integration
- [ ] Multi-chain support

### Phase 3 (Future)
- [ ] IoT device integration
- [ ] Telemedicine features
- [ ] Insurance integration
- [ ] Regulatory compliance automation

## Acknowledgments

- Ethereum Foundation
- OpenZeppelin
- IPFS Project
- Healthcare privacy standards organizations

---

**Built with ❤️ for better healthcare data management**
