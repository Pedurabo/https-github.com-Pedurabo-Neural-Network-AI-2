/**
 * Advanced Threat Detection System
 * Enhanced security protocols for the Neural Network AI platform
 */

const { EventEmitter } = require('events');
const crypto = require('crypto');

class AdvancedThreatDetection extends EventEmitter {
    constructor() {
        super();
        this.threatPatterns = new Map();
        this.securityLogs = [];
        this.activeThreats = new Set();
        this.securityLevel = 'high';
        this.encryptionKeys = new Map();
        this.accessControl = new Map();
        this.rateLimiters = new Map();
        
        this.initializeSecurityProtocols();
        console.log("🛡️ Advanced Threat Detection System initialized");
    }

    initializeSecurityProtocols() {
        // Initialize threat patterns
        this.threatPatterns.set('brute_force', {
            pattern: /(?:failed.*login|authentication.*failed)/gi,
            threshold: 5,
            timeWindow: 300000, // 5 minutes
            severity: 'high'
        });

        this.threatPatterns.set('sql_injection', {
            pattern: /(?:union.*select|drop.*table|insert.*into)/gi,
            threshold: 1,
            timeWindow: 60000, // 1 minute
            severity: 'critical'
        });

        this.threatPatterns.set('xss_attack', {
            pattern: /(?:<script|javascript:|onload=)/gi,
            threshold: 1,
            timeWindow: 60000,
            severity: 'high'
        });

        this.threatPatterns.set('ddos_attack', {
            pattern: /(?:rapid.*requests|flood.*attack)/gi,
            threshold: 100,
            timeWindow: 60000,
            severity: 'critical'
        });

        // Initialize encryption keys
        this.generateEncryptionKeys();
        
        // Initialize access control
        this.setupAccessControl();
        
        // Initialize rate limiters
        this.setupRateLimiters();
    }

    generateEncryptionKeys() {
        const keyTypes = ['session', 'data', 'communication', 'backup'];
        
        keyTypes.forEach(type => {
            const key = crypto.randomBytes(32);
            const iv = crypto.randomBytes(16);
            this.encryptionKeys.set(type, { key, iv });
        });
        
        console.log("🔐 Encryption keys generated for all security levels");
    }

    setupAccessControl() {
        const accessLevels = {
            'admin': { permissions: ['all'], restrictions: [] },
            'user': { permissions: ['read', 'write'], restrictions: ['admin'] },
            'guest': { permissions: ['read'], restrictions: ['write', 'admin'] },
            'system': { permissions: ['all'], restrictions: [] }
        };

        Object.entries(accessLevels).forEach(([level, config]) => {
            this.accessControl.set(level, config);
        });
    }

    setupRateLimiters() {
        const rateLimits = {
            'api_calls': { max: 100, window: 60000 },
            'login_attempts': { max: 5, window: 300000 },
            'file_uploads': { max: 10, window: 60000 },
            'data_queries': { max: 50, window: 60000 }
        };

        Object.entries(rateLimits).forEach(([type, config]) => {
            this.rateLimiters.set(type, {
                ...config,
                requests: new Map(),
                blocked: new Set()
            });
        });
    }

    // Threat Detection Methods
    analyzeThreat(input, context = {}) {
        const threats = [];
        const timestamp = Date.now();

        // Check for known threat patterns
        for (const [threatType, pattern] of this.threatPatterns) {
            if (pattern.pattern.test(input)) {
                threats.push({
                    type: threatType,
                    severity: pattern.severity,
                    timestamp,
                    input: this.sanitizeInput(input),
                    context
                });
            }
        }

        // Check for behavioral anomalies
        const behavioralThreats = this.detectBehavioralAnomalies(context);
        threats.push(...behavioralThreats);

        // Log and respond to threats
        if (threats.length > 0) {
            this.handleThreats(threats);
        }

        return threats;
    }

    detectBehavioralAnomalies(context) {
        const anomalies = [];
        const { userId, ipAddress, userAgent, timestamp } = context;

        // Check for unusual access patterns
        if (this.isUnusualAccessPattern(userId, ipAddress, timestamp)) {
            anomalies.push({
                type: 'unusual_access_pattern',
                severity: 'medium',
                timestamp,
                context: { userId, ipAddress }
            });
        }

        // Check for rapid request patterns
        if (this.isRapidRequestPattern(ipAddress, timestamp)) {
            anomalies.push({
                type: 'rapid_requests',
                severity: 'high',
                timestamp,
                context: { ipAddress }
            });
        }

        return anomalies;
    }

