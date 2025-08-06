/**
 * User Experience Optimization System
 * Enhances user productivity through intelligent interface and workflow optimization
 */

class UserExperienceOptimizer {
    constructor() {
        this.userPreferences = new Map();
        this.interfaceCustomizations = new Map();
        this.shortcuts = new Map();
        this.workflowSuggestions = new Map();
        this.productivityTips = new Map();
        this.adaptiveInterface = true;
        
        this.initializeDefaultShortcuts();
        this.initializeProductivityTips();
        console.log("🎯 User Experience Optimizer initialized");
    }

    initializeDefaultShortcuts() {
        // Keyboard shortcuts for common actions
        this.shortcuts.set('ctrl+shift+n', {
            action: 'create_neural_task',
            description: 'Create new neural analysis task',
            category: 'task_creation'
        });

        this.shortcuts.set('ctrl+shift+s', {
            action: 'create_security_task',
            description: 'Create new security audit task',
            category: 'task_creation'
        });

        this.shortcuts.set('ctrl+shift+q', {
            action: 'create_quantum_task',
            description: 'Create new quantum processing task',
            category: 'task_creation'
        });

        this.shortcuts.set('ctrl+space', {
            action: 'quick_task_search',
            description: 'Quick task search and filter',
            category: 'navigation'
        });

        this.shortcuts.set('ctrl+shift+r', {
            action: 'refresh_dashboard',
            description: 'Refresh dashboard data',
            category: 'navigation'
        });

        this.shortcuts.set('ctrl+shift+o', {
            action: 'optimize_current_workflow',
            description: 'Optimize current workflow',
            category: 'optimization'
        });
    }

    initializeProductivityTips() {
        this.productivityTips.set('task_creation', [
            'Use templates for faster task creation',
            'Set appropriate priorities to optimize queue',
            'Use batch operations for multiple similar tasks'
        ]);

        this.productivityTips.set('workflow_optimization', [
            'Review completed tasks to identify optimization opportunities',
            'Use workflow chains for complex multi-step processes',
            'Monitor quality metrics to maintain high standards'
        ]);

        this.productivityTips.set('interface_navigation', [
            'Use keyboard shortcuts for faster navigation',
            'Customize your dashboard layout for better workflow',
            'Set up notifications for important task updates'
        ]);
    }

    // User Preference Management
    setUserPreference(userId, category, preferences) {
        if (!this.userPreferences.has(userId)) {
            this.userPreferences.set(userId, {});
        }

        this.userPreferences.get(userId)[category] = {
            ...this.userPreferences.get(userId)[category],
            ...preferences,
            lastUpdated: new Date()
        };

        console.log(`⚙️ User preferences updated for ${userId}: ${category}`);
        return this.userPreferences.get(userId)[category];
    }

    getUserPreference(userId, category) {
        const userPrefs = this.userPreferences.get(userId);
        return userPrefs ? userPrefs[category] : null;
    }

    // Interface Customization
    customizeInterface(userId, customizations) {
        const interfaceConfig = {
            userId,
            customizations,
            createdAt: new Date(),
            lastModified: new Date()
        };

        this.interfaceCustomizations.set(userId, interfaceConfig);
        console.log(`🎨 Interface customized for user: ${userId}`);
        return interfaceConfig;
    }

    getInterfaceCustomization(userId) {
        return this.interfaceCustomizations.get(userId);
    }

    // Smart Workflow Suggestions
    generateWorkflowSuggestions(userId, context) {
        const userHistory = this.getUserTaskHistory(userId, context);
        const suggestions = [];

        // Suggest based on task patterns
        const commonTaskTypes = this.analyzeTaskPatterns(userHistory);
        commonTaskTypes.forEach(taskType => {
            suggestions.push({
                type: 'frequent_task',
                taskType,
                description: `Create new ${taskType} task`,
                confidence: 0.8
            });
        });

        // Suggest based on time patterns
        const timeBasedSuggestions = this.generateTimeBasedSuggestions(userHistory);
        suggestions.push(...timeBasedSuggestions);

        // Suggest optimizations
        const optimizationSuggestions = this.generateOptimizationSuggestions(userHistory);
        suggestions.push(...optimizationSuggestions);

        this.workflowSuggestions.set(userId, suggestions);
        return suggestions;
    }

    analyzeTaskPatterns(userHistory) {
        const taskCounts = {};
        userHistory.forEach(task => {
            taskCounts[task.type] = (taskCounts[task.type] || 0) + 1;
        });

        return Object.entries(taskCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3)
            .map(([taskType]) => taskType);
    }

