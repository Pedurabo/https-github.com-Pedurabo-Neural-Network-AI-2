/**
 * Optimization Dashboard
 * Displays production efficiency metrics and user experience improvements
 */

class OptimizationDashboard {
    constructor() {
        this.metrics = {};
        this.suggestions = [];
        this.activeTasks = [];
        this.performanceData = {};
        this.updateInterval = null;
        
        this.initializeDashboard();
        console.log("📊 Optimization Dashboard initialized");
    }

    initializeDashboard() {
        this.createDashboardElements();
        this.setupEventListeners();
        this.startMetricsUpdate();
    }

    createDashboardElements() {
        const dashboardContainer = document.createElement('div');
        dashboardContainer.id = 'optimization-dashboard';
        dashboardContainer.className = 'optimization-dashboard';
        dashboardContainer.innerHTML = `
            <div class="dashboard-header">
                <h2>🚀 Production Optimization Dashboard</h2>
                <div class="dashboard-controls">
                    <button id="refresh-metrics" class="btn btn-primary">🔄 Refresh</button>
                    <button id="auto-optimize" class="btn btn-success">🔧 Auto-Optimize</button>
                </div>
            </div>
            
            <div class="dashboard-grid">
                <div class="metric-card">
                    <h3>📈 Production Efficiency</h3>
                    <div class="metric-value" id="efficiency-score">--</div>
                    <div class="metric-label">Overall Efficiency</div>
                </div>
                
                <div class="metric-card">
                    <h3>⚡ Task Throughput</h3>
                    <div class="metric-value" id="task-throughput">--</div>
                    <div class="metric-label">Tasks/Hour</div>
                </div>
                
                <div class="metric-card">
                    <h3>🎯 Quality Score</h3>
                    <div class="metric-value" id="quality-score">--</div>
                    <div class="metric-label">Average Quality</div>
                </div>
                
                <div class="metric-card">
                    <h3>👥 User Productivity</h3>
                    <div class="metric-value" id="user-productivity">--</div>
                    <div class="metric-label">Productivity Score</div>
                </div>
            </div>
            
            <div class="dashboard-sections">
                <div class="section">
                    <h3>💡 Optimization Suggestions</h3>
                    <div id="suggestions-list" class="suggestions-container"></div>
                </div>
                
                <div class="section">
                    <h3>🔄 Active Workflows</h3>
                    <div id="active-workflows" class="workflows-container"></div>
                </div>
                
                <div class="section">
                    <h3>📊 Performance Trends</h3>
                    <canvas id="performance-chart" width="400" height="200"></canvas>
                </div>
            </div>
        `;

        // Add to main content area
        const mainContent = document.querySelector('.main-content') || document.body;
        mainContent.appendChild(dashboardContainer);
    }

    setupEventListeners() {
        document.getElementById('refresh-metrics')?.addEventListener('click', () => {
            this.refreshMetrics();
        });

        document.getElementById('auto-optimize')?.addEventListener('click', () => {
            this.triggerAutoOptimization();
        });
    }

    startMetricsUpdate() {
        this.updateInterval = setInterval(() => {
            this.updateMetrics();
        }, 5000); // Update every 5 seconds
    }

    async updateMetrics() {
        try {
            // Simulate metrics data (in real app, this would come from the backend)
            this.metrics = {
                efficiency: Math.random() * 0.3 + 0.7, // 70-100%
                throughput: Math.floor(Math.random() * 20 + 10), // 10-30 tasks/hour
                quality: Math.random() * 0.2 + 0.8, // 80-100%
                productivity: Math.random() * 0.3 + 0.7 // 70-100%
            };

            this.updateDashboardDisplay();
            this.generateSuggestions();
            this.updatePerformanceChart();
        } catch (error) {
            console.error('Error updating metrics:', error);
        }
    }

    updateDashboardDisplay() {
        const efficiencyScore = document.getElementById('efficiency-score');
        const taskThroughput = document.getElementById('task-throughput');
        const qualityScore = document.getElementById('quality-score');
        const userProductivity = document.getElementById('user-productivity');

        if (efficiencyScore) {
            efficiencyScore.textContent = `${(this.metrics.efficiency * 100).toFixed(1)}%`;
            efficiencyScore.className = `metric-value ${this.getMetricClass(this.metrics.efficiency)}`;
        }

        if (taskThroughput) {
            taskThroughput.textContent = this.metrics.throughput;
            taskThroughput.className = `metric-value ${this.getMetricClass(this.metrics.throughput / 30)}`;
        }

        if (qualityScore) {
            qualityScore.textContent = `${(this.metrics.quality * 100).toFixed(1)}%`;
            qualityScore.className = `metric-value ${this.getMetricClass(this.metrics.quality)}`;
        }

        if (userProductivity) {
            userProductivity.textContent = `${(this.metrics.productivity * 100).toFixed(1)}%`;
            userProductivity.className = `metric-value ${this.getMetricClass(this.metrics.productivity)}`;
        }
    }

    getMetricClass(value) {
        if (value >= 0.9) return 'excellent';
        if (value >= 0.8) return 'good';
        if (value >= 0.7) return 'fair';
        return 'poor';
    }

