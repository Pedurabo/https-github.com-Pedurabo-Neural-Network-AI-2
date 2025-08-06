// Main application logic
console.log('🚀 App.js loaded successfully');

// Global variables
let currentPage = 'dashboard';
let currentTheme = 'matrix';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM Content Loaded - Initializing application...');
    
    // Hide loading screen and show main app
    const loadingScreen = document.getElementById('loading-screen');
    const app = document.getElementById('app');
    
    if (loadingScreen && app) {
        console.log('✅ Loading screen and app elements found');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            app.classList.remove('hidden');
            console.log('✅ App interface revealed');
        }, 2000);
    } else {
        console.error('❌ Loading screen or app elements not found');
    }

    // Initialize components
    initializeApp();
});

function initializeApp() {
    console.log('🔧 Initializing app components...');
    
    // Initialize theme manager
    if (window.themeManager) {
        console.log('✅ Theme manager found, initializing...');
        window.themeManager.initializeTheme();
    } else {
        console.error('❌ Theme manager not found');
    }

    // Initialize dashboard
    if (window.dashboardManager) {
        console.log('✅ Dashboard manager found, initializing...');
        window.dashboardManager.initializeDashboard();
    } else {
        console.error('❌ Dashboard manager not found');
    }

            // Initialize quantum page manager
        if (window.quantumPageManager) {
            console.log('✅ Quantum Page Manager found, initializing...');
            window.quantumPageManager.onPageAccess();
        } else {
            console.error('❌ Quantum Page Manager not found');
        }

        // Initialize quantum window manager
        if (window.quantumWindowManager) {
            console.log('✅ Quantum Window Manager found, initializing...');
        } else {
            console.error('❌ Quantum Window Manager not found');
        }

    // Check quantum processing system
    if (window.quantumProcessingSystem) {
        console.log('✅ Quantum Processing System found and ready');
    } else {
        console.log('⏳ Quantum Processing System not yet available');
    }

    // Initialize system integration manager
    if (window.systemIntegrationManager) {
        console.log('✅ System Integration Manager found, initializing...');
        initializeSystemIntegration();
    } else {
        console.log('⏳ Waiting for System Integration Manager...');
        setTimeout(initializeSystemIntegration, 2000);
    }

    // Setup navigation
    setupNavigation();
    
    // Setup system monitoring
    setupSystemMonitoring();
    
    console.log('✅ App initialization completed');
}

function initializeSystemIntegration() {
    if (window.systemIntegrationManager) {
        console.log('🔧 Initializing System Integration...');
        
        // Set up unified system controls
        setupUnifiedSystemControls();
        
        // Initialize cross-system operations
        setupCrossSystemOperations();
        
        console.log('✅ System Integration initialized');
    } else {
        console.error('❌ System Integration Manager not available');
    }
}

function setupUnifiedSystemControls() {
    // Add unified system control buttons to dashboard
    const dashboard = document.querySelector('.dashboard-content');
    if (dashboard) {
        const unifiedControls = document.createElement('div');
        unifiedControls.className = 'unified-system-controls';
        unifiedControls.innerHTML = `
            <div class="control-section">
                <h3>🔄 System Integration Controls</h3>
                <div class="control-buttons">
                    <button class="btn btn-primary" onclick="executeCrossSystemOperation('FULL_SYSTEM_SCAN')">
                        🔍 Full System Scan
                    </button>
                    <button class="btn btn-secondary" onclick="executeCrossSystemOperation('NEURAL_DEPLOYMENT_PIPELINE')">
                        🚀 Neural Deployment Pipeline
                    </button>
                    <button class="btn btn-warning" onclick="executeCrossSystemOperation('SECURITY_AUDIT')">
                        🛡️ Security Audit
                    </button>
                    <button class="btn btn-info" onclick="executeCrossSystemOperation('PERFORMANCE_OPTIMIZATION')">
                        ⚡ Performance Optimization
                    </button>
                    <button class="btn btn-success" onclick="executeCrossSystemOperation('INTELLIGENCE_GATHERING')">
                        🕵️ Intelligence Gathering
                    </button>
                </div>
            </div>
        `;
        
        dashboard.appendChild(unifiedControls);
    }
}

