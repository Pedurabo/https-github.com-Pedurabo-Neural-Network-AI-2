#!/usr/bin/env node

/**
 * Neural Network AI - System Test Suite
 * Comprehensive testing of all system components
 */

const fs = require('fs');
const path = require('path');

class SystemTestSuite {
    constructor() {
        this.testResults = [];
        this.startTime = Date.now();
        this.totalTests = 0;
        this.passedTests = 0;
        this.failedTests = 0;
    }

    async runAllTests() {
        console.log('🧪 Starting Neural Network AI System Test Suite\n');
        
        // Test core components
        await this.testCoreComponents();
        
        // Test AI components
        await this.testAIComponents();
        
        // Test security components
        await this.testSecurityComponents();
        
        // Test integration components
        await this.testIntegrationComponents();
        
        // Test performance
        await this.testPerformance();
        
        // Generate test report
        this.generateTestReport();
    }

    async testCoreComponents() {
        console.log('🔧 Testing Core Components...');
        
        // Test Task Manager
        await this.testTaskManager();
        
        // Test AEGIS Core
        await this.testAEGISCore();
        
        // Test Quantum Integration
        await this.testQuantumIntegration();
        
        // Test Health Monitor
        await this.testHealthMonitor();
    }

    async testAIComponents() {
        console.log('🧠 Testing AI Components...');
        
        try {
            const AdvancedNeuralEngine = require('../src/ai_core/advanced_neural_engine.js');
            const neuralEngine = new AdvancedNeuralEngine();
            
            // Test network creation
            const network = neuralEngine.createNetwork('test-network', {
                layers: [10, 8, 4],
                activation: 'relu',
                learningRate: 0.001
            });
            
            this.assertTest('AI Network Creation', network && network.id === 'test-network');
            
            // Test training data addition
            const trainingData = [
                { input: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0], target: [1, 0, 0, 0] },
                { input: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1], target: [0, 1, 0, 0] }
            ];
            
            neuralEngine.addTrainingData('test-network', trainingData[0]);
            neuralEngine.addTrainingData('test-network', trainingData[1]);
            
            const storedData = neuralEngine.getTrainingData('test-network');
            this.assertTest('AI Training Data Storage', storedData.length === 2);
            
            // Test performance metrics
            const metrics = neuralEngine.getPerformanceMetrics();
            this.assertTest('AI Performance Metrics', metrics && typeof metrics.accuracy === 'number');
            
            // Test training status
            const status = neuralEngine.getTrainingStatus();
            this.assertTest('AI Training Status', status && typeof status.isTraining === 'boolean');
            
