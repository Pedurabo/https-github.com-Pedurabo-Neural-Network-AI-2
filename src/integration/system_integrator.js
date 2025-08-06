/**
 * System Integrator - Neural Network AI Platform Coordinator
 * Coordinates all system components and provides unified interface
 */

const { EventEmitter } = require('events');
const AdvancedNeuralEngine = require('../ai_core/advanced_neural_engine.js');
const AdvancedThreatDetection = require('../security/advanced_threat_detection.js');

class SystemIntegrator extends EventEmitter {
    constructor() {
        super();
        this.components = new Map();
        this.systemStatus = 'initializing';
        this.performanceMetrics = {};
        this.activeProcesses = new Set();
        
        this.initializeComponents();
        console.log("🔗 System Integrator initialized");
    }

    initializeComponents() {
        try {
            // Initialize AI Core
            this.components.set('neural_engine', new AdvancedNeuralEngine());
            
            // Initialize Security System
            this.components.set('threat_detection', new AdvancedThreatDetection());
            
            // Set up event listeners
            this.setupEventListeners();
            
            this.systemStatus = 'ready';
            console.log("✅ All system components initialized successfully");
            
        } catch (error) {
            console.error("❌ Failed to initialize system components:", error);
            this.systemStatus = 'error';
        }
    }

    setupEventListeners() {
        // Neural Engine Events
        const neuralEngine = this.components.get('neural_engine');
        if (neuralEngine) {
            neuralEngine.on('networkCreated', (network) => {
                this.emit('ai_network_created', network);
                console.log(`🧠 AI Network created: ${network.id}`);
            });

            neuralEngine.on('trainingProgress', (progress) => {
                this.emit('ai_training_progress', progress);
                this.updatePerformanceMetrics('training_progress', progress);
            });

            neuralEngine.on('trainingCompleted', (result) => {
                this.emit('ai_training_completed', result);
                console.log(`✅ AI Training completed: ${result.networkId}`);
            });

            neuralEngine.on('predictionMade', (prediction) => {
                this.emit('ai_prediction_made', prediction);
                this.updatePerformanceMetrics('predictions', prediction);
            });
        }

        // Threat Detection Events
        const threatDetection = this.components.get('threat_detection');
        if (threatDetection) {
            threatDetection.on('threatDetected', (threat) => {
                this.emit('security_threat_detected', threat);
                console.log(`🚨 Security threat detected: ${threat.type}`);
            });

            threatDetection.on('adminAlert', (alert) => {
                this.emit('security_admin_alert', alert);
                console.log(`📢 Security admin alert: ${alert.threat.type}`);
            });

            threatDetection.on('systemLockdown', (lockdown) => {
                this.emit('security_lockdown', lockdown);
                console.log("🔒 System lockdown initiated");
            });
        }
    }

