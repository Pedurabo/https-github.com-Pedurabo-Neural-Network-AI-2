// Neural Networks Page Manager
// Handles UI interactions for the neural networks page

class NeuralPageManager {
    constructor() {
        this.isInitialized = false;
        this.updateInterval = null;
        
        this.initializePageManager();
    }

    initializePageManager() {
        console.log('🧠 Initializing Neural Networks Page Manager...');
        
        // Wait for neural networks system to be available
        this.waitForSystem();
    }

    waitForSystem() {
        if (window.neuralNetworksSystem) {
            this.setupPage();
        } else {
            setTimeout(() => this.waitForSystem(), 100);
        }
    }

    setupPage() {
        this.populateTeams();
        this.populateSilos();
        this.populateNetworks();
        this.populateTrainingJobs();
        this.populateResearchProjects();
        this.populateOperations();
        this.populateMonitoring();
        this.populateLogs();
        this.populateOperationsTools();
        this.populateActiveOperations();
        this.populateVulnerabilityDatabase();
        this.populateAttackVectors();
        this.populateDefenseProtocols();
        
        this.setupEventListeners();
        this.startAutoUpdate();
        
        this.isInitialized = true;
        console.log('✅ Neural Networks Page Manager initialized');
    }

    // Method to be called when neural page is accessed
    onPageAccess() {
        if (!this.isInitialized) {
            this.setupPage();
        } else {
            this.refreshPage();
        }
    }

    populateTeams() {
        const teamsGrid = document.getElementById('teams-grid');
        if (!teamsGrid) return;

        const teams = window.neuralNetworksSystem.getAllTeams();
        
        teamsGrid.innerHTML = teams.map(team => `
            <div class="team-card">
                <div class="team-header">
                    <div class="team-name">${team.name}</div>
                    <div class="team-silo ${team.silo}">${team.silo.toUpperCase()}</div>
                </div>
                <div class="team-info">
                    <div class="team-members">👥 ${team.members} Members</div>
                    <div class="team-expertise">${team.expertise.join(', ')}</div>
                </div>
                <div class="team-performance">
                    <div class="performance-bar">
                        <div class="performance-progress" style="width: ${team.performance}%"></div>
                    </div>
                    <div class="performance-value">${team.performance}%</div>
                </div>
            </div>
        `).join('');
    }

    populateSilos() {
        const silosGrid = document.getElementById('silos-grid');
        if (!silosGrid) return;

        const silos = window.neuralNetworksSystem.silos;
        
        silosGrid.innerHTML = Object.entries(silos).map(([key, silo]) => `
            <div class="silo-card">
                <div class="silo-name">${silo.name}</div>
                <div class="silo-description">${silo.description}</div>
                <div class="silo-budget">$${(silo.budget / 1000000000).toFixed(1)}B</div>
                <div class="silo-teams">${silo.teams.length} Teams</div>
            </div>
        `).join('');
    }

    populateNetworks() {
        const networksGrid = document.getElementById('networks-grid');
        if (!networksGrid) return;

        const networks = Array.from(window.neuralNetworksSystem.networks.values());
        
        networksGrid.innerHTML = networks.map(network => `
            <div class="network-card">
                <div class="network-header">
                    <div class="network-name">${network.name}</div>
                    <div class="network-status ${network.status.toLowerCase()}">${network.status}</div>
                </div>
                <div class="network-details">
                    <div>🏗️ ${network.architecture}</div>
                    <div>📊 ${network.layers} Layers</div>
                    <div>🔢 ${(network.parameters / 1000000).toFixed(1)}M Parameters</div>
                </div>
                <div class="network-accuracy">
                    <div class="accuracy-bar">
                        <div class="accuracy-progress" style="width: ${network.accuracy}%"></div>
                    </div>
                    <div class="accuracy-value">${network.accuracy}%</div>
                </div>
            </div>
        `).join('');
    }

