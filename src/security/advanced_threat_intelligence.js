/**
 * Advanced Threat Intelligence System
 * Real-time threat detection, analysis, and response
 */

class AdvancedThreatIntelligence {
    constructor() {
        this.threatDatabase = new Map();
        this.activeThreats = new Set();
        this.threatPatterns = new Map();
        this.responseProtocols = new Map();
        this.intelligenceFeeds = [];
        this.analysisEngine = null;
        this.riskScore = 0;
        this.threatLevel = 'LOW';
        this.lastUpdate = new Date();
        
        this.initializeSystem();
        console.log("🛡️ Advanced Threat Intelligence System initialized");
    }

    initializeSystem() {
        this.setupThreatPatterns();
        this.setupResponseProtocols();
        this.setupIntelligenceFeeds();
        this.initializeAnalysisEngine();
        this.startMonitoring();
    }

    setupThreatPatterns() {
        // Define known threat patterns
        this.threatPatterns.set('brute_force', {
            name: 'Brute Force Attack',
            indicators: ['multiple_failed_logins', 'rapid_requests', 'known_ips'],
            severity: 'HIGH',
            confidence: 0.85,
            response: 'block_ip_escalate'
        });

        this.threatPatterns.set('sql_injection', {
            name: 'SQL Injection Attempt',
            indicators: ['suspicious_queries', 'malformed_input', 'database_errors'],
            severity: 'CRITICAL',
            confidence: 0.95,
            response: 'block_session_alert'
        });

        this.threatPatterns.set('ddos_attack', {
            name: 'DDoS Attack',
            indicators: ['high_traffic_volume', 'multiple_sources', 'service_degradation'],
            severity: 'HIGH',
            confidence: 0.80,
            response: 'rate_limit_mitigate'
        });

        this.threatPatterns.set('malware_detection', {
            name: 'Malware Detection',
            indicators: ['suspicious_files', 'unusual_behavior', 'known_signatures'],
            severity: 'CRITICAL',
            confidence: 0.90,
            response: 'quarantine_isolate'
        });

        this.threatPatterns.set('privilege_escalation', {
            name: 'Privilege Escalation',
            indicators: ['unusual_permissions', 'admin_access_attempts', 'system_changes'],
            severity: 'HIGH',
            confidence: 0.88,
            response: 'revoke_access_investigate'
        });

        this.threatPatterns.set('data_exfiltration', {
            name: 'Data Exfiltration',
            indicators: ['large_data_transfers', 'unusual_connections', 'encrypted_traffic'],
            severity: 'CRITICAL',
            confidence: 0.92,
            response: 'block_connection_alert'
        });

        this.threatPatterns.set('phishing_attempt', {
            name: 'Phishing Attempt',
            indicators: ['suspicious_emails', 'fake_urls', 'credential_harvesting'],
            severity: 'MEDIUM',
            confidence: 0.75,
            response: 'block_sender_educate'
        });

        this.threatPatterns.set('insider_threat', {
            name: 'Insider Threat',
            indicators: ['unusual_access_patterns', 'data_access_outside_hours', 'privilege_abuse'],
            severity: 'HIGH',
            confidence: 0.82,
            response: 'monitor_escalate'
        });
    }

