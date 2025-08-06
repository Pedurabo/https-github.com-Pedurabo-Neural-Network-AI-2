/**
 * Threat Intelligence Dashboard
 * Real-time threat monitoring and analysis interface
 */

class ThreatIntelligenceDashboard {
    constructor() {
        this.currentThreatLevel = 'LOW';
        this.activeThreats = [];
        this.threatHistory = [];
        this.intelligenceFeeds = [];
        this.analysisEngine = null;
        this.charts = {};
        this.updateInterval = null;
        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
        this.initializeCharts();
        this.startUpdates();
        this.loadDashboardData();
        console.log("🛡️ Threat Intelligence Dashboard initialized");
    }

    setupEventListeners() {
        // Threat level indicator
        document.getElementById('threat-level-indicator')?.addEventListener('click', () => {
            this.showThreatLevelDetails();
        });

        // Refresh button
        document.getElementById('refresh-threats')?.addEventListener('click', () => {
            this.refreshThreatData();
        });

        // Filter controls
        document.getElementById('threat-severity-filter')?.addEventListener('change', (e) => {
            this.filterThreats(e.target.value);
        });

        document.getElementById('threat-status-filter')?.addEventListener('change', (e) => {
            this.filterThreats(null, e.target.value);
        });

        // Intelligence feed controls
        document.getElementById('update-feeds')?.addEventListener('click', () => {
            this.updateIntelligenceFeeds();
        });

        // Analysis controls
        document.getElementById('run-analysis')?.addEventListener('click', () => {
            this.runThreatAnalysis();
        });

        // Response controls
        document.getElementById('execute-response')?.addEventListener('click', () => {
            this.executeResponseProtocol();
        });
    }

    startUpdates() {
        this.updateInterval = setInterval(() => {
            this.updateThreatLevel();
            this.updateActiveThreats();
            this.updateThreatMetrics();
            this.updateIntelligenceFeeds();
            this.updateAnalysisEngine();
        }, 5000); // Update every 5 seconds
    }

    loadDashboardData() {
        this.updateThreatLevel();
        this.updateActiveThreats();
        this.updateThreatMetrics();
        this.updateIntelligenceFeeds();
        this.updateAnalysisEngine();
        this.loadThreatHistory();
        this.loadIntelligenceFeeds();
    }

    updateThreatLevel() {
        // Simulate threat level updates
        const threatLevels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
        const currentIndex = threatLevels.indexOf(this.currentThreatLevel);
        const newIndex = Math.random() > 0.8 ? (currentIndex + 1) % threatLevels.length : currentIndex;
        this.currentThreatLevel = threatLevels[newIndex];

        const indicator = document.getElementById('threat-level-indicator');
        if (indicator) {
            indicator.className = `threat-level-indicator ${this.currentThreatLevel.toLowerCase()}`;
            indicator.textContent = this.currentThreatLevel;
        }

        const description = document.getElementById('threat-level-description');
        if (description) {
            description.textContent = this.getThreatLevelDescription(this.currentThreatLevel);
        }
    }

    getThreatLevelDescription(level) {
        const descriptions = {
            'LOW': 'Normal security posture - minimal threats detected',
            'MEDIUM': 'Elevated security posture - some threats detected',
            'HIGH': 'High security posture - multiple threats detected',
            'CRITICAL': 'Critical security posture - immediate action required'
        };
        return descriptions[level] || descriptions['LOW'];
    }

    updateActiveThreats() {
        // Simulate active threats
        this.activeThreats = [
            {
                id: 'THREAT-001',
                type: 'brute_force',
                severity: 'HIGH',
                confidence: 0.85,
                source: '192.168.1.100',
                timestamp: new Date(Date.now() - 300000),
                status: 'ACTIVE',
                description: 'Multiple failed login attempts detected'
            },
            {
                id: 'THREAT-002',
                type: 'sql_injection',
                severity: 'CRITICAL',
                confidence: 0.95,
                source: '10.0.0.50',
                timestamp: new Date(Date.now() - 180000),
                status: 'ACTIVE',
                description: 'SQL injection attempt detected'
            },
            {
                id: 'THREAT-003',
                type: 'malware_detection',
                severity: 'HIGH',
                confidence: 0.90,
                source: 'Internal System',
                timestamp: new Date(Date.now() - 60000),
                status: 'ACTIVE',
                description: 'Suspicious file behavior detected'
            }
        ];

        this.updateActiveThreatsDisplay();
    }

