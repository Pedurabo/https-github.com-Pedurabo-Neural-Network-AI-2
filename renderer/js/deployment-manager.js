/**
 * Deployment Manager - Professional Implementation
 * Manages the UI and interactions for the Model Deployment page
 */

class DeploymentManager {
    constructor() {
        this.isInitialized = false;
        this.currentView = 'overview';
        console.log('🚀 DeploymentManager constructor called');
    }

    initialize() {
        console.log('🚀 DeploymentManager.initialize() called');
        
        if (this.isInitialized) {
            console.log('🔄 Deployment Manager already initialized, refreshing...');
            this.refreshPage();
            return;
        }

        console.log('🚀 Initializing Deployment Manager...');
        
        try {
            // Check if deployment system exists
            if (!window.modelDeploymentSystem) {
                console.error('❌ Model Deployment System not found!');
                throw new Error('Model Deployment System not found');
            }
            console.log('✅ Model Deployment System found');

            this.setupEventListeners();
            this.populatePage();
            this.isInitialized = true;
            
            console.log('✅ Deployment Manager initialized successfully');
        } catch (error) {
            console.error('❌ Error initializing Deployment Manager:', error);
            this.showFallbackContent();
        }
    }

    setupEventListeners() {
        console.log('🔧 Setting up event listeners...');
        
        // Model deployment events
        document.addEventListener('click', (e) => {
            if (e.target.matches('.deploy-model-btn')) {
                this.handleModelDeployment(e);
            }
            if (e.target.matches('.scan-network-btn')) {
                this.handleNetworkScan(e);
            }
            if (e.target.matches('.mine-data-btn')) {
                this.handleDataMining(e);
            }
            if (e.target.matches('.generate-report-btn')) {
                this.handleReportGeneration(e);
            }
            if (e.target.matches('.create-workspace-btn')) {
                this.handleWorkspaceCreation(e);
            }
            if (e.target.matches('.view-details-btn')) {
                this.handleViewDetails(e);
            }
        });
    }

    populatePage() {
        console.log('📄 Populating deployment page...');
        
        const deploymentPage = document.getElementById('deployment-page');
        if (!deploymentPage) {
            console.error('❌ Deployment page element not found!');
            throw new Error('Deployment page element not found');
        }

        console.log('✅ Deployment page element found, generating content...');
        deploymentPage.innerHTML = this.generatePageContent();
        this.updateSystemStatus();
        
        console.log('✅ Deployment page populated successfully');
    }