function setupCrossSystemOperations() {
    // Make cross-system operations available globally
    window.executeCrossSystemOperation = async (operationType, parameters = {}) => {
        if (window.systemIntegrationManager) {
            console.log(`🚀 Executing cross-system operation: ${operationType}`);
            
            try {
                const operationId = await window.systemIntegrationManager.executeCrossSystemOperation(operationType, parameters);
                
                // Show notification
                showNotification(
                    'Cross-System Operation Started',
                    `Operation ${operationType} has been initiated. ID: ${operationId}`,
                    'info'
                );
                
                // Monitor operation progress
                monitorOperationProgress(operationId);
                
                return operationId;
            } catch (error) {
                console.error('Cross-system operation failed:', error);
                showNotification(
                    'Operation Failed',
                    `Failed to execute ${operationType}: ${error.message}`,
                    'error'
                );
            }
        } else {
            console.error('System Integration Manager not available');
            showNotification(
                'System Error',
                'System Integration Manager is not available',
                'error'
            );
        }
    };

    // Make orchestration available globally
    window.orchestrateSystems = async (orchestrationType, parameters = {}) => {
        if (window.systemIntegrationManager) {
            console.log(`🎼 Orchestrating systems: ${orchestrationType}`);
            
            try {
                const orchestrationId = await window.systemIntegrationManager.orchestrateSystems(orchestrationType, parameters);
                
                showNotification(
                    'System Orchestration Started',
                    `Orchestration ${orchestrationType} has been initiated. ID: ${orchestrationId}`,
                    'info'
                );
                
                return orchestrationId;
            } catch (error) {
                console.error('System orchestration failed:', error);
                showNotification(
                    'Orchestration Failed',
                    `Failed to orchestrate ${orchestrationType}: ${error.message}`,
                    'error'
                );
            }
        }
    };

    // Make unified reporting available globally
    window.generateUnifiedReport = (reportType, parameters = {}) => {
        if (window.systemIntegrationManager) {
            console.log(`📊 Generating unified report: ${reportType}`);
            
            try {
                const report = window.systemIntegrationManager.generateUnifiedReport(reportType, parameters);
                
                showNotification(
                    'Report Generated',
                    `Unified ${reportType} report has been generated. ID: ${report.id}`,
                    'success'
                );
                
                // Display report in a modal or new window
                displayReport(report);
                
                return report;
            } catch (error) {
                console.error('Report generation failed:', error);
                showNotification(
                    'Report Failed',
                    `Failed to generate ${reportType} report: ${error.message}`,
                    'error'
                );
            }
        }
    };
}

function monitorOperationProgress(operationId) {
    const checkProgress = () => {
        if (window.systemIntegrationManager) {
            const operation = window.systemIntegrationManager.getIntegrationStatus(operationId);
            
            if (operation) {
                // Update progress display
                updateOperationProgressDisplay(operation);
                
                if (operation.status === 'COMPLETED') {
                    showNotification(
                        'Operation Completed',
                        `Operation ${operation.type} has been completed successfully!`,
                        'success'
                    );
                    
                    // Display results
                    displayOperationResults(operation);
                } else if (operation.status === 'FAILED') {
                    showNotification(
                        'Operation Failed',
                        `Operation ${operation.type} failed: ${operation.error}`,
                        'error'
                    );
                } else {
                    // Continue monitoring
                    setTimeout(checkProgress, 2000);
                }
            }
        }
    };
    
    // Start monitoring
    setTimeout(checkProgress, 1000);
}

function updateOperationProgressDisplay(operation) {
    // Find or create progress display
    let progressDisplay = document.getElementById(`operation-progress-${operation.id}`);
    
    if (!progressDisplay) {
        progressDisplay = document.createElement('div');
        progressDisplay.id = `operation-progress-${operation.id}`;
        progressDisplay.className = 'operation-progress-display';
        document.body.appendChild(progressDisplay);
    }
    
    progressDisplay.innerHTML = `
        <div class="progress-card">
            <h4>🔄 ${operation.type}</h4>
            <p>Status: ${operation.status}</p>
            <p>Current Step: ${operation.currentStep || 'Processing...'}</p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${operation.progress || 0}%"></div>
            </div>
            <p>Progress: ${operation.progress || 0}%</p>
        </div>
    `;
}