    isUnusualAccessPattern(userId, ipAddress, timestamp) {
        // Simplified check - in real implementation, this would use ML models
        const recentLogs = this.securityLogs.filter(log => 
            log.timestamp > timestamp - 3600000 && // Last hour
            log.context.userId === userId
        );

        const uniqueIPs = new Set(recentLogs.map(log => log.context.ipAddress));
        return uniqueIPs.size > 3; // More than 3 different IPs in an hour
    }

    isRapidRequestPattern(ipAddress, timestamp) {
        const recentRequests = this.securityLogs.filter(log =>
            log.timestamp > timestamp - 60000 && // Last minute
            log.context.ipAddress === ipAddress
        );

        return recentRequests.length > 50; // More than 50 requests per minute
    }

    handleThreats(threats) {
        threats.forEach(threat => {
            this.logThreat(threat);
            this.activeThreats.add(threat.type);
            
            // Emit threat event
            this.emit('threatDetected', threat);
            
            // Apply security measures based on severity
            this.applySecurityMeasures(threat);
        });
    }

    logThreat(threat) {
        this.securityLogs.push({
            ...threat,
            id: crypto.randomUUID(),
            handled: false
        });

        console.log(`🚨 Threat detected: ${threat.type} (${threat.severity})`);
    }

    applySecurityMeasures(threat) {
        switch (threat.severity) {
            case 'critical':
                this.applyCriticalMeasures(threat);
                break;
            case 'high':
                this.applyHighMeasures(threat);
                break;
            case 'medium':
                this.applyMediumMeasures(threat);
                break;
            case 'low':
                this.applyLowMeasures(threat);
                break;
        }
    }

    applyCriticalMeasures(threat) {
        console.log(`🚨 Applying CRITICAL security measures for ${threat.type}`);
        
        // Immediate IP blocking
        this.blockIP(threat.context.ipAddress);
        
        // System lockdown
        this.lockdownSystem();
        
        // Alert administrators
        this.alertAdministrators(threat);
        
        // Backup critical data
        this.backupCriticalData();
    }

    applyHighMeasures(threat) {
        console.log(`⚠️ Applying HIGH security measures for ${threat.type}`);
        
        // Rate limiting
        this.applyRateLimit(threat.context.ipAddress);
        
        // Enhanced monitoring
        this.enhanceMonitoring(threat.context);
        
        // Session invalidation
        this.invalidateSessions(threat.context.userId);
    }

    applyMediumMeasures(threat) {
        console.log(`🔍 Applying MEDIUM security measures for ${threat.type}`);
        
        // Logging enhancement
        this.enhanceLogging(threat.context);
        
        // Warning notification
        this.sendWarning(threat.context);
    }

    applyLowMeasures(threat) {
        console.log(`📝 Applying LOW security measures for ${threat.type}`);
        
        // Standard logging
        this.logSecurityEvent(threat);
    }

    // Security Actions
    blockIP(ipAddress) {
        console.log(`🚫 Blocking IP address: ${ipAddress}`);
        this.emit('ipBlocked', { ipAddress, timestamp: Date.now() });
    }

    lockdownSystem() {
        console.log("🔒 System lockdown initiated");
        this.securityLevel = 'lockdown';
        this.emit('systemLockdown', { timestamp: Date.now() });
    }

    alertAdministrators(threat) {
        const alert = {
            type: 'security_alert',
            threat,
            timestamp: Date.now(),
            priority: 'immediate'
        };
        
        console.log("📢 Security alert sent to administrators");
        this.emit('adminAlert', alert);
    }

    backupCriticalData() {
        console.log("💾 Initiating critical data backup");
        this.emit('backupInitiated', { timestamp: Date.now() });
    }

    applyRateLimit(ipAddress) {
        console.log(`⏱️ Applying rate limit to IP: ${ipAddress}`);
        this.emit('rateLimitApplied', { ipAddress, timestamp: Date.now() });
    }