    updateActiveThreatsDisplay() {
        const container = document.getElementById('active-threats-list');
        if (!container) return;

        container.innerHTML = this.activeThreats.map(threat => `
            <div class="threat-item ${threat.severity.toLowerCase()}" data-threat-id="${threat.id}">
                <div class="threat-header">
                    <div class="threat-id">${threat.id}</div>
                    <div class="threat-severity ${threat.severity.toLowerCase()}">${threat.severity}</div>
                </div>
                <div class="threat-content">
                    <div class="threat-type">${this.getThreatTypeName(threat.type)}</div>
                    <div class="threat-description">${threat.description}</div>
                    <div class="threat-meta">
                        <span class="threat-source">Source: ${threat.source}</span>
                        <span class="threat-confidence">Confidence: ${(threat.confidence * 100).toFixed(1)}%</span>
                        <span class="threat-time">${this.formatTime(threat.timestamp)}</span>
                    </div>
                </div>
                <div class="threat-actions">
                    <button class="threat-action-btn" onclick="this.analyzeThreat('${threat.id}')">
                        <i class="fas fa-search"></i> Analyze
                    </button>
                    <button class="threat-action-btn" onclick="this.respondToThreat('${threat.id}')">
                        <i class="fas fa-shield-alt"></i> Respond
                    </button>
                    <button class="threat-action-btn" onclick="this.dismissThreat('${threat.id}')">
                        <i class="fas fa-times"></i> Dismiss
                    </button>
                </div>
            </div>
        `).join('');
    }

    getThreatTypeName(type) {
        const typeNames = {
            'brute_force': 'Brute Force Attack',
            'sql_injection': 'SQL Injection',
            'ddos_attack': 'DDoS Attack',
            'malware_detection': 'Malware Detection',
            'privilege_escalation': 'Privilege Escalation',
            'data_exfiltration': 'Data Exfiltration',
            'phishing_attempt': 'Phishing Attempt',
            'insider_threat': 'Insider Threat'
        };
        return typeNames[type] || type;
    }

    formatTime(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        
        if (minutes > 0) {
            return `${minutes}m ${seconds}s ago`;
        }
        return `${seconds}s ago`;
    }

    updateThreatMetrics() {
        // Update threat metrics
        const totalThreats = this.activeThreats.length;
        const criticalThreats = this.activeThreats.filter(t => t.severity === 'CRITICAL').length;
        const highThreats = this.activeThreats.filter(t => t.severity === 'HIGH').length;
        const avgConfidence = this.activeThreats.length > 0 
            ? this.activeThreats.reduce((sum, t) => sum + t.confidence, 0) / this.activeThreats.length 
            : 0;

        document.getElementById('total-threats').textContent = totalThreats;
        document.getElementById('critical-threats').textContent = criticalThreats;
        document.getElementById('high-threats').textContent = highThreats;
        document.getElementById('avg-confidence').textContent = `${(avgConfidence * 100).toFixed(1)}%`;

        // Update charts
        this.updateThreatCharts();
    }

    initializeCharts() {
        this.createThreatTrendChart();
        this.createThreatTypeChart();
        this.createConfidenceChart();
        this.createSeverityChart();
    }

