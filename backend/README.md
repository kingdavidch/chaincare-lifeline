# ChainCare Backend API

RESTful API server for the ChainCare blockchain-powered healthcare ecosystem.

## Features

- Patient registration and management
- Medical record storage and retrieval
- Access control and permissions
- Consent management
- Audit logging
- Provider registration and verification
- IPFS integration for decentralized storage
- End-to-end encryption

## API Endpoints

### Patient Management

#### Register Patient
```
POST /api/patient/register
```
**Request Body:**
```json
{
  "address": "0x...",
  "healthData": {
    "name": "John Doe",
    "dateOfBirth": "1990-01-01",
    "bloodType": "O+",
    "allergies": ["penicillin"]
  },
  "publicKey": "-----BEGIN PUBLIC KEY-----..."
}
```

### Medical Records

#### Add Medical Record
```
POST /api/record/add
```
**Request Body:**
```json
{
  "patientAddress": "0x...",
  "providerAddress": "0x...",
  "recordData": {
    "diagnosis": "Common cold",
    "prescription": "Rest and fluids",
    "notes": "Follow up in 1 week"
  },
  "recordType": "diagnosis"
}
```

#### Get Patient Records
```
GET /api/records/:patientAddress?requesterAddress=0x...
```

### Access Control

#### Grant Access
```
POST /api/access/grant
```
**Request Body:**
```json
{
  "patientAddress": "0x...",
  "providerAddress": "0x...",
  "duration": 2592000,
  "allowedRecordTypes": ["diagnosis", "prescription"]
}
```

#### Revoke Access
```
POST /api/access/revoke
```
**Request Body:**
```json
{
  "patientAddress": "0x...",
  "providerAddress": "0x..."
}
```

### Consent Management

#### Grant Consent
```
POST /api/consent/grant
```
**Request Body:**
```json
{
  "patientAddress": "0x...",
  "receiver": "0x...",
  "purpose": "research",
  "duration": 31536000,
  "dataTypes": ["diagnosis", "lab_results"],
  "consentDocument": {
    "terms": "I consent to...",
    "signature": "..."
  }
}
```

### Audit Trail

#### Get Audit Trail
```
GET /api/audit/:address
```

### Provider Management

#### Register Provider
```
POST /api/provider/register
```
**Request Body:**
```json
{
  "name": "Dr. John Smith",
  "specialty": "Cardiology",
  "licenseNumber": "MD123456"
}
```

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file:

```env
PORT=3000
RPC_URL=http://localhost:8545
PRIVATE_KEY=your_private_key_here
PATIENT_RECORDS_ADDRESS=0x...
ACCESS_CONTROL_ADDRESS=0x...
CONSENT_MANAGEMENT_ADDRESS=0x...
AUDIT_LOG_ADDRESS=0x...
```

## Running the Server

```bash
npm start
```

## Security Features

- RSA encryption for patient data
- SHA-256 hashing for data integrity
- Role-based access control
- Immutable audit logging
- Consent-based data sharing

## Dependencies

- express
- ethers
- cors
- multer
- crypto
- dotenv
