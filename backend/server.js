const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');
const multer = require('multer');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Blockchain connection setup
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL || 'http://localhost:8545');
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Contract ABIs
const patientRecordsABI = require('./abis/PatientRecords.json').abi;
const accessControlABI = require('./abis/AccessControl.json').abi;
const consentManagementABI = require('./abis/ConsentManagement.json').abi;
const auditLogABI = require('./abis/AuditLog.json').abi;

// Contract instances
let patientRecordsContract;
let accessControlContract;
let consentManagementContract;
let auditLogContract;

// Initialize contracts
async function initializeContracts() {
    patientRecordsContract = new ethers.Contract(
        process.env.PATIENT_RECORDS_ADDRESS,
        patientRecordsABI,
        wallet
    );
    
    accessControlContract = new ethers.Contract(
        process.env.ACCESS_CONTROL_ADDRESS,
        accessControlABI,
        wallet
    );
    
    consentManagementContract = new ethers.Contract(
        process.env.CONSENT_MANAGEMENT_ADDRESS,
        consentManagementABI,
        wallet
    );
    
    auditLogContract = new ethers.Contract(
        process.env.AUDIT_LOG_ADDRESS,
        auditLogABI,
        wallet
    );
    
    console.log('Smart contracts initialized successfully');
}

// Encryption utilities
class EncryptionService {
    static encrypt(data, publicKey) {
        const encrypted = crypto.publicEncrypt(
            {
                key: publicKey,
                padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
                oaepHash: 'sha256',
            },
            Buffer.from(JSON.stringify(data))
        );
        return encrypted.toString('base64');
    }
    
    static decrypt(encryptedData, privateKey) {
        const decrypted = crypto.privateDecrypt(
            {
                key: privateKey,
                padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
                oaepHash: 'sha256',
            },
            Buffer.from(encryptedData, 'base64')
        );
        return JSON.parse(decrypted.toString());
    }
    
    static hash(data) {
        return crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
    }
}

// IPFS integration (mock implementation - replace with actual IPFS)
class IPFSService {
    static async upload(data) {
        // Mock IPFS upload - in production, use actual IPFS client
        const hash = crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
        const ipfsHash = `Qm${hash.substring(0, 44)}`;
        
        // Store in local cache (in production, upload to IPFS)
        global.ipfsStorage = global.ipfsStorage || {};
        global.ipfsStorage[ipfsHash] = data;
        
        return ipfsHash;
    }
    
    static async retrieve(hash) {
        // Mock IPFS retrieval
        global.ipfsStorage = global.ipfsStorage || {};
        return global.ipfsStorage[hash] || null;
    }
}

// API Routes

