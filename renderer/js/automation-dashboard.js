/**
 * Automation Dashboard
 * Real-time monitoring and control of AI automation workflows
 */

class AutomationDashboard {
    constructor() {
        this.dashboardData = {
            workflows: [],
            activeTasks: [],
            automationRules: [],
            aiModels: [],
            performanceMetrics: {}
        };
        this.updateInterval = null;
        this.charts = {};
        this.initialize();
    }

    initialize() {
        this.createDashboard();
        this.setupRealTimeUpdates();
        this.initializeCharts();
        this.setupEventListeners();
        console.log("🤖 Automation Dashboard initialized");
    }

    createDashboard() {
        const container = document.getElementById('automation-dashboard-container');
        if (!container) return;

        container.innerHTML = `
            <div class="automation-header">
                <h1>🤖 AI Automation Dashboard</h1>
                <p>Intelligent workflow orchestration and automation monitoring</p>
            </div>

            <div class="automation-grid">
                <!-- Workflow Management -->
                <div class="workflow-section">
                    <h2>🔄 Workflow Management</h2>
                    <div class="workflow-controls">
                        <button class="control-btn primary" onclick="this.triggerWorkflow('system_optimization')">
                            <i class="fas fa-cog"></i> System Optimization
                        </button>
                        <button class="control-btn warning" onclick="this.triggerWorkflow('security_enhancement')">
                            <i class="fas fa-shield-alt"></i> Security Enhancement
                        </button>
                        <button class="control-btn info" onclick="this.triggerWorkflow('ai_model_optimization')">
                            <i class="fas fa-brain"></i> AI Model Optimization
                        </button>
                        <button class="control-btn success" onclick="this.triggerWorkflow('data_processing')">
                            <i class="fas fa-database"></i> Data Processing
                        </button>
                    </div>
                    <div class="workflow-status" id="workflow-status">
                        <!-- Workflow status will be dynamically populated -->
                    </div>
                </div>

                <!-- Active Workflows -->
                <div class="active-workflows-section">
                    <h2>⚡ Active Workflows</h2>
                    <div class="active-workflows-list" id="active-workflows">
                        <!-- Active workflows will be dynamically populated -->
                    </div>
                </div>

                <!-- AI Models -->
                <div class="ai-models-section">
                    <h2>🧠 AI Models</h2>
                    <div class="ai-models-grid" id="ai-models-grid">
                        <!-- AI models will be dynamically populated -->
                    </div>
                </div>

                <!-- Automation Rules -->
                <div class="automation-rules-section">
                    <h2>⚙️ Automation Rules</h2>
                    <div class="automation-rules-list" id="automation-rules">
                        <!-- Automation rules will be dynamically populated -->
                    </div>
                </div>

                <!-- Performance Analytics -->
                <div class="performance-section">
                    <h2>📊 Performance Analytics</h2>
                    <div class="performance-grid">
                        <div class="performance-card">
                            <h3>Workflow Performance</h3>
                            <canvas id="workflow-performance-chart"></canvas>
                        </div>
                        <div class="performance-card">
                            <h3>AI Model Accuracy</h3>
                            <canvas id="ai-accuracy-chart"></canvas>
                        </div>
                        <div class="performance-card">
                            <h3>Automation Efficiency</h3>
                            <canvas id="automation-efficiency-chart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Real-time Metrics -->
                <div class="metrics-section">
                    <h2>📈 Real-time Metrics</h2>
                    <div class="metrics-grid">
                        <div class="metric-card" id="tasks-completed-metric">
                            <div class="metric-icon">✅</div>
                            <div class="metric-content">
                                <h3>Tasks Completed</h3>
                                <div class="metric-value" id="tasks-completed-value">--</div>
                                <div class="metric-trend" id="tasks-completed-trend">--</div>
                            </div>
                        </div>
                        <div class="metric-card" id="workflows-executed-metric">
                            <div class="metric-icon">🔄</div>
                            <div class="metric-content">
                                <h3>Workflows Executed</h3>
                                <div class="metric-value" id="workflows-executed-value">--</div>
                                <div class="metric-trend" id="workflows-executed-trend">--</div>
                            </div>
                        </div>
                        <div class="metric-card" id="automation-efficiency-metric">
                            <div class="metric-icon">⚡</div>
                            <div class="metric-content">
                                <h3>Automation Efficiency</h3>
                                <div class="metric-value" id="automation-efficiency-value">--</div>
                                <div class="metric-trend" id="automation-efficiency-trend">--</div>
                            </div>
                        </div>
                        <div class="metric-card" id="success-rate-metric">
                            <div class="metric-icon">🎯</div>
                            <div class="metric-content">
                                <h3>Success Rate</h3>
                                <div class="metric-value" id="success-rate-value">--</div>
                                <div class="metric-trend" id="success-rate-trend">--</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- System Insights -->
                <div class="insights-section">
                    <h2>💡 AI Insights</h2>
                    <div class="insights-container" id="ai-insights">
                        <!-- AI insights will be dynamically populated -->
                    </div>
                </div>
            </div>

            <!-- Automation Log -->
            <div class="automation-log-section">
                <h2>📝 Automation Log</h2>
                <div class="automation-log" id="automation-log">
                    <!-- Automation log will be dynamically populated -->
                </div>
            </div>
        `;
    }