    populateTrainingJobs() {
        const trainingJobsGrid = document.getElementById('training-jobs-grid');
        if (!trainingJobsGrid) return;

        const jobs = Array.from(window.neuralNetworksSystem.trainingJobs.values());
        
        if (jobs.length === 0) {
            trainingJobsGrid.innerHTML = '<div class="no-data">No active training jobs</div>';
            return;
        }

        trainingJobsGrid.innerHTML = jobs.map(job => {
            const network = window.neuralNetworksSystem.networks.get(job.networkId);
            return `
                <div class="training-job-card">
                    <div class="job-header">
                        <div class="job-name">Training: ${network?.name || 'Unknown Network'}</div>
                        <div class="job-status ${job.status.toLowerCase()}">${job.status}</div>
                    </div>
                    <div class="training-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${job.progress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>Epoch ${job.currentEpoch}/${job.totalEpochs}</span>
                            <span>${job.progress.toFixed(1)}%</span>
                        </div>
                    </div>
                    <div class="job-metrics">
                        <div>🎯 Accuracy: ${job.accuracy.toFixed(2)}%</div>
                        <div>📉 Loss: ${job.loss.toFixed(4)}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    populateResearchProjects() {
        const researchProjectsGrid = document.getElementById('research-projects-grid');
        if (!researchProjectsGrid) return;

        const projects = Array.from(window.neuralNetworksSystem.researchProjects.values());
        
        if (projects.length === 0) {
            researchProjectsGrid.innerHTML = '<div class="no-data">No active research projects</div>';
            return;
        }

        researchProjectsGrid.innerHTML = projects.map(project => {
            const team = window.neuralNetworksSystem.teams[project.team];
            return `
                <div class="research-card">
                    <div class="research-header">
                        <div class="research-name">${project.area.replace('_', ' ').toUpperCase()}</div>
                        <div class="research-team">${team?.name || 'Unknown Team'}</div>
                    </div>
                    <div class="research-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${project.progress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>${project.status}</span>
                            <span>${project.progress.toFixed(1)}%</span>
                        </div>
                    </div>
                    <div class="research-milestones">
                        ${project.milestones.map(milestone => `
                            <div class="milestone">✓ ${milestone}</div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    populateOperations() {
        const operationsGrid = document.getElementById('operations-grid');
        if (!operationsGrid) return;

        const operations = window.neuralNetworksSystem.operationTypes;
        
        operationsGrid.innerHTML = Object.entries(operations).map(([key, operation]) => `
            <div class="operation-card">
                <div class="operation-icon">
                    ${this.getOperationIcon(key)}
                </div>
                <div class="operation-name">${operation.name}</div>
                <div class="operation-description">${operation.description}</div>
                <div class="success-rate">${operation.success_rate}%</div>
            </div>
        `).join('');
    }

    getOperationIcon(operationType) {
        const icons = {
            'deployment': '🚀',
            'scaling': '📈',
            'optimization': '⚡',
            'monitoring': '👁️',
            'analytics': '📊',
            'maintenance': '🔧'
        };
        return icons[operationType] || '⚙️';
    }

    populateMonitoring() {
        const monitoringGrid = document.getElementById('monitoring-grid');
        if (!monitoringGrid) return;

        const metrics = window.neuralNetworksSystem.monitoringMetrics;
        
        monitoringGrid.innerHTML = `
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.performance.accuracy}%</div>
                <div class="monitoring-label">Accuracy</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.performance.latency}ms</div>
                <div class="monitoring-label">Latency</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.performance.throughput.toLocaleString()}</div>
                <div class="monitoring-label">Throughput (req/s)</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.performance.uptime}%</div>
                <div class="monitoring-label">Uptime</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.resources.cpu_usage}%</div>
                <div class="monitoring-label">CPU Usage</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.resources.memory_usage}%</div>
                <div class="monitoring-label">Memory Usage</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.resources.gpu_usage}%</div>
                <div class="monitoring-label">GPU Usage</div>
            </div>
            <div class="monitoring-card">
                <div class="monitoring-value">${metrics.security.security_score}%</div>
                <div class="monitoring-label">Security Score</div>
            </div>
        `;
    }

    populateLogs() {
        const logsContainer = document.getElementById('logs-container');
        if (!logsContainer) return;

        const logs = window.neuralNetworksSystem.getLogs({ limit: 50 });
        
        logsContainer.innerHTML = logs.map(log => `
            <div class="log-entry">
                <div class="log-timestamp">${new Date(log.timestamp).toLocaleTimeString()}</div>
                <div class="log-action">${log.action}</div>
                <div class="log-target">${log.target}</div>
                <div class="log-level ${log.level.toLowerCase()}">${log.level}</div>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Add click event listeners for interactive elements
        this.addTeamCardListeners();
        this.addNetworkCardListeners();
        this.addTrainingJobListeners();
        this.addToolCardListeners();
    }

    addTeamCardListeners() {
        const teamCards = document.querySelectorAll('.team-card');
        teamCards.forEach(card => {
            card.addEventListener('click', () => {
                // Show team details or start team-specific operations
                console.log('Team card clicked');
            });
        });
    }

    addNetworkCardListeners() {
        const networkCards = document.querySelectorAll('.network-card');
        networkCards.forEach(card => {
            card.addEventListener('click', () => {
                // Show network details or start network operations
                console.log('Network card clicked');
            });
        });
    }

    addTrainingJobListeners() {
        const trainingJobCards = document.querySelectorAll('.training-job-card');
        trainingJobCards.forEach(card => {
            card.addEventListener('click', () => {
                // Show training job details or control training
                console.log('Training job card clicked');
            });
        });
    }

    addToolCardListeners() {
        const toolCards = document.querySelectorAll('.tool-card');
        toolCards.forEach(card => {
            card.addEventListener('click', () => {
                const teamId = card.dataset.team;
                const toolName = card.dataset.tool;
                
                this.executeTool(teamId, toolName);
            });
        });
    }

    executeTool(teamId, toolName) {
        if (!window.neuralOperationsSystem) return;

        // Create sample parameters for the tool
        const parameters = this.generateToolParameters(teamId, toolName);
        
        try {
            const operationId = window.neuralOperationsSystem.executeTeamOperation(teamId, toolName, parameters);
            
            this.showNotification(
                'Tool Execution Started', 
                `${toolName} started by ${teamId}`, 
                'success'
            );
            
            // Update the page to show the new operation
            setTimeout(() => {
                this.populateActiveOperations();
            }, 1000);
            
        } catch (error) {
            this.showNotification(
                'Tool Execution Failed', 
                error.message, 
                'error'
            );
        }
    }

    generateToolParameters(teamId, toolName) {
        // Generate appropriate parameters based on team and tool
        const parameterSets = {
            'team1': {
                'neural_architect': {
                    architecture_type: 'Transformer',
                    layers: 12,
                    activation_functions: 'ReLU',
                    optimization_target: 'accuracy'
                },
                'algorithm_designer': {
                    task_type: 'classification',
                    complexity: 'medium',
                    efficiency_target: 'high',
                    custom_requirements: 'real-time processing'
                }
            },
            'team2': {
                'model_trainer': {
                    model_architecture: 'CNN',
                    dataset_path: '/datasets/cifar10',
                    training_config: 'standard',
                    validation_split: 0.2
                }
            },
            'team4': {
                'adversarial_attacker': {
                    target_model: 'resnet50',
                    attack_method: 'FGSM',
                    perturbation_budget: 0.1,
                    success_criteria: 'misclassification'
                }
            },
            'team5': {
                'network_scanner': {
                    target_network: '192.168.1.0/24',
                    scan_type: 'comprehensive',
                    port_range: '1-65535',
                    scan_intensity: 'medium'
                }
            }
        };

        return parameterSets[teamId]?.[toolName] || {
            default_param: 'value'
        };
    }

    startAutoUpdate() {
        // Use RendererTaskManager to prevent infinite loops
        if (window.rendererTaskManager) {
            window.rendererTaskManager.addTask('neural-page-update', () => {
                if (this.isInitialized) {
                    this.updatePage();
                }
            }, 5000);
            window.rendererTaskManager.startTask('neural-page-update');
        } else {
            // Fallback to setInterval
            this.updateInterval = setInterval(() => {
                if (this.isInitialized) {
                    this.updatePage();
                }
            }, 5000);
        }
    }

    updatePage() {
        // Update dynamic content
        this.populateTrainingJobs();
        this.populateResearchProjects();
        this.populateMonitoring();
        this.populateLogs();
        this.populateActiveOperations();
    }

    stopAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    // Public methods for external control
    refreshPage() {
        if (this.isInitialized) {
            this.populateTeams();
            this.populateSilos();
            this.populateNetworks();
            this.populateTrainingJobs();
            this.populateResearchProjects();
            this.populateOperations();
            this.populateMonitoring();
            this.populateLogs();
        }
    }

    showNotification(title, message, type = 'info') {
        if (window.neuralDashboard) {
            window.neuralDashboard.showNotification(title, message, type);
        }
    }

    // New population methods for operations tools
    populateOperationsTools() {
        const operationsToolsGrid = document.getElementById('operations-tools-grid');
        if (!operationsToolsGrid || !window.neuralOperationsSystem) return;

        const teams = window.neuralOperationsSystem.teams;
        let html = '';

        Object.entries(teams).forEach(([teamId, team]) => {
            const teamOperations = window.neuralOperationsSystem.getTeamOperations(teamId);
            
            html += `
                <div class="team-tools-section">
                    <div class="team-tools-header">
                        <div class="team-tools-name">${team.name}</div>
                        <div class="team-tools-status">${team.status}</div>
                    </div>
                    <div class="team-tools-description">${team.responsibility}</div>
            `;

            Object.entries(teamOperations).forEach(([toolName, tool]) => {
                html += `
                    <div class="tool-card" data-team="${teamId}" data-tool="${toolName}">
                        <div class="tool-header">
                            <div class="tool-name">${tool.name}</div>
                            <div class="tool-icon">🔧</div>
                        </div>
                        <div class="tool-description">${tool.description}</div>
                        <div class="tool-parameters">Parameters: ${tool.parameters.join(', ')}</div>
                    </div>
                `;
            });

            html += '</div>';
        });

        operationsToolsGrid.innerHTML = html;
    }

    populateActiveOperations() {
        const activeOperationsGrid = document.getElementById('active-operations-grid');
        if (!activeOperationsGrid || !window.neuralOperationsSystem) return;

        const operations = window.neuralOperationsSystem.getAllActiveOperations();
        
        if (operations.length === 0) {
            activeOperationsGrid.innerHTML = '<div class="no-data">No active operations</div>';
            return;
        }

        activeOperationsGrid.innerHTML = operations.map(operation => `
            <div class="active-operation-card">
                <div class="operation-header">
                    <div class="operation-id">${operation.id}</div>
                    <div class="operation-status ${operation.status.toLowerCase()}">${operation.status}</div>
                </div>
                <div class="operation-info">
                    <div>Team: ${operation.team}</div>
                    <div>Tool: ${operation.tool}</div>
                    <div>Started: ${new Date(operation.startTime).toLocaleTimeString()}</div>
                </div>
                ${operation.status === 'RUNNING' ? `
                    <div class="operation-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${operation.progress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>${operation.progress}%</span>
                            <span>${operation.currentStep || 'Processing...'}</span>
                        </div>
                    </div>
                ` : ''}
                ${operation.result ? `
                    <div class="operation-result">
                        <strong>Result:</strong><br>
                        ${JSON.stringify(operation.result, null, 2)}
                    </div>
                ` : ''}
            </div>
        `).join('');
    }

    populateVulnerabilityDatabase() {
        const vulnerabilityDatabaseGrid = document.getElementById('vulnerability-database-grid');
        if (!vulnerabilityDatabaseGrid || !window.neuralOperationsSystem) return;

        const vulnerabilities = window.neuralOperationsSystem.getVulnerabilityDatabase();
        
        vulnerabilityDatabaseGrid.innerHTML = vulnerabilities.map(vuln => `
            <div class="vulnerability-card">
                <div class="vulnerability-header">
                    <div class="vulnerability-id">${vuln.id}</div>
                    <div class="vulnerability-severity ${vuln.severity.toLowerCase()}">${vuln.severity}</div>
                </div>
                <div class="vulnerability-title">${vuln.title}</div>
                <div class="vulnerability-description">${vuln.description}</div>
                <div class="vulnerability-details">
                    <div>CVSS Score: ${vuln.cvss_score}</div>
                    <div>Affected Models: ${vuln.affected_models.join(', ')}</div>
                    <div>Mitigation: ${vuln.mitigation}</div>
                </div>
            </div>
        `).join('');
    }

    populateAttackVectors() {
        const attackVectorsGrid = document.getElementById('attack-vectors-grid');
        if (!attackVectorsGrid || !window.neuralOperationsSystem) return;

        const attackVectors = window.neuralOperationsSystem.getAttackVectors();
        
        attackVectorsGrid.innerHTML = attackVectors.map(attack => `
            <div class="attack-vector-card">
                <div class="attack-vector-icon">⚔️</div>
                <div class="attack-vector-name">${attack.name}</div>
                <div class="attack-vector-description">${attack.description}</div>
                <div class="attack-vector-metrics">
                    <div class="attack-vector-metric">
                        <div class="attack-vector-metric-value">${attack.success_rate}%</div>
                        <div class="attack-vector-metric-label">Success Rate</div>
                    </div>
                    <div class="attack-vector-metric">
                        <div class="attack-vector-metric-value">${attack.detection_rate}%</div>
                        <div class="attack-vector-metric-label">Detection Rate</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    populateDefenseProtocols() {
        const defenseProtocolsGrid = document.getElementById('defense-protocols-grid');
        if (!defenseProtocolsGrid || !window.neuralOperationsSystem) return;

        const defenseProtocols = window.neuralOperationsSystem.getDefenseProtocols();
        
        defenseProtocolsGrid.innerHTML = defenseProtocols.map(protocol => `
            <div class="defense-protocol-card">
                <div class="defense-protocol-icon">🛡️</div>
                <div class="defense-protocol-name">${protocol.name}</div>
                <div class="defense-protocol-description">${protocol.description}</div>
                <div class="defense-protocol-effectiveness">${protocol.effectiveness}%</div>
                <div class="defense-protocol-cost">Cost: ${protocol.computational_cost}</div>
            </div>
        `).join('');
    }
}

// Initialize neural page manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.neuralPageManager = new NeuralPageManager();
}); 