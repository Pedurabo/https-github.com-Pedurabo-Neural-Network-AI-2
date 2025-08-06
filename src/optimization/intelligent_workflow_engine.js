/**
 * Intelligent Workflow Engine
 * Learns from user behavior and automatically optimizes processes
 */

const EventEmitter = require('events');

class IntelligentWorkflowEngine extends EventEmitter {
    constructor() {
        super();
        this.workflowPatterns = new Map();
        this.userBehaviorData = new Map();
        this.optimizationHistory = new Map();
        this.learningEnabled = true;
        this.autoOptimizationEnabled = true;
        this.patternThreshold = 3; // Minimum occurrences to consider a pattern
        
        this.initializeEngine();
        console.log("🧠 Intelligent Workflow Engine initialized");
    }

    initializeEngine() {
        // Initialize with common workflow patterns
        this.workflowPatterns.set('neural_analysis_workflow', {
            id: 'neural_analysis_workflow',
            name: 'Neural Analysis Workflow',
            steps: [
                { id: 'data_prep', name: 'Data Preparation', avgTime: 45, successRate: 0.95 },
                { id: 'model_training', name: 'Model Training', avgTime: 180, successRate: 0.88 },
                { id: 'validation', name: 'Model Validation', avgTime: 60, successRate: 0.92 },
                { id: 'deployment', name: 'Model Deployment', avgTime: 30, successRate: 0.98 }
            ],
            totalAvgTime: 315,
            successRate: 0.93,
            usageCount: 0,
            lastOptimized: null
        });

        this.workflowPatterns.set('security_audit_workflow', {
            id: 'security_audit_workflow',
            name: 'Security Audit Workflow',
            steps: [
                { id: 'vulnerability_scan', name: 'Vulnerability Scan', avgTime: 120, successRate: 0.96 },
                { id: 'penetration_test', name: 'Penetration Testing', avgTime: 240, successRate: 0.85 },
                { id: 'risk_assessment', name: 'Risk Assessment', avgTime: 90, successRate: 0.94 },
                { id: 'report_generation', name: 'Report Generation', avgTime: 45, successRate: 0.99 }
            ],
            totalAvgTime: 495,
            successRate: 0.94,
            usageCount: 0,
            lastOptimized: null
        });
    }

    // User Behavior Learning
    recordUserAction(userId, action, context) {
        if (!this.userBehaviorData.has(userId)) {
            this.userBehaviorData.set(userId, {
                actions: [],
                patterns: new Map(),
                preferences: {},
                lastActivity: new Date()
            });
        }

        const userData = this.userBehaviorData.get(userId);
        const actionRecord = {
            action,
            context,
            timestamp: new Date(),
            duration: context.duration || 0,
            success: context.success !== false,
            efficiency: context.efficiency || 1.0
        };

        userData.actions.push(actionRecord);
        userData.lastActivity = new Date();

        // Analyze for patterns
        this.analyzeUserPatterns(userId);
        
        this.emit('userActionRecorded', { userId, actionRecord });
        return actionRecord;
    }

    analyzeUserPatterns(userId) {
        const userData = this.userBehaviorData.get(userId);
        if (!userData || userData.actions.length < 5) return;

        const recentActions = userData.actions.slice(-20); // Last 20 actions
        const patterns = this.findActionPatterns(recentActions);
        
        patterns.forEach(pattern => {
            const patternKey = pattern.sequence.join('->');
            if (!userData.patterns.has(patternKey)) {
                userData.patterns.set(patternKey, {
                    sequence: pattern.sequence,
                    frequency: 0,
                    avgEfficiency: 0,
                    lastUsed: null
                });
            }

            const existingPattern = userData.patterns.get(patternKey);
            existingPattern.frequency++;
            existingPattern.avgEfficiency = (existingPattern.avgEfficiency + pattern.efficiency) / 2;
            existingPattern.lastUsed = new Date();
        });

        // Suggest optimizations based on patterns
        this.suggestOptimizations(userId);
    }

