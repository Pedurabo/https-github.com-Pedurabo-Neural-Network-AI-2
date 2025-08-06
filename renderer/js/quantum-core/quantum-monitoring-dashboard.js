/**
 * Advanced Quantum Monitoring Dashboard
 * Real-time visualization and analytics for quantum processing
 */

class QuantumMonitoringDashboard {
    constructor() {
        this.updateInterval = 1000; // 1 second updates
        this.charts = {};
        this.metrics = {};
        this.alerts = [];
        this.isRunning = false;
        this.websocket = null;
        this.init();
    }

    init() {
        this.createDashboard();
        this.initializeCharts();
        this.bindEvents();
        this.startRealTimeUpdates();
        console.log('🔍 Quantum Monitoring Dashboard initialized');
    }

    createDashboard() {
        const dashboardContainer = document.createElement('div');
        dashboardContainer.id = 'quantum-monitoring-dashboard';
        dashboardContainer.className = 'monitoring-dashboard';
        
        dashboardContainer.innerHTML = `
            <div class="dashboard-header">
                <h2>🔍 Quantum Processing Monitor</h2>
                <div class="dashboard-controls">
                    <button id="start-monitoring" class="monitor-btn">▶️ Start Monitoring</button>
                    <button id="stop-monitoring" class="monitor-btn">⏹️ Stop Monitoring</button>
                    <button id="export-data" class="monitor-btn">📊 Export Data</button>
                </div>
            </div>
            
            <div class="dashboard-grid">
                <!-- Real-time Metrics -->
                <div class="metric-card">
                    <h3>⚡ System Performance</h3>
                    <div class="metric-value" id="system-fidelity">99.8%</div>
                    <div class="metric-label">State Fidelity</div>
                </div>
                
                <div class="metric-card">
                    <h3>🔗 Entanglement Level</h3>
                    <div class="metric-value" id="entanglement-level">6</div>
                    <div class="metric-label">Active Pairs</div>
                </div>
                
                <div class="metric-card">
                    <h3>⚙️ Gate Success Rate</h3>
                    <div class="metric-value" id="gate-success-rate">99.9%</div>
                    <div class="metric-label">Successful Gates</div>
                </div>
                
                <div class="metric-card">
                    <h3>🛡️ Error Corrections</h3>
                    <div class="metric-value" id="error-corrections">2</div>
                    <div class="metric-label">Applied</div>
                </div>
                
                <!-- Real-time Charts -->
                <div class="chart-container">
                    <h3>📈 Fidelity Over Time</h3>
                    <canvas id="fidelity-chart" width="400" height="200"></canvas>
                </div>
                
                <div class="chart-container">
                    <h3>🔗 Entanglement Evolution</h3>
                    <canvas id="entanglement-chart" width="400" height="200"></canvas>
                </div>
                
                <!-- Live Circuit Visualization -->
                <div class="circuit-visualization">
                    <h3>🔧 Live Circuit State</h3>
                    <div id="circuit-display" class="circuit-display">
                        <div class="qubit-lines">
                            ${Array.from({length: 4}, (_, i) => `
                                <div class="qubit-line" data-qubit="${i}">
                                    <span class="qubit-label">Q${i}</span>
                                    <div class="qubit-state">|0⟩</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <!-- Alert System -->
                <div class="alert-panel">
                    <h3>🚨 System Alerts</h3>
                    <div id="alert-list" class="alert-list">
                        <div class="alert-item info">
                            <span class="alert-icon">ℹ️</span>
                            <span class="alert-message">System monitoring active</span>
                            <span class="alert-time">${new Date().toLocaleTimeString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add to main content area
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.appendChild(dashboardContainer);
        }
    }

    initializeCharts() {
        // Initialize fidelity chart
        const fidelityCtx = document.getElementById('fidelity-chart')?.getContext('2d');
        if (fidelityCtx) {
            this.charts.fidelity = this.createLineChart(fidelityCtx, 'Fidelity', '%');
        }
        
        // Initialize entanglement chart
        const entanglementCtx = document.getElementById('entanglement-chart')?.getContext('2d');
        if (entanglementCtx) {
            this.charts.entanglement = this.createLineChart(entanglementCtx, 'Entanglement', 'Pairs');
        }
    }

