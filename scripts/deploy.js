const { ethers } = require("hardhat");

async function main() {
    console.log("Deploying ChainCare smart contracts...");
    
    // Deploy AccessControl first
    const AccessControl = await ethers.getContractFactory("AccessControl");
    const accessControl = await AccessControl.deploy();
    await accessControl.waitForDeployment();
    const accessControlAddress = await accessControl.getAddress();
    console.log(`AccessControl deployed to: ${accessControlAddress}`);
    
    // Deploy AuditLog
    const AuditLog = await ethers.getContractFactory("AuditLog");
    const auditLog = await AuditLog.deploy();
    await auditLog.waitForDeployment();
    const auditLogAddress = await auditLog.getAddress();
    console.log(`AuditLog deployed to: ${auditLogAddress}`);
    
    // Deploy ConsentManagement
    const ConsentManagement = await ethers.getContractFactory("ConsentManagement");
    const consentManagement = await ConsentManagement.deploy();
    await consentManagement.waitForDeployment();
    const consentManagementAddress = await consentManagement.getAddress();
    console.log(`ConsentManagement deployed to: ${consentManagementAddress}`);
    
    // Deploy PatientRecords
    const PatientRecords = await ethers.getContractFactory("PatientRecords");
    const patientRecords = await PatientRecords.deploy();
    await patientRecords.waitForDeployment();
    const patientRecordsAddress = await patientRecords.getAddress();
    console.log(`PatientRecords deployed to: ${patientRecordsAddress}`);
    
    console.log("\n=== Deployment Summary ===");
    console.log(`AccessControl: ${accessControlAddress}`);
    console.log(`AuditLog: ${auditLogAddress}`);
    console.log(`ConsentManagement: ${consentManagementAddress}`);
    console.log(`PatientRecords: ${patientRecordsAddress}`);
    
    console.log("\n=== Update your .env file with these addresses ===");
    console.log(`PATIENT_RECORDS_ADDRESS=${patientRecordsAddress}`);
    console.log(`ACCESS_CONTROL_ADDRESS=${accessControlAddress}`);
    console.log(`CONSENT_MANAGEMENT_ADDRESS=${consentManagementAddress}`);
    console.log(`AUDIT_LOG_ADDRESS=${auditLogAddress}`);
    
    // Verify contracts on Etherscan (if on public network)
    if (network.name !== "hardhat" && network.name !== "localhost") {
        console.log("\nWaiting for block confirmations...");
        await patientRecords.deploymentTransaction().wait(6);
        
        console.log("\nVerifying contracts on Etherscan...");
        await hre.run("verify:verify", {
            address: accessControlAddress,
            constructorArguments: [],
        });
        
        await hre.run("verify:verify", {
            address: auditLogAddress,
            constructorArguments: [],
        });
        
        await hre.run("verify:verify", {
            address: consentManagementAddress,
            constructorArguments: [],
        });
        
        await hre.run("verify:verify", {
            address: patientRecordsAddress,
            constructorArguments: [],
        });
        
        console.log("Contract verification complete!");
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