    findActionPatterns(actions) {
        const patterns = [];
        const minPatternLength = 2;
        const maxPatternLength = 5;

        for (let length = minPatternLength; length <= maxPatternLength; length++) {
            for (let i = 0; i <= actions.length - length; i++) {
                const sequence = actions.slice(i, i + length).map(a => a.action);
                const efficiency = actions.slice(i, i + length).reduce((sum, a) => sum + a.efficiency, 0) / length;
                
                patterns.push({
                    sequence,
                    efficiency,
                    startIndex: i,
                    endIndex: i + length - 1
                });
            }
        }

        return patterns;
    }

    // Workflow Optimization
    optimizeWorkflow(workflowId, optimizationData = {}) {
        const workflow = this.workflowPatterns.get(workflowId);
        if (!workflow) {
            throw new Error(`Workflow not found: ${workflowId}`);
        }

        const optimization = {
            id: `opt_${Date.now()}`,
            workflowId,
            timestamp: new Date(),
            originalSteps: [...workflow.steps],
            optimizations: [],
            performanceGain: 0
        };

        // Analyze each step for optimization opportunities
        workflow.steps.forEach((step, index) => {
            const stepOptimization = this.optimizeStep(step, optimizationData);
            if (stepOptimization) {
                optimization.optimizations.push({
                    stepIndex: index,
                    stepId: step.id,
                    ...stepOptimization
                });
            }
        });

        // Apply optimizations
        optimization.optimizations.forEach(opt => {
            const step = workflow.steps[opt.stepIndex];
            if (opt.estimatedTimeReduction) {
                step.avgTime = Math.max(step.avgTime * (1 - opt.estimatedTimeReduction), 10);
            }
            if (opt.successRateImprovement) {
                step.successRate = Math.min(step.successRate + opt.successRateImprovement, 1.0);
            }
        });

        // Recalculate workflow metrics
        workflow.totalAvgTime = workflow.steps.reduce((sum, step) => sum + step.avgTime, 0);
        workflow.successRate = workflow.steps.reduce((sum, step) => sum + step.successRate, 0) / workflow.steps.length;
        workflow.lastOptimized = new Date();

        // Record optimization
        this.optimizationHistory.set(optimization.id, optimization);
        
        this.emit('workflowOptimized', { workflow, optimization });
        console.log(`🔧 Workflow optimized: ${workflow.name} - Time: ${workflow.totalAvgTime}s, Success: ${(workflow.successRate * 100).toFixed(1)}%`);
        
        return optimization;
    }

    optimizeStep(step, optimizationData) {
        const optimization = {};

        // Time optimization based on historical data
        if (step.avgTime > 60) {
            optimization.estimatedTimeReduction = 0.15; // 15% reduction for long steps
            optimization.reason = 'Long execution time detected';
        }

        // Success rate optimization
        if (step.successRate < 0.9) {
            optimization.successRateImprovement = 0.05; // 5% improvement
            optimization.reason = 'Low success rate detected';
        }

        // Parallel processing opportunities
        if (optimizationData.parallelProcessing && step.avgTime > 120) {
            optimization.parallelProcessing = true;
            optimization.estimatedTimeReduction = 0.4; // 40% reduction with parallel processing
            optimization.reason = 'Parallel processing opportunity';
        }

        return Object.keys(optimization).length > 0 ? optimization : null;
    }

