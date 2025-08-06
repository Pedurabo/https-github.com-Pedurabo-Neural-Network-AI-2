/**
 * Quantum Page Manager
 * Handles UI interactions for the quantum processing page
 * Enhanced with theme integration
 */

class QuantumPageManager {
    constructor() {
        this.isInitialized = false;
        this.updateInterval = null;
        this.currentTheme = 'matrix';
        
        this.initializePageManager();
    }

    initializePageManager() {
        console.log('⚛️ Initializing Quantum Processing Page Manager...');
        
        // Wait for quantum processing system to be available
        this.waitForSystem();
        
        // Listen for theme changes
        this.setupThemeListener();
    }

    setupThemeListener() {
        document.addEventListener('themeChanged', (event) => {
            this.currentTheme = event.detail.theme;
            console.log(`⚛️ Quantum page theme changed to: ${this.currentTheme}`);
            this.applyThemeToQuantumElements();
        });
    }

    applyThemeToQuantumElements() {
        const theme = window.themeManager?.getCurrentTheme()?.data;
        if (!theme) return;

        // Apply theme to quantum state cards
        const quantumCards = document.querySelectorAll('.quantum-state-card');
        quantumCards.forEach(card => {
            this.applyThemeToCard(card, theme);
        });

        // Apply theme to team cards
        const teamCards = document.querySelectorAll('.team-card');
        teamCards.forEach(card => {
            this.applyThemeToCard(card, theme);
        });

        // Apply theme to pipeline phases
        const pipelinePhases = document.querySelectorAll('.pipeline-phase');
        pipelinePhases.forEach(phase => {
            this.applyThemeToPhase(phase, theme);
        });

        // Apply theme to automation controls
        const automationControls = document.querySelectorAll('.automation-controls');
        automationControls.forEach(control => {
            this.applyThemeToControl(control, theme);
        });

        // Apply quantum-specific animations
        this.applyQuantumAnimations(theme);
    }

    applyThemeToCard(card, theme) {
        if (!card || !theme) return;

        // Apply theme-specific styling
        card.style.border = `1px solid ${theme.colors['--primary']}`;
        card.style.boxShadow = theme.colors['--glow-secondary'];
        card.style.background = theme.colors['--bg-secondary'];

        // Apply theme-specific animations
        if (this.currentTheme === 'quantum') {
            card.style.animation = 'quantum-superposition 3s infinite';
        } else if (this.currentTheme === 'holographic') {
            card.style.animation = 'holographic-shimmer 2s infinite';
        } else if (this.currentTheme === 'cyberpunk') {
            card.style.animation = 'cyberpunk-pulse 2s infinite';
        } else if (this.currentTheme === 'neon') {
            card.style.animation = 'neon-flicker 1.5s infinite';
        }
    }

    applyThemeToPhase(phase, theme) {
        if (!phase || !theme) return;

        // Apply theme-specific styling
        phase.style.border = `1px solid ${theme.colors['--border']}`;
        phase.style.background = theme.colors['--bg-tertiary'];

        // Apply theme-specific effects for active phases
        if (phase.classList.contains('active')) {
            phase.style.boxShadow = theme.colors['--glow-primary'];
            phase.style.borderColor = theme.colors['--primary'];
        }
    }

    applyThemeToControl(control, theme) {
        if (!control || !theme) return;

        // Apply theme-specific styling
        control.style.background = theme.colors['--bg-surface'];
        control.style.border = `1px solid ${theme.colors['--border']}`;
    }

    applyQuantumAnimations(theme) {
        // Apply quantum-specific animations based on theme
        const quantumElements = document.querySelectorAll('.quantum-state-card, .team-card');
        
        quantumElements.forEach(element => {
            // Remove existing animations
            element.style.animation = '';
            
            // Apply theme-specific animations
            switch (this.currentTheme) {
                case 'quantum':
                    element.style.animation = 'quantum-entanglement 5s infinite';
                    break;
                case 'holographic':
                    element.style.animation = 'holographic-rotate 8s infinite';
                    break;
                case 'cyberpunk':
                    element.style.animation = 'cyberpunk-scan 4s infinite';
                    break;
                case 'neon':
                    element.style.animation = 'neon-pulse 3s infinite';
                    break;
                case 'matrix':
                    element.style.animation = 'matrix-glow 2s infinite';
                    break;
            }
        });
    }

