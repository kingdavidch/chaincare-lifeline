// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title AuditLog
 * @dev Immutable audit trail for all healthcare data access and modifications
 */
contract AuditLog {
    
    struct AuditEntry {
        uint256 entryId;
        address actor; // Who performed the action
        address patient; // Whose data was accessed
        string action; // "view", "add", "update", "delete", "grant_access", "revoke_access"
        string resourceType; // "medical_record", "consent", "access_grant"
        uint256 resourceId;
        uint256 timestamp;
        bytes32 dataHash; // Hash of the action data for verification
        string ipfsMetadata; // IPFS hash with additional metadata
    }
    
    struct AccessLog {
        uint256 logId;
        address accessor;
        address patient;
        uint256 recordId;
        uint256 accessTime;
        string accessType; // "read", "write", "emergency"
        bool wasAuthorized;
    }
    
    mapping(uint256 => AuditEntry) public auditEntries;
    mapping(uint256 => AccessLog) public accessLogs;
    mapping(address => uint256[]) public patientAuditTrail;
    mapping(address => uint256[]) public actorAuditTrail;
    
    uint256 public auditCounter;
    uint256 public accessLogCounter;
    
    // Events
    event AuditEntryCreated(
        uint256 indexed entryId,
        address indexed actor,
        address indexed patient,
        string action,
        uint256 timestamp
    );
    
    event DataAccessLogged(
        uint256 indexed logId,
        address indexed accessor,
        address indexed patient,
        uint256 recordId,
        bool authorized
    );
    
    // Create audit entry
    function createAuditEntry(
        address _patient,
        string memory _action,
        string memory _resourceType,
        uint256 _resourceId,
        bytes32 _dataHash,
        string memory _ipfsMetadata
    ) external returns (uint256) {
        auditCounter++;
        
        auditEntries[auditCounter] = AuditEntry({
            entryId: auditCounter,
            actor: msg.sender,
            patient: _patient,
            action: _action,
            resourceType: _resourceType,
            resourceId: _resourceId,
            timestamp: block.timestamp,
            dataHash: _dataHash,
            ipfsMetadata: _ipfsMetadata
        });
        
        patientAuditTrail[_patient].push(auditCounter);
        actorAuditTrail[msg.sender].push(auditCounter);
        
        emit AuditEntryCreated(auditCounter, msg.sender, _patient, _action, block.timestamp);
        return auditCounter;
    }
    
    // Log data access
    function logDataAccess(
        address _patient,
        uint256 _recordId,
        string memory _accessType,
        bool _wasAuthorized
    ) external returns (uint256) {
        accessLogCounter++;
        
        accessLogs[accessLogCounter] = AccessLog({
            logId: accessLogCounter,
            accessor: msg.sender,
            patient: _patient,
            recordId: _recordId,
            accessTime: block.timestamp,
            accessType: _accessType,
            wasAuthorized: _wasAuthorized
        });
        
        emit DataAccessLogged(accessLogCounter, msg.sender, _patient, _recordId, _wasAuthorized);
        return accessLogCounter;
    }
    
    // Get patient audit trail
    function getPatientAuditTrail(address _patient) external view returns (uint256[] memory) {
        return patientAuditTrail[_patient];
    }
    
    // Get actor audit trail
    function getActorAuditTrail(address _actor) external view returns (uint256[] memory) {
        return actorAuditTrail[_actor];
    }
    
    // Get audit entry details
    function getAuditEntry(uint256 _entryId) external view returns (AuditEntry memory) {
        return auditEntries[_entryId];
    }
    
    // Get access log details
    function getAccessLog(uint256 _logId) external view returns (AccessLog memory) {
        return accessLogs[_logId];
    }
    
    // Verify audit entry integrity
    function verifyAuditEntry(
        uint256 _entryId,
        bytes32 _expectedHash
    ) external view returns (bool) {
        return auditEntries[_entryId].dataHash == _expectedHash;
    }
}