    // Intelligent Suggestions
    suggestOptimizations(userId) {
        const userData = this.userBehaviorData.get(userId);
        if (!userData) return [];

        const suggestions = [];

        // Analyze workflow usage patterns
        const workflowUsage = this.analyzeWorkflowUsage(userId);
        workflowUsage.forEach(usage => {
            if (usage.efficiency < 0.8) {
                suggestions.push({
                    type: 'workflow_optimization',
                    priority: 'high',
                    title: `Optimize ${usage.workflowName}`,
                    description: `This workflow has ${((1 - usage.efficiency) * 100).toFixed(1)}% efficiency improvement potential`,
                    action: () => this.optimizeWorkflow(usage.workflowId)
                });
            }
        });

        // Suggest workflow automation
        const frequentPatterns = Array.from(userData.patterns.values())
            .filter(p => p.frequency >= this.patternThreshold)
            .sort((a, b) => b.frequency - a.frequency);

        frequentPatterns.slice(0, 3).forEach(pattern => {
            suggestions.push({
                type: 'automation',
                priority: 'medium',
                title: 'Automate Frequent Pattern',
                description: `Automate the pattern: ${pattern.sequence.join(' → ')} (used ${pattern.frequency} times)`,
                action: () => this.createAutomatedWorkflow(pattern.sequence, userId)
            });
        });

        // Suggest efficiency improvements
        const recentActions = userData.actions.slice(-10);
        const avgEfficiency = recentActions.reduce((sum, a) => sum + a.efficiency, 0) / recentActions.length;
        
        if (avgEfficiency < 0.7) {
            suggestions.push({
                type: 'efficiency_improvement',
                priority: 'high',
                title: 'Improve Workflow Efficiency',
                description: `Your recent actions show ${((1 - avgEfficiency) * 100).toFixed(1)}% efficiency improvement potential`,
                action: () => this.generateEfficiencyRecommendations(userId)
            });
        }

        return suggestions;
    }

    analyzeWorkflowUsage(userId) {
        const userData = this.userBehaviorData.get(userId);
        if (!userData) return [];

        const workflowUsage = new Map();

        userData.actions.forEach(action => {
            if (action.context.workflowId) {
                if (!workflowUsage.has(action.context.workflowId)) {
                    workflowUsage.set(action.context.workflowId, {
                        workflowId: action.context.workflowId,
                        workflowName: action.context.workflowName || action.context.workflowId,
                        usageCount: 0,
                        totalTime: 0,
                        successCount: 0,
                        efficiency: 0
                    });
                }

                const usage = workflowUsage.get(action.context.workflowId);
                usage.usageCount++;
                usage.totalTime += action.duration || 0;
                if (action.success) usage.successCount++;
                usage.efficiency = usage.successCount / usage.usageCount;
            }
        });

        return Array.from(workflowUsage.values());
    }

    // Automated Workflow Creation
    createAutomatedWorkflow(sequence, userId) {
        const workflowId = `auto_workflow_${Date.now()}`;
        const workflow = {
            id: workflowId,
            name: `Automated Workflow (${sequence.join(' → ')})`,
            steps: sequence.map((action, index) => ({
                id: `step_${index}`,
                name: `Automated ${action}`,
                avgTime: 30, // Default time
                successRate: 0.9, // Default success rate
                automated: true,
                originalAction: action
            })),
            totalAvgTime: sequence.length * 30,
            successRate: 0.9,
            usageCount: 0,
            lastOptimized: null,
            createdBy: userId,
            automated: true
        };

        this.workflowPatterns.set(workflowId, workflow);
        console.log(`🤖 Created automated workflow: ${workflow.name}`);
        
        return workflow;
    }

    // Efficiency Recommendations
    generateEfficiencyRecommendations(userId) {
        const userData = this.userBehaviorData.get(userId);
        if (!userData) return [];

        const recommendations = [];

        // Analyze time-consuming actions
        const timeConsumingActions = userData.actions
            .filter(a => a.duration > 60)
            .sort((a, b) => b.duration - a.duration)
            .slice(0, 5);

        timeConsumingActions.forEach(action => {
            recommendations.push({
                type: 'time_optimization',
                action: action.action,
                currentTime: action.duration,
                suggestion: `Consider breaking down ${action.action} into smaller steps or using parallel processing`
            });
        });

        // Analyze low-efficiency actions
        const lowEfficiencyActions = userData.actions
            .filter(a => a.efficiency < 0.7)
            .sort((a, b) => a.efficiency - b.efficiency)
            .slice(0, 5);

        lowEfficiencyActions.forEach(action => {
            recommendations.push({
                type: 'efficiency_improvement',
                action: action.action,
                currentEfficiency: action.efficiency,
                suggestion: `Review and optimize the process for ${action.action} to improve efficiency`
            });
        });

        return recommendations;
    }