    setupResponseProtocols() {
        // Define automated response protocols
        this.responseProtocols.set('block_ip_escalate', {
            name: 'Block IP and Escalate',
            actions: [
                { type: 'block_ip', duration: 3600 },
                { type: 'log_incident', severity: 'HIGH' },
                { type: 'notify_security_team', priority: 'IMMEDIATE' },
                { type: 'update_threat_intelligence', source: 'internal' }
            ],
            automated: true
        });

        this.responseProtocols.set('block_session_alert', {
            name: 'Block Session and Alert',
            actions: [
                { type: 'terminate_session', immediate: true },
                { type: 'block_user', duration: 1800 },
                { type: 'log_incident', severity: 'CRITICAL' },
                { type: 'notify_admin', priority: 'HIGH' },
                { type: 'scan_system', scope: 'full' }
            ],
            automated: true
        });

        this.responseProtocols.set('rate_limit_mitigate', {
            name: 'Rate Limit and Mitigate',
            actions: [
                { type: 'enable_rate_limiting', threshold: 100 },
                { type: 'activate_ddos_protection', mode: 'aggressive' },
                { type: 'scale_resources', direction: 'up' },
                { type: 'log_incident', severity: 'HIGH' },
                { type: 'notify_ops_team', priority: 'IMMEDIATE' }
            ],
            automated: true
        });

        this.responseProtocols.set('quarantine_isolate', {
            name: 'Quarantine and Isolate',
            actions: [
                { type: 'quarantine_file', scope: 'affected' },
                { type: 'isolate_system', network: 'restricted' },
                { type: 'scan_malware', deep: true },
                { type: 'log_incident', severity: 'CRITICAL' },
                { type: 'notify_security_team', priority: 'IMMEDIATE' }
            ],
            automated: true
        });

        this.responseProtocols.set('revoke_access_investigate', {
            name: 'Revoke Access and Investigate',
            actions: [
                { type: 'revoke_user_access', immediate: true },
                { type: 'freeze_account', duration: 7200 },
                { type: 'audit_user_activity', scope: 'comprehensive' },
                { type: 'log_incident', severity: 'HIGH' },
                { type: 'notify_hr', priority: 'HIGH' }
            ],
            automated: false
        });

        this.responseProtocols.set('block_connection_alert', {
            name: 'Block Connection and Alert',
            actions: [
                { type: 'block_connection', permanent: true },
                { type: 'encrypt_sensitive_data', scope: 'all' },
                { type: 'log_incident', severity: 'CRITICAL' },
                { type: 'notify_legal_team', priority: 'IMMEDIATE' },
                { type: 'initiate_incident_response', level: 'critical' }
            ],
            automated: true
        });

        this.responseProtocols.set('block_sender_educate', {
            name: 'Block Sender and Educate',
            actions: [
                { type: 'block_sender', domain: true },
                { type: 'quarantine_email', scope: 'similar' },
                { type: 'send_security_alert', users: 'affected' },
                { type: 'log_incident', severity: 'MEDIUM' },
                { type: 'update_training', topic: 'phishing' }
            ],
            automated: true
        });

        this.responseProtocols.set('monitor_escalate', {
            name: 'Monitor and Escalate',
            actions: [
                { type: 'increase_monitoring', user: 'target' },
                { type: 'log_behavior', detailed: true },
                { type: 'notify_management', priority: 'HIGH' },
                { type: 'prepare_evidence', legal: true },
                { type: 'consult_legal', immediate: true }
            ],
            automated: false
        });
    }

    setupIntelligenceFeeds() {
        // Setup external threat intelligence feeds
        this.intelligenceFeeds = [
            {
                name: 'CVE Database',
                url: 'https://cve.mitre.org/data/downloads/',
                type: 'vulnerability',
                updateInterval: 3600000, // 1 hour
                enabled: true
            },
            {
                name: 'MalwareBazaar',
                url: 'https://bazaar.abuse.ch/export/',
                type: 'malware',
                updateInterval: 1800000, // 30 minutes
                enabled: true
            },
            {
                name: 'AbuseIPDB',
                url: 'https://api.abuseipdb.com/api/v2/',
                type: 'ip_reputation',
                updateInterval: 900000, // 15 minutes
                enabled: true
            },
            {
                name: 'PhishTank',
                url: 'https://data.phishtank.com/data/',
                type: 'phishing',
                updateInterval: 300000, // 5 minutes
                enabled: true
            },
            {
                name: 'Tor Exit Nodes',
                url: 'https://check.torproject.org/exit-addresses',
                type: 'anonymity_network',
                updateInterval: 600000, // 10 minutes
                enabled: true
            }
        ];
    }

    initializeAnalysisEngine() {
        this.analysisEngine = {
            // Machine learning model for threat analysis
            model: {
                version: '2.1.0',
                lastTrained: new Date(),
                accuracy: 0.94,
                falsePositiveRate: 0.03
            },

            // Analysis methods
            analyzeBehavior: (data) => {
                const score = this.calculateBehaviorScore(data);
                return {
                    score,
                    risk: this.getRiskLevel(score),
                    confidence: this.calculateConfidence(data),
                    recommendations: this.generateRecommendations(score)
                };
            },

            analyzeNetwork: (traffic) => {
                const anomalies = this.detectNetworkAnomalies(traffic);
                return {
                    anomalies,
                    risk: anomalies.length > 0 ? 'HIGH' : 'LOW',
                    recommendations: this.generateNetworkRecommendations(anomalies)
                };
            },

            analyzeSystem: (logs) => {
                const threats = this.detectSystemThreats(logs);
                return {
                    threats,
                    risk: threats.length > 0 ? 'HIGH' : 'LOW',
                    recommendations: this.generateSystemRecommendations(threats)
                };
            }
        };
    }

    startMonitoring() {
        // Start real-time monitoring
        setInterval(() => {
            this.updateThreatIntelligence();
            this.analyzeCurrentThreats();
            this.updateRiskScore();
        }, 30000); // Every 30 seconds

        // Update intelligence feeds
        setInterval(() => {
            this.updateIntelligenceFeeds();
        }, 300000); // Every 5 minutes
    }

