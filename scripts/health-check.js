#!/usr/bin/env node

/**
 * Neural Network AI - Health Check Script
 * Used by CI/CD pipeline to verify application health
 */

const http = require('http');
const https = require('https');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  timeout: 30000, // 30 seconds
  maxRetries: 3,
  retryDelay: 2000, // 2 seconds
  healthEndpoints: {
    dev: 'http://localhost:3000/health',
    staging: 'https://staging.neural-ai.com/health',
    prod: 'https://neural-ai.com/health'
  },
  expectedServices: [
    'electron',
    'quantum-integration',
    'aegis-core'
  ]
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

// Health check results
const healthResults = {
  overall: 'unknown',
  checks: {},
  timestamp: new Date().toISOString(),
  duration: 0
};

// Utility functions
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function makeHttpRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const requestOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      timeout: CONFIG.timeout,
      ...options
    };

    const req = client.request(requestOptions, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: data
        });
      });
    });

    req.on('error', reject);
    req.on('timeout', () => reject(new Error('Request timeout')));
    req.end();
  });
}

// Health check functions
async function checkHttpEndpoint(url, name) {
  logInfo(`Checking HTTP endpoint: ${name} (${url})`);
  
  for (let attempt = 1; attempt <= CONFIG.maxRetries; attempt++) {
    try {
      const response = await makeHttpRequest(url);
      
      if (response.statusCode >= 200 && response.statusCode < 300) {
        logSuccess(`${name} is healthy (${response.statusCode})`);
        return {
          status: 'healthy',
          statusCode: response.statusCode,
          responseTime: Date.now(),
          data: response.data
        };
      } else {
        logWarning(`${name} returned status ${response.statusCode}`);
        return {
          status: 'unhealthy',
          statusCode: response.statusCode,
          error: `HTTP ${response.statusCode}`
        };
      }
    } catch (error) {
      logWarning(`Attempt ${attempt}/${CONFIG.maxRetries} failed for ${name}: ${error.message}`);
      
      if (attempt === CONFIG.maxRetries) {
        logError(`${name} is unhealthy after ${CONFIG.maxRetries} attempts`);
        return {
          status: 'unhealthy',
          error: error.message
        };
      }
      
      await sleep(CONFIG.retryDelay);
    }
  }
}

async function checkProcessHealth(processName) {
  logInfo(`Checking process health: ${processName}`);
  
  return new Promise((resolve) => {
    let isHealthy = false;
    
    // Check if process is running (platform-specific)
    const command = process.platform === 'win32' ? 'tasklist' : 'ps';
    const args = process.platform === 'win32' ? ['/FI', `IMAGENAME eq ${processName}.exe`] : ['-C', processName];
    
    const child = spawn(command, args);
    
    child.stdout.on('data', (data) => {
      const output = data.toString();
      isHealthy = output.includes(processName);
    });
    
    child.on('close', (code) => {
      if (isHealthy) {
        logSuccess(`${processName} is running`);
        resolve({ status: 'healthy', process: processName });
      } else {
        logError(`${processName} is not running`);
        resolve({ status: 'unhealthy', process: processName, error: 'Process not found' });
      }
    });
    
    child.on('error', (error) => {
      logError(`Error checking ${processName}: ${error.message}`);
      resolve({ status: 'unhealthy', process: processName, error: error.message });
    });
  });
}

async function checkFileSystem() {
  logInfo('Checking file system health');
  
  const criticalFiles = [
    'package.json',
    'main.js',
    'src/quantum/quantum_integration_layer.js'
  ];
  
  const results = {};
  
  for (const file of criticalFiles) {
    try {
      const stats = fs.statSync(file);
      results[file] = {
        status: 'healthy',
        exists: true,
        size: stats.size,
        modified: stats.mtime
      };
      logSuccess(`${file} exists (${stats.size} bytes)`);
    } catch (error) {
      results[file] = {
        status: 'unhealthy',
        exists: false,
        error: error.message
      };
      logError(`${file} is missing: ${error.message}`);
    }
  }
  
  return results;
}

async function checkDependencies() {
  logInfo('Checking dependencies');
  
  try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const nodeModulesExists = fs.existsSync('node_modules');
    
    if (nodeModulesExists) {
      logSuccess('node_modules directory exists');
      return {
        status: 'healthy',
        dependencies: Object.keys(packageJson.dependencies || {}).length,
        devDependencies: Object.keys(packageJson.devDependencies || {}).length,
        nodeModules: true
      };
    } else {
      logError('node_modules directory is missing');
      return {
        status: 'unhealthy',
        error: 'node_modules directory not found'
      };
    }
  } catch (error) {
    logError(`Error checking dependencies: ${error.message}`);
    return {
      status: 'unhealthy',
      error: error.message
    };
  }
}