    waitForSystem() {
        if (window.quantumProcessingSystem) {
            this.setupPage();
        } else {
            setTimeout(() => this.waitForSystem(), 100);
        }
    }

    setupPage() {
        console.log('⚛️ Setting up quantum processing page...');
        
        // Wait for quantum processing system to be available
        if (!window.quantumProcessingSystem) {
            console.log('⏳ Waiting for quantum processing system...');
            setTimeout(() => this.setupPage(), 500);
            return;
        }
        
        console.log('✅ Quantum processing system found, populating page...');
        
        this.populateQuantumState();
        this.populateDevelopmentTeams();
        this.populateProductionPipeline();
        this.populateAutomationEngine();
        this.populateMLEngine();
        this.populateAIEngine();
        this.populateLearningEngine();
        this.populateManagementTool();
        
        this.setupEventListeners();
        this.startAutoUpdate();
        
        // Apply current theme
        this.applyThemeToQuantumElements();
        
        this.isInitialized = true;
        console.log('✅ Quantum Processing Page Manager initialized');
    }

    // Method to be called when quantum page is accessed
    onPageAccess() {
        console.log('⚛️ Quantum page accessed, initializing...');
        
        if (!this.isInitialized) {
            console.log('⚛️ First time access, setting up page...');
            this.setupPage();
        } else {
            console.log('⚛️ Refreshing existing page...');
            this.refreshPage();
        }
        
        // Force immediate update
        setTimeout(() => {
            this.updatePage();
        }, 100);
    }