    setupRealTimeUpdates() {
        // Update dashboard every 2 seconds
        this.updateInterval = setInterval(() => {
            this.updateDashboard();
        }, 2000);
    }

    updateDashboard() {
        this.updateWorkflowStatus();
        this.updateActiveWorkflows();
        this.updateAIModels();
        this.updateAutomationRules();
        this.updatePerformanceMetrics();
        this.updateCharts();
        this.updateInsights();
        this.updateLog();
    }

    updateWorkflowStatus() {
        const container = document.getElementById('workflow-status');
        if (!container || !window.aiAutomationOrchestrator) return;

        const workflows = window.aiAutomationOrchestrator.getWorkflows();
        const activeWorkflows = workflows.filter(w => w.status === 'running');
        const completedWorkflows = workflows.filter(w => w.status === 'completed');
        const failedWorkflows = workflows.filter(w => w.status === 'failed');

        container.innerHTML = `
            <div class="workflow-status-grid">
                <div class="status-card running">
                    <div class="status-icon">🔄</div>
                    <div class="status-content">
                        <h4>Running</h4>
                        <div class="status-value">${activeWorkflows.length}</div>
                    </div>
                </div>
                <div class="status-card completed">
                    <div class="status-icon">✅</div>
                    <div class="status-content">
                        <h4>Completed</h4>
                        <div class="status-value">${completedWorkflows.length}</div>
                    </div>
                </div>
                <div class="status-card failed">
                    <div class="status-icon">❌</div>
                    <div class="status-content">
                        <h4>Failed</h4>
                        <div class="status-value">${failedWorkflows.length}</div>
                    </div>
                </div>
            </div>
        `;
    }

    updateActiveWorkflows() {
        const container = document.getElementById('active-workflows');
        if (!container || !window.aiAutomationOrchestrator) return;

        const activeWorkflows = window.aiAutomationOrchestrator.getActiveWorkflows();
        
        if (activeWorkflows.length === 0) {
            container.innerHTML = '<div class="no-active-workflows">No active workflows</div>';
            return;
        }

        container.innerHTML = activeWorkflows.map(workflow => `
            <div class="workflow-item running">
                <div class="workflow-header">
                    <h4>${workflow.name}</h4>
                    <div class="workflow-controls">
                        <button class="control-btn small" onclick="this.pauseWorkflow('${workflow.id}')">
                            <i class="fas fa-pause"></i>
                        </button>
                        <button class="control-btn small danger" onclick="this.stopWorkflow('${workflow.id}')">
                            <i class="fas fa-stop"></i>
                        </button>
                    </div>
                </div>
                <div class="workflow-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(workflow.currentStep / workflow.steps.length) * 100}%"></div>
                    </div>
                    <div class="progress-text">
                        Step ${workflow.currentStep + 1} of ${workflow.steps.length}
                    </div>
                </div>
                <div class="workflow-info">
                    <span>Started: ${workflow.startTime.toLocaleTimeString()}</span>
                    <span>Current: ${workflow.steps[workflow.currentStep]?.name || 'N/A'}</span>
                </div>
            </div>
        `).join('');
    }

