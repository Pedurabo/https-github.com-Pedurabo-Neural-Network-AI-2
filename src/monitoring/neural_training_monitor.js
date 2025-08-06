/**
 * Neural Training Monitoring System
 * Team 8: System Monitoring - Phase 1 Task
 * Real-time monitoring and observability for neural training workloads
 */

class NeuralTrainingMonitor {
    constructor() {
        this.metrics = new Map();
        this.alerts = new Map();
        this.dashboards = new Map();
        this.trainingSessions = new Map();
        this.gpuMetrics = new Map();
        this.modelMetrics = new Map();
        this.performanceMetrics = new Map();
        
        this.initializeMonitoring();
        console.log("📊 Neural Training Monitor initialized");
    }

    initializeMonitoring() {
        this.setupMetricsCollection();
        this.setupAlertingSystem();
        this.setupDashboards();
        this.setupPerformanceTracking();
        this.startMonitoring();
    }

    setupMetricsCollection() {
        // Define metrics to collect
        this.metrics.set('training_metrics', {
            accuracy: [],
            loss: [],
            learning_rate: [],
            epoch: [],
            batch_size: [],
            gradient_norm: []
        });

        this.metrics.set('gpu_metrics', {
            utilization: [],
            memory_used: [],
            memory_total: [],
            temperature: [],
            power_consumption: [],
            throughput: []
        });

        this.metrics.set('system_metrics', {
            cpu_usage: [],
            memory_usage: [],
            disk_io: [],
            network_io: [],
            storage_usage: []
        });

        this.metrics.set('model_metrics', {
            inference_latency: [],
            throughput: [],
            model_size: [],
            parameter_count: [],
            flops: []
        });
    }

    setupAlertingSystem() {
        // Define alert rules
        this.alerts.set('high_gpu_utilization', {
            name: 'High GPU Utilization',
            condition: 'gpu_utilization > 95',
            severity: 'warning',
            message: 'GPU utilization is above 95%',
            action: 'scale_up_resources'
        });

        this.alerts.set('low_accuracy', {
            name: 'Low Model Accuracy',
            condition: 'accuracy < 0.8',
            severity: 'critical',
            message: 'Model accuracy is below 80%',
            action: 'investigate_training'
        });

        this.alerts.set('high_memory_usage', {
            name: 'High Memory Usage',
            condition: 'memory_usage > 90',
            severity: 'warning',
            message: 'Memory usage is above 90%',
            action: 'optimize_memory'
        });

        this.alerts.set('training_stalled', {
            name: 'Training Stalled',
            condition: 'loss_change < 0.001 for 10 epochs',
            severity: 'critical',
            message: 'Training appears to be stalled',
            action: 'restart_training'
        });

        this.alerts.set('gpu_temperature_high', {
            name: 'High GPU Temperature',
            condition: 'gpu_temperature > 85',
            severity: 'critical',
            message: 'GPU temperature is above 85°C',
            action: 'reduce_load'
        });
    }