    generateTimeBasedSuggestions(userHistory) {
        const suggestions = [];
        const now = new Date();
        const hour = now.getHours();

        // Morning routine suggestions
        if (hour >= 8 && hour <= 10) {
            suggestions.push({
                type: 'morning_routine',
                description: 'Start with high-priority security audits',
                confidence: 0.7
            });
        }

        // Afternoon optimization suggestions
        if (hour >= 14 && hour <= 16) {
            suggestions.push({
                type: 'afternoon_optimization',
                description: 'Review and optimize completed workflows',
                confidence: 0.6
            });
        }

        return suggestions;
    }

    generateOptimizationSuggestions(userHistory) {
        const suggestions = [];
        const recentTasks = userHistory.filter(task => 
            (new Date() - task.completedAt) < 24 * 60 * 60 * 1000
        );

        if (recentTasks.length > 0) {
            const avgQuality = recentTasks.reduce((sum, task) => sum + task.quality, 0) / recentTasks.length;
            
            if (avgQuality < 0.8) {
                suggestions.push({
                    type: 'quality_improvement',
                    description: 'Consider workflow optimization to improve quality',
                    confidence: 0.9
                });
            }

            const avgTime = recentTasks.reduce((sum, task) => sum + task.actualTime, 0) / recentTasks.length;
            if (avgTime > 300) { // More than 5 minutes average
                suggestions.push({
                    type: 'efficiency_improvement',
                    description: 'Tasks are taking longer than expected - consider automation',
                    confidence: 0.8
                });
            }
        }

        return suggestions;
    }

    // Productivity Enhancement
    getProductivityTips(category = null) {
        if (category) {
            return this.productivityTips.get(category) || [];
        }
        return Array.from(this.productivityTips.values()).flat();
    }

    addProductivityTip(category, tip) {
        if (!this.productivityTips.has(category)) {
            this.productivityTips.set(category, []);
        }
        this.productivityTips.get(category).push(tip);
        console.log(`💡 Productivity tip added: ${tip}`);
    }

    // Smart Notifications
    generateSmartNotifications(userId, context) {
        const notifications = [];
        const userSession = context.userSessions.get(userId);

        if (!userSession) return notifications;

        // Task completion notifications
        const recentCompletions = userSession.completedTasks.filter(taskId => {
            const task = context.productionEfficiency.findTask(taskId);
            return task && (new Date() - task.completedAt) < 5 * 60 * 1000; // Last 5 minutes
        });

        recentCompletions.forEach(taskId => {
            const task = context.productionEfficiency.findTask(taskId);
            if (task.quality >= 0.9) {
                notifications.push({
                    type: 'success',
                    title: 'High Quality Task Completed',
                    message: `${task.template.name} completed with ${(task.quality * 100).toFixed(1)}% quality`,
                    priority: 'medium'
                });
            }
        });

        // Queue optimization suggestions
        const queuedTasks = context.productionEfficiency.taskQueue.length;
        if (queuedTasks > 10) {
            notifications.push({
                type: 'warning',
                title: 'High Task Queue',
                message: `${queuedTasks} tasks in queue - consider batch processing`,
                priority: 'high'
            });
        }

        // Productivity milestone notifications
        if (userSession.productivityScore > 0.8) {
            notifications.push({
                type: 'achievement',
                title: 'Productivity Milestone',
                message: `Your productivity score is ${(userSession.productivityScore * 100).toFixed(1)}%`,
                priority: 'low'
            });
        }

        return notifications;
    }

    // Adaptive Interface
    enableAdaptiveInterface() {
        this.adaptiveInterface = true;
        console.log("🎯 Adaptive interface enabled");
    }

    disableAdaptiveInterface() {
        this.adaptiveInterface = false;
        console.log("🎯 Adaptive interface disabled");
    }

    adaptInterfaceForUser(userId, context) {
        if (!this.adaptiveInterface) return null;

        const userSession = context.userSessions.get(userId);
        const userHistory = this.getUserTaskHistory(userId, context);
        
        const adaptations = {
            dashboardLayout: this.optimizeDashboardLayout(userHistory),
            quickActions: this.generateQuickActions(userHistory),
            taskPriorities: this.suggestTaskPriorities(userHistory),
            workflowShortcuts: this.createWorkflowShortcuts(userHistory)
        };

        console.log(`🎨 Interface adapted for user: ${userId}`);
        return adaptations;
    }

    optimizeDashboardLayout(userHistory) {
        const taskTypes = this.analyzeTaskPatterns(userHistory);
        const layout = {
            primaryWidget: taskTypes[0] || 'general_overview',
            secondaryWidgets: taskTypes.slice(1, 3),
            showQualityMetrics: true,
            showProductivityScore: true,
            showRecentTasks: true
        };

        return layout;
    }

    generateQuickActions(userHistory) {
        const commonTasks = this.analyzeTaskPatterns(userHistory);
        return commonTasks.map(taskType => ({
            action: `create_${taskType}_task`,
            label: `New ${taskType.replace('_', ' ')}`,
            shortcut: `ctrl+shift+${taskType.charAt(0)}`
        }));
    }

