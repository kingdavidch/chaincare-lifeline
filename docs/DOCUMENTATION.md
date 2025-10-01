# ChainCare Project Documentation

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Smart Contracts](#smart-contracts)
3. [API Reference](#api-reference)
4. [Security Model](#security-model)
5. [Data Flow](#data-flow)
6. [Deployment Guide](#deployment-guide)
7. [Testing Strategy](#testing-strategy)

## Architecture Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     ChainCare System                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐      ┌──────────────┐                   │
│  │   Patients   │      │  Providers   │                   │
│  └──────┬───────┘      └──────┬───────┘                   │
│         │                     │                            │
│         └──────────┬──────────┘                            │
│                    │                                        │
│         ┌──────────▼──────────┐                           │
│         │   Frontend/Mobile   │                           │
│         └──────────┬──────────┘                           │
│                    │                                        │
│         ┌──────────▼──────────┐                           │
│         │   Backend API       │                           │
│         │  - Authentication   │                           │
│         │  - Encryption       │                           │
│         │  - IPFS Client      │                           │
│         └──────────┬──────────┘                           │
│                    │                                        │
│         ┌──────────▼──────────┐                           │
│         │  Blockchain Layer   │                           │
│         │  - PatientRecords   │                           │
│         │  - AccessControl    │                           │
│         │  - Consent          │                           │
│         │  - AuditLog         │                           │
│         └──────────┬──────────┘                           │
│                    │                                        │
│         ┌──────────▼──────────┐                           │
│         │   IPFS Storage      │                           │
│         │  (Encrypted Data)   │                           │
│         └─────────────────────┘                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Component Interaction

1. **User Layer**: Patients and healthcare providers
2. **Application Layer**: Web/mobile interfaces
3. **API Layer**: Backend services and business logic
4. **Blockchain Layer**: Smart contracts for data integrity
5. **Storage Layer**: IPFS for decentralized data storage

## Smart Contracts

### 1. PatientRecords.sol

**Purpose**: Core contract for managing patient medical records

**Key Functions**:
- `registerPatient()`: Register new patient
- `addMedicalRecord()`: Add medical record
- `grantAccess()`: Grant provider access
- `revokeAccess()`: Revoke provider access
- `getPatientRecords()`: Retrieve patient records

**Events**:
- `PatientRegistered`
- `RecordAdded`
- `AccessGranted`
- `AccessRevoked`

### 2. AccessControl.sol

**Purpose**: Role-based access control management

**Roles**:
- `PATIENT_ROLE`: Patient users
- `PROVIDER_ROLE`: Healthcare providers
- `ADMIN_ROLE`: System administrators
- `EMERGENCY_ROLE`: Emergency access personnel

**Key Functions**:
- `registerProvider()`: Register healthcare provider
- `verifyProvider()`: Admin verification of provider
- `grantRole()`: Assign role to address
- `revokeRole()`: Remove role from address

### 3. ConsentManagement.sol

**Purpose**: Manage patient consent for data sharing

**Consent Types**:
- Treatment consent
- Research consent
- Insurance consent
- Analytics consent

**Key Functions**:
- `grantConsent()`: Grant data sharing consent
- `revokeConsent()`: Revoke consent
- `grantResearchConsent()`: Specific research consent
- `isConsentValid()`: Check consent validity

### 4. AuditLog.sol

**Purpose**: Immutable audit trail of all system activities

**Key Functions**:
- `createAuditEntry()`: Log system action
- `logDataAccess()`: Log data access event
- `getPatientAuditTrail()`: Retrieve patient audit history
- `verifyAuditEntry()`: Verify audit integrity

## API Reference

### Authentication

All API requests require authentication (in production):

```
Authorization: Bearer <JWT_TOKEN>
```

### Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/patient/register` | Register new patient |
| POST | `/api/record/add` | Add medical record |
| GET | `/api/records/:address` | Get patient records |
| POST | `/api/access/grant` | Grant access to provider |
| POST | `/api/access/revoke` | Revoke provider access |
| POST | `/api/consent/grant` | Grant data consent |
| GET | `/api/audit/:address` | Get audit trail |
| POST | `/api/provider/register` | Register provider |

## Security Model

### Encryption Flow

```
Patient Data → Encrypt with Patient Public Key → Store in IPFS
                                                    ↓
                                            Get IPFS Hash
                                                    ↓
                                    Store Hash on Blockchain
```

### Access Control Flow

```
1. Patient grants access to Provider
2. Access grant stored on blockchain with expiration
3. Provider requests data
4. Smart contract checks authorization
5. If authorized: return IPFS hash
6. Backend retrieves encrypted data from IPFS
7. Data decrypted with patient's private key (client-side)
```

### Key Management

- **Patient Keys**: Generated client-side, never exposed
- **Provider Keys**: Managed through secure key storage
- **Admin Keys**: Hardware security module (HSM) recommended

## Data Flow

### Adding a Medical Record

```
sequenceDiagram
    Provider->>API: Add Record Request
    API->>AccessControl: Check Authorization
    AccessControl-->>API: Authorized
    API->>Encryption: Encrypt Record Data
    Encryption->>IPFS: Upload Encrypted Data
    IPFS-->>Encryption: Return Hash
    API->>PatientRecords: addMedicalRecord(hash)
    PatientRecords-->>AuditLog: Log Action
    PatientRecords-->>API: Transaction Receipt
    API-->>Provider: Success Response
```

### Retrieving Records

```
sequenceDiagram
    Provider->>API: Get Records Request
    API->>PatientRecords: Check Authorization
    PatientRecords-->>API: Authorized + Record Hashes
    API->>IPFS: Retrieve Encrypted Data
    IPFS-->>API: Encrypted Records
    API->>AuditLog: Log Access
    API-->>Provider: Encrypted Records
    Provider->>Client: Decrypt with Private Key
```

## Deployment Guide

### Network Configuration

**Local Development**:
```javascript
network: "localhost"
rpc: "http://127.0.0.1:8545"
chainId: 1337
```

**Sepolia Testnet**:
```javascript
network: "sepolia"
rpc: "https://sepolia.infura.io/v3/YOUR_KEY"
chainId: 11155111
```

**Polygon Mainnet**:
```javascript
network: "polygon"
rpc: "https://polygon-rpc.com"
chainId: 137
```

### Deployment Steps

1. **Compile Contracts**
   ```bash
   npx hardhat compile
   ```

2. **Run Tests**
   ```bash
   npx hardhat test
   ```

3. **Deploy to Network**
   ```bash
   npx hardhat run scripts/deploy.js --network <network-name>
   ```

4. **Verify Contracts**
   ```bash
   npx hardhat verify --network <network> <contract-address>
   ```

5. **Update Configuration**
   - Update contract addresses in `.env`
   - Configure IPFS endpoints
   - Set up API authentication

## Testing Strategy

### Unit Tests

Test individual contract functions:
- Patient registration
- Access control mechanisms
- Record addition/retrieval
- Consent management
- Audit logging

### Integration Tests

Test contract interactions:
- End-to-end record flow
- Multi-contract operations
- Event emission verification

### Security Tests

- Access control bypass attempts
- Reentrancy protection
- Integer overflow/underflow
- Gas optimization

### Coverage Goals

- Line Coverage: > 95%
- Branch Coverage: > 90%
- Function Coverage: 100%

## Performance Metrics

### Transaction Costs (Estimated)

| Operation | Gas Cost | USD (at 50 gwei, $2000 ETH) |
|-----------|----------|----------------------------|
| Register Patient | ~100,000 | ~$10 |
| Add Record | ~150,000 | ~$15 |
| Grant Access | ~80,000 | ~$8 |
| Revoke Access | ~50,000 | ~$5 |
| Create Audit Entry | ~100,000 | ~$10 |

### Optimization Strategies

1. **Batch Operations**: Combine multiple operations
2. **Storage Optimization**: Use events for non-critical data
3. **IPFS Storage**: Keep large data off-chain
4. **Layer 2 Solutions**: Consider Polygon for lower costs

## Monitoring & Maintenance

### Health Checks

- Blockchain node connectivity
- IPFS availability
- API response times
- Contract event monitoring

### Logging

- All API requests
- Blockchain transactions
- Error tracking
- Performance metrics

### Backup & Recovery

- Private key backup (encrypted)
- IPFS data redundancy
- Database backups
- Contract upgrade procedures

## Future Enhancements

1. **Zero-Knowledge Proofs**: Enhanced privacy
2. **Multi-signature Wallets**: Improved security
3. **Cross-chain Bridge**: Multi-blockchain support
4. **AI/ML Integration**: Predictive analytics
5. **IoT Integration**: Wearable device data

---

For questions or clarifications, please refer to the main README or open an issue.