    setupDashboards() {
        // Define monitoring dashboards
        this.dashboards.set('training_overview', {
            name: 'Training Overview',
            description: 'High-level training metrics and status',
            panels: [
                {
                    title: 'Training Progress',
                    type: 'line',
                    metrics: ['accuracy', 'loss'],
                    refresh: '30s'
                },
                {
                    title: 'GPU Utilization',
                    type: 'gauge',
                    metrics: ['gpu_utilization'],
                    refresh: '10s'
                },
                {
                    title: 'System Resources',
                    type: 'bar',
                    metrics: ['cpu_usage', 'memory_usage'],
                    refresh: '30s'
                }
            ]
        });

        this.dashboards.set('gpu_monitoring', {
            name: 'GPU Monitoring',
            description: 'Detailed GPU metrics and performance',
            panels: [
                {
                    title: 'GPU Utilization by Device',
                    type: 'line',
                    metrics: ['gpu_utilization'],
                    refresh: '10s'
                },
                {
                    title: 'GPU Memory Usage',
                    type: 'area',
                    metrics: ['gpu_memory_used', 'gpu_memory_total'],
                    refresh: '10s'
                },
                {
                    title: 'GPU Temperature',
                    type: 'line',
                    metrics: ['gpu_temperature'],
                    refresh: '10s'
                },
                {
                    title: 'GPU Power Consumption',
                    type: 'line',
                    metrics: ['gpu_power_consumption'],
                    refresh: '10s'
                }
            ]
        });

        this.dashboards.set('model_performance', {
            name: 'Model Performance',
            description: 'Model performance and inference metrics',
            panels: [
                {
                    title: 'Model Accuracy Over Time',
                    type: 'line',
                    metrics: ['accuracy'],
                    refresh: '60s'
                },
                {
                    title: 'Inference Latency',
                    type: 'histogram',
                    metrics: ['inference_latency'],
                    refresh: '30s'
                },
                {
                    title: 'Throughput',
                    type: 'line',
                    metrics: ['throughput'],
                    refresh: '30s'
                },
                {
                    title: 'Model Size',
                    type: 'stat',
                    metrics: ['model_size'],
                    refresh: '300s'
                }
            ]
        });
    }

    setupPerformanceTracking() {
        // Performance tracking for different model types
        this.performanceMetrics.set('transformer_xl', {
            expected_accuracy: 0.95,
            expected_training_time: 7200, // 2 hours
            expected_gpu_memory: 32, // GB
            expected_throughput: 1000 // samples/sec
        });

        this.performanceMetrics.set('bert_large', {
            expected_accuracy: 0.93,
            expected_training_time: 3600, // 1 hour
            expected_gpu_memory: 16, // GB
            expected_throughput: 2000 // samples/sec
        });

        this.performanceMetrics.set('gpt3_style', {
            expected_accuracy: 0.97,
            expected_training_time: 14400, // 4 hours
            expected_gpu_memory: 64, // GB
            expected_throughput: 500 // samples/sec
        });

        this.performanceMetrics.set('resnet_152', {
            expected_accuracy: 0.91,
            expected_training_time: 1800, // 30 minutes
            expected_gpu_memory: 8, // GB
            expected_throughput: 5000 // samples/sec
        });
    }

    startMonitoring() {
        // Start real-time monitoring
        setInterval(() => {
            this.collectMetrics();
            this.checkAlerts();
            this.updateDashboards();
        }, 10000); // Every 10 seconds

        // Performance tracking
        setInterval(() => {
            this.trackPerformance();
            this.generateReports();
        }, 60000); // Every minute
    }

    collectMetrics() {
        // Simulate metrics collection
        this.collectTrainingMetrics();
        this.collectGPUMetrics();
        this.collectSystemMetrics();
        this.collectModelMetrics();
    }

    collectTrainingMetrics() {
        const trainingMetrics = this.metrics.get('training_metrics');
        
        // Simulate training metrics
        trainingMetrics.accuracy.push({
            timestamp: Date.now(),
            value: 0.85 + Math.random() * 0.1, // 85-95%
            session_id: 'training_session_001'
        });

        trainingMetrics.loss.push({
            timestamp: Date.now(),
            value: 0.1 + Math.random() * 0.2, // 0.1-0.3
            session_id: 'training_session_001'
        });

        trainingMetrics.learning_rate.push({
            timestamp: Date.now(),
            value: 0.001 * Math.pow(0.95, Math.floor(Date.now() / 60000)), // Decaying LR
            session_id: 'training_session_001'
        });

        // Keep only last 1000 data points
        Object.keys(trainingMetrics).forEach(key => {
            if (trainingMetrics[key].length > 1000) {
                trainingMetrics[key] = trainingMetrics[key].slice(-1000);
            }
        });
    }