async function checkMemoryUsage() {
  logInfo('Checking memory usage');
  
  const memUsage = process.memoryUsage();
  const maxHeapSize = 1024 * 1024 * 1024; // 1GB
  
  const heapUsedMB = Math.round(memUsage.heapUsed / 1024 / 1024);
  const heapTotalMB = Math.round(memUsage.heapTotal / 1024 / 1024);
  
  logInfo(`Memory usage: ${heapUsedMB}MB used / ${heapTotalMB}MB total`);
  
  if (memUsage.heapUsed > maxHeapSize) {
    logWarning('Memory usage is high');
    return {
      status: 'warning',
      heapUsed: heapUsedMB,
      heapTotal: heapTotalMB,
      warning: 'High memory usage'
    };
  } else {
    logSuccess('Memory usage is normal');
    return {
      status: 'healthy',
      heapUsed: heapUsedMB,
      heapTotal: heapTotalMB
    };
  }
}

// Main health check function
async function runHealthChecks(environment = 'dev') {
  const startTime = Date.now();
  logInfo(`Starting health checks for environment: ${environment}`);
  
  try {
    // Check HTTP endpoints
    if (CONFIG.healthEndpoints[environment]) {
      healthResults.checks.http = await checkHttpEndpoint(
        CONFIG.healthEndpoints[environment],
        `${environment} endpoint`
      );
    }
    
    // Check processes
    const processChecks = {};
    for (const service of CONFIG.expectedServices) {
      processChecks[service] = await checkProcessHealth(service);
    }
    healthResults.checks.processes = processChecks;
    
    // Check file system
    healthResults.checks.filesystem = await checkFileSystem();
    
    // Check dependencies
    healthResults.checks.dependencies = await checkDependencies();
    
    // Check memory usage
    healthResults.checks.memory = await checkMemoryUsage();
    
    // Determine overall health
    const allChecks = [
      healthResults.checks.http,
      ...Object.values(healthResults.checks.processes),
      healthResults.checks.filesystem,
      healthResults.checks.dependencies,
      healthResults.checks.memory
    ].filter(check => check && check.status);
    
    const healthyChecks = allChecks.filter(check => check.status === 'healthy').length;
    const unhealthyChecks = allChecks.filter(check => check.status === 'unhealthy').length;
    const warningChecks = allChecks.filter(check => check.status === 'warning').length;
    
    if (unhealthyChecks === 0 && warningChecks === 0) {
      healthResults.overall = 'healthy';
      logSuccess('All health checks passed!');
    } else if (unhealthyChecks === 0) {
      healthResults.overall = 'warning';
      logWarning(`${warningChecks} health checks have warnings`);
    } else {
      healthResults.overall = 'unhealthy';
      logError(`${unhealthyChecks} health checks failed`);
    }
    
    healthResults.duration = Date.now() - startTime;
    logInfo(`Health checks completed in ${healthResults.duration}ms`);
    
    return healthResults;
    
  } catch (error) {
    logError(`Health check failed: ${error.message}`);
    healthResults.overall = 'error';
    healthResults.error = error.message;
    healthResults.duration = Date.now() - startTime;
    return healthResults;
  }
}

// Generate health report
function generateHealthReport(results) {
  const report = {
    summary: {
      overall: results.overall,
      timestamp: results.timestamp,
      duration: results.duration,
      environment: process.env.NODE_ENV || 'development'
    },
    details: results.checks,
    recommendations: []
  };
  
  // Generate recommendations based on results
  if (results.checks.memory && results.checks.memory.status === 'warning') {
    report.recommendations.push('Consider optimizing memory usage or increasing available memory');
  }
  
  if (results.checks.dependencies && results.checks.dependencies.status === 'unhealthy') {
    report.recommendations.push('Run npm install to restore missing dependencies');
  }
  
  if (results.checks.filesystem) {
    const missingFiles = Object.entries(results.checks.filesystem)
      .filter(([file, status]) => status.status === 'unhealthy')
      .map(([file]) => file);
    
    if (missingFiles.length > 0) {
      report.recommendations.push(`Critical files missing: ${missingFiles.join(', ')}`);
    }
  }
  
  return report;
}

// Save health report
function saveHealthReport(report, filename = null) {
  if (!filename) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    filename = `health-report-${timestamp}.json`;
  }
  
  try {
    fs.writeFileSync(filename, JSON.stringify(report, null, 2));
    logSuccess(`Health report saved to ${filename}`);
    return filename;
  } catch (error) {
    logError(`Failed to save health report: ${error.message}`);
    return null;
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  const environment = args[0] || 'dev';
  const outputFile = args[1] || null;
  
  logInfo('Neural Network AI - Health Check');
  logInfo(`Environment: ${environment}`);
  
  try {
    const results = await runHealthChecks(environment);
    const report = generateHealthReport(results);
    
    // Save report if output file specified
    if (outputFile) {
      saveHealthReport(report, outputFile);
    }
    
    // Print summary
    console.log('\n' + '='.repeat(50));
    console.log('HEALTH CHECK SUMMARY');
    console.log('='.repeat(50));
    console.log(`Overall Status: ${results.overall.toUpperCase()}`);
    console.log(`Duration: ${results.duration}ms`);
    console.log(`Timestamp: ${results.timestamp}`);
    console.log('='.repeat(50));
    
    // Exit with appropriate code
    if (results.overall === 'healthy') {
      process.exit(0);
    } else if (results.overall === 'warning') {
      process.exit(1);
    } else {
      process.exit(2);
    }
    
  } catch (error) {
    logError(`Health check failed: ${error.message}`);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  runHealthChecks,
  generateHealthReport,
  saveHealthReport
}; 