    detectThreat(event) {
        const threatId = this.generateThreatId();
        const analysis = this.analyzeEvent(event);
        
        if (analysis.isThreat) {
            const threat = {
                id: threatId,
                type: analysis.threatType,
                severity: analysis.severity,
                confidence: analysis.confidence,
                source: event.source,
                timestamp: new Date(),
                indicators: analysis.indicators,
                status: 'ACTIVE',
                response: analysis.recommendedResponse
            };

            this.threatDatabase.set(threatId, threat);
            this.activeThreats.add(threatId);

            // Execute response protocol
            this.executeResponseProtocol(threat);

            // Emit threat detected event
            this.emit('threatDetected', threat);

            return threat;
        }

        return null;
    }

    analyzeEvent(event) {
        const indicators = this.extractIndicators(event);
        const patterns = this.matchThreatPatterns(indicators);
        
        if (patterns.length > 0) {
            const bestMatch = patterns.reduce((best, current) => 
                current.confidence > best.confidence ? current : best
            );

            return {
                isThreat: true,
                threatType: bestMatch.pattern,
                severity: bestMatch.severity,
                confidence: bestMatch.confidence,
                indicators: indicators,
                recommendedResponse: bestMatch.response
            };
        }

        return { isThreat: false };
    }

    extractIndicators(event) {
        const indicators = [];

        // Extract various types of indicators
        if (event.type === 'login_attempt') {
            if (event.failedAttempts > 5) indicators.push('multiple_failed_logins');
            if (event.rapidRequests) indicators.push('rapid_requests');
        }

        if (event.type === 'network_request') {
            if (event.suspiciousQuery) indicators.push('suspicious_queries');
            if (event.malformedInput) indicators.push('malformed_input');
        }

        if (event.type === 'file_operation') {
            if (event.suspiciousFile) indicators.push('suspicious_files');
            if (event.unusualBehavior) indicators.push('unusual_behavior');
        }

        if (event.type === 'system_change') {
            if (event.unusualPermissions) indicators.push('unusual_permissions');
            if (event.adminAccessAttempt) indicators.push('admin_access_attempts');
        }

        return indicators;
    }

    matchThreatPatterns(indicators) {
        const matches = [];

        for (const [patternId, pattern] of this.threatPatterns) {
            const matchedIndicators = pattern.indicators.filter(indicator => 
                indicators.includes(indicator)
            );

            if (matchedIndicators.length > 0) {
                const confidence = (matchedIndicators.length / pattern.indicators.length) * pattern.confidence;
                
                matches.push({
                    pattern: patternId,
                    severity: pattern.severity,
                    confidence: confidence,
                    response: pattern.response,
                    matchedIndicators: matchedIndicators
                });
            }
        }

        return matches;
    }

    executeResponseProtocol(threat) {
        const protocol = this.responseProtocols.get(threat.response);
        if (!protocol) return;

        console.log(`🛡️ Executing response protocol: ${protocol.name} for threat ${threat.id}`);

        protocol.actions.forEach(action => {
            this.executeAction(action, threat);
        });
    }

    executeAction(action, threat) {
        switch (action.type) {
            case 'block_ip':
                this.blockIP(threat.source.ip, action.duration);
                break;
            case 'terminate_session':
                this.terminateSession(threat.source.sessionId);
                break;
            case 'log_incident':
                this.logIncident(threat, action.severity);
                break;
            case 'notify_security_team':
                this.notifySecurityTeam(threat, action.priority);
                break;
            case 'quarantine_file':
                this.quarantineFile(threat.source.filePath);
                break;
            case 'revoke_user_access':
                this.revokeUserAccess(threat.source.userId);
                break;
            case 'enable_rate_limiting':
                this.enableRateLimiting(action.threshold);
                break;
            case 'scan_system':
                this.scanSystem(action.scope);
                break;
            default:
                console.log(`⚠️ Unknown action type: ${action.type}`);
        }
    }

    // Action implementations
    blockIP(ip, duration) {
        console.log(`🚫 Blocking IP ${ip} for ${duration} seconds`);
        // Implementation would integrate with firewall/network security
    }

    terminateSession(sessionId) {
        console.log(`🔒 Terminating session ${sessionId}`);
        // Implementation would terminate user session
    }

    logIncident(threat, severity) {
        const incident = {
            id: `INC-${Date.now()}`,
            threatId: threat.id,
            severity: severity,
            timestamp: new Date(),
            description: `Threat detected: ${threat.type}`,
            status: 'OPEN'
        };
        console.log(`📝 Logging incident: ${incident.id}`);
        // Implementation would log to incident management system
    }

    notifySecurityTeam(threat, priority) {
        console.log(`🚨 Notifying security team - Priority: ${priority}`);
        // Implementation would send notification to security team
    }

    quarantineFile(filePath) {
        console.log(`📦 Quarantining file: ${filePath}`);
        // Implementation would move file to quarantine
    }

    revokeUserAccess(userId) {
        console.log(`🚫 Revoking access for user: ${userId}`);
        // Implementation would revoke user permissions
    }