    collectGPUMetrics() {
        const gpuMetrics = this.metrics.get('gpu_metrics');
        
        // Simulate GPU metrics for multiple devices
        for (let i = 0; i < 4; i++) {
            const deviceId = `gpu_${i}`;
            
            if (!gpuMetrics.utilization[deviceId]) {
                gpuMetrics.utilization[deviceId] = [];
            }
            
            gpuMetrics.utilization[deviceId].push({
                timestamp: Date.now(),
                value: 70 + Math.random() * 25, // 70-95%
                device_id: deviceId
            });

            gpuMetrics.memory_used[deviceId] = gpuMetrics.memory_used[deviceId] || [];
            gpuMetrics.memory_used[deviceId].push({
                timestamp: Date.now(),
                value: 12 + Math.random() * 4, // 12-16 GB
                device_id: deviceId
            });

            gpuMetrics.temperature[deviceId] = gpuMetrics.temperature[deviceId] || [];
            gpuMetrics.temperature[deviceId].push({
                timestamp: Date.now(),
                value: 65 + Math.random() * 15, // 65-80°C
                device_id: deviceId
            });
        }
    }

    collectSystemMetrics() {
        const systemMetrics = this.metrics.get('system_metrics');
        
        systemMetrics.cpu_usage.push({
            timestamp: Date.now(),
            value: 60 + Math.random() * 30, // 60-90%
            node: 'neural-node-1'
        });

        systemMetrics.memory_usage.push({
            timestamp: Date.now(),
            value: 75 + Math.random() * 20, // 75-95%
            node: 'neural-node-1'
        });

        systemMetrics.disk_io.push({
            timestamp: Date.now(),
            value: 100 + Math.random() * 200, // 100-300 MB/s
            node: 'neural-node-1'
        });
    }

    collectModelMetrics() {
        const modelMetrics = this.metrics.get('model_metrics');
        
        modelMetrics.inference_latency.push({
            timestamp: Date.now(),
            value: 50 + Math.random() * 50, // 50-100ms
            model: 'transformer_xl'
        });

        modelMetrics.throughput.push({
            timestamp: Date.now(),
            value: 800 + Math.random() * 400, // 800-1200 samples/sec
            model: 'transformer_xl'
        });
    }

    checkAlerts() {
        // Check each alert condition
        this.alerts.forEach((alert, alertId) => {
            const triggered = this.evaluateAlertCondition(alert.condition);
            
            if (triggered && !alert.active) {
                this.triggerAlert(alertId, alert);
            } else if (!triggered && alert.active) {
                this.clearAlert(alertId, alert);
            }
        });
    }

    evaluateAlertCondition(condition) {
        // Simple condition evaluation (in real implementation, use a proper expression parser)
        if (condition.includes('gpu_utilization > 95')) {
            const gpuMetrics = this.metrics.get('gpu_metrics');
            const latestUtilization = gpuMetrics.utilization['gpu_0']?.[gpuMetrics.utilization['gpu_0'].length - 1]?.value || 0;
            return latestUtilization > 95;
        }
        
        if (condition.includes('accuracy < 0.8')) {
            const trainingMetrics = this.metrics.get('training_metrics');
            const latestAccuracy = trainingMetrics.accuracy[trainingMetrics.accuracy.length - 1]?.value || 0;
            return latestAccuracy < 0.8;
        }
        
        if (condition.includes('memory_usage > 90')) {
            const systemMetrics = this.metrics.get('system_metrics');
            const latestMemory = systemMetrics.memory_usage[systemMetrics.memory_usage.length - 1]?.value || 0;
            return latestMemory > 90;
        }
        
        return false;
    }

    triggerAlert(alertId, alert) {
        alert.active = true;
        alert.triggered_at = Date.now();
        
        console.log(`🚨 Alert triggered: ${alert.name} - ${alert.message}`);
        
        // Emit alert event
        this.emit('alertTriggered', {
            alertId,
            alert,
            timestamp: Date.now()
        });
        
        // Execute alert action
        this.executeAlertAction(alert.action);
    }

    clearAlert(alertId, alert) {
        alert.active = false;
        alert.cleared_at = Date.now();
        
        console.log(`✅ Alert cleared: ${alert.name}`);
        
        // Emit alert cleared event
        this.emit('alertCleared', {
            alertId,
            alert,
            timestamp: Date.now()
        });
    }