    generateSuggestions() {
        this.suggestions = [];

        // Generate suggestions based on current metrics
        if (this.metrics.efficiency < 0.85) {
            this.suggestions.push({
                type: 'efficiency',
                title: 'Optimize Workflow Efficiency',
                description: 'Consider implementing workflow automation to improve efficiency',
                priority: 'high',
                action: 'optimize_workflows'
            });
        }

        if (this.metrics.quality < 0.9) {
            this.suggestions.push({
                type: 'quality',
                title: 'Improve Quality Control',
                description: 'Implement additional quality checks and validation steps',
                priority: 'high',
                action: 'enhance_quality'
            });
        }

        if (this.metrics.throughput < 15) {
            this.suggestions.push({
                type: 'throughput',
                title: 'Increase Task Throughput',
                description: 'Consider parallel processing and batch operations',
                priority: 'medium',
                action: 'increase_throughput'
            });
        }

        if (this.metrics.productivity < 0.8) {
            this.suggestions.push({
                type: 'productivity',
                title: 'Enhance User Experience',
                description: 'Optimize interface and workflow for better user productivity',
                priority: 'medium',
                action: 'enhance_ux'
            });
        }

        this.updateSuggestionsDisplay();
    }

    updateSuggestionsDisplay() {
        const suggestionsList = document.getElementById('suggestions-list');
        if (!suggestionsList) return;

        suggestionsList.innerHTML = this.suggestions.map(suggestion => `
            <div class="suggestion-item ${suggestion.priority}">
                <div class="suggestion-header">
                    <span class="suggestion-type">${this.getSuggestionIcon(suggestion.type)}</span>
                    <span class="suggestion-title">${suggestion.title}</span>
                    <span class="suggestion-priority">${suggestion.priority}</span>
                </div>
                <div class="suggestion-description">${suggestion.description}</div>
                <button class="btn btn-sm btn-primary" onclick="optimizationDashboard.executeSuggestion('${suggestion.action}')">
                    Apply
                </button>
            </div>
        `).join('');
    }

    getSuggestionIcon(type) {
        const icons = {
            efficiency: '⚡',
            quality: '🎯',
            throughput: '📈',
            productivity: '👥'
        };
        return icons[type] || '💡';
    }

    executeSuggestion(action) {
        console.log(`Executing suggestion: ${action}`);
        
        // Simulate suggestion execution
        switch (action) {
            case 'optimize_workflows':
                this.showNotification('Workflow optimization in progress...', 'info');
                setTimeout(() => {
                    this.metrics.efficiency += 0.05;
                    this.updateDashboardDisplay();
                    this.showNotification('Workflow optimization completed!', 'success');
                }, 2000);
                break;
                
            case 'enhance_quality':
                this.showNotification('Quality enhancement in progress...', 'info');
                setTimeout(() => {
                    this.metrics.quality += 0.03;
                    this.updateDashboardDisplay();
                    this.showNotification('Quality enhancement completed!', 'success');
                }, 2000);
                break;
                
            case 'increase_throughput':
                this.showNotification('Throughput optimization in progress...', 'info');
                setTimeout(() => {
                    this.metrics.throughput += 3;
                    this.updateDashboardDisplay();
                    this.showNotification('Throughput optimization completed!', 'success');
                }, 2000);
                break;
                
            case 'enhance_ux':
                this.showNotification('UX enhancement in progress...', 'info');
                setTimeout(() => {
                    this.metrics.productivity += 0.04;
                    this.updateDashboardDisplay();
                    this.showNotification('UX enhancement completed!', 'success');
                }, 2000);
                break;
        }
    }

    updatePerformanceChart() {
        const canvas = document.getElementById('performance-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw performance trend line
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const points = [
            { x: 0, y: height * (1 - this.metrics.efficiency) },
            { x: width * 0.25, y: height * (1 - this.metrics.quality) },
            { x: width * 0.5, y: height * (1 - this.metrics.productivity) },
            { x: width * 0.75, y: height * (1 - (this.metrics.throughput / 30)) },
            { x: width, y: height * (1 - this.metrics.efficiency) }
        ];

        points.forEach((point, index) => {
            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        });

        ctx.stroke();

        // Draw performance indicators
        points.forEach(point => {
            ctx.fillStyle = '#00ff00';
            ctx.beginPath();
            ctx.arc(point.x, point.y, 4, 0, 2 * Math.PI);
            ctx.fill();
        });
    }

    triggerAutoOptimization() {
        this.showNotification('Auto-optimization started...', 'info');
        
        // Simulate auto-optimization process
        setTimeout(() => {
            this.metrics.efficiency += 0.02;
            this.metrics.quality += 0.01;
            this.metrics.throughput += 1;
            this.metrics.productivity += 0.02;
            
            this.updateDashboardDisplay();
            this.showNotification('Auto-optimization completed!', 'success');
        }, 3000);
    }

    refreshMetrics() {
        this.showNotification('Refreshing metrics...', 'info');
        this.updateMetrics();
        setTimeout(() => {
            this.showNotification('Metrics refreshed!', 'success');
        }, 1000);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Public methods for external access
    getMetrics() {
        return this.metrics;
    }

    getSuggestions() {
        return this.suggestions;
    }

    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.optimizationDashboard = new OptimizationDashboard();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OptimizationDashboard;
} 