    populateQuantumState() {
        const quantumStateContainer = document.getElementById('quantum-state-container');
        if (!quantumStateContainer) {
            console.error('❌ Quantum state container not found');
            return;
        }

        if (!window.quantumProcessingSystem) {
            console.log('⏳ Quantum processing system not ready, showing fallback...');
            quantumStateContainer.innerHTML = `
                <div class="quantum-state-grid">
                    <div class="quantum-state-card">
                        <div class="state-header">
                            <h3>⚛️ Quantum State - Loading...</h3>
                        </div>
                        <div class="state-metrics">
                            <div class="metric">
                                <span class="metric-label">Status:</span>
                                <span class="metric-value">Initializing...</span>
                            </div>
                            <div class="metric">
                                <span class="metric-label">System:</span>
                                <span class="metric-value">Loading...</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const quantumState = window.quantumProcessingSystem.quantumState;
        
        quantumStateContainer.innerHTML = `
            <div class="quantum-state-grid">
                <div class="quantum-state-card">
                    <div class="state-header">
                        <h3>⚛️ Quantum State</h3>
                    </div>
                    <div class="state-metrics">
                        <div class="metric">
                            <span class="metric-label">Qubits:</span>
                            <span class="metric-value">${quantumState.qubits}</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">Coherence:</span>
                            <span class="metric-value">${quantumState.coherence}%</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">Entanglement:</span>
                            <span class="metric-value">${quantumState.entanglement}</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">Superposition:</span>
                            <span class="metric-value">${quantumState.superposition ? 'Active' : 'Inactive'}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Apply theme to the newly created elements
        this.applyThemeToQuantumElements();
    }

    populateDevelopmentTeams() {
        const teamsContainer = document.getElementById('development-teams-container');
        if (!teamsContainer) {
            console.error('❌ Development teams container not found');
            return;
        }

        if (!window.quantumProcessingSystem) {
            console.log('⏳ Quantum processing system not ready, showing fallback...');
            teamsContainer.innerHTML = `
                <div class="team-card">
                    <div class="team-header">
                        <div class="team-name">Loading Development Teams...</div>
                        <div class="team-performance">0%</div>
                    </div>
                    <div class="team-info">
                        <div class="team-members">👥 Initializing...</div>
                        <div class="team-expertise">System loading...</div>
                    </div>
                    <div class="team-tasks">
                        <h4>Current Tasks:</h4>
                        <ul>
                            <li class="task-item in_progress">
                                <span class="task-description">Initializing quantum processing system...</span>
                                <span class="task-progress">50.0%</span>
                            </li>
                        </ul>
                    </div>
                    <div class="team-performance-bar">
                        <div class="performance-progress" style="width: 50%"></div>
                    </div>
                </div>
            `;
            return;
        }

        const teams = window.quantumProcessingSystem.getDevelopmentTeams();
        
        teamsContainer.innerHTML = Object.entries(teams).map(([teamId, team]) => `
            <div class="team-card" data-team-id="${teamId}">
                <div class="team-header">
                    <div class="team-name">${team.name}</div>
                    <div class="team-performance">${team.performance}%</div>
                </div>
                <div class="team-info">
                    <div class="team-members">👥 ${team.members} Members</div>
                    <div class="team-expertise">${team.expertise.join(', ')}</div>
                </div>
                <div class="team-tasks">
                    <h4>Current Tasks:</h4>
                    <ul>
                        ${team.currentTasks.map(task => `
                            <li class="task-item ${task.status.toLowerCase()}">
                                <span class="task-description">${task.description}</span>
                                <span class="task-progress">${task.progress.toFixed(1)}%</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div class="team-performance-bar">
                    <div class="performance-progress" style="width: ${team.performance}%"></div>
                </div>
            </div>
        `).join('');

        // Apply theme to the newly created team cards
        this.applyThemeToQuantumElements();
    }

    populateProductionPipeline() {
        const pipelineContainer = document.getElementById('production-pipeline-container');
        if (!pipelineContainer) {
            console.error('❌ Production pipeline container not found');
            return;
        }

        if (!window.quantumProcessingSystem) {
            console.log('⏳ Quantum processing system not ready, showing fallback...');
            pipelineContainer.innerHTML = `
                <div class="pipeline-grid">
                    <div class="pipeline-phase active">
                        <div class="phase-header">
                            <h4>Initialization</h4>
                            <div class="phase-status">ACTIVE</div>
                        </div>
                        <div class="phase-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 75%"></div>
                            </div>
                            <div class="progress-text">75.0%</div>
                        </div>
                        <div class="phase-tasks">
                            <h5>Tasks:</h5>
                            <ul>
                                <li>Loading quantum processing system</li>
                                <li>Initializing components</li>
                                <li>Setting up UI</li>
                            </ul>
                        </div>
                        <div class="phase-team">
                            <strong>Team:</strong> System Initialization
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const pipeline = window.quantumProcessingSystem.getProductionPipeline();
        
        pipelineContainer.innerHTML = `
            <div class="pipeline-grid">
                ${Object.entries(pipeline).map(([phase, data]) => `
                    <div class="pipeline-phase ${data.status.toLowerCase()}">
                        <div class="phase-header">
                            <h4>${data.phase}</h4>
                            <div class="phase-status">${data.status}</div>
                        </div>
                        <div class="phase-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${data.progress}%"></div>
                            </div>
                            <div class="progress-text">${data.progress.toFixed(1)}%</div>
                        </div>
                        <div class="phase-tasks">
                            <h5>Tasks:</h5>
                            <ul>
                                ${data.tasks.map(task => `<li>${task}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="phase-team">
                            <strong>Team:</strong> ${data.team}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        // Apply theme to the newly created pipeline phases
        this.applyThemeToQuantumElements();
    }

    populateAutomationEngine() {
        const automationContainer = document.getElementById('automation-engine-container');
        if (!automationContainer) return;

        automationContainer.innerHTML = `
            <div class="automation-section">
                <h3>🤖 Quantum Automation Engine</h3>
                <div class="automation-controls">
                    <button class="btn btn-primary" onclick="executeQuantumOperation('quantum_compilation')">
                        🔧 Compile Quantum Circuit
                    </button>
                    <button class="btn btn-secondary" onclick="executeQuantumOperation('quantum_optimization')">
                        ⚡ Optimize Operations
                    </button>
                    <button class="btn btn-info" onclick="executeQuantumOperation('quantum_scheduling')">
                        📅 Schedule Resources
                    </button>
                </div>
                <div class="automation-status">
                    <div class="status-item">
                        <span class="status-label">Automated Processes:</span>
                        <span class="status-value">3 Active</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Workflows:</span>
                        <span class="status-value">2 Running</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Schedulers:</span>
                        <span class="status-value">1 Active</span>
                    </div>
                </div>
            </div>
        `;

        // Apply theme to the newly created automation controls
        this.applyThemeToQuantumElements();
    }

    populateMLEngine() {
        const mlContainer = document.getElementById('ml-engine-container');
        if (!mlContainer) return;

        mlContainer.innerHTML = `
            <div class="ml-section">
                <h3>🧠 Quantum ML Engine</h3>
                <div class="ml-controls">
                    <button class="btn btn-primary" onclick="trainQuantumModel('quantum_neural_network')">
                        🧠 Train Quantum Neural Network
                    </button>
                    <button class="btn btn-secondary" onclick="trainQuantumModel('quantum_support_vector_machine')">
                        🔍 Train Quantum SVM
                    </button>
                    <button class="btn btn-info" onclick="trainQuantumModel('quantum_clustering')">
                        🎯 Train Quantum Clustering
                    </button>
                </div>
                <div class="ml-status">
                    <div class="status-item">
                        <span class="status-label">Active Models:</span>
                        <span class="status-value">3 Ready</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Training Jobs:</span>
                        <span class="status-value">2 Running</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Algorithms:</span>
                        <span class="status-value">3 Available</span>
                    </div>
                </div>
            </div>
        `;

        // Apply theme to the newly created ML controls
        this.applyThemeToQuantumElements();
    }

    populateAIEngine() {
        const aiContainer = document.getElementById('ai-engine-container');
        if (!aiContainer) return;

        aiContainer.innerHTML = `
            <div class="ai-section">
                <h3>🤖 Quantum AI Engine</h3>
                <div class="ai-controls">
                    <button class="btn btn-primary" onclick="runAIInference('quantum_decision_tree')">
                        🌳 Run Quantum Decision Tree
                    </button>
                    <button class="btn btn-secondary" onclick="runAIInference('quantum_reinforcement_learning')">
                        🎮 Run Quantum RL
                    </button>
                    <button class="btn btn-info" onclick="runAIInference('real_time')">
                        ⚡ Real-time Inference
                    </button>
                </div>
                <div class="ai-status">
                    <div class="status-item">
                        <span class="status-label">AI Models:</span>
                        <span class="status-value">2 Active</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Inference Engines:</span>
                        <span class="status-value">1 Running</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Decision Systems:</span>
                        <span class="status-value">1 Active</span>
                    </div>
                </div>
            </div>
        `;

        // Apply theme to the newly created AI controls
        this.applyThemeToQuantumElements();
    }

    populateLearningEngine() {
        const learningContainer = document.getElementById('learning-engine-container');
        if (!learningContainer) return;

        learningContainer.innerHTML = `
            <div class="learning-section">
                <h3>♾️ Infinite Learning Engine</h3>
                <div class="learning-controls">
                    <button class="btn btn-primary" onclick="learnFromData('new_patterns')">
                        📚 Learn from Data
                    </button>
                    <button class="btn btn-secondary" onclick="learnFromData('adapt_system')">
                        🔄 Adapt System
                    </button>
                    <button class="btn btn-info" onclick="learnFromData('evolve_knowledge')">
                        🧬 Evolve Knowledge
                    </button>
                </div>
                <div class="learning-status">
                    <div class="status-item">
                        <span class="status-label">Knowledge Base:</span>
                        <span class="status-value">1 Active</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Adaptation Systems:</span>
                        <span class="status-value">1 Running</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Evolution Protocols:</span>
                        <span class="status-value">1 Active</span>
                    </div>
                </div>
            </div>
        `;

        // Apply theme to the newly created learning controls
        this.applyThemeToQuantumElements();
    }

    populateManagementTool() {
        const managementContainer = document.getElementById('management-tool-container');
        if (!managementContainer) return;

        managementContainer.innerHTML = `
            <div class="management-section">
                <h3>🛠️ Quantum Management Tool</h3>
                <div class="management-controls">
                    <button class="btn btn-primary" onclick="manageSystem('system_monitor')">
                        📊 Monitor System
                    </button>
                    <button class="btn btn-secondary" onclick="manageSystem('resource_allocator')">
                        📦 Allocate Resources
                    </button>
                    <button class="btn btn-info" onclick="manageSystem('performance_optimizer')">
                        ⚡ Optimize Performance
                    </button>
                    <button class="btn btn-warning" onclick="manageSystem('quantum_logic_gate')">
                        🔧 Apply Logic Gate
                    </button>
                    <button class="btn btn-success" onclick="manageSystem('entanglement_analyzer')">
                        🔗 Analyze Entanglement
                    </button>
                    <button class="btn btn-danger" onclick="manageSystem('quantum_state_controller')">
                        🎛️ Control State
                    </button>
                </div>
                <div class="management-status">
                    <div class="status-item">
                        <span class="status-label">Management Functions:</span>
                        <span class="status-value">3 Active</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Logical Functions:</span>
                        <span class="status-value">2 Available</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">System Controls:</span>
                        <span class="status-value">1 Active</span>
                    </div>
                </div>
            </div>
        `;

        // Apply theme to the newly created management controls
        this.applyThemeToQuantumElements();
    }

    setupEventListeners() {
        this.addTeamCardListeners();
        this.addPipelinePhaseListeners();
        this.addControlButtonListeners();
    }

    addTeamCardListeners() {
        const teamCards = document.querySelectorAll('.team-card');
        teamCards.forEach(card => {
            card.addEventListener('click', () => {
                const teamId = card.dataset.teamId;
                this.showTeamDetails(teamId);
            });
        });
    }

    addPipelinePhaseListeners() {
        const pipelinePhases = document.querySelectorAll('.pipeline-phase');
        pipelinePhases.forEach(phase => {
            phase.addEventListener('click', () => {
                const phaseName = phase.querySelector('h4').textContent;
                this.showPhaseDetails(phaseName);
            });
        });
    }

    addControlButtonListeners() {
        // Add hover effects and click feedback
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-2px)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0)';
            });
        });
    }

    showTeamDetails(teamId) {
        const teams = window.quantumProcessingSystem.getDevelopmentTeams();
        const team = teams[teamId];
        
        if (team) {
            this.showNotification(
                'Team Details',
                `${team.name}\nMembers: ${team.members}\nPerformance: ${team.performance}%\nExpertise: ${team.expertise.join(', ')}`,
                'info'
            );
        }
    }

    showPhaseDetails(phaseName) {
        const pipeline = window.quantumProcessingSystem.getProductionPipeline();
        const phase = Object.values(pipeline).find(p => p.phase === phaseName);
        
        if (phase) {
            this.showNotification(
                'Pipeline Phase Details',
                `${phase.phase}\nStatus: ${phase.status}\nProgress: ${phase.progress.toFixed(1)}%\nTeam: ${phase.team}\nTasks: ${phase.tasks.join(', ')}`,
                'info'
            );
        }
    }

    startAutoUpdate() {
        // Use RendererTaskManager to prevent infinite loops
        if (window.rendererTaskManager) {
            window.rendererTaskManager.addTask('quantum-page-update', () => {
                this.updatePage();
            }, 5000);
            window.rendererTaskManager.startTask('quantum-page-update');
        } else {
            // Fallback to setInterval
            this.updateInterval = setInterval(() => {
                this.updatePage();
            }, 5000);
        }
    }

    updatePage() {
        this.populateQuantumState();
        this.populateDevelopmentTeams();
        this.populateProductionPipeline();
    }

    stopAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    refreshPage() {
        this.updatePage();
        // Apply current theme after refresh
        this.applyThemeToQuantumElements();
    }

    showNotification(title, message, type = 'info') {
        if (window.showNotification) {
            window.showNotification(title, message, type);
        } else {
            console.log(`${title}: ${message}`);
        }
    }
}

// Global functions for quantum operations
window.executeQuantumOperation = (operationType) => {
    if (window.quantumProcessingSystem) {
        try {
            const result = window.quantumProcessingSystem.executeQuantumOperation({
                type: operationType,
                data: {}
            });
            
            if (window.showNotification) {
                window.showNotification(
                    'Quantum Operation Executed',
                    `${operationType} completed successfully`,
                    'success'
                );
            }
            
            return result;
        } catch (error) {
            if (window.showNotification) {
                window.showNotification(
                    'Operation Failed',
                    `Failed to execute ${operationType}: ${error.message}`,
                    'error'
                );
            }
        }
    }
};

window.trainQuantumModel = (algorithm) => {
    if (window.quantumProcessingSystem) {
        try {
            const result = window.quantumProcessingSystem.trainQuantumModel({
                algorithm: algorithm,
                data: {}
            });
            
            if (window.showNotification) {
                window.showNotification(
                    'Model Training Started',
                    `Training ${algorithm} model...`,
                    'info'
                );
            }
            
            return result;
        } catch (error) {
            if (window.showNotification) {
                window.showNotification(
                    'Training Failed',
                    `Failed to train ${algorithm}: ${error.message}`,
                    'error'
                );
            }
        }
    }
};

window.runAIInference = (modelType) => {
    if (window.quantumProcessingSystem) {
        try {
            const result = window.quantumProcessingSystem.runAIInference({
                model: modelType,
                input: 'sample_input'
            });
            
            if (window.showNotification) {
                window.showNotification(
                    'AI Inference Completed',
                    `${modelType} inference completed successfully`,
                    'success'
                );
            }
            
            return result;
        } catch (error) {
            if (window.showNotification) {
                window.showNotification(
                    'Inference Failed',
                    `Failed to run ${modelType} inference: ${error.message}`,
                    'error'
                );
            }
        }
    }
};

window.learnFromData = (learningType) => {
    if (window.quantumProcessingSystem) {
        try {
            const result = window.quantumProcessingSystem.learnFromData({
                type: learningType,
                data: 'sample_data'
            });
            
            if (window.showNotification) {
                window.showNotification(
                    'Learning Completed',
                    `${learningType} learning completed successfully`,
                    'success'
                );
            }
            
            return result;
        } catch (error) {
            if (window.showNotification) {
                window.showNotification(
                    'Learning Failed',
                    `Failed to learn from ${learningType}: ${error.message}`,
                    'error'
                );
            }
        }
    }
};

window.manageSystem = (commandType) => {
    if (window.quantumProcessingSystem) {
        try {
            const result = window.quantumProcessingSystem.manageSystem({
                type: commandType,
                data: {}
            });
            
            if (window.showNotification) {
                window.showNotification(
                    'System Command Executed',
                    `${commandType} command completed successfully`,
                    'success'
                );
            }
            
            return result;
        } catch (error) {
            if (window.showNotification) {
                window.showNotification(
                    'Command Failed',
                    `Failed to execute ${commandType}: ${error.message}`,
                    'error'
                );
            }
        }
    }
};

// Global functions for quantum page controls
window.refreshQuantumPage = () => {
    console.log('🔄 Manual refresh requested for quantum page');
    
    if (window.quantumPageManager) {
        window.quantumPageManager.refreshPage();
        if (window.showNotification) {
            window.showNotification('Quantum Page Refreshed', 'Page content has been refreshed', 'success');
        }
    } else {
        console.error('❌ Quantum Page Manager not found');
        if (window.showNotification) {
            window.showNotification('Error', 'Quantum Page Manager not found', 'error');
        }
    }
};

window.checkQuantumSystems = () => {
    console.log('🔍 Checking quantum systems...');
    
    const systems = {
        'Quantum Processing System': !!window.quantumProcessingSystem,
        'Quantum Page Manager': !!window.quantumPageManager,
        'System Integration Manager': !!window.systemIntegrationManager
    };
    
    console.log('📊 System Status:', systems);
    
    const statusMessage = Object.entries(systems)
        .map(([name, status]) => `${name}: ${status ? '✅ Available' : '❌ Not Found'}`)
        .join('\n');
    
    if (window.showNotification) {
        window.showNotification('System Status', statusMessage, 'info');
    }
    
    // Force refresh if systems are available
    if (systems['Quantum Processing System'] && systems['Quantum Page Manager']) {
        setTimeout(() => {
            window.quantumPageManager.refreshPage();
        }, 1000);
    }
};

// Initialize quantum page manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('⚛️ DOM loaded, initializing quantum page manager...');
    
    // Wait a bit longer for all scripts to load
    setTimeout(() => {
        window.quantumPageManager = new QuantumPageManager();
        console.log('⚛️ Quantum Page Manager created');
        
        // Check if quantum processing system is available
        if (window.quantumProcessingSystem) {
            console.log('✅ Quantum Processing System found during initialization');
        } else {
            console.log('⏳ Quantum Processing System not yet available, will wait...');
        }
    }, 3000);
});

// Also initialize when window loads
window.addEventListener('load', () => {
    console.log('⚛️ Window loaded, checking quantum systems...');
    
    if (window.quantumProcessingSystem) {
        console.log('✅ Quantum Processing System available on window load');
    }
    
    if (window.quantumPageManager) {
        console.log('✅ Quantum Page Manager available on window load');
    }
}); 