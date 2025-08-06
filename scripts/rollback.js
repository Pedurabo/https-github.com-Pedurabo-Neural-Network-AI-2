#!/usr/bin/env node

/**
 * Neural Network AI - Rollback Script
 * Handles deployment rollbacks when issues are detected
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { runHealthChecks } = require('./health-check.js');

// Configuration
const CONFIG = {
  backupDir: 'backups',
  maxBackups: 10,
  rollbackTimeout: 300000, // 5 minutes
  environments: {
    dev: {
      backupPath: 'backups/dev',
      currentSymlink: 'current-dev'
    },
    staging: {
      backupPath: 'backups/staging',
      currentSymlink: 'current-staging'
    },
    prod: {
      backupPath: 'backups/prod',
      currentSymlink: 'current-prod'
    }
  }
};

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

// Logging functions
function log(level, message) {
  const timestamp = new Date().toISOString();
  const color = colors[level] || colors.reset;
  console.log(`${color}[${timestamp}] [${level.toUpperCase()}]${colors.reset} ${message}`);
}

function logInfo(message) { log('blue', message); }
function logSuccess(message) { log('green', message); }
function logWarning(message) { log('yellow', message); }
function logError(message) { log('red', message); }

// Utility functions
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

function executeCommand(command, args = [], options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: 'pipe',
      ...options
    });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr, code });
      } else {
        reject(new Error(`Command failed with code ${code}: ${stderr}`));
      }
    });
    
    child.on('error', (error) => {
      reject(error);
    });
  });
}

// Backup management
function createBackup(environment, version) {
  const envConfig = CONFIG.environments[environment];
  if (!envConfig) {
    throw new Error(`Unknown environment: ${environment}`);
  }
  
  const timestamp = getTimestamp();
  const backupName = `${version}_${timestamp}`;
  const backupPath = path.join(envConfig.backupPath, backupName);
  
  logInfo(`Creating backup: ${backupName}`);
  
  // Ensure backup directory exists
  if (!fs.existsSync(envConfig.backupPath)) {
    fs.mkdirSync(envConfig.backupPath, { recursive: true });
  }
  
  // Create backup of current deployment
  const currentPath = path.join(process.cwd(), envConfig.currentSymlink);
  if (fs.existsSync(currentPath)) {
    // Copy current deployment to backup
    fs.cpSync(currentPath, backupPath, { recursive: true });
    logSuccess(`Backup created: ${backupPath}`);
  } else {
    logWarning(`No current deployment found for ${environment}`);
  }
  
  return backupPath;
}

function listBackups(environment) {
  const envConfig = CONFIG.environments[environment];
  if (!envConfig) {
    throw new Error(`Unknown environment: ${environment}`);
  }
  
  if (!fs.existsSync(envConfig.backupPath)) {
    return [];
  }
  
  const backups = fs.readdirSync(envConfig.backupPath)
    .filter(item => {
      const itemPath = path.join(envConfig.backupPath, item);
      return fs.statSync(itemPath).isDirectory();
    })
    .sort((a, b) => {
      const aPath = path.join(envConfig.backupPath, a);
      const bPath = path.join(envConfig.backupPath, b);
      return fs.statSync(bPath).mtime - fs.statSync(aPath).mtime;
    });
  
  return backups;
}

function cleanupOldBackups(environment) {
  const backups = listBackups(environment);
  const envConfig = CONFIG.environments[environment];
  
  if (backups.length > CONFIG.maxBackups) {
    const toDelete = backups.slice(CONFIG.maxBackups);
    
    logInfo(`Cleaning up ${toDelete.length} old backups`);
    
    for (const backup of toDelete) {
      const backupPath = path.join(envConfig.backupPath, backup);
      try {
        fs.rmSync(backupPath, { recursive: true, force: true });
        logInfo(`Deleted backup: ${backup}`);
      } catch (error) {
        logError(`Failed to delete backup ${backup}: ${error.message}`);
      }
    }
  }
}

// Rollback functions
async function rollbackToVersion(environment, version) {
  logInfo(`Starting rollback for ${environment} to version ${version}`);
  
  const envConfig = CONFIG.environments[environment];
  if (!envConfig) {
    throw new Error(`Unknown environment: ${environment}`);
  }
  
  // Find backup for the specified version
  const backups = listBackups(environment);
  const targetBackup = backups.find(backup => backup.startsWith(version));
  
  if (!targetBackup) {
    throw new Error(`No backup found for version ${version} in ${environment}`);
  }
  
  const backupPath = path.join(envConfig.backupPath, targetBackup);
  const currentPath = path.join(process.cwd(), envConfig.currentSymlink);
  
  logInfo(`Rolling back from ${currentPath} to ${backupPath}`);
  
  try {
    // Create backup of current state before rollback
    const currentVersion = await getCurrentVersion(environment);
    if (currentVersion) {
      createBackup(environment, currentVersion);
    }
    
    // Remove current symlink
    if (fs.existsSync(currentPath)) {
      fs.unlinkSync(currentPath);
    }
    
    // Create new symlink to backup
    fs.symlinkSync(backupPath, currentPath);
    
    logSuccess(`Rollback completed: ${environment} now points to ${targetBackup}`);
    
    // Run health checks after rollback
    await verifyRollback(environment);
    
    return {
      success: true,
      from: currentVersion,
      to: version,
      backup: targetBackup
    };
    
  } catch (error) {
    logError(`Rollback failed: ${error.message}`);
    
    // Attempt to restore current symlink
    try {
      if (fs.existsSync(currentPath)) {
        fs.unlinkSync(currentPath);
      }
      if (currentVersion) {
        const currentBackup = backups.find(backup => backup.startsWith(currentVersion));
        if (currentBackup) {
          const currentBackupPath = path.join(envConfig.backupPath, currentBackup);
          fs.symlinkSync(currentBackupPath, currentPath);
          logInfo(`Restored current symlink to ${currentVersion}`);
        }
      }
    } catch (restoreError) {
      logError(`Failed to restore current symlink: ${restoreError.message}`);
    }
    
    throw error;
  }
}

async function rollbackToLatest(environment) {
  const backups = listBackups(environment);
  
  if (backups.length === 0) {
    throw new Error(`No backups available for ${environment}`);
  }
  
  const latestBackup = backups[0];
  const version = latestBackup.split('_')[0];
  
  logInfo(`Rolling back to latest backup: ${latestBackup} (version ${version})`);
  
  return await rollbackToVersion(environment, version);
}

async function getCurrentVersion(environment) {
  const envConfig = CONFIG.environments[environment];
  if (!envConfig) {
    return null;
  }
  
  const currentPath = path.join(process.cwd(), envConfig.currentSymlink);
  
  if (!fs.existsSync(currentPath)) {
    return null;
  }
  
  try {
    const packagePath = path.join(currentPath, 'package.json');
    if (fs.existsSync(packagePath)) {
      const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      return packageJson.version;
    }
  } catch (error) {
    logWarning(`Could not determine current version: ${error.message}`);
  }
  
  return null;
}

async function verifyRollback(environment) {
  logInfo(`Verifying rollback for ${environment}`);
  
  // Wait a moment for services to restart
  await sleep(5000);
  
  // Run health checks
  const results = await runHealthChecks(environment);
  
  if (results.overall === 'healthy') {
    logSuccess(`Rollback verification passed for ${environment}`);
    return true;
  } else {
    logWarning(`Rollback verification warning for ${environment}: ${results.overall}`);
    return false;
  }
}

// Emergency rollback
async function emergencyRollback(environment) {
  logError(`EMERGENCY ROLLBACK initiated for ${environment}`);
  
  try {
    // Force rollback to latest known good backup
    const result = await rollbackToLatest(environment);
    
    // Send emergency notification
    await sendEmergencyNotification(environment, result);
    
    logSuccess(`Emergency rollback completed for ${environment}`);
    return result;
    
  } catch (error) {
    logError(`Emergency rollback failed: ${error.message}`);
    throw error;
  }
}

async function sendEmergencyNotification(environment, rollbackResult) {
  // Implementation for emergency notifications
  logWarning(`EMERGENCY ROLLBACK: ${environment} rolled back to ${rollbackResult.to}`);
  
  // This would typically send notifications to:
  // - Slack/Teams
  // - Email
  // - PagerDuty
  // - SMS
}

// Main rollback function
async function performRollback(options) {
  const {
    environment,
    version,
    force = false,
    emergency = false
  } = options;
  
  logInfo('Neural Network AI - Rollback System');
  logInfo(`Environment: ${environment}`);
  logInfo(`Version: ${version || 'latest'}`);
  logInfo(`Force: ${force}`);
  logInfo(`Emergency: ${emergency}`);
  
  try {
    // Validate environment
    if (!CONFIG.environments[environment]) {
      throw new Error(`Invalid environment: ${environment}`);
    }
    
    // Check current version
    const currentVersion = await getCurrentVersion(environment);
    logInfo(`Current version: ${currentVersion || 'unknown'}`);
    
    // Perform rollback
    let result;
    if (emergency) {
      result = await emergencyRollback(environment);
    } else if (version) {
      result = await rollbackToVersion(environment, version);
    } else {
      result = await rollbackToLatest(environment);
    }
    
    // Cleanup old backups
    cleanupOldBackups(environment);
    
    // Generate rollback report
    const report = {
      timestamp: new Date().toISOString(),
      environment,
      rollbackType: emergency ? 'emergency' : 'manual',
      from: result.from,
      to: result.to,
      backup: result.backup,
      success: result.success
    };
    
    const reportFile = `rollback-report-${getTimestamp()}.json`;
    fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
    
    logSuccess(`Rollback completed successfully`);
    logInfo(`Report saved to: ${reportFile}`);
    
    return report;
    
  } catch (error) {
    logError(`Rollback failed: ${error.message}`);
    
    const errorReport = {
      timestamp: new Date().toISOString(),
      environment,
      error: error.message,
      success: false
    };
    
    const errorFile = `rollback-error-${getTimestamp()}.json`;
    fs.writeFileSync(errorFile, JSON.stringify(errorReport, null, 2));
    
    throw error;
  }
}

// Command line interface
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  switch (command) {
    case 'rollback':
      const environment = args[1];
      const version = args[2];
      const force = args.includes('--force');
      const emergency = args.includes('--emergency');
      
      if (!environment) {
        console.log('Usage: node rollback.js rollback <environment> [version] [--force] [--emergency]');
        process.exit(1);
      }
      
      await performRollback({ environment, version, force, emergency });
      break;
      
    case 'list':
      const env = args[1];
      if (!env) {
        console.log('Usage: node rollback.js list <environment>');
        process.exit(1);
      }
      
      const backups = listBackups(env);
      console.log(`\nBackups for ${env}:`);
      for (const backup of backups) {
        console.log(`  ${backup}`);
      }
      break;
      
    case 'status':
      const statusEnv = args[1];
      if (!statusEnv) {
        console.log('Usage: node rollback.js status <environment>');
        process.exit(1);
      }
      
      const currentVer = await getCurrentVersion(statusEnv);
      const availableBackups = listBackups(statusEnv);
      
      console.log(`\nStatus for ${statusEnv}:`);
      console.log(`Current version: ${currentVer || 'unknown'}`);
      console.log(`Available backups: ${availableBackups.length}`);
      break;
      
    default:
      console.log('Neural Network AI - Rollback System');
      console.log('');
      console.log('Usage: node rollback.js <command> [options]');
      console.log('');
      console.log('Commands:');
      console.log('  rollback <environment> [version] [--force] [--emergency]');
      console.log('    Rollback to specified version or latest');
      console.log('');
      console.log('  list <environment>');
      console.log('    List available backups for environment');
      console.log('');
      console.log('  status <environment>');
      console.log('    Show current deployment status');
      console.log('');
      console.log('Examples:');
      console.log('  node rollback.js rollback staging 2.0.0');
      console.log('  node rollback.js rollback prod --emergency');
      console.log('  node rollback.js list dev');
      break;
  }
}

// Run if called directly
if (require.main === module) {
  main().catch(error => {
    logError(`Rollback failed: ${error.message}`);
    process.exit(1);
  });
}

module.exports = {
  performRollback,
  rollbackToVersion,
  rollbackToLatest,
  emergencyRollback,
  listBackups,
  getCurrentVersion
}; 