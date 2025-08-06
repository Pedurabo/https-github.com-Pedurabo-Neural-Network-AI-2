/**
 * Cost Analytics System
 * Tracks operational costs and provides optimization recommendations
 */

const fs = require('fs');
const path = require('path');

class CostAnalytics {
    constructor() {
        this.costData = {
            cpu: { current: 0, budget: 1000, unit: 'cores' },
            memory: { current: 0, budget: 8000, unit: 'MB' },
            storage: { current: 0, budget: 1000000, unit: 'MB' },
            network: { current: 0, budget: 1000, unit: 'GB' },
            quantum: { current: 0, budget: 500, unit: 'qubits' },
            operations: { current: 0, budget: 10000, unit: 'ops/sec' }
        };
        
        this.optimizationHistory = [];
        this.costAlerts = [];
        this.efficiencyMetrics = {
            cpuEfficiency: 0,
            memoryEfficiency: 0,
            storageEfficiency: 0,
            networkEfficiency: 0,
            quantumEfficiency: 0,
            overallEfficiency: 0
        };
        
        this.loadCostData();
        console.log("💰 Cost Analytics System initialized");
    }

    loadCostData() {
        const costFile = path.join(__dirname, '../../data/cost_data.json');
        if (fs.existsSync(costFile)) {
            try {
                const data = JSON.parse(fs.readFileSync(costFile, 'utf8'));
                this.costData = { ...this.costData, ...data };
            } catch (error) {
                console.warn("⚠️ Could not load cost data, using defaults");
            }
        }
    }

    saveCostData() {
        const dataDir = path.join(__dirname, '../../data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
        
        const costFile = path.join(dataDir, 'cost_data.json');
        fs.writeFileSync(costFile, JSON.stringify(this.costData, null, 2));
    }

    updateResourceUsage(resourceType, usage) {
        if (this.costData[resourceType]) {
            this.costData[resourceType].current = usage;
            this.calculateEfficiency();
            this.checkCostAlerts();
        }
    }

    calculateEfficiency() {
        let totalEfficiency = 0;
        let resourceCount = 0;

        Object.keys(this.costData).forEach(resource => {
            const data = this.costData[resource];
            if (data.budget > 0) {
                const efficiency = Math.min((data.current / data.budget) * 100, 100);
                this.efficiencyMetrics[`${resource}Efficiency`] = efficiency;
                totalEfficiency += efficiency;
                resourceCount++;
            }
        });

        this.efficiencyMetrics.overallEfficiency = totalEfficiency / resourceCount;
    }

    checkCostAlerts() {
        Object.keys(this.costData).forEach(resource => {
            const data = this.costData[resource];
            const usagePercentage = (data.current / data.budget) * 100;
            
            if (usagePercentage > 90) {
                this.addCostAlert('CRITICAL', `${resource} usage at ${usagePercentage.toFixed(1)}%`);
            } else if (usagePercentage > 75) {
                this.addCostAlert('WARNING', `${resource} usage at ${usagePercentage.toFixed(1)}%`);
            }
        });
    }

    addCostAlert(level, message) {
        const alert = {
            id: Date.now(),
            level,
            message,
            timestamp: new Date(),
            acknowledged: false
        };
        
        this.costAlerts.push(alert);
        
        if (level === 'CRITICAL') {
            console.error(`🚨 COST ALERT: ${message}`);
        } else {
            console.warn(`⚠️ COST WARNING: ${message}`);
        }
    }

    getOptimizationRecommendations() {
        const recommendations = [];
        
        Object.keys(this.costData).forEach(resource => {
            const data = this.costData[resource];
            const usagePercentage = (data.current / data.budget) * 100;
            
            if (usagePercentage > 80) {
                recommendations.push({
                    resource,
                    priority: 'HIGH',
                    action: `Reduce ${resource} usage by ${Math.round(usagePercentage - 70)}%`,
                    potentialSavings: `${Math.round((usagePercentage - 70) / 100 * data.budget)} ${data.unit}`
                });
            } else if (usagePercentage < 30) {
                recommendations.push({
                    resource,
                    priority: 'MEDIUM',
                    action: `Optimize ${resource} utilization`,
                    potentialSavings: `Increase efficiency by ${Math.round(70 - usagePercentage)}%`
                });
            }
        });
        
        return recommendations;
    }

    recordOptimization(optimization) {
        this.optimizationHistory.push({
            ...optimization,
            timestamp: new Date(),
            beforeEfficiency: this.efficiencyMetrics.overallEfficiency
        });
        
        this.saveCostData();
    }

    getCostReport() {
        return {
            currentUsage: this.costData,
            efficiency: this.efficiencyMetrics,
            alerts: this.costAlerts.filter(alert => !alert.acknowledged),
            recommendations: this.getOptimizationRecommendations(),
            totalSavings: this.calculateTotalSavings()
        };
    }

    calculateTotalSavings() {
        let totalSavings = 0;
        
        this.optimizationHistory.forEach(optimization => {
            if (optimization.savings) {
                totalSavings += optimization.savings;
            }
        });
        
        return totalSavings;
    }

    // Production efficiency methods
    calculateProductionEfficiency(throughput, quality, cost) {
        const efficiency = (throughput * quality) / cost;
        return Math.min(efficiency * 100, 100);
    }

    optimizeProductionSchedule(tasks, resources) {
        // Implement smart task scheduling for maximum efficiency
        const optimizedSchedule = [];
        const resourceUsage = {};
        
        // Initialize resource usage tracking
        Object.keys(resources).forEach(resource => {
            resourceUsage[resource] = 0;
        });
        
        // Sort tasks by priority and resource efficiency
        const sortedTasks = tasks.sort((a, b) => {
            const aEfficiency = this.calculateProductionEfficiency(a.throughput, a.quality, a.cost);
            const bEfficiency = this.calculateProductionEfficiency(b.throughput, b.quality, b.cost);
            return bEfficiency - aEfficiency;
        });
        
        // Schedule tasks optimally
        sortedTasks.forEach(task => {
            const canSchedule = Object.keys(task.resources).every(resource => {
                return resourceUsage[resource] + task.resources[resource] <= resources[resource];
            });
            
            if (canSchedule) {
                optimizedSchedule.push(task);
                Object.keys(task.resources).forEach(resource => {
                    resourceUsage[resource] += task.resources[resource];
                });
            }
        });
        
        return optimizedSchedule;
    }
}

module.exports = CostAnalytics; 