function displayOperationResults(operation) {
    const resultsModal = document.createElement('div');
    resultsModal.className = 'results-modal';
    resultsModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>✅ Operation Results: ${operation.type}</h3>
                <button onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="modal-body">
                <pre>${JSON.stringify(operation.results, null, 2)}</pre>
            </div>
        </div>
    `;
    
    document.body.appendChild(resultsModal);
}

function displayReport(report) {
    const reportModal = document.createElement('div');
    reportModal.className = 'report-modal';
    reportModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>📊 Report: ${report.type}</h3>
                <button onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="modal-body">
                <div class="report-summary">
                    <h4>Summary</h4>
                    <pre>${JSON.stringify(report.summary, null, 2)}</pre>
                </div>
                <div class="report-recommendations">
                    <h4>Recommendations</h4>
                    <ul>
                        ${report.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(reportModal);
}

// Notification system
function showNotification(title, message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-header">
            <strong>${title}</strong>
        </div>
        <div class="notification-message">
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
    
    // Allow manual close
    notification.addEventListener('click', () => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    });
}

// Main Application JavaScript for Neural Network AI

class NeuralAIApp {
    constructor() {
        this.currentPage = 'dashboard';
        this.aiConfig = null;
        this.systemInfo = null;
        this.updateInterval = null;
        
        this.initializeApp();
    }

    async initializeApp() {
        try {
            console.log('🧠 Initializing Neural Network AI...');
            
            // Get AI configuration
            this.aiConfig = await window.neuralAI.getAIConfig();
            console.log('AI Config loaded:', this.aiConfig);
            
            // Get system information
            this.systemInfo = await window.neuralAI.getSystemInfo();
            console.log('System info loaded:', this.systemInfo);
            
            // Initialize AEGIS Core
            await this.initializeAEGIS();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Start system monitoring
            this.startSystemMonitoring();
            
            // Hide loading screen and show app
            this.showApp();
            
            console.log('✅ Neural Network AI initialized successfully');
            
        } catch (error) {
            console.error('❌ Failed to initialize app:', error);
            this.showError('Failed to initialize application');
        }
    }

    async initializeAEGIS() {
        try {
            console.log('🛡️ Initializing AEGIS Core System...');
            
            const aegisStatus = await window.neuralAI.aegisCore.initialize();
            console.log('AEGIS Core initialized:', aegisStatus);
            
            // Update status indicators
            this.updateAEGISStatus(aegisStatus);
            
        } catch (error) {
            console.error('❌ Failed to initialize AEGIS:', error);
        }
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateToPage(page);
            });
        });

        // Quick actions
        document.getElementById('start-training').addEventListener('click', () => {
            this.startTraining();
        });

        document.getElementById('security-scan').addEventListener('click', () => {
            this.runSecurityScan();
        });

        document.getElementById('optimize-system').addEventListener('click', () => {
            this.optimizeSystem();
        });

        document.getElementById('export-data').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('deploy-neural').addEventListener('click', () => {
            this.navigateToPage('neural');
        });

        document.getElementById('activate-quantum').addEventListener('click', () => {
            this.navigateToPage('quantum');
        });

        document.getElementById('run-analytics').addEventListener('click', () => {
            this.navigateToPage('analytics');
        });

        // Dashboard quick action buttons
        document.getElementById('integrate-aegis')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.integrateAEGIS();
            }
        });

        document.getElementById('integrate-banking')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.integrateBanking();
            }
        });

        document.getElementById('integrate-jarvis')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.integrateJARVIS();
            }
        });

        document.getElementById('integrate-luci')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.integrateLUCI();
            }
        });

        document.getElementById('neural-networks')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.openNeuralNetworks();
            }
        });

        document.getElementById('banking-operations')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.openBankingOperations();
            }
        });

        document.getElementById('jarvis-assistant')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.openJARVISAssistant();
            }
        });

        document.getElementById('luci-analytics')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.openLUCIAnalytics();
            }
        });

        document.getElementById('security-protocols')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.executeQuickAction('security-protocols');
            }
        });

        document.getElementById('pattern-recognition')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.executeQuickAction('pattern-recognition');
            }
        });

        document.getElementById('real-time-decisions')?.addEventListener('click', () => {
            if (window.neuralDashboard) {
                window.neuralDashboard.executeQuickAction('real-time-decisions');
            }
        });

        // Header actions
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        document.getElementById('fullscreen-toggle').addEventListener('click', () => {
            this.toggleFullscreen();
        });

        document.getElementById('settings-btn').addEventListener('click', () => {
            this.navigateToPage('settings');
        });

        // Menu actions from main process
        window.neuralAI.onMenuAction((event, action) => {
            this.handleMenuAction(action);
        });

        window.neuralAI.onAIAction((event, action) => {
            this.handleAIAction(action);
        });

        // Update time - Use RendererTaskManager if available
        this.updateTime();
        if (window.rendererTaskManager) {
            window.rendererTaskManager.addTask('time-update', () => {
                this.updateTime();
            }, 1000);
            window.rendererTaskManager.startTask('time-update');
        } else {
            // Fallback to setInterval
            setInterval(() => this.updateTime(), 1000);
        }
    }

    navigateToPage(page) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const navItem = document.querySelector(`[data-page="${page}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }

        // Update pages
        document.querySelectorAll('.page').forEach(pageEl => {
            pageEl.classList.remove('active');
        });
        
        const pageElement = document.getElementById(`${page}-page`);
        if (pageElement) {
            pageElement.classList.add('active');
        }

        this.currentPage = page;
        console.log(`📄 Navigated to ${page} page`);
        
        // Add activity for navigation
        if (window.neuralDashboard) {
            window.neuralDashboard.addActivity('Navigation', `Navigated to ${page} page`);
        }

        // Handle page-specific initialization
        if (page === 'neural' && window.neuralPageManager) {
            window.neuralPageManager.onPageAccess();
        }
        
        if (page === 'quantum') {
            // Open quantum processing in new window instead of navigating to page
            if (window.quantumWindowManager) {
                window.quantumWindowManager.openQuantumWindow();
                return; // Don't navigate to the page
            } else if (window.quantumPageManager) {
                window.quantumPageManager.onPageAccess();
            }
        }
        
        if (page === 'deployment' && window.deploymentManager) {
            window.deploymentManager.initialize();
        }
    }

    async startTraining() {
        try {
            console.log('🧠 Starting AI Training...');
            
            const result = await window.neuralAI.aegisNeural.train();
            console.log('Training started:', result);
            
            this.showNotification('AI Training Started', 'Neural network training has been initiated', 'success');
            this.addActivity('AI Training Started', 'Neural network training initiated');
            
        } catch (error) {
            console.error('❌ Failed to start training:', error);
            this.showNotification('Training Failed', 'Failed to start AI training', 'error');
        }
    }

    async runSecurityScan() {
        try {
            console.log('🔒 Running Security Scan...');
            
            const result = await window.neuralAI.aegisSecurity.scan();
            console.log('Security scan result:', result);
            
            this.showNotification('Security Scan', 'Security scan completed successfully', 'success');
            this.addActivity('Security Scan', 'AEGIS security scan completed');
            
        } catch (error) {
            console.error('❌ Security scan failed:', error);
            this.showNotification('Security Scan Failed', 'Failed to complete security scan', 'error');
        }
    }

    async optimizeSystem() {
        try {
            console.log('🚀 Optimizing System...');
            
            const result = await window.neuralAI.aegisAutomation.optimize();
            console.log('System optimization result:', result);
            
            this.showNotification('System Optimization', 'System optimization completed', 'success');
            this.addActivity('System Optimization', 'AEGIS automation optimized system');
            
        } catch (error) {
            console.error('❌ System optimization failed:', error);
            this.showNotification('Optimization Failed', 'Failed to optimize system', 'error');
        }
    }

    async exportData() {
        try {
            console.log('📤 Exporting Data...');
            
            const result = await window.neuralAI.exportData();
            console.log('Export result:', result);
            
            if (result.success) {
                this.showNotification('Data Exported', `Data exported to ${result.filePath}`, 'success');
                this.addActivity('Data Export', 'System data exported successfully');
            } else {
                this.showNotification('Export Cancelled', 'Data export was cancelled', 'info');
            }
            
        } catch (error) {
            console.error('❌ Data export failed:', error);
            this.showNotification('Export Failed', 'Failed to export data', 'error');
        }
    }

    toggleTheme() {
        const body = document.body;
        const currentTheme = body.className;
        
        if (currentTheme.includes('theme-dark')) {
            body.className = 'theme-light';
            localStorage.setItem('theme', 'light');
        } else {
            body.className = 'theme-dark';
            localStorage.setItem('theme', 'dark');
        }
        
        console.log('🎨 Theme toggled');
        
        // Add activity for theme change
        if (window.neuralDashboard) {
            const newTheme = body.className.includes('light') ? 'Light' : 'Dark';
            window.neuralDashboard.addActivity('Theme Changed', `Switched to ${newTheme} theme`);
        }
    }

    toggleFullscreen() {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            document.documentElement.requestFullscreen();
        }
    }

    handleMenuAction(action) {
        console.log('📋 Menu action:', action);
        
        switch (action) {
            case 'new-project':
                this.showNotification('New Project', 'New project functionality', 'info');
                break;
            case 'open-project':
                this.showNotification('Open Project', 'Open project functionality', 'info');
                break;
            case 'save':
                this.showNotification('Save', 'Save functionality', 'info');
                break;
            case 'export-data':
                this.exportData();
                break;
        }
    }

    handleAIAction(action) {
        console.log('🧠 AI action:', action);
        
        switch (action) {
            case 'start-training':
                this.startTraining();
                break;
            case 'stop-training':
                this.showNotification('Stop Training', 'Training stopped', 'warning');
                break;
            case 'security-scan':
                this.runSecurityScan();
                break;
            case 'optimize-system':
                this.optimizeSystem();
                break;
        }
    }

    startSystemMonitoring() {
        // Use RendererTaskManager to prevent infinite loops
        if (window.rendererTaskManager) {
            window.rendererTaskManager.addTask('app-system-monitoring', () => {
                this.updateSystemMetrics();
            }, 2000);
            window.rendererTaskManager.startTask('app-system-monitoring');
        } else {
            // Fallback to setInterval
            this.updateInterval = setInterval(() => {
                this.updateSystemMetrics();
            }, 2000);
        }
    }

    updateSystemMetrics() {
        // Simulate system metrics updates
        const cpuUsage = Math.floor(Math.random() * 30) + 30; // 30-60%
        const memoryUsage = Math.floor(Math.random() * 20) + 60; // 60-80%
        const networkUsage = (Math.random() * 20 + 5).toFixed(1); // 5-25 MB/s
        const gpuUsage = Math.floor(Math.random() * 20) + 80; // 80-100%

        document.getElementById('cpu-usage').textContent = `${cpuUsage}%`;
        document.getElementById('memory-usage').textContent = `${memoryUsage}%`;
        document.getElementById('network-usage').textContent = `${networkUsage} MB/s`;
        document.getElementById('gpu-usage').textContent = `${gpuUsage}%`;

        // Update accuracy and epochs (simulate training progress)
        const accuracyEl = document.getElementById('accuracy-value');
        const accuracyBar = document.getElementById('accuracy-bar');
        const epochsEl = document.getElementById('epochs-value');
        
        if (accuracyEl && accuracyBar && epochsEl) {
            const currentAccuracy = parseFloat(accuracyEl.textContent);
            const newAccuracy = Math.min(100, currentAccuracy + Math.random() * 0.5);
            const currentEpochs = parseInt(epochsEl.textContent.replace(',', ''));
            const newEpochs = currentEpochs + Math.floor(Math.random() * 3) + 1;

            accuracyEl.textContent = `${newAccuracy.toFixed(1)}%`;
            accuracyBar.style.width = `${newAccuracy}%`;
            epochsEl.textContent = newEpochs.toLocaleString();
        }
    }

    updateAEGISStatus(status) {
        // Update AEGIS status indicators
        const statusItems = document.querySelectorAll('.status-item');
        statusItems.forEach(item => {
            const icon = item.querySelector('i');
            if (icon && icon.classList.contains('status-secure')) {
                icon.style.color = status.status === 'ACTIVE' ? 'var(--status-secure)' : 'var(--error)';
            }
        });
    }

    updateTime() {
        const timeEl = document.getElementById('current-time');
        if (timeEl) {
            const now = new Date();
            timeEl.textContent = now.toLocaleTimeString();
        }
    }

    addActivity(title, description) {
        const activityList = document.getElementById('activity-list');
        if (!activityList) return;

        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="fas fa-circle"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${title}</div>
                <div class="activity-description">${description}</div>
                <div class="activity-time">${new Date().toLocaleTimeString()}</div>
            </div>
        `;

        activityList.insertBefore(activityItem, activityList.firstChild);

        // Keep only last 10 activities
        while (activityList.children.length > 10) {
            activityList.removeChild(activityList.lastChild);
        }
    }

    showNotification(title, message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-header">
                <span class="notification-title">${title}</span>
                <button class="notification-close">&times;</button>
            </div>
            <div class="notification-message">${message}</div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.parentNode.removeChild(notification);
        });
    }

    showError(message) {
        this.showNotification('Error', message, 'error');
    }

    showApp() {
        // Hide loading screen
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            
            // Show main app
            const app = document.getElementById('app');
            app.classList.remove('hidden');
        }, 500);
    }

    // Cleanup
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        window.neuralAI.removeAllListeners('menu-action');
        window.neuralAI.removeAllListeners('ai-action');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.neuralAIApp = new NeuralAIApp();
});

// Handle app cleanup
window.addEventListener('beforeunload', () => {
    if (window.neuralAIApp) {
        window.neuralAIApp.destroy();
    }
}); 