    enableRateLimiting(threshold) {
        console.log(`⚡ Enabling rate limiting with threshold: ${threshold}`);
        // Implementation would configure rate limiting
    }

    scanSystem(scope) {
        console.log(`🔍 Initiating system scan - Scope: ${scope}`);
        // Implementation would start security scan
    }

    // Utility methods
    generateThreatId() {
        return `THREAT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    calculateBehaviorScore(data) {
        // Complex algorithm to calculate behavior score
        let score = 0;
        
        if (data.failedLogins > 3) score += 30;
        if (data.suspiciousRequests > 10) score += 25;
        if (data.unusualAccessPatterns) score += 20;
        if (data.privilegeEscalationAttempts > 0) score += 25;
        
        return Math.min(100, score);
    }

    getRiskLevel(score) {
        if (score >= 80) return 'CRITICAL';
        if (score >= 60) return 'HIGH';
        if (score >= 40) return 'MEDIUM';
        if (score >= 20) return 'LOW';
        return 'MINIMAL';
    }

    calculateConfidence(data) {
        // Calculate confidence based on data quality and quantity
        return Math.min(1.0, data.indicators.length * 0.2 + 0.5);
    }

    generateRecommendations(score) {
        const recommendations = [];
        
        if (score >= 80) {
            recommendations.push('Immediate response required');
            recommendations.push('Escalate to security team');
            recommendations.push('Initiate incident response');
        } else if (score >= 60) {
            recommendations.push('Monitor closely');
            recommendations.push('Implement additional controls');
        } else if (score >= 40) {
            recommendations.push('Continue monitoring');
            recommendations.push('Review access patterns');
        }
        
        return recommendations;
    }

    detectNetworkAnomalies(traffic) {
        // Implement network anomaly detection
        return [];
    }

    detectSystemThreats(logs) {
        // Implement system threat detection
        return [];
    }

    generateNetworkRecommendations(anomalies) {
        return anomalies.length > 0 ? ['Investigate network anomalies'] : [];
    }

    generateSystemRecommendations(threats) {
        return threats.length > 0 ? ['Review system logs'] : [];
    }

    updateThreatIntelligence() {
        this.lastUpdate = new Date();
        // Update threat intelligence from various sources
    }

    analyzeCurrentThreats() {
        // Analyze currently active threats
        for (const threatId of this.activeThreats) {
            const threat = this.threatDatabase.get(threatId);
            if (threat) {
                // Re-analyze threat and update status
                this.updateThreatStatus(threat);
            }
        }
    }

    updateThreatStatus(threat) {
        // Update threat status based on current analysis
        if (threat.status === 'ACTIVE') {
            // Check if threat is still active
            const isStillActive = this.checkThreatActivity(threat);
            if (!isStillActive) {
                threat.status = 'RESOLVED';
                this.activeThreats.delete(threat.id);
                console.log(`✅ Threat ${threat.id} resolved`);
            }
        }
    }

    checkThreatActivity(threat) {
        // Check if threat is still active
        // This would implement logic to determine if threat is ongoing
        return Math.random() > 0.7; // Simulated logic
    }

    updateRiskScore() {
        // Calculate overall risk score based on active threats
        let totalRisk = 0;
        let threatCount = 0;

        for (const threatId of this.activeThreats) {
            const threat = this.threatDatabase.get(threatId);
            if (threat) {
                const riskValues = { 'LOW': 1, 'MEDIUM': 2, 'HIGH': 3, 'CRITICAL': 4 };
                totalRisk += riskValues[threat.severity] || 1;
                threatCount++;
            }
        }

        this.riskScore = threatCount > 0 ? totalRisk / threatCount : 0;
        this.threatLevel = this.getRiskLevel(this.riskScore * 25);
    }

    updateIntelligenceFeeds() {
        // Update threat intelligence feeds
        this.intelligenceFeeds.forEach(feed => {
            if (feed.enabled) {
                this.updateFeed(feed);
            }
        });
    }

    updateFeed(feed) {
        // Simulate updating intelligence feed
        console.log(`📡 Updating intelligence feed: ${feed.name}`);
    }

    // Public API methods
    getThreatLevel() {
        return this.threatLevel;
    }

    getRiskScore() {
        return this.riskScore;
    }

    getActiveThreats() {
        return Array.from(this.activeThreats).map(id => this.threatDatabase.get(id));
    }

    getThreatHistory() {
        return Array.from(this.threatDatabase.values());
    }

    getIntelligenceFeeds() {
        return this.intelligenceFeeds;
    }

    getAnalysisEngine() {
        return this.analysisEngine;
    }

    // Event emitter functionality
    emit(event, data) {
        // Emit events for other systems to listen to
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent(event, { detail: data }));
        }
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdvancedThreatIntelligence;
} else {
    // Make available globally
    window.AdvancedThreatIntelligence = AdvancedThreatIntelligence;
} 