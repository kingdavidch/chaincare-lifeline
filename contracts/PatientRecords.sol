// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title PatientRecords
 * @dev Smart contract for managing patient health records on blockchain
 */
contract PatientRecords {
    
    // Struct definitions
    struct Patient {
        address patientAddress;
        string encryptedDataHash; // IPFS hash of encrypted health data
        bool isRegistered;
        uint256 registrationDate;
        string publicKey; // Patient's public key for encryption
    }
    
    struct MedicalRecord {
        uint256 recordId;
        address patientAddress;
        address providerAddress;
        string recordHash; // IPFS hash of encrypted medical record
        uint256 timestamp;
        string recordType; // "diagnosis", "prescription", "lab_result", "imaging"
        bool isActive;
    }
    
    struct AccessGrant {
        address patient;
        address provider;
        uint256 expirationTime;
        bool isActive;
        uint256 grantedAt;
        string[] allowedRecordTypes;
    }
    
    // State variables
    mapping(address => Patient) public patients;
    mapping(uint256 => MedicalRecord) public medicalRecords;
    mapping(bytes32 => AccessGrant) public accessGrants;
    mapping(address => uint256[]) public patientRecordIds;
    mapping(address => address[]) public patientAuthorizedProviders;
    
    uint256 public recordCounter;
    
    // Events
    event PatientRegistered(address indexed patientAddress, uint256 timestamp);
    event RecordAdded(uint256 indexed recordId, address indexed patient, address indexed provider, string recordType);
    event AccessGranted(address indexed patient, address indexed provider, uint256 expirationTime);
    event AccessRevoked(address indexed patient, address indexed provider);
    event RecordUpdated(uint256 indexed recordId, uint256 timestamp);
    event EmergencyAccess(address indexed patient, address indexed provider, uint256 timestamp);
    
    // Modifiers
    modifier onlyRegisteredPatient() {
        require(patients[msg.sender].isRegistered, "Patient not registered");
        _;
    }
    
    modifier onlyAuthorizedProvider(address _patient) {
        bytes32 accessKey = keccak256(abi.encodePacked(_patient, msg.sender));
        require(
            accessGrants[accessKey].isActive && 
            accessGrants[accessKey].expirationTime > block.timestamp,
            "Provider not authorized"
        );
        _;
    }
    
    // Patient registration
    function registerPatient(string memory _encryptedDataHash, string memory _publicKey) external {
        require(!patients[msg.sender].isRegistered, "Patient already registered");
        
        patients[msg.sender] = Patient({
            patientAddress: msg.sender,
            encryptedDataHash: _encryptedDataHash,
            isRegistered: true,
            registrationDate: block.timestamp,
            publicKey: _publicKey
        });
        
        emit PatientRegistered(msg.sender, block.timestamp);
    }
    
    // Add medical record
    function addMedicalRecord(
        address _patient,
        string memory _recordHash,
        string memory _recordType
    ) external onlyAuthorizedProvider(_patient) returns (uint256) {
        recordCounter++;
        
        medicalRecords[recordCounter] = MedicalRecord({
            recordId: recordCounter,
            patientAddress: _patient,
            providerAddress: msg.sender,
            recordHash: _recordHash,
            timestamp: block.timestamp,
            recordType: _recordType,
            isActive: true
        });
        
        patientRecordIds[_patient].push(recordCounter);
        
        emit RecordAdded(recordCounter, _patient, msg.sender, _recordType);
        return recordCounter;
    }
    
    // Grant access to provider
    function grantAccess(
        address _provider,
        uint256 _duration,
        string[] memory _allowedRecordTypes
    ) external onlyRegisteredPatient {
        bytes32 accessKey = keccak256(abi.encodePacked(msg.sender, _provider));
        
        accessGrants[accessKey] = AccessGrant({
            patient: msg.sender,
            provider: _provider,
            expirationTime: block.timestamp + _duration,
            isActive: true,
            grantedAt: block.timestamp,
            allowedRecordTypes: _allowedRecordTypes
        });
        
        patientAuthorizedProviders[msg.sender].push(_provider);
        
        emit AccessGranted(msg.sender, _provider, block.timestamp + _duration);
    }
    
    // Revoke access
    function revokeAccess(address _provider) external onlyRegisteredPatient {
        bytes32 accessKey = keccak256(abi.encodePacked(msg.sender, _provider));
        require(accessGrants[accessKey].isActive, "Access not granted");
        
        accessGrants[accessKey].isActive = false;
        
        emit AccessRevoked(msg.sender, _provider);
    }
    
    // Get patient records
    function getPatientRecords(address _patient) external view onlyAuthorizedProvider(_patient) returns (uint256[] memory) {
        return patientRecordIds[_patient];
    }
    
    // Emergency access (for emergency situations)
    function emergencyAccess(address _patient) external {
        // In production, this would check if caller is registered emergency provider
        emit EmergencyAccess(_patient, msg.sender, block.timestamp);
    }
    
    // Get record details
    function getRecordDetails(uint256 _recordId) external view returns (MedicalRecord memory) {
        MedicalRecord memory record = medicalRecords[_recordId];
        
        // Check if caller is patient or authorized provider
        require(
            record.patientAddress == msg.sender || 
            isAuthorized(record.patientAddress, msg.sender),
            "Not authorized to view this record"
        );
        
        return record;
    }
    
    // Check authorization
    function isAuthorized(address _patient, address _provider) public view returns (bool) {
        bytes32 accessKey = keccak256(abi.encodePacked(_patient, _provider));
        AccessGrant memory grant = accessGrants[accessKey];
        
        return grant.isActive && grant.expirationTime > block.timestamp;
    }
    
    // Update patient data hash
    function updatePatientData(string memory _newDataHash) external onlyRegisteredPatient {
        patients[msg.sender].encryptedDataHash = _newDataHash;
    }
}