    suggestTaskPriorities(userHistory) {
        const recentTasks = userHistory.filter(task => 
            (new Date() - task.completedAt) < 7 * 24 * 60 * 60 * 1000 // Last week
        );

        const priorityPatterns = {};
        recentTasks.forEach(task => {
            if (!priorityPatterns[task.type]) {
                priorityPatterns[task.type] = [];
            }
            priorityPatterns[task.type].push(task.priority);
        });

        const suggestions = {};
        Object.entries(priorityPatterns).forEach(([taskType, priorities]) => {
            const mostCommonPriority = priorities.sort((a, b) => 
                priorities.filter(v => v === a).length - priorities.filter(v => v === b).length
            ).pop();
            suggestions[taskType] = mostCommonPriority;
        });

        return suggestions;
    }

    createWorkflowShortcuts(userHistory) {
        const workflowPatterns = this.analyzeWorkflowPatterns(userHistory);
        return workflowPatterns.map(pattern => ({
            name: pattern.name,
            shortcut: `ctrl+alt+${pattern.shortcut}`,
            description: pattern.description
        }));
    }

    analyzeWorkflowPatterns(userHistory) {
        // Analyze sequences of tasks to identify common workflows
        const patterns = [];
        
        for (let i = 0; i < userHistory.length - 1; i++) {
            const currentTask = userHistory[i];
            const nextTask = userHistory[i + 1];
            
            const patternName = `${currentTask.type}_to_${nextTask.type}`;
            const existingPattern = patterns.find(p => p.name === patternName);
            
            if (existingPattern) {
                existingPattern.frequency++;
            } else {
                patterns.push({
                    name: patternName,
                    shortcut: patternName.charAt(0),
                    description: `Create ${currentTask.type} followed by ${nextTask.type}`,
                    frequency: 1
                });
            }
        }

        return patterns
            .filter(pattern => pattern.frequency > 2)
            .sort((a, b) => b.frequency - a.frequency)
            .slice(0, 5);
    }

    // User History Analysis
    getUserTaskHistory(userId, context) {
        const userSession = context.userSessions.get(userId);
        if (!userSession) return [];

        return userSession.completedTasks.map(taskId => {
            const task = context.productionEfficiency.findTask(taskId);
            return task || null;
        }).filter(task => task !== null);
    }

    // Performance Analytics
    getUserAnalytics(userId, context) {
        const userHistory = this.getUserTaskHistory(userId, context);
        const userSession = context.userSessions.get(userId);

        return {
            totalTasksCompleted: userHistory.length,
            averageTaskTime: userHistory.length > 0 ? 
                userHistory.reduce((sum, task) => sum + task.actualTime, 0) / userHistory.length : 0,
            averageQuality: userHistory.length > 0 ?
                userHistory.reduce((sum, task) => sum + task.quality, 0) / userHistory.length : 0,
            productivityScore: userSession ? userSession.productivityScore : 0,
            preferredTaskTypes: this.analyzeTaskPatterns(userHistory),
            workflowSuggestions: this.workflowSuggestions.get(userId) || []
        };
    }

    // Quick Actions
    executeQuickAction(action, userId, context) {
        switch (action) {
            case 'create_neural_task':
                return context.productionEfficiency.createTask('neural_analysis', {}, userId);
            case 'create_security_task':
                return context.productionEfficiency.createTask('security_audit', {}, userId);
            case 'create_quantum_task':
                return context.productionEfficiency.createTask('quantum_processing', {}, userId);
            case 'quick_task_search':
                return this.performQuickSearch(context);
            case 'refresh_dashboard':
                return this.refreshDashboardData(context);
            case 'optimize_current_workflow':
                return this.optimizeCurrentWorkflow(userId, context);
            default:
                throw new Error(`Unknown quick action: ${action}`);
        }
    }

    performQuickSearch(context) {
        const searchResults = {
            activeTasks: Array.from(context.productionEfficiency.activeTasks.values()),
            queuedTasks: context.productionEfficiency.taskQueue,
            recentCompletions: context.productionEfficiency.completedTasks.slice(-5)
        };
        return searchResults;
    }

    refreshDashboardData(context) {
        context.productionEfficiency.updatePerformanceMetrics();
        return context.productionEfficiency.getPerformanceReport();
    }

    optimizeCurrentWorkflow(userId, context) {
        const userHistory = this.getUserTaskHistory(userId, context);
        const recentTasks = userHistory.filter(task => 
            (new Date() - task.completedAt) < 24 * 60 * 60 * 1000
        );

        if (recentTasks.length > 0) {
            const mostRecentType = recentTasks[0].type;
            context.productionEfficiency.optimizeWorkflow(mostRecentType);
            return { success: true, optimizedWorkflow: mostRecentType };
        }

        return { success: false, message: 'No recent tasks to optimize' };
    }
}

module.exports = UserExperienceOptimizer; 