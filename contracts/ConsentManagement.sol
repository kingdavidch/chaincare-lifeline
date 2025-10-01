// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title ConsentManagement
 * @dev Manages patient consent for data sharing and research
 */
contract ConsentManagement {
    
    struct Consent {
        uint256 consentId;
        address patient;
        address dataReceiver;
        string purpose; // "treatment", "research", "insurance", "analytics"
        uint256 grantedAt;
        uint256 expiresAt;
        bool isActive;
        string[] dataTypes; // Array of data types consented
        bytes32 consentHash; // Hash of full consent document
    }
    
    struct ResearchConsent {
        uint256 consentId;
        address patient;
        string researchProjectId;
        bool allowAnonymousData;
        bool allowIdentifiableData;
        uint256 grantedAt;
        uint256 expiresAt;
        bool isActive;
    }
    
    mapping(uint256 => Consent) public consents;
    mapping(bytes32 => bool) public activeConsents;
    mapping(address => uint256[]) public patientConsents;
    mapping(uint256 => ResearchConsent) public researchConsents;
    
    uint256 public consentCounter;
    uint256 public researchConsentCounter;
    
    // Events
    event ConsentGranted(uint256 indexed consentId, address indexed patient, address indexed receiver, string purpose);
    event ConsentRevoked(uint256 indexed consentId, address indexed patient);
    event ConsentExpired(uint256 indexed consentId, address indexed patient);
    event ResearchConsentGranted(uint256 indexed consentId, address indexed patient, string projectId);
    event ResearchConsentRevoked(uint256 indexed consentId, address indexed patient);
    
    // Grant consent
    function grantConsent(
        address _receiver,
        string memory _purpose,
        uint256 _duration,
        string[] memory _dataTypes,
        bytes32 _consentHash
    ) external returns (uint256) {
        consentCounter++;
        
        consents[consentCounter] = Consent({
            consentId: consentCounter,
            patient: msg.sender,
            dataReceiver: _receiver,
            purpose: _purpose,
            grantedAt: block.timestamp,
            expiresAt: block.timestamp + _duration,
            isActive: true,
            dataTypes: _dataTypes,
            consentHash: _consentHash
        });
        
        bytes32 consentKey = keccak256(abi.encodePacked(msg.sender, _receiver, _purpose));
        activeConsents[consentKey] = true;
        
        patientConsents[msg.sender].push(consentCounter);
        
        emit ConsentGranted(consentCounter, msg.sender, _receiver, _purpose);
        return consentCounter;
    }
    
    // Revoke consent
    function revokeConsent(uint256 _consentId) external {
        Consent storage consent = consents[_consentId];
        require(consent.patient == msg.sender, "Not authorized");
        require(consent.isActive, "Consent already revoked");
        
        consent.isActive = false;
        
        bytes32 consentKey = keccak256(abi.encodePacked(consent.patient, consent.dataReceiver, consent.purpose));
        activeConsents[consentKey] = false;
        
        emit ConsentRevoked(_consentId, msg.sender);
    }
    
    // Grant research consent
    function grantResearchConsent(
        string memory _projectId,
        bool _allowAnonymous,
        bool _allowIdentifiable,
        uint256 _duration
    ) external returns (uint256) {
        researchConsentCounter++;
        
        researchConsents[researchConsentCounter] = ResearchConsent({
            consentId: researchConsentCounter,
            patient: msg.sender,
            researchProjectId: _projectId,
            allowAnonymousData: _allowAnonymous,
            allowIdentifiableData: _allowIdentifiable,
            grantedAt: block.timestamp,
            expiresAt: block.timestamp + _duration,
            isActive: true
        });
        
        emit ResearchConsentGranted(researchConsentCounter, msg.sender, _projectId);
        return researchConsentCounter;
    }
    
    // Revoke research consent
    function revokeResearchConsent(uint256 _consentId) external {
        ResearchConsent storage consent = researchConsents[_consentId];
        require(consent.patient == msg.sender, "Not authorized");
        require(consent.isActive, "Consent already revoked");
        
        consent.isActive = false;
        emit ResearchConsentRevoked(_consentId, msg.sender);
    }
    
    // Check if consent is valid
    function isConsentValid(
        address _patient,
        address _receiver,
        string memory _purpose
    ) external view returns (bool) {
        bytes32 consentKey = keccak256(abi.encodePacked(_patient, _receiver, _purpose));
        return activeConsents[consentKey];
    }
    
    // Get patient's active consents
    function getPatientConsents(address _patient) external view returns (uint256[] memory) {
        return patientConsents[_patient];
    }
    
    // Check consent expiration
    function checkAndExpireConsent(uint256 _consentId) external {
        Consent storage consent = consents[_consentId];
        
        if (consent.isActive && block.timestamp > consent.expiresAt) {
            consent.isActive = false;
            
            bytes32 consentKey = keccak256(abi.encodePacked(consent.patient, consent.dataReceiver, consent.purpose));
            activeConsents[consentKey] = false;
            
            emit ConsentExpired(_consentId, consent.patient);
        }
    }
}
