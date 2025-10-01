// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title AccessControl
 * @dev Manages role-based access control for the healthcare system
 */
contract AccessControl {
    
    // Role definitions
    bytes32 public constant PATIENT_ROLE = keccak256("PATIENT_ROLE");
    bytes32 public constant PROVIDER_ROLE = keccak256("PROVIDER_ROLE");
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    bytes32 public constant EMERGENCY_ROLE = keccak256("EMERGENCY_ROLE");
    
    struct RoleData {
        mapping(address => bool) members;
        bytes32 adminRole;
    }
    
    struct Provider {
        address providerAddress;
        string name;
        string specialty;
        string licenseNumber;
        bool isVerified;
        uint256 registrationDate;
    }
    
    mapping(bytes32 => RoleData) private _roles;
    mapping(address => Provider) public providers;
    mapping(address => bool) public isRegisteredProvider;
    
    address public contractOwner;
    
    // Events
    event RoleGranted(bytes32 indexed role, address indexed account, address indexed sender);
    event RoleRevoked(bytes32 indexed role, address indexed account, address indexed sender);
    event ProviderRegistered(address indexed provider, string name, string specialty);
    event ProviderVerified(address indexed provider, address indexed verifier);
    
    // Modifiers
    modifier onlyRole(bytes32 role) {
        require(hasRole(role, msg.sender), "AccessControl: account is missing role");
        _;
    }
    
    modifier onlyOwner() {
        require(msg.sender == contractOwner, "Only owner can call this function");
        _;
    }
    
    constructor() {
        contractOwner = msg.sender;
        _setupRole(ADMIN_ROLE, msg.sender);
        _setRoleAdmin(PROVIDER_ROLE, ADMIN_ROLE);
        _setRoleAdmin(EMERGENCY_ROLE, ADMIN_ROLE);
    }
    
    // Role management functions
    function hasRole(bytes32 role, address account) public view returns (bool) {
        return _roles[role].members[account];
    }
    
    function grantRole(bytes32 role, address account) external onlyRole(ADMIN_ROLE) {
        _grantRole(role, account);
    }
    
    function revokeRole(bytes32 role, address account) external onlyRole(ADMIN_ROLE) {
        _revokeRole(role, account);
    }
    
    function renounceRole(bytes32 role) external {
        _revokeRole(role, msg.sender);
    }
    
    // Provider registration
    function registerProvider(
        string memory _name,
        string memory _specialty,
        string memory _licenseNumber
    ) external {
        require(!isRegisteredProvider[msg.sender], "Provider already registered");
        
        providers[msg.sender] = Provider({
            providerAddress: msg.sender,
            name: _name,
            specialty: _specialty,
            licenseNumber: _licenseNumber,
            isVerified: false,
            registrationDate: block.timestamp
        });
        
        isRegisteredProvider[msg.sender] = true;
        _grantRole(PROVIDER_ROLE, msg.sender);
        
        emit ProviderRegistered(msg.sender, _name, _specialty);
    }
    
    // Verify provider (admin only)
    function verifyProvider(address _provider) external onlyRole(ADMIN_ROLE) {
        require(isRegisteredProvider[_provider], "Provider not registered");
        providers[_provider].isVerified = true;
        emit ProviderVerified(_provider, msg.sender);
    }
    
    // Internal functions
    function _setupRole(bytes32 role, address account) internal {
        _grantRole(role, account);
    }
    
    function _grantRole(bytes32 role, address account) internal {
        if (!hasRole(role, account)) {
            _roles[role].members[account] = true;
            emit RoleGranted(role, account, msg.sender);
        }
    }
    
    function _revokeRole(bytes32 role, address account) internal {
        if (hasRole(role, account)) {
            _roles[role].members[account] = false;
            emit RoleRevoked(role, account, msg.sender);
        }
    }
    
    function _setRoleAdmin(bytes32 role, bytes32 adminRole) internal {
        _roles[role].adminRole = adminRole;
    }
}