    enhanceMonitoring(context) {
        console.log("🔍 Enhanced monitoring activated");
        this.emit('monitoringEnhanced', { context, timestamp: Date.now() });
    }

    invalidateSessions(userId) {
        console.log(`🔓 Invalidating sessions for user: ${userId}`);
        this.emit('sessionsInvalidated', { userId, timestamp: Date.now() });
    }

    enhanceLogging(context) {
        console.log("📊 Enhanced logging activated");
        this.emit('loggingEnhanced', { context, timestamp: Date.now() });
    }

    sendWarning(context) {
        console.log("⚠️ Security warning sent");
        this.emit('warningSent', { context, timestamp: Date.now() });
    }

    logSecurityEvent(threat) {
        console.log(`📝 Security event logged: ${threat.type}`);
        this.emit('securityEventLogged', { threat, timestamp: Date.now() });
    }

    // Encryption and Security
    encryptData(data, type = 'data') {
        const keyData = this.encryptionKeys.get(type);
        if (!keyData) {
            throw new Error(`Encryption key not found for type: ${type}`);
        }

        const cipher = crypto.createCipheriv('aes-256-cbc', keyData.key, keyData.iv);
        let encrypted = cipher.update(JSON.stringify(data), 'utf8', 'hex');
        encrypted += cipher.final('hex');
        
        return {
            encrypted,
            iv: keyData.iv.toString('hex'),
            type
        };
    }

    decryptData(encryptedData) {
        const keyData = this.encryptionKeys.get(encryptedData.type);
        if (!keyData) {
            throw new Error(`Decryption key not found for type: ${encryptedData.type}`);
        }

        const decipher = crypto.createDecipheriv('aes-256-cbc', keyData.key, keyData.iv);
        let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        
        return JSON.parse(decrypted);
    }

    // Access Control
    checkAccess(userId, action, resource) {
        const userLevel = this.getUserAccessLevel(userId);
        const accessConfig = this.accessControl.get(userLevel);
        
        if (!accessConfig) {
            return { allowed: false, reason: 'Unknown access level' };
        }

        const hasPermission = accessConfig.permissions.includes(action) || 
                            accessConfig.permissions.includes('all');
        
        const isRestricted = accessConfig.restrictions.includes(action);

        return {
            allowed: hasPermission && !isRestricted,
            reason: isRestricted ? 'Action restricted' : hasPermission ? 'Access granted' : 'Insufficient permissions'
        };
    }

    getUserAccessLevel(userId) {
        // Simplified - in real implementation, this would check user database
        if (userId.startsWith('admin')) return 'admin';
        if (userId.startsWith('system')) return 'system';
        if (userId.startsWith('guest')) return 'guest';
        return 'user';
    }

    // Rate Limiting
    checkRateLimit(type, identifier) {
        const rateLimiter = this.rateLimiters.get(type);
        if (!rateLimiter) {
            return { allowed: true };
        }

        const now = Date.now();
        const userRequests = rateLimiter.requests.get(identifier) || [];
        
        // Remove old requests outside the time window
        const recentRequests = userRequests.filter(timestamp => 
            now - timestamp < rateLimiter.window
        );

        if (recentRequests.length >= rateLimiter.max) {
            rateLimiter.blocked.add(identifier);
            return { allowed: false, reason: 'Rate limit exceeded' };
        }

        recentRequests.push(now);
        rateLimiter.requests.set(identifier, recentRequests);
        
        return { allowed: true, remaining: rateLimiter.max - recentRequests.length };
    }

    // Utility Methods
    sanitizeInput(input) {
        // Basic input sanitization
        return input.replace(/[<>]/g, '');
    }

    getSecurityStatus() {
        return {
            securityLevel: this.securityLevel,
            activeThreats: Array.from(this.activeThreats),
            totalThreats: this.securityLogs.length,
            recentThreats: this.securityLogs.filter(log => 
                Date.now() - log.timestamp < 3600000
            ).length
        };
    }

    getSecurityLogs(limit = 100) {
        return this.securityLogs
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, limit);
    }

    clearSecurityLogs() {
        this.securityLogs = [];
        console.log("🗑️ Security logs cleared");
    }
}

module.exports = AdvancedThreatDetection; 