    // Performance Monitoring
    getWorkflowPerformance(workflowId) {
        const workflow = this.workflowPatterns.get(workflowId);
        if (!workflow) return null;

        const performance = {
            workflow,
            usageStats: {
                totalUsage: workflow.usageCount,
                avgExecutionTime: workflow.totalAvgTime,
                successRate: workflow.successRate,
                lastUsed: workflow.lastOptimized
            },
            optimizationHistory: Array.from(this.optimizationHistory.values())
                .filter(opt => opt.workflowId === workflowId)
                .sort((a, b) => b.timestamp - a.timestamp)
        };

        return performance;
    }

    // Learning and Adaptation
    enableLearning() {
        this.learningEnabled = true;
        console.log("🧠 Learning enabled");
    }

    disableLearning() {
        this.learningEnabled = false;
        console.log("🧠 Learning disabled");
    }

    enableAutoOptimization() {
        this.autoOptimizationEnabled = true;
        console.log("🔧 Auto-optimization enabled");
    }

    disableAutoOptimization() {
        this.autoOptimizationEnabled = false;
        console.log("🔧 Auto-optimization disabled");
    }

    // Pattern Recognition
    recognizePattern(actions) {
        const patterns = this.findActionPatterns(actions);
        const recognizedPatterns = [];

        patterns.forEach(pattern => {
            // Check if this pattern exists in any workflow
            this.workflowPatterns.forEach(workflow => {
                const workflowSequence = workflow.steps.map(step => step.id);
                if (this.sequenceMatches(workflowSequence, pattern.sequence)) {
                    recognizedPatterns.push({
                        pattern,
                        workflow,
                        confidence: this.calculateConfidence(pattern, workflow)
                    });
                }
            });
        });

        return recognizedPatterns.sort((a, b) => b.confidence - a.confidence);
    }

    sequenceMatches(workflowSequence, patternSequence) {
        if (patternSequence.length < workflowSequence.length) return false;
        
        for (let i = 0; i <= patternSequence.length - workflowSequence.length; i++) {
            const matches = workflowSequence.every((step, j) => 
                patternSequence[i + j] === step || 
                patternSequence[i + j].includes(step) ||
                step.includes(patternSequence[i + j])
            );
            if (matches) return true;
        }
        return false;
    }

    calculateConfidence(pattern, workflow) {
        const sequenceMatch = pattern.sequence.length / workflow.steps.length;
        const efficiencyScore = pattern.efficiency;
        return (sequenceMatch + efficiencyScore) / 2;
    }

    // Analytics and Reporting
    getAnalytics() {
        return {
            totalWorkflows: this.workflowPatterns.size,
            totalOptimizations: this.optimizationHistory.size,
            activeUsers: this.userBehaviorData.size,
            learningEnabled: this.learningEnabled,
            autoOptimizationEnabled: this.autoOptimizationEnabled,
            topWorkflows: this.getTopWorkflows(),
            recentOptimizations: this.getRecentOptimizations()
        };
    }

    getTopWorkflows() {
        return Array.from(this.workflowPatterns.values())
            .sort((a, b) => b.usageCount - a.usageCount)
            .slice(0, 5);
    }

    getRecentOptimizations() {
        return Array.from(this.optimizationHistory.values())
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, 10);
    }
}

module.exports = IntelligentWorkflowEngine; 