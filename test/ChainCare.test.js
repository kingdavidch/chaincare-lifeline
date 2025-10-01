const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ChainCare Smart Contracts", function () {
    let patientRecords;
    let accessControl;
    let consentManagement;
    let auditLog;
    let owner, patient1, patient2, provider1, provider2;

    beforeEach(async function () {
        [owner, patient1, patient2, provider1, provider2] = await ethers.getSigners();

        // Deploy contracts
        const AccessControl = await ethers.getContractFactory("AccessControl");
        accessControl = await AccessControl.deploy();

        const AuditLog = await ethers.getContractFactory("AuditLog");
        auditLog = await AuditLog.deploy();

        const ConsentManagement = await ethers.getContractFactory("ConsentManagement");
        consentManagement = await ConsentManagement.deploy();

        const PatientRecords = await ethers.getContractFactory("PatientRecords");
        patientRecords = await PatientRecords.deploy();
    });

    describe("Patient Registration", function () {
        it("Should register a patient successfully", async function () {
            const encryptedData = "QmTest123";
            const publicKey = "-----BEGIN PUBLIC KEY-----Test-----END PUBLIC KEY-----";

            await patientRecords.connect(patient1).registerPatient(encryptedData, publicKey);

            const patient = await patientRecords.patients(patient1.address);
            expect(patient.isRegistered).to.be.true;
            expect(patient.encryptedDataHash).to.equal(encryptedData);
            expect(patient.publicKey).to.equal(publicKey);
        });

        it("Should not allow duplicate patient registration", async function () {
            const encryptedData = "QmTest123";
            const publicKey = "-----BEGIN PUBLIC KEY-----Test-----END PUBLIC KEY-----";

            await patientRecords.connect(patient1).registerPatient(encryptedData, publicKey);

            await expect(
                patientRecords.connect(patient1).registerPatient(encryptedData, publicKey)
            ).to.be.revertedWith("Patient already registered");
        });
    });

    describe("Access Control", function () {
        beforeEach(async function () {
            // Register patient first
            await patientRecords.connect(patient1).registerPatient("QmTest123", "publicKey");
        });

        it("Should grant access to a provider", async function () {
            const duration = 30 * 24 * 60 * 60; // 30 days
            const allowedTypes = ["diagnosis", "prescription"];

            await patientRecords.connect(patient1).grantAccess(
                provider1.address,
                duration,
                allowedTypes
            );

            const isAuth = await patientRecords.isAuthorized(patient1.address, provider1.address);
            expect(isAuth).to.be.true;
        });

        it("Should revoke access from a provider", async function () {
            const duration = 30 * 24 * 60 * 60;
            const allowedTypes = ["diagnosis"];

            await patientRecords.connect(patient1).grantAccess(
                provider1.address,
                duration,
                allowedTypes
            );

            await patientRecords.connect(patient1).revokeAccess(provider1.address);

            const isAuth = await patientRecords.isAuthorized(patient1.address, provider1.address);
            expect(isAuth).to.be.false;
        });
    });

    describe("Medical Records", function () {
        beforeEach(async function () {
            await patientRecords.connect(patient1).registerPatient("QmTest123", "publicKey");
            
            const duration = 30 * 24 * 60 * 60;
            await patientRecords.connect(patient1).grantAccess(
                provider1.address,
                duration,
                ["diagnosis", "prescription"]
            );
        });

        it("Should add a medical record", async function () {
            const recordHash = "QmRecord123";
            const recordType = "diagnosis";

            const tx = await patientRecords.connect(provider1).addMedicalRecord(
                patient1.address,
                recordHash,
                recordType
            );

            const receipt = await tx.wait();
            const event = receipt.logs.find(log => {
                try {
                    return patientRecords.interface.parseLog(log).name === 'RecordAdded';
                } catch {
                    return false;
                }
            });

            expect(event).to.not.be.undefined;
        });

        it("Should not allow unauthorized provider to add records", async function () {
            await expect(
                patientRecords.connect(provider2).addMedicalRecord(
                    patient1.address,
                    "QmRecord123",
                    "diagnosis"
                )
            ).to.be.revertedWith("Provider not authorized");
        });
    });

    describe("Consent Management", function () {
        it("Should grant consent for data sharing", async function () {
            const receiver = provider1.address;
            const purpose = "research";
            const duration = 365 * 24 * 60 * 60; // 1 year
            const dataTypes = ["diagnosis", "lab_results"];
            const consentHash = ethers.keccak256(ethers.toUtf8Bytes("consent document"));

            await consentManagement.connect(patient1).grantConsent(
                receiver,
                purpose,
                duration,
                dataTypes,
                consentHash
            );

            const isValid = await consentManagement.isConsentValid(
                patient1.address,
                receiver,
                purpose
            );

            expect(isValid).to.be.true;
        });

        it("Should revoke consent", async function () {
            const receiver = provider1.address;
            const purpose = "research";
            const duration = 365 * 24 * 60 * 60;
            const dataTypes = ["diagnosis"];
            const consentHash = ethers.keccak256(ethers.toUtf8Bytes("consent document"));

            const tx = await consentManagement.connect(patient1).grantConsent(
                receiver,
                purpose,
                duration,
                dataTypes,
                consentHash
            );

            const receipt = await tx.wait();
            const event = receipt.logs.find(log => {
                try {
                    return consentManagement.interface.parseLog(log).name === 'ConsentGranted';
                } catch {
                    return false;
                }
            });

            const consentId = consentManagement.interface.parseLog(event).args.consentId;

            await consentManagement.connect(patient1).revokeConsent(consentId);

            const consent = await consentManagement.consents(consentId);
            expect(consent.isActive).to.be.false;
        });
    });

    describe("Audit Logging", function () {
        it("Should create an audit entry", async function () {
            const action = "view";
            const resourceType = "medical_record";
            const resourceId = 1;
            const dataHash = ethers.keccak256(ethers.toUtf8Bytes("audit data"));
            const ipfsMetadata = "QmAudit123";

            await auditLog.connect(provider1).createAuditEntry(
                patient1.address,
                action,
                resourceType,
                resourceId,
                dataHash,
                ipfsMetadata
            );

            const auditTrail = await auditLog.getPatientAuditTrail(patient1.address);
            expect(auditTrail.length).to.equal(1);
        });

        it("Should log data access", async function () {
            const recordId = 1;
            const accessType = "read";
            const wasAuthorized = true;

            await auditLog.connect(provider1).logDataAccess(
                patient1.address,
                recordId,
                accessType,
                wasAuthorized
            );

            const accessLog = await auditLog.accessLogs(1);
            expect(accessLog.accessor).to.equal(provider1.address);
            expect(accessLog.patient).to.equal(patient1.address);
            expect(accessLog.wasAuthorized).to.be.true;
        });
    });

    describe("Provider Management", function () {
        it("Should register a provider", async function () {
            const name = "Dr. John Smith";
            const specialty = "Cardiology";
            const licenseNumber = "MD123456";

            await accessControl.connect(provider1).registerProvider(
                name,
                specialty,
                licenseNumber
            );

            const provider = await accessControl.providers(provider1.address);
            expect(provider.name).to.equal(name);
            expect(provider.specialty).to.equal(specialty);
            expect(provider.isVerified).to.be.false;
        });

        it("Should verify a provider", async function () {
            await accessControl.connect(provider1).registerProvider(
                "Dr. John Smith",
                "Cardiology",
                "MD123456"
            );

            await accessControl.connect(owner).verifyProvider(provider1.address);

            const provider = await accessControl.providers(provider1.address);
            expect(provider.isVerified).to.be.true;
        });
    });
});