    // AI Operations
    async createNeuralNetwork(config) {
        try {
            const neuralEngine = this.components.get('neural_engine');
            if (!neuralEngine) {
                throw new Error('Neural engine not available');
            }

            const network = neuralEngine.createNetwork(config.id, config);
            this.activeProcesses.add(`network_${config.id}`);
            
            return {
                success: true,
                network,
                message: `Neural network '${config.id}' created successfully`
            };
        } catch (error) {
            console.error('Failed to create neural network:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    async trainNeuralNetwork(networkId, trainingData, epochs = 100) {
        try {
            const neuralEngine = this.components.get('neural_engine');
            if (!neuralEngine) {
                throw new Error('Neural engine not available');
            }

            this.activeProcesses.add(`training_${networkId}`);
            const metrics = await neuralEngine.trainNetwork(networkId, trainingData, epochs);
            this.activeProcesses.delete(`training_${networkId}`);
            
            return {
                success: true,
                metrics,
                message: `Training completed for network '${networkId}'`
            };
        } catch (error) {
            console.error('Failed to train neural network:', error);
            this.activeProcesses.delete(`training_${networkId}`);
            return {
                success: false,
                error: error.message
            };
        }
    }

    async makePrediction(networkId, input) {
        try {
            const neuralEngine = this.components.get('neural_engine');
            if (!neuralEngine) {
                throw new Error('Neural engine not available');
            }

            const result = neuralEngine.predict(networkId, input);
            
            return {
                success: true,
                prediction: result.prediction,
                confidence: result.confidence,
                inferenceTime: result.inferenceTime
            };
        } catch (error) {
            console.error('Failed to make prediction:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Security Operations
    analyzeSecurityThreat(input, context) {
        try {
            const threatDetection = this.components.get('threat_detection');
            if (!threatDetection) {
                throw new Error('Threat detection not available');
            }

            const threats = threatDetection.analyzeThreat(input, context);
            
            return {
                success: true,
                threats,
                threatCount: threats.length
            };
        } catch (error) {
            console.error('Failed to analyze security threat:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    encryptSensitiveData(data, type = 'data') {
        try {
            const threatDetection = this.components.get('threat_detection');
            if (!threatDetection) {
                throw new Error('Threat detection not available');
            }

            const encrypted = threatDetection.encryptData(data, type);
            
            return {
                success: true,
                encrypted: encrypted.encrypted,
                type: encrypted.type
            };
        } catch (error) {
            console.error('Failed to encrypt data:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    decryptSensitiveData(encryptedData) {
        try {
            const threatDetection = this.components.get('threat_detection');
            if (!threatDetection) {
                throw new Error('Threat detection not available');
            }

            const decrypted = threatDetection.decryptData(encryptedData);
            
            return {
                success: true,
                data: decrypted
            };
        } catch (error) {
            console.error('Failed to decrypt data:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    checkSystemAccess(userId, action, resource) {
        try {
            const threatDetection = this.components.get('threat_detection');
            if (!threatDetection) {
                throw new Error('Threat detection not available');
            }

            const access = threatDetection.checkAccess(userId, action, resource);
            
            return {
                success: true,
                allowed: access.allowed,
                reason: access.reason
            };
        } catch (error) {
            console.error('Failed to check system access:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // System Monitoring
    getSystemStatus() {
        return {
            status: this.systemStatus,
            components: Array.from(this.components.keys()),
            activeProcesses: Array.from(this.activeProcesses),
            performanceMetrics: this.performanceMetrics,
            timestamp: new Date().toISOString()
        };
    }

    getComponentStatus(componentName) {
        const component = this.components.get(componentName);
        if (!component) {
            return {
                available: false,
                error: `Component '${componentName}' not found`
            };
        }

        try {
            switch (componentName) {
                case 'neural_engine':
                    return {
                        available: true,
                        networks: component.getAllNetworks().length,
                        trainingStatus: component.getTrainingStatus(),
                        performanceMetrics: component.getPerformanceMetrics()
                    };
                
                case 'threat_detection':
                    return {
                        available: true,
                        securityStatus: component.getSecurityStatus(),
                        activeThreats: component.activeThreats.size,
                        securityLogs: component.securityLogs.length
                    };
                
                default:
                    return {
                        available: true,
                        status: 'operational'
                    };
            }
        } catch (error) {
            return {
                available: false,
                error: error.message
            };
        }
    }

    updatePerformanceMetrics(type, data) {
        if (!this.performanceMetrics[type]) {
            this.performanceMetrics[type] = [];
        }
        
        this.performanceMetrics[type].push({
            ...data,
            timestamp: Date.now()
        });

        // Keep only last 100 entries
        if (this.performanceMetrics[type].length > 100) {
            this.performanceMetrics[type] = this.performanceMetrics[type].slice(-100);
        }
    }

    // System Operations
    async performSystemHealthCheck() {
        const healthReport = {
            timestamp: new Date().toISOString(),
            overallStatus: 'healthy',
            components: {},
            issues: []
        };

        for (const [name, component] of this.components) {
            const status = this.getComponentStatus(name);
            healthReport.components[name] = status;
            
            if (!status.available) {
                healthReport.overallStatus = 'degraded';
                healthReport.issues.push(`${name}: ${status.error}`);
            }
        }

        this.emit('health_check_completed', healthReport);
        return healthReport;
    }

    async shutdown() {
        console.log("🛑 Initiating system shutdown...");
        
        // Stop all active processes
        this.activeProcesses.clear();
        
        // Clean up components
        for (const [name, component] of this.components) {
            if (component.destroy) {
                try {
                    component.destroy();
                    console.log(`✅ ${name} component destroyed`);
                } catch (error) {
                    console.error(`❌ Failed to destroy ${name} component:`, error);
                }
            }
        }
        
        this.systemStatus = 'shutdown';
        this.emit('system_shutdown');
        console.log("🛑 System shutdown completed");
    }

    // Utility Methods
    getActiveProcesses() {
        return Array.from(this.activeProcesses);
    }

    isProcessActive(processId) {
        return this.activeProcesses.has(processId);
    }

    addProcess(processId) {
        this.activeProcesses.add(processId);
    }

    removeProcess(processId) {
        this.activeProcesses.delete(processId);
    }
}

module.exports = SystemIntegrator; 