    executeAlertAction(action) {
        switch (action) {
            case 'scale_up_resources':
                console.log('⚡ Scaling up resources...');
                this.emit('scaleResources', { direction: 'up', reason: 'high_gpu_utilization' });
                break;
            case 'investigate_training':
                console.log('🔍 Investigating training issues...');
                this.emit('investigateTraining', { reason: 'low_accuracy' });
                break;
            case 'optimize_memory':
                console.log('💾 Optimizing memory usage...');
                this.emit('optimizeMemory', { reason: 'high_memory_usage' });
                break;
            case 'restart_training':
                console.log('🔄 Restarting training...');
                this.emit('restartTraining', { reason: 'training_stalled' });
                break;
            case 'reduce_load':
                console.log('📉 Reducing GPU load...');
                this.emit('reduceLoad', { reason: 'high_temperature' });
                break;
        }
    }

    updateDashboards() {
        // Update dashboard data
        this.dashboards.forEach((dashboard, dashboardId) => {
            dashboard.lastUpdated = Date.now();
            
            // Update panel data
            dashboard.panels.forEach(panel => {
                panel.data = this.getPanelData(panel.metrics);
            });
        });
    }

    getPanelData(metrics) {
        const data = {};
        
        metrics.forEach(metric => {
            const metricData = this.metrics.get(metric.includes('gpu_') ? 'gpu_metrics' : 
                                               metric.includes('accuracy') || metric.includes('loss') ? 'training_metrics' :
                                               metric.includes('inference') || metric.includes('throughput') ? 'model_metrics' :
                                               'system_metrics');
            
            if (metricData && metricData[metric]) {
                data[metric] = metricData[metric].slice(-100); // Last 100 data points
            }
        });
        
        return data;
    }

    trackPerformance() {
        // Track performance against expected metrics
        this.performanceMetrics.forEach((expected, modelType) => {
            const current = this.getCurrentPerformance(modelType);
            const performance = this.calculatePerformanceScore(current, expected);
            
            this.performanceMetrics.get(modelType).current = current;
            this.performanceMetrics.get(modelType).score = performance;
        });
    }

    getCurrentPerformance(modelType) {
        const trainingMetrics = this.metrics.get('training_metrics');
        const modelMetrics = this.metrics.get('model_metrics');
        
        return {
            accuracy: trainingMetrics.accuracy[trainingMetrics.accuracy.length - 1]?.value || 0,
            throughput: modelMetrics.throughput[modelMetrics.throughput.length - 1]?.value || 0,
            latency: modelMetrics.inference_latency[modelMetrics.inference_latency.length - 1]?.value || 0
        };
    }

    calculatePerformanceScore(current, expected) {
        const accuracyScore = Math.min(current.accuracy / expected.expected_accuracy, 1.0);
        const throughputScore = Math.min(current.throughput / expected.expected_throughput, 1.0);
        const latencyScore = Math.min(expected.expected_throughput / current.throughput, 1.0);
        
        return (accuracyScore + throughputScore + latencyScore) / 3;
    }

    generateReports() {
        const reports = {
            training_summary: this.generateTrainingSummary(),
            gpu_summary: this.generateGPUSummary(),
            performance_summary: this.generatePerformanceSummary(),
            alerts_summary: this.generateAlertsSummary()
        };
        
        // Emit reports
        this.emit('reportsGenerated', reports);
        
        return reports;
    }

    generateTrainingSummary() {
        const trainingMetrics = this.metrics.get('training_metrics');
        const latestAccuracy = trainingMetrics.accuracy[trainingMetrics.accuracy.length - 1]?.value || 0;
        const latestLoss = trainingMetrics.loss[trainingMetrics.loss.length - 1]?.value || 0;
        
        return {
            current_accuracy: latestAccuracy,
            current_loss: latestLoss,
            training_progress: this.calculateTrainingProgress(),
            active_sessions: this.trainingSessions.size,
            total_epochs: this.calculateTotalEpochs()
        };
    }