    createLineChart(ctx, label, unit) {
        const chart = {
            ctx: ctx,
            data: {
                labels: [],
                datasets: [{
                    label: label,
                    data: [],
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                }]
            },
            config: {
                type: 'line',
                data: null,
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100
                        }
                    },
                    animation: {
                        duration: 0
                    }
                }
            }
        };
        
        chart.config.data = chart.data;
        return chart;
    }

    updateChart(chart, value) {
        const now = new Date().toLocaleTimeString();
        chart.data.labels.push(now);
        chart.data.datasets[0].data.push(value);
        
        // Keep only last 20 data points
        if (chart.data.labels.length > 20) {
            chart.data.labels.shift();
            chart.data.datasets[0].data.shift();
        }
        
        // Simple chart rendering (in a real implementation, use Chart.js)
        this.renderSimpleChart(chart);
    }

    renderSimpleChart(chart) {
        const ctx = chart.ctx;
        const canvas = ctx.canvas;
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw grid
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
            const y = (height / 10) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        // Draw data line
        if (chart.data.datasets[0].data.length > 1) {
            ctx.strokeStyle = chart.data.datasets[0].borderColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            chart.data.datasets[0].data.forEach((value, index) => {
                const x = (width / chart.data.datasets[0].data.length) * index;
                const y = height - (value / 100) * height;
                
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            
            ctx.stroke();
        }
    }

    bindEvents() {
        // Start monitoring button
        const startBtn = document.getElementById('start-monitoring');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startMonitoring());
        }
        
        // Stop monitoring button
        const stopBtn = document.getElementById('stop-monitoring');
        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stopMonitoring());
        }
        
        // Export data button
        const exportBtn = document.getElementById('export-data');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportMonitoringData());
        }
    }

    startMonitoring() {
        this.isRunning = true;
        this.addAlert('info', 'Real-time monitoring started');
        this.updateButtonStates();
        
        // Connect to WebSocket for real-time data
        this.connectWebSocket();
        
        console.log('🔍 Quantum monitoring started');
    }

    stopMonitoring() {
        this.isRunning = false;
        this.addAlert('warning', 'Real-time monitoring stopped');
        this.updateButtonStates();
        
        // Disconnect WebSocket
        if (this.websocket) {
            this.websocket.close();
            this.websocket = null;
        }
        
        console.log('🔍 Quantum monitoring stopped');
    }

    connectWebSocket() {
        try {
            this.websocket = new WebSocket('ws://localhost:8765');
            
            this.websocket.onopen = () => {
                this.addAlert('success', 'WebSocket connection established');
                this.requestSystemStatus();
            };
            
            this.websocket.onmessage = (event) => {
                const data = JSON.parse(event.data);
                this.handleWebSocketMessage(data);
            };
            
            this.websocket.onerror = (error) => {
                this.addAlert('error', 'WebSocket connection error');
                console.error('WebSocket error:', error);
            };
            
            this.websocket.onclose = () => {
                this.addAlert('warning', 'WebSocket connection closed');
            };
        } catch (error) {
            this.addAlert('error', 'Failed to connect to quantum processor');
            console.error('WebSocket connection failed:', error);
        }
    }

    requestSystemStatus() {
        if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
            this.websocket.send(JSON.stringify({
                type: 'get_system_status'
            }));
        }
    }

    handleWebSocketMessage(data) {
        switch (data.type) {
            case 'system_status':
                this.updateMetrics(data.data);
                break;
            case 'gate_applied':
                this.updateCircuitDisplay(data.data);
                break;
            case 'error_correction':
                this.addAlert('info', `Error correction applied: ${data.data.reason}`);
                break;
            case 'algorithm_completed':
                this.addAlert('success', `Algorithm completed: ${data.data.algorithm}`);
                break;
        }
    }

    updateMetrics(status) {
        // Update metric cards
        const fidelityElement = document.getElementById('system-fidelity');
        if (fidelityElement) {
            fidelityElement.textContent = `${(status.state_fidelity * 100).toFixed(1)}%`;
        }
        
        const entanglementElement = document.getElementById('entanglement-level');
        if (entanglementElement) {
            entanglementElement.textContent = status.entanglement_level;
        }
        
        const successRateElement = document.getElementById('gate-success-rate');
        if (successRateElement) {
            const successRate = (status.execution_stats.successful_gates / 
                               status.execution_stats.total_gates) * 100;
            successRateElement.textContent = `${successRate.toFixed(1)}%`;
        }
        
        const errorCorrectionsElement = document.getElementById('error-corrections');
        if (errorCorrectionsElement) {
            errorCorrectionsElement.textContent = status.execution_stats.error_corrections;
        }
        
        // Update charts
        if (this.charts.fidelity) {
            this.updateChart(this.charts.fidelity, status.state_fidelity * 100);
        }
        
        if (this.charts.entanglement) {
            this.updateChart(this.charts.entanglement, status.entanglement_level);
        }
        
        // Store metrics for export
        this.metrics[Date.now()] = status;
    }

    updateCircuitDisplay(circuitData) {
        const circuitDisplay = document.getElementById('circuit-display');
        if (!circuitDisplay) return;
        
        // Update qubit states based on circuit data
        if (circuitData.qubit_states) {
            circuitData.qubit_states.forEach((state, index) => {
                const qubitLine = circuitDisplay.querySelector(`[data-qubit="${index}"]`);
                if (qubitLine) {
                    const stateElement = qubitLine.querySelector('.qubit-state');
                    if (stateElement) {
                        stateElement.textContent = state;
                        stateElement.className = `qubit-state ${state.includes('1') ? 'excited' : 'ground'}`;
                    }
                }
            });
        }
    }

    addAlert(type, message) {
        const alertList = document.getElementById('alert-list');
        if (!alertList) return;
        
        const alertItem = document.createElement('div');
        alertItem.className = `alert-item ${type}`;
        alertItem.innerHTML = `
            <span class="alert-icon">${this.getAlertIcon(type)}</span>
            <span class="alert-message">${message}</span>
            <span class="alert-time">${new Date().toLocaleTimeString()}</span>
        `;
        
        alertList.appendChild(alertItem);
        
        // Keep only last 10 alerts
        while (alertList.children.length > 10) {
            alertList.removeChild(alertList.firstChild);
        }
        
        // Store alert
        this.alerts.push({
            type: type,
            message: message,
            timestamp: Date.now()
        });
    }

    getAlertIcon(type) {
        const icons = {
            'info': 'ℹ️',
            'success': '✅',
            'warning': '⚠️',
            'error': '❌'
        };
        return icons[type] || 'ℹ️';
    }

    updateButtonStates() {
        const startBtn = document.getElementById('start-monitoring');
        const stopBtn = document.getElementById('stop-monitoring');
        
        if (startBtn) {
            startBtn.disabled = this.isRunning;
        }
        
        if (stopBtn) {
            stopBtn.disabled = !this.isRunning;
        }
    }

    startRealTimeUpdates() {
        // Simulate real-time updates when WebSocket is not available
        setInterval(() => {
            if (this.isRunning && !this.websocket) {
                this.simulateMetricsUpdate();
            }
        }, this.updateInterval);
    }

    simulateMetricsUpdate() {
        // Simulate quantum processor metrics
        const simulatedStatus = {
            state_fidelity: 0.95 + Math.random() * 0.05,
            entanglement_level: Math.floor(Math.random() * 8),
            execution_stats: {
                total_gates: Math.floor(Math.random() * 1000),
                successful_gates: Math.floor(Math.random() * 950),
                error_corrections: Math.floor(Math.random() * 5)
            }
        };
        
        this.updateMetrics(simulatedStatus);
    }

    exportMonitoringData() {
        const exportData = {
            metrics: this.metrics,
            alerts: this.alerts,
            export_time: new Date().toISOString(),
            monitoring_duration: this.isRunning ? 'Active' : 'Stopped'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `quantum-monitoring-${Date.now()}.json`;
        link.click();
        
        this.addAlert('success', 'Monitoring data exported successfully');
    }

    getDashboardStats() {
        return {
            isRunning: this.isRunning,
            metricsCount: Object.keys(this.metrics).length,
            alertsCount: this.alerts.length,
            lastUpdate: this.metrics[Object.keys(this.metrics).pop()]
        };
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quantumMonitoringDashboard = new QuantumMonitoringDashboard();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuantumMonitoringDashboard;
} 