// Patient Registration
app.post('/api/patient/register', async (req, res) => {
    try {
        const { address, healthData, publicKey } = req.body;
        
        // Encrypt health data
        const encryptedData = EncryptionService.encrypt(healthData, publicKey);
        
        // Upload to IPFS
        const ipfsHash = await IPFSService.upload(encryptedData);
        
        // Register on blockchain
        const tx = await patientRecordsContract.registerPatient(ipfsHash, publicKey);
        await tx.wait();
        
        // Log audit entry
        const auditHash = EncryptionService.hash({ action: 'register', address, timestamp: Date.now() });
        await auditLogContract.createAuditEntry(
            address,
            'register',
            'patient',
            0,
            `0x${auditHash}`,
            ''
        );
        
        res.json({
            success: true,
            message: 'Patient registered successfully',
            txHash: tx.hash,
            ipfsHash
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add Medical Record
app.post('/api/record/add', async (req, res) => {
    try {
        const { patientAddress, providerAddress, recordData, recordType } = req.body;
        
        // Check provider authorization
        const isAuthorized = await patientRecordsContract.isAuthorized(
            patientAddress,
            providerAddress
        );
        
        if (!isAuthorized) {
            return res.status(403).json({ 
                success: false, 
                error: 'Provider not authorized' 
            });
        }
        
        // Get patient's public key
        const patient = await patientRecordsContract.patients(patientAddress);
        
        // Encrypt record data
        const encryptedRecord = EncryptionService.encrypt(recordData, patient.publicKey);
        
        // Upload to IPFS
        const ipfsHash = await IPFSService.upload(encryptedRecord);
        
        // Add record to blockchain
        const tx = await patientRecordsContract.addMedicalRecord(
            patientAddress,
            ipfsHash,
            recordType
        );
        const receipt = await tx.wait();
        
        // Extract record ID from event
        const event = receipt.logs.find(log => log.eventName === 'RecordAdded');
        const recordId = event?.args?.recordId;
        
        // Log access
        await auditLogContract.logDataAccess(
            patientAddress,
            recordId,
            'write',
            true
        );
        
        res.json({
            success: true,
            message: 'Medical record added successfully',
            txHash: tx.hash,
            recordId: recordId.toString(),
            ipfsHash
        });
    } catch (error) {
        console.error('Add record error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Grant Access
app.post('/api/access/grant', async (req, res) => {
    try {
        const { patientAddress, providerAddress, duration, allowedRecordTypes } = req.body;
        
        // Grant access on blockchain
        const tx = await patientRecordsContract.grantAccess(
            providerAddress,
            duration,
            allowedRecordTypes
        );
        await tx.wait();
        
        // Log audit entry
        const auditHash = EncryptionService.hash({
            action: 'grant_access',
            patient: patientAddress,
            provider: providerAddress,
            timestamp: Date.now()
        });
        
        await auditLogContract.createAuditEntry(
            patientAddress,
            'grant_access',
            'access_grant',
            0,
            `0x${auditHash}`,
            ''
        );
        
        res.json({
            success: true,
            message: 'Access granted successfully',
            txHash: tx.hash
        });
    } catch (error) {
        console.error('Grant access error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Revoke Access
app.post('/api/access/revoke', async (req, res) => {
    try {
        const { patientAddress, providerAddress } = req.body;
        
        const tx = await patientRecordsContract.revokeAccess(providerAddress);
        await tx.wait();
        
        // Log audit entry
        const auditHash = EncryptionService.hash({
            action: 'revoke_access',
            patient: patientAddress,
            provider: providerAddress,
            timestamp: Date.now()
        });
        
        await auditLogContract.createAuditEntry(
            patientAddress,
            'revoke_access',
            'access_grant',
            0,
            `0x${auditHash}`,
            ''
        );
        
        res.json({
            success: true,
            message: 'Access revoked successfully',
            txHash: tx.hash
        });
    } catch (error) {
        console.error('Revoke access error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get Patient Records
app.get('/api/records/:patientAddress', async (req, res) => {
    try {
        const { patientAddress } = req.params;
        const { requesterAddress } = req.query;
        
        // Check authorization
        const isAuthorized = await patientRecordsContract.isAuthorized(
            patientAddress,
            requesterAddress
        );
        
        if (!isAuthorized && patientAddress !== requesterAddress) {
            return res.status(403).json({ 
                success: false, 
                error: 'Not authorized to view records' 
            });
        }
        
        // Get record IDs
        const recordIds = await patientRecordsContract.getPatientRecords(patientAddress);
        
        // Fetch record details
        const records = [];
        for (const recordId of recordIds) {
            const record = await patientRecordsContract.getRecordDetails(recordId);
            
            // Retrieve from IPFS
            const encryptedData = await IPFSService.retrieve(record.recordHash);
            
            records.push({
                recordId: recordId.toString(),
                provider: record.providerAddress,
                type: record.recordType,
                timestamp: Number(record.timestamp),
                encryptedData,
                isActive: record.isActive
            });
            
            // Log access
            await auditLogContract.logDataAccess(
                patientAddress,
                recordId,
                'read',
                true
            );
        }
        
        res.json({
            success: true,
            records
        });
    } catch (error) {
        console.error('Get records error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Grant Consent
app.post('/api/consent/grant', async (req, res) => {
    try {
        const { patientAddress, receiver, purpose, duration, dataTypes, consentDocument } = req.body;
        
        // Hash consent document
        const consentHash = `0x${EncryptionService.hash(consentDocument)}`;
        
        // Grant consent on blockchain
        const tx = await consentManagementContract.grantConsent(
            receiver,
            purpose,
            duration,
            dataTypes,
            consentHash
        );
        const receipt = await tx.wait();
        
        // Extract consent ID
        const event = receipt.logs.find(log => log.eventName === 'ConsentGranted');
        const consentId = event?.args?.consentId;
        
        res.json({
            success: true,
            message: 'Consent granted successfully',
            txHash: tx.hash,
            consentId: consentId.toString()
        });
    } catch (error) {
        console.error('Grant consent error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get Audit Trail
app.get('/api/audit/:address', async (req, res) => {
    try {
        const { address } = req.params;
        
        // Get audit entries
        const auditIds = await auditLogContract.getPatientAuditTrail(address);
        
        const auditTrail = [];
        for (const auditId of auditIds) {
            const entry = await auditLogContract.getAuditEntry(auditId);
            auditTrail.push({
                entryId: auditId.toString(),
                actor: entry.actor,
                patient: entry.patient,
                action: entry.action,
                resourceType: entry.resourceType,
                resourceId: entry.resourceId.toString(),
                timestamp: Number(entry.timestamp),
                dataHash: entry.dataHash
            });
        }
        
        res.json({
            success: true,
            auditTrail
        });
    } catch (error) {
        console.error('Get audit trail error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Provider Registration
app.post('/api/provider/register', async (req, res) => {
    try {
        const { name, specialty, licenseNumber } = req.body;
        
        const tx = await accessControlContract.registerProvider(
            name,
            specialty,
            licenseNumber
        );
        await tx.wait();
        
        res.json({
            success: true,
            message: 'Provider registered successfully',
            txHash: tx.hash
        });
    } catch (error) {
        console.error('Provider registration error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: Date.now() });
});

// Initialize and start server
async function startServer() {
    try {
        await initializeContracts();
        
        app.listen(PORT, () => {
            console.log(`ChainCare API Server running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();

module.exports = app;