    createThreatTrendChart() {
        const ctx = document.getElementById('threat-trend-chart');
        if (!ctx) return;

        this.charts.threatTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['1h ago', '45m ago', '30m ago', '15m ago', 'Now'],
                datasets: [{
                    label: 'Active Threats',
                    data: [2, 3, 1, 4, this.activeThreats.length],
                    borderColor: '#ff4444',
                    backgroundColor: 'rgba(255, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }

    createThreatTypeChart() {
        const ctx = document.getElementById('threat-type-chart');
        if (!ctx) return;

        const threatTypes = {};
        this.activeThreats.forEach(threat => {
            threatTypes[threat.type] = (threatTypes[threat.type] || 0) + 1;
        });

        this.charts.threatType = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(threatTypes).map(type => this.getThreatTypeName(type)),
                datasets: [{
                    data: Object.values(threatTypes),
                    backgroundColor: ['#ff4444', '#ffaa00', '#00ccff', '#00ff88', '#9c27b0']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }

    createConfidenceChart() {
        const ctx = document.getElementById('confidence-chart');
        if (!ctx) return;

        const confidenceRanges = {
            '90-100%': 0,
            '80-89%': 0,
            '70-79%': 0,
            '60-69%': 0,
            '50-59%': 0
        };

        this.activeThreats.forEach(threat => {
            const confidence = Math.floor(threat.confidence * 100);
            if (confidence >= 90) confidenceRanges['90-100%']++;
            else if (confidence >= 80) confidenceRanges['80-89%']++;
            else if (confidence >= 70) confidenceRanges['70-79%']++;
            else if (confidence >= 60) confidenceRanges['60-69%']++;
            else confidenceRanges['50-59%']++;
        });

        this.charts.confidence = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(confidenceRanges),
                datasets: [{
                    label: 'Threats by Confidence',
                    data: Object.values(confidenceRanges),
                    backgroundColor: ['#00ff88', '#00ccff', '#ffaa00', '#ff4444', '#9c27b0']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }

    createSeverityChart() {
        const ctx = document.getElementById('severity-chart');
        if (!ctx) return;

        const severityCounts = {
            'CRITICAL': this.activeThreats.filter(t => t.severity === 'CRITICAL').length,
            'HIGH': this.activeThreats.filter(t => t.severity === 'HIGH').length,
            'MEDIUM': this.activeThreats.filter(t => t.severity === 'MEDIUM').length,
            'LOW': this.activeThreats.filter(t => t.severity === 'LOW').length
        };

        this.charts.severity = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(severityCounts),
                datasets: [{
                    data: Object.values(severityCounts),
                    backgroundColor: ['#ff0000', '#ff4444', '#ffaa00', '#00ff88']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }

    updateThreatCharts() {
        // Update threat trend chart
        if (this.charts.threatTrend) {
            const newData = this.charts.threatTrend.data.datasets[0].data.slice(1);
            newData.push(this.activeThreats.length);
            this.charts.threatTrend.data.datasets[0].data = newData;
            this.charts.threatTrend.update();
        }

        // Update threat type chart
        if (this.charts.threatType) {
            const threatTypes = {};
            this.activeThreats.forEach(threat => {
                threatTypes[threat.type] = (threatTypes[threat.type] || 0) + 1;
            });
            
            this.charts.threatType.data.labels = Object.keys(threatTypes).map(type => this.getThreatTypeName(type));
            this.charts.threatType.data.datasets[0].data = Object.values(threatTypes);
            this.charts.threatType.update();
        }

        // Update confidence chart
        if (this.charts.confidence) {
            const confidenceRanges = {
                '90-100%': 0,
                '80-89%': 0,
                '70-79%': 0,
                '60-69%': 0,
                '50-59%': 0
            };

            this.activeThreats.forEach(threat => {
                const confidence = Math.floor(threat.confidence * 100);
                if (confidence >= 90) confidenceRanges['90-100%']++;
                else if (confidence >= 80) confidenceRanges['80-89%']++;
                else if (confidence >= 70) confidenceRanges['70-79%']++;
                else if (confidence >= 60) confidenceRanges['60-69%']++;
                else confidenceRanges['50-59%']++;
            });

            this.charts.confidence.data.datasets[0].data = Object.values(confidenceRanges);
            this.charts.confidence.update();
        }

        // Update severity chart
        if (this.charts.severity) {
            const severityCounts = {
                'CRITICAL': this.activeThreats.filter(t => t.severity === 'CRITICAL').length,
                'HIGH': this.activeThreats.filter(t => t.severity === 'HIGH').length,
                'MEDIUM': this.activeThreats.filter(t => t.severity === 'MEDIUM').length,
                'LOW': this.activeThreats.filter(t => t.severity === 'LOW').length
            };

            this.charts.severity.data.datasets[0].data = Object.values(severityCounts);
            this.charts.severity.update();
        }
    }

    updateIntelligenceFeeds() {
        // Simulate intelligence feed updates
        this.intelligenceFeeds = [
            {
                name: 'CVE Database',
                status: 'UPDATED',
                lastUpdate: new Date(Date.now() - 300000),
                recordCount: 185432,
                enabled: true
            },
            {
                name: 'MalwareBazaar',
                status: 'UPDATING',
                lastUpdate: new Date(Date.now() - 60000),
                recordCount: 89234,
                enabled: true
            },
            {
                name: 'AbuseIPDB',
                status: 'UPDATED',
                lastUpdate: new Date(Date.now() - 120000),
                recordCount: 45678,
                enabled: true
            },
            {
                name: 'PhishTank',
                status: 'UPDATED',
                lastUpdate: new Date(Date.now() - 90000),
                recordCount: 123456,
                enabled: true
            },
            {
                name: 'Tor Exit Nodes',
                status: 'UPDATED',
                lastUpdate: new Date(Date.now() - 180000),
                recordCount: 2345,
                enabled: true
            }
        ];

        this.updateIntelligenceFeedsDisplay();
    }

    updateIntelligenceFeedsDisplay() {
        const container = document.getElementById('intelligence-feeds-list');
        if (!container) return;

        container.innerHTML = this.intelligenceFeeds.map(feed => `
            <div class="feed-item ${feed.status.toLowerCase()}">
                <div class="feed-header">
                    <div class="feed-name">${feed.name}</div>
                    <div class="feed-status ${feed.status.toLowerCase()}">${feed.status}</div>
                </div>
                <div class="feed-content">
                    <div class="feed-meta">
                        <span class="feed-records">${feed.recordCount.toLocaleString()} records</span>
                        <span class="feed-update">Updated ${this.formatTime(feed.lastUpdate)}</span>
                    </div>
                </div>
                <div class="feed-actions">
                    <button class="feed-action-btn" onclick="this.refreshFeed('${feed.name}')">
                        <i class="fas fa-sync-alt"></i> Refresh
                    </button>
                    <button class="feed-action-btn" onclick="this.toggleFeed('${feed.name}')">
                        <i class="fas fa-${feed.enabled ? 'pause' : 'play'}"></i> ${feed.enabled ? 'Disable' : 'Enable'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    updateAnalysisEngine() {
        // Simulate analysis engine status
        this.analysisEngine = {
            status: 'ACTIVE',
            modelVersion: '2.1.0',
            accuracy: 0.94,
            falsePositiveRate: 0.03,
            lastTrained: new Date(Date.now() - 86400000), // 1 day ago
            activeAnalyses: Math.floor(Math.random() * 10) + 5
        };

        this.updateAnalysisEngineDisplay();
    }

    updateAnalysisEngineDisplay() {
        const container = document.getElementById('analysis-engine-status');
        if (!container) return;

        container.innerHTML = `
            <div class="engine-status ${this.analysisEngine.status.toLowerCase()}">
                <div class="engine-header">
                    <h3>Analysis Engine</h3>
                    <span class="status-badge ${this.analysisEngine.status.toLowerCase()}">${this.analysisEngine.status}</span>
                </div>
                <div class="engine-metrics">
                    <div class="metric">
                        <span class="metric-label">Model Version:</span>
                        <span class="metric-value">${this.analysisEngine.modelVersion}</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Accuracy:</span>
                        <span class="metric-value">${(this.analysisEngine.accuracy * 100).toFixed(1)}%</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">False Positive Rate:</span>
                        <span class="metric-value">${(this.analysisEngine.falsePositiveRate * 100).toFixed(1)}%</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Active Analyses:</span>
                        <span class="metric-value">${this.analysisEngine.activeAnalyses}</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Last Trained:</span>
                        <span class="metric-value">${this.formatTime(this.analysisEngine.lastTrained)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    loadThreatHistory() {
        // Simulate threat history
        this.threatHistory = Array.from({length: 20}, (_, i) => ({
            id: `THREAT-HIST-${i + 1}`,
            type: ['brute_force', 'sql_injection', 'ddos_attack', 'malware_detection'][Math.floor(Math.random() * 4)],
            severity: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'][Math.floor(Math.random() * 4)],
            status: ['RESOLVED', 'MITIGATED', 'ESCALATED'][Math.floor(Math.random() * 3)],
            timestamp: new Date(Date.now() - Math.random() * 86400000 * 7), // Random time in last week
            resolution: Math.random() > 0.3 ? 'Automated response' : 'Manual intervention'
        }));

        this.updateThreatHistoryDisplay();
    }

    updateThreatHistoryDisplay() {
        const container = document.getElementById('threat-history-list');
        if (!container) return;

        container.innerHTML = this.threatHistory.slice(0, 10).map(threat => `
            <div class="history-item ${threat.severity.toLowerCase()}">
                <div class="history-header">
                    <div class="history-id">${threat.id}</div>
                    <div class="history-severity ${threat.severity.toLowerCase()}">${threat.severity}</div>
                </div>
                <div class="history-content">
                    <div class="history-type">${this.getThreatTypeName(threat.type)}</div>
                    <div class="history-meta">
                        <span class="history-status">${threat.status}</span>
                        <span class="history-resolution">${threat.resolution}</span>
                        <span class="history-time">${this.formatTime(threat.timestamp)}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Action methods
    analyzeThreat(threatId) {
        console.log(`🔍 Analyzing threat: ${threatId}`);
        this.showNotification(`Analyzing threat ${threatId}...`, 'info');
    }

    respondToThreat(threatId) {
        console.log(`🛡️ Responding to threat: ${threatId}`);
        this.showNotification(`Executing response protocol for ${threatId}`, 'warning');
    }

    dismissThreat(threatId) {
        console.log(`✅ Dismissing threat: ${threatId}`);
        this.activeThreats = this.activeThreats.filter(t => t.id !== threatId);
        this.updateActiveThreatsDisplay();
        this.updateThreatMetrics();
        this.showNotification(`Threat ${threatId} dismissed`, 'success');
    }

    refreshFeed(feedName) {
        console.log(`📡 Refreshing feed: ${feedName}`);
        this.showNotification(`Refreshing ${feedName}...`, 'info');
    }

    toggleFeed(feedName) {
        console.log(`🔄 Toggling feed: ${feedName}`);
        this.showNotification(`Toggling ${feedName}`, 'info');
    }

    refreshThreatData() {
        console.log('🔄 Refreshing threat data...');
        this.loadDashboardData();
        this.showNotification('Threat data refreshed', 'success');
    }

    filterThreats(severity = null, status = null) {
        console.log(`🔍 Filtering threats - Severity: ${severity}, Status: ${status}`);
        // Implementation would filter the displayed threats
    }

    updateIntelligenceFeeds() {
        console.log('📡 Updating intelligence feeds...');
        this.showNotification('Updating intelligence feeds', 'info');
    }

    runThreatAnalysis() {
        console.log('🧠 Running threat analysis...');
        this.showNotification('Running threat analysis', 'info');
    }

    executeResponseProtocol() {
        console.log('⚡ Executing response protocol...');
        this.showNotification('Executing response protocol', 'warning');
    }

    showThreatLevelDetails() {
        console.log('📊 Showing threat level details...');
        this.showNotification(`Current threat level: ${this.currentThreatLevel}`, 'info');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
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
    window.threatIntelligenceDashboard = new ThreatIntelligenceDashboard();
});

console.log("🛡️ Threat Intelligence Dashboard loaded"); 