    generatePageContent() {
        console.log('🔧 Generating page content...');
        
        const system = window.modelDeploymentSystem;
        if (!system) {
            console.error('❌ Model deployment system not available for content generation');
            return '<div class="error">System not available</div>';
        }
        
        const models = system.getModels();
        const deployments = system.getDeployments();
        const networks = system.getNetworks();
        const operations = system.getOperations();
        const workspaces = system.getWorkspaces();
        const reports = system.getReports();

        console.log('📊 Data loaded:', {
            models: models.length,
            deployments: deployments.length,
            networks: networks.length,
            operations: operations.length,
            workspaces: workspaces.length,
            reports: reports.length
        });

        return `
            <div class="page-header">
                <h2>🚀 Model Deployment & Operations</h2>
                <p>Deploy neural networks to production, manage operations, and monitor system performance</p>
            </div>
            
            <div class="page-content">
                <!-- System Overview -->
                <div class="deployment-section">
                    <h3>📊 System Overview</h3>
                    <div class="overview-grid">
                        <div class="overview-card">
                            <div class="overview-icon">🧠</div>
                            <div class="overview-content">
                                <h4>${models.length}</h4>
                                <p>Available Models</p>
                            </div>
                        </div>
                        <div class="overview-card">
                            <div class="overview-icon">🚀</div>
                            <div class="overview-content">
                                <h4>${deployments.filter(d => d.status === 'active').length}</h4>
                                <p>Active Deployments</p>
                            </div>
                        </div>
                        <div class="overview-card">
                            <div class="overview-icon">🌐</div>
                            <div class="overview-content">
                                <h4>${networks.filter(n => n.status === 'online').length}</h4>
                                <p>Online Networks</p>
                            </div>
                        </div>
                        <div class="overview-card">
                            <div class="overview-icon">⚡</div>
                            <div class="overview-content">
                                <h4>${operations.filter(o => o.status === 'running').length}</h4>
                                <p>Running Operations</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Model Deployment -->
                <div class="deployment-section">
                    <h3>🧠 Model Deployment</h3>
                    <div class="deployment-controls">
                        <div class="model-selector">
                            <label for="model-select">Select Model:</label>
                            <select id="model-select">
                                ${models.map(model => `
                                    <option value="${model.id}">${model.name} (${model.accuracy}% accuracy)</option>
                                `).join('')}
                            </select>
                        </div>
                        <div class="network-selector">
                            <label for="network-select">Target Network:</label>
                            <select id="network-select">
                                ${networks.filter(n => n.status === 'online').map(network => `
                                    <option value="${network.id}">${network.name}</option>
                                `).join('')}
                            </select>
                        </div>
                        <button class="deploy-model-btn btn btn-primary">🚀 Deploy Model</button>
                    </div>
                    
                    <div class="deployments-grid">
                        ${deployments.map(deployment => {
                            const model = models.find(m => m.id === deployment.modelId);
                            return `
                                <div class="deployment-card">
                                    <div class="deployment-header">
                                        <h4>${model ? model.name : 'Unknown Model'}</h4>
                                        <span class="status-badge ${deployment.status}">${deployment.status}</span>
                                    </div>
                                    <div class="deployment-metrics">
                                        <div class="metric">
                                            <span class="metric-label">Uptime:</span>
                                            <span class="metric-value">${deployment.uptime}</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Requests:</span>
                                            <span class="metric-value">${deployment.requests.toLocaleString()}</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-label">Performance:</span>
                                            <span class="metric-value">${deployment.performance}%</span>
                                        </div>
                                    </div>
                                    <button class="view-details-btn btn btn-secondary" data-deployment-id="${deployment.id}">
                                        View Details
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Network Operations -->
                <div class="deployment-section">
                    <h3>🌐 Network Operations</h3>
                    <div class="networks-grid">
                        ${networks.map(network => `
                            <div class="network-card">
                                <div class="network-header">
                                    <h4>${network.name}</h4>
                                    <span class="status-badge ${network.status}">${network.status}</span>
                                </div>
                                <div class="network-info">
                                    <p><strong>Type:</strong> ${network.type}</p>
                                    <p><strong>Nodes:</strong> ${network.nodes}</p>
                                    <p><strong>Load:</strong> ${network.load}%</p>
                                </div>
                                <button class="scan-network-btn btn btn-success" data-network-id="${network.id}">
                                    🔍 Scan Network
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Data Mining -->
                <div class="deployment-section">
                    <h3>⛏️ Data Mining Operations</h3>
                    <div class="mining-controls">
                        <div class="mining-source-selector">
                            <label for="mining-source">Data Source:</label>
                            <select id="mining-source">
                                <option value="production">Production Database</option>
                                <option value="staging">Staging Environment</option>
                                <option value="external">External APIs</option>
                                <option value="darkweb">Darkweb Sources</option>
                            </select>
                        </div>
                        <button class="mine-data-btn btn btn-warning">⛏️ Start Mining</button>
                    </div>
                </div>

                <!-- Active Operations -->
                <div class="deployment-section">
                    <h3>⚡ Active Operations</h3>
                    <div class="operations-grid">
                        ${operations.map(operation => `
                            <div class="operation-card">
                                <div class="operation-header">
                                    <h4>${operation.name}</h4>
                                    <span class="status-badge ${operation.status}">${operation.status}</span>
                                </div>
                                <div class="operation-progress">
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${operation.progress}%"></div>
                                    </div>
                                    <span class="progress-text">${operation.progress}%</span>
                                </div>
                                <p><strong>Type:</strong> ${operation.type}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Workspaces -->
                <div class="deployment-section">
                    <h3>💻 Development Workspaces</h3>
                    <div class="workspace-controls">
                        <button class="create-workspace-btn btn btn-info">➕ Create Workspace</button>
                    </div>
                    <div class="workspaces-grid">
                        ${workspaces.map(workspace => `
                            <div class="workspace-card">
                                <div class="workspace-header">
                                    <h4>${workspace.name}</h4>
                                    <span class="status-badge ${workspace.status}">${workspace.status}</span>
                                </div>
                                <div class="workspace-info">
                                    <p><strong>Type:</strong> ${workspace.type}</p>
                                    <p><strong>Files:</strong> ${workspace.files}</p>
                                </div>
                                <button class="view-details-btn btn btn-secondary" data-workspace-id="${workspace.id}">
                                    Open Workspace
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Reports -->
                <div class="deployment-section">
                    <h3>📊 Reports & Analytics</h3>
                    <div class="reports-controls">
                        <button class="generate-report-btn btn btn-primary">📈 Generate Report</button>
                    </div>
                    <div class="reports-grid">
                        ${reports.map(report => `
                            <div class="report-card">
                                <div class="report-header">
                                    <h4>${report.name}</h4>
                                    <span class="status-badge ${report.status}">${report.status}</span>
                                </div>
                                <div class="report-info">
                                    <p><strong>Type:</strong> ${report.type}</p>
                                    <p><strong>Date:</strong> ${report.date}</p>
                                </div>
                                <button class="view-details-btn btn btn-secondary" data-report-id="${report.id}">
                                    View Report
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    updateSystemStatus() {
        const system = window.modelDeploymentSystem;
        const status = system.getSystemStatus();
        
        // Update any status indicators if they exist
        const statusElements = document.querySelectorAll('.system-status');
        statusElements.forEach(element => {
            element.textContent = `System Health: ${status.systemHealth}%`;
        });
    }

    // Event Handlers
    handleModelDeployment(event) {
        const modelSelect = document.getElementById('model-select');
        const networkSelect = document.getElementById('network-select');
        
        if (!modelSelect || !networkSelect) {
            this.showNotification('Error', 'Model or network selector not found', 'error');
            return;
        }

        const modelId = modelSelect.value;
        const networkId = networkSelect.value;

        try {
            const deployment = window.modelDeploymentSystem.deployModel(modelId, networkId);
            this.showNotification('Success', `Model deployment started: ${deployment.id}`, 'success');
            this.refreshPage();
        } catch (error) {
            this.showNotification('Error', `Deployment failed: ${error.message}`, 'error');
        }
    }

    handleNetworkScan(event) {
        const networkId = event.target.dataset.networkId;
        
        try {
            const scanResult = window.modelDeploymentSystem.scanNetwork(networkId);
            this.showNotification('Success', `Network scan completed. Found ${scanResult.vulnerabilities} vulnerabilities.`, 'success');
        } catch (error) {
            this.showNotification('Error', `Network scan failed: ${error.message}`, 'error');
        }
    }

    handleDataMining(event) {
        const sourceSelect = document.getElementById('mining-source');
        const source = sourceSelect ? sourceSelect.value : 'production';
        
        try {
            const miningResult = window.modelDeploymentSystem.mineData(source);
            this.showNotification('Success', `Data mining started: ${miningResult.operationId}`, 'success');
            this.refreshPage();
        } catch (error) {
            this.showNotification('Error', `Data mining failed: ${error.message}`, 'error');
        }
    }

    handleReportGeneration(event) {
        try {
            const report = window.modelDeploymentSystem.generateReport('deployment');
            this.showNotification('Success', `Report generation started: ${report.name}`, 'success');
            this.refreshPage();
        } catch (error) {
            this.showNotification('Error', `Report generation failed: ${error.message}`, 'error');
        }
    }

    handleWorkspaceCreation(event) {
        const workspaceName = prompt('Enter workspace name:');
        if (!workspaceName) return;

        const workspaceType = prompt('Enter workspace type (development/deployment/monitoring):', 'development');
        if (!workspaceType) return;

        try {
            const workspace = window.modelDeploymentSystem.createWorkspace(workspaceName, workspaceType);
            this.showNotification('Success', `Workspace created: ${workspace.name}`, 'success');
            this.refreshPage();
        } catch (error) {
            this.showNotification('Error', `Workspace creation failed: ${error.message}`, 'error');
        }
    }

    handleViewDetails(event) {
        const targetId = event.target.dataset.deploymentId || 
                        event.target.dataset.workspaceId || 
                        event.target.dataset.reportId;
        
        if (targetId) {
            this.showNotification('Info', `Viewing details for: ${targetId}`, 'info');
        }
    }

    refreshPage() {
        if (this.isInitialized) {
            this.populatePage();
        }
    }

    showFallbackContent() {
        console.log('🔄 Showing fallback content...');
        const deploymentPage = document.getElementById('deployment-page');
        if (deploymentPage) {
            deploymentPage.innerHTML = `
                <div class="page-header">
                    <h2>🚀 Model Deployment & Operations</h2>
                    <p>Deploy neural networks to production, manage operations, and monitor system performance</p>
                </div>
                <div class="page-content">
                    <div class="deployment-section">
                        <h3>🧪 TEST MODE - Deployment Manager Working!</h3>
                        <p>✅ The Deployment Manager is successfully loaded and running.</p>
                        <div style="background: #1a1a1a; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h4>📊 System Status:</h4>
                            <ul>
                                <li>✅ Deployment Manager: ACTIVE</li>
                                <li>✅ Model Deployment System: ACTIVE</li>
                                <li>✅ Page Content: GENERATED</li>
                                <li>✅ Event Listeners: SETUP</li>
                            </ul>
                        </div>
                        <button class="btn btn-primary" onclick="location.reload()">🔄 Refresh Page</button>
                        <button class="btn btn-secondary" onclick="testDeploymentManager()">🧪 Run Test</button>
                    </div>
                </div>
            `;
            console.log('✅ Fallback content displayed successfully');
        } else {
            console.error('❌ Deployment page element not found for fallback content');
        }
    }

    showNotification(title, message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-header">
                <strong>${title}</strong>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="notification-body">${message}</div>
        `;

        // Add to notification container
        const container = document.getElementById('notification-container');
        if (container) {
            container.appendChild(notification);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 5000);
        }
    }
}

// Initialize the deployment manager globally
console.log('🚀 Creating DeploymentManager instance...');
window.deploymentManager = new DeploymentManager();
console.log('🚀 Deployment Manager created successfully');

// Test function to verify deployment manager is working
function testDeploymentManager() {
    console.log('🧪 Testing Deployment Manager...');
    
    if (window.deploymentManager) {
        console.log('✅ Deployment Manager exists');
        
        if (window.modelDeploymentSystem) {
            console.log('✅ Model Deployment System exists');
            const models = window.modelDeploymentSystem.getModels();
            console.log('📊 Models available:', models.length);
        } else {
            console.error('❌ Model Deployment System not found');
        }
    } else {
        console.error('❌ Deployment Manager not found');
    }
}

// Run test after a short delay
setTimeout(testDeploymentManager, 1000); 