    generateGPUSummary() {
        const gpuMetrics = this.metrics.get('gpu_metrics');
        const totalGPUs = Object.keys(gpuMetrics.utilization).length;
        const avgUtilization = this.calculateAverageGPUUtilization();
        
        return {
            total_gpus: totalGPUs,
            average_utilization: avgUtilization,
            memory_usage: this.calculateAverageGPUMemoryUsage(),
            temperature: this.calculateAverageGPUTemperature(),
            power_consumption: this.calculateAverageGPUPowerConsumption()
        };
    }

    generatePerformanceSummary() {
        const summary = {};
        
        this.performanceMetrics.forEach((metrics, modelType) => {
            summary[modelType] = {
                expected_accuracy: metrics.expected_accuracy,
                current_accuracy: metrics.current?.accuracy || 0,
                performance_score: metrics.score || 0,
                status: this.getPerformanceStatus(metrics.score || 0)
            };
        });
        
        return summary;
    }

    generateAlertsSummary() {
        const activeAlerts = Array.from(this.alerts.values()).filter(alert => alert.active);
        
        return {
            total_alerts: this.alerts.size,
            active_alerts: activeAlerts.length,
            critical_alerts: activeAlerts.filter(alert => alert.severity === 'critical').length,
            warning_alerts: activeAlerts.filter(alert => alert.severity === 'warning').length,
            alerts: activeAlerts.map(alert => ({
                name: alert.name,
                severity: alert.severity,
                message: alert.message,
                triggered_at: alert.triggered_at
            }))
        };
    }

    calculateTrainingProgress() {
        // Simulate training progress calculation
        return Math.min(0.85 + Math.random() * 0.1, 1.0); // 85-95%
    }

    calculateTotalEpochs() {
        // Simulate total epochs calculation
        return Math.floor(100 + Math.random() * 50); // 100-150 epochs
    }

    calculateAverageGPUUtilization() {
        const gpuMetrics = this.metrics.get('gpu_metrics');
        const utilizations = Object.values(gpuMetrics.utilization).flat();
        
        if (utilizations.length === 0) return 0;
        
        const sum = utilizations.reduce((total, metric) => total + metric.value, 0);
        return sum / utilizations.length;
    }

    calculateAverageGPUMemoryUsage() {
        const gpuMetrics = this.metrics.get('gpu_metrics');
        const memories = Object.values(gpuMetrics.memory_used).flat();
        
        if (memories.length === 0) return 0;
        
        const sum = memories.reduce((total, metric) => total + metric.value, 0);
        return sum / memories.length;
    }

    calculateAverageGPUTemperature() {
        const gpuMetrics = this.metrics.get('gpu_metrics');
        const temperatures = Object.values(gpuMetrics.temperature).flat();
        
        if (temperatures.length === 0) return 0;
        
        const sum = temperatures.reduce((total, metric) => total + metric.value, 0);
        return sum / temperatures.length;
    }

    calculateAverageGPUPowerConsumption() {
        // Simulate power consumption calculation
        return 200 + Math.random() * 100; // 200-300W
    }

    getPerformanceStatus(score) {
        if (score >= 0.9) return 'excellent';
        if (score >= 0.8) return 'good';
        if (score >= 0.7) return 'fair';
        return 'poor';
    }

    // Public API methods
    getMetrics() {
        return Object.fromEntries(this.metrics);
    }

    getAlerts() {
        return Object.fromEntries(this.alerts);
    }

    getDashboards() {
        return Object.fromEntries(this.dashboards);
    }

    getPerformanceMetrics() {
        return Object.fromEntries(this.performanceMetrics);
    }

    // Event emitter functionality
    emit(event, data) {
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent(event, { detail: data }));
        }
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NeuralTrainingMonitor;
} else {
    // Make available globally
    window.NeuralTrainingMonitor = NeuralTrainingMonitor;
} 