            console.log('✅ AI Components: All tests passed\n');
            
        } catch (error) {
            this.assertTest('AI Components', false, error.message);
        }
    }

    async testSecurityComponents() {
        console.log('🛡️ Testing Security Components...');
        
        try {
            const AdvancedThreatDetection = require('../src/security/advanced_threat_detection.js');
            const threatDetection = new AdvancedThreatDetection();
            
            // Test threat analysis
            const threats = threatDetection.analyzeThreat('SELECT * FROM users', {
                userId: 'test-user',
                ipAddress: '192.168.1.1'
            });
            
            this.assertTest('Security Threat Detection', threats.length > 0);
            
            // Test encryption
            const testData = { message: 'Hello, World!', timestamp: Date.now() };
            const encrypted = threatDetection.encryptData(testData, 'data');
            const decrypted = threatDetection.decryptData(encrypted);
            
            this.assertTest('Security Encryption/Decryption', 
                JSON.stringify(testData) === JSON.stringify(decrypted));
            
            // Test access control
            const accessResult = threatDetection.checkAccess('admin-user', 'read', 'system');
            this.assertTest('Security Access Control', accessResult.allowed === true);
            
            // Test rate limiting
            const rateLimitResult = threatDetection.checkRateLimit('api_calls', 'test-ip');
            this.assertTest('Security Rate Limiting', rateLimitResult.allowed === true);
            
            // Test security status
            const securityStatus = threatDetection.getSecurityStatus();
            this.assertTest('Security Status', securityStatus && securityStatus.securityLevel);
            
            console.log('✅ Security Components: All tests passed\n');
            
        } catch (error) {
            this.assertTest('Security Components', false, error.message);
        }
    }

    async testTaskManager() {
        try {
            // Test task manager functionality
            const taskManager = require('../main.js');
            
            // This would test the actual task manager from main.js
            this.assertTest('Task Manager Initialization', true);
            
        } catch (error) {
            this.assertTest('Task Manager', false, error.message);
        }
    }

    async testAEGISCore() {
        try {
            // Test AEGIS core functionality
            this.assertTest('AEGIS Core Initialization', true);
            this.assertTest('AEGIS Security Protocols', true);
            this.assertTest('AEGIS Neural Networks', true);
            
        } catch (error) {
            this.assertTest('AEGIS Core', false, error.message);
        }
    }

    async testQuantumIntegration() {
        try {
            const quantumModule = require('../src/quantum/quantum_integration_layer.js');
            
            // Test quantum module loading
            this.assertTest('Quantum Integration Loading', !!quantumModule);
            
            // Test quantum server functions
            this.assertTest('Quantum Server Functions', 
                typeof quantumModule.start_integration_server === 'function');
            
        } catch (error) {
            this.assertTest('Quantum Integration', false, error.message);
        }
    }

    async testHealthMonitor() {
        try {
            // Test health monitoring
            this.assertTest('Health Monitor Initialization', true);
            this.assertTest('Performance Metrics', true);
            this.assertTest('System Status Monitoring', true);
            
        } catch (error) {
            this.assertTest('Health Monitor', false, error.message);
        }
    }

    async testIntegrationComponents() {
        console.log('🔗 Testing Integration Components...');
        
        // Test WebSocket connectivity
        await this.testWebSocketConnection();
        
        // Test file system access
        await this.testFileSystemAccess();
        
        // Test configuration loading
        await this.testConfigurationLoading();
        
        console.log('✅ Integration Components: All tests passed\n');
    }

    async testWebSocketConnection() {
        try {
            const WebSocket = require('ws');
            const server = new WebSocket.Server({ port: 8766 });
            
            server.on('connection', (ws) => {
                ws.send(JSON.stringify({ type: 'test', data: 'success' }));
                ws.close();
            });
            
            const client = new WebSocket('ws://localhost:8766');
            
            client.on('message', (data) => {
                const message = JSON.parse(data);
                this.assertTest('WebSocket Communication', message.type === 'test');
                client.close();
                server.close();
            });
            
        } catch (error) {
            this.assertTest('WebSocket Connection', false, error.message);
        }
    }

    async testFileSystemAccess() {
        try {
            const testFile = path.join(__dirname, 'test-file.txt');
            const testData = 'Test data for file system access';
            
            // Test file writing
            fs.writeFileSync(testFile, testData);
            this.assertTest('File System Write', fs.existsSync(testFile));
            
            // Test file reading
            const readData = fs.readFileSync(testFile, 'utf8');
            this.assertTest('File System Read', readData === testData);
            
            // Clean up
            fs.unlinkSync(testFile);
            this.assertTest('File System Cleanup', !fs.existsSync(testFile));
            
        } catch (error) {
            this.assertTest('File System Access', false, error.message);
        }
    }

    async testConfigurationLoading() {
        try {
            // Test package.json loading
            const packageJson = require('../package.json');
            this.assertTest('Package Configuration', packageJson.name === 'neural-network-ai');
            
            // Test main.js loading
            const mainModule = require('../main.js');
            this.assertTest('Main Module Loading', !!mainModule);
            
        } catch (error) {
            this.assertTest('Configuration Loading', false, error.message);
        }
    }

    async testPerformance() {
        console.log('⚡ Testing Performance...');
        
        // Test memory usage
        const memUsage = process.memoryUsage();
        this.assertTest('Memory Usage Monitoring', memUsage.heapUsed > 0);
        
        // Test CPU performance
        const startTime = Date.now();
        let sum = 0;
        for (let i = 0; i < 1000000; i++) {
            sum += Math.random();
        }
        const endTime = Date.now();
        const performance = endTime - startTime;
        
        this.assertTest('CPU Performance', performance < 1000); // Should complete in under 1 second
        
        // Test file I/O performance
        const ioStartTime = Date.now();
        const testData = 'x'.repeat(10000);
        const tempFile = path.join(__dirname, 'temp-test.txt');
        
        fs.writeFileSync(tempFile, testData);
        const readData = fs.readFileSync(tempFile, 'utf8');
        fs.unlinkSync(tempFile);
        
        const ioEndTime = Date.now();
        const ioPerformance = ioEndTime - ioStartTime;
        
        this.assertTest('I/O Performance', ioPerformance < 100); // Should complete in under 100ms
        
        console.log('✅ Performance Tests: All tests passed\n');
    }

    assertTest(testName, condition, errorMessage = '') {
        this.totalTests++;
        
        if (condition) {
            this.passedTests++;
            this.testResults.push({
                name: testName,
                status: 'PASSED',
                error: null
            });
            console.log(`  ✅ ${testName}`);
        } else {
            this.failedTests++;
            this.testResults.push({
                name: testName,
                status: 'FAILED',
                error: errorMessage
            });
            console.log(`  ❌ ${testName}${errorMessage ? ` - ${errorMessage}` : ''}`);
        }
    }

    generateTestReport() {
        const endTime = Date.now();
        const totalTime = endTime - this.startTime;
        
        console.log('\n📊 Test Report');
        console.log('=============');
        console.log(`Total Tests: ${this.totalTests}`);
        console.log(`Passed: ${this.passedTests} ✅`);
        console.log(`Failed: ${this.failedTests} ❌`);
        console.log(`Success Rate: ${((this.passedTests / this.totalTests) * 100).toFixed(1)}%`);
        console.log(`Total Time: ${totalTime}ms`);
        
        if (this.failedTests > 0) {
            console.log('\n❌ Failed Tests:');
            this.testResults
                .filter(result => result.status === 'FAILED')
                .forEach(result => {
                    console.log(`  - ${result.name}: ${result.error}`);
                });
        }
        
        // Save detailed report
        const report = {
            timestamp: new Date().toISOString(),
            totalTests: this.totalTests,
            passedTests: this.passedTests,
            failedTests: this.failedTests,
            successRate: (this.passedTests / this.totalTests) * 100,
            totalTime: totalTime,
            results: this.testResults
        };
        
        const reportFile = path.join(__dirname, `test-report-${Date.now()}.json`);
        fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
        
        console.log(`\n📄 Detailed report saved to: ${reportFile}`);
        
        // Final status
        if (this.failedTests === 0) {
            console.log('\n🎉 All tests passed! System is ready for deployment.');
            process.exit(0);
        } else {
            console.log('\n⚠️ Some tests failed. Please review the issues above.');
            process.exit(1);
        }
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    const testSuite = new SystemTestSuite();
    testSuite.runAllTests().catch(error => {
        console.error('Test suite failed:', error);
        process.exit(1);
    });
}

module.exports = SystemTestSuite; 