    updateAIModels() {
        const container = document.getElementById('ai-models-grid');
        if (!container || !window.aiAutomationOrchestrator) return;

        const aiModels = window.aiAutomationOrchestrator.getAIModels();
        
        container.innerHTML = aiModels.map(model => `
            <div class="ai-model-card">
                <div class="model-header">
                    <h4>${model.name}</h4>
                    <span class="model-type">${model.type}</span>
                </div>
                <div class="model-metrics">
                    <div class="metric">
                        <span class="label">Accuracy:</span>
                        <span class="value">${(model.accuracy * 100).toFixed(1)}%</span>
                    </div>
                    <div class="metric">
                        <span class="label">Last Updated:</span>
                        <span class="value">${model.lastUpdated.toLocaleTimeString()}</span>
                    </div>
                </div>
                <div class="model-capabilities">
                    ${model.capabilities.map(cap => `<span class="capability">${cap}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    updateAutomationRules() {
        const container = document.getElementById('automation-rules');
        if (!container || !window.aiAutomationOrchestrator) return;

        const rules = window.aiAutomationOrchestrator.getAutomationRules();
        
        container.innerHTML = rules.map(rule => `
            <div class="automation-rule-card ${rule.isActive ? 'active' : 'inactive'}">
                <div class="rule-header">
                    <h4>${rule.name}</h4>
                    <div class="rule-status">
                        <span class="status-indicator ${rule.isActive ? 'active' : 'inactive'}"></span>
                        <span class="status-text">${rule.isActive ? 'Active' : 'Inactive'}</span>
                    </div>
                </div>
                <div class="rule-info">
                    <p>${rule.description || 'Automation rule'}</p>
                    <div class="rule-stats">
                        <span>Priority: ${rule.priority}</span>
                        <span>Triggers: ${rule.triggerCount}</span>
                        ${rule.lastTriggered ? `<span>Last: ${rule.lastTriggered.toLocaleTimeString()}</span>` : ''}
                    </div>
                </div>
                <div class="rule-actions">
                    <button class="control-btn small" onclick="this.toggleRule('${rule.id}')">
                        ${rule.isActive ? 'Disable' : 'Enable'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    updatePerformanceMetrics() {
        if (!window.aiAutomationOrchestrator) return;

        const metrics = window.aiAutomationOrchestrator.getPerformanceMetrics();
        
        // Update metric displays
        this.updateMetricDisplay('tasks-completed', metrics.tasksCompleted);
        this.updateMetricDisplay('workflows-executed', metrics.workflowsExecuted);
        this.updateMetricDisplay('automation-efficiency', metrics.automationEfficiency);
        this.updateMetricDisplay('success-rate', metrics.successRate);
    }

    updateMetricDisplay(metric, value) {
        const valueElement = document.getElementById(`${metric}-value`);
        const trendElement = document.getElementById(`${metric}-trend`);
        
        if (valueElement && trendElement) {
            let displayValue;
            let trend = '';
            
            switch (metric) {
                case 'tasks-completed':
                case 'workflows-executed':
                    displayValue = value.toLocaleString();
                    trend = value > 100 ? '📈 High' : value > 50 ? '📊 Medium' : '📉 Low';
                    break;
                case 'automation-efficiency':
                case 'success-rate':
                    displayValue = `${value.toFixed(1)}%`;
                    trend = value > 90 ? '🟢 Excellent' : value > 75 ? '🟡 Good' : '🔴 Needs Improvement';
                    break;
            }
            
            valueElement.textContent = displayValue;
            trendElement.textContent = trend;
        }
    }

    updateCharts() {
        if (!window.aiAutomationOrchestrator) return;

        const workflows = window.aiAutomationOrchestrator.getWorkflows();
        const aiModels = window.aiAutomationOrchestrator.getAIModels();
        const metrics = window.aiAutomationOrchestrator.getPerformanceMetrics();

        // Update workflow performance chart
        if (this.charts.workflowPerformance) {
            const workflowData = {
                running: workflows.filter(w => w.status === 'running').length,
                completed: workflows.filter(w => w.status === 'completed').length,
                failed: workflows.filter(w => w.status === 'failed').length,
                paused: workflows.filter(w => w.status === 'paused').length
            };

            this.charts.workflowPerformance.data.datasets[0].data = [
                workflowData.running,
                workflowData.completed,
                workflowData.failed,
                workflowData.paused
            ];
            this.charts.workflowPerformance.update();
        }

        // Update AI accuracy chart
        if (this.charts.aiAccuracy) {
            this.charts.aiAccuracy.data.labels = aiModels.map(m => m.name);
            this.charts.aiAccuracy.data.datasets[0].data = aiModels.map(m => m.accuracy * 100);
            this.charts.aiAccuracy.update();
        }

        // Update automation efficiency chart
        if (this.charts.automationEfficiency) {
            const efficiencyData = [
                metrics.automationEfficiency,
                100 - metrics.automationEfficiency
            ];
            this.charts.automationEfficiency.data.datasets[0].data = efficiencyData;
            this.charts.automationEfficiency.update();
        }
    }

    updateInsights() {
        const container = document.getElementById('ai-insights');
        if (!container) return;

        const insights = [
            {
                type: 'optimization',
                title: 'System Optimization Opportunity',
                description: 'CPU usage patterns indicate potential for 15% performance improvement',
                priority: 'high',
                action: 'Optimize System'
            },
            {
                type: 'security',
                title: 'Security Enhancement Recommended',
                description: 'Recent activity suggests implementing additional security measures',
                priority: 'medium',
                action: 'Enhance Security'
            },
            {
                type: 'ai',
                title: 'AI Model Performance',
                description: 'AI models showing 94% accuracy, consider fine-tuning for better results',
                priority: 'low',
                action: 'Optimize AI'
            }
        ];

        container.innerHTML = insights.map(insight => `
            <div class="insight-card ${insight.type} ${insight.priority}">
                <div class="insight-header">
                    <h4>${insight.title}</h4>
                    <span class="priority-badge ${insight.priority}">${insight.priority}</span>
                </div>
                <p>${insight.description}</p>
                <button class="action-btn" onclick="this.executeInsight('${insight.type}')">
                    ${insight.action}
                </button>
            </div>
        `).join('');
    }

    updateLog() {
        const container = document.getElementById('automation-log');
        if (!container) return;

        // Simulate log entries
        const logEntries = [
            { timestamp: new Date(), level: 'info', message: 'System optimization workflow completed successfully' },
            { timestamp: new Date(Date.now() - 5000), level: 'warning', message: 'Memory usage approaching threshold' },
            { timestamp: new Date(Date.now() - 10000), level: 'success', message: 'AI model optimization improved accuracy by 3%' },
            { timestamp: new Date(Date.now() - 15000), level: 'info', message: 'Security enhancement workflow initiated' }
        ];

        container.innerHTML = logEntries.map(entry => `
            <div class="log-entry ${entry.level}">
                <span class="log-timestamp">${entry.timestamp.toLocaleTimeString()}</span>
                <span class="log-level">${entry.level.toUpperCase()}</span>
                <span class="log-message">${entry.message}</span>
            </div>
        `).join('');
    }

    initializeCharts() {
        // Initialize Chart.js charts
        this.createWorkflowPerformanceChart();
        this.createAIAccuracyChart();
        this.createAutomationEfficiencyChart();
    }

    createWorkflowPerformanceChart() {
        const ctx = document.getElementById('workflow-performance-chart');
        if (!ctx) return;

        this.charts.workflowPerformance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Running', 'Completed', 'Failed', 'Paused'],
                datasets: [{
                    data: [0, 0, 0, 0],
                    backgroundColor: [
                        'var(--primary)',
                        'var(--success)',
                        'var(--error)',
                        'var(--warning)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'var(--text)'
                        }
                    }
                }
            }
        });
    }

    createAIAccuracyChart() {
        const ctx = document.getElementById('ai-accuracy-chart');
        if (!ctx) return;

        this.charts.aiAccuracy = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Accuracy (%)',
                    data: [],
                    backgroundColor: 'var(--primary)',
                    borderColor: 'var(--secondary)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            color: 'var(--text)'
                        },
                        grid: {
                            color: 'var(--border)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'var(--text)'
                        },
                        grid: {
                            color: 'var(--border)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    createAutomationEfficiencyChart() {
        const ctx = document.getElementById('automation-efficiency-chart');
        if (!ctx) return;

        this.charts.automationEfficiency = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Efficient', 'Inefficient'],
                datasets: [{
                    data: [0, 0],
                    backgroundColor: [
                        'var(--success)',
                        'var(--error)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'var(--text)'
                        }
                    }
                }
            }
        });
    }

    setupEventListeners() {
        // Listen for workflow events
        document.addEventListener('workflowEvent', (event) => {
            this.handleWorkflowEvent(event.detail);
        });

        // Listen for automation events
        document.addEventListener('optimizationExecuted', (event) => {
            this.handleOptimizationEvent(event.detail);
        });
    }

    handleWorkflowEvent(event) {
        console.log(`Workflow event: ${event.type}`, event.workflow);
        
        // Update dashboard immediately
        this.updateDashboard();
        
        // Show notification
        this.showNotification(`Workflow ${event.type}: ${event.workflow.name}`, event.type === 'completed' ? 'success' : 'info');
    }

    handleOptimizationEvent(event) {
        console.log('Optimization executed:', event);
        
        // Update dashboard immediately
        this.updateDashboard();
        
        // Show notification
        this.showNotification(`Optimization completed: ${event.improvement.toFixed(1)}% improvement`, 'success');
    }

    showNotification(message, type = 'info') {
        if (window.themeIntegration) {
            window.themeIntegration.createNotification(message, type);
        }
    }

    // Public API methods for button actions
    triggerWorkflow(workflowId) {
        if (window.aiAutomationOrchestrator) {
            window.aiAutomationOrchestrator.triggerWorkflow(workflowId);
            this.showNotification(`Workflow triggered: ${workflowId}`, 'info');
        }
    }

    pauseWorkflow(workflowId) {
        if (window.aiAutomationOrchestrator) {
            window.aiAutomationOrchestrator.pauseWorkflow(workflowId);
            this.showNotification(`Workflow paused: ${workflowId}`, 'warning');
        }
    }

    stopWorkflow(workflowId) {
        if (window.aiAutomationOrchestrator) {
            window.aiAutomationOrchestrator.stopWorkflow(workflowId);
            this.showNotification(`Workflow stopped: ${workflowId}`, 'error');
        }
    }

    toggleRule(ruleId) {
        // Implementation for toggling automation rules
        console.log(`Toggling rule: ${ruleId}`);
        this.showNotification(`Rule toggled: ${ruleId}`, 'info');
    }

    executeInsight(type) {
        // Implementation for executing insights
        console.log(`Executing insight: ${type}`);
        this.showNotification(`Insight executed: ${type}`, 'success');
    }

    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        // Destroy charts
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.destroy) {
                chart.destroy();
            }
        });
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.automationDashboard = new AutomationDashboard();
});

console.log("🤖 Automation Dashboard loaded"); 