/**
 * Advanced Task Scheduler
 * Intelligent resource allocation and priority management
 */

class AdvancedTaskScheduler {
    constructor() {
        this.taskQueue = [];
        this.runningTasks = new Map();
        this.completedTasks = [];
        this.resourcePool = {
            cpu: { total: 8, available: 8, reserved: 0 },
            memory: { total: 16384, available: 16384, reserved: 0 }, // MB
            gpu: { total: 2, available: 2, reserved: 0 },
            storage: { total: 1000000, available: 1000000, reserved: 0 } // MB
        };
        this.schedulingAlgorithms = {
            fifo: this.scheduleFIFO.bind(this),
            priority: this.schedulePriority.bind(this),
            deadline: this.scheduleDeadline.bind(this),
            resource: this.scheduleResource.bind(this),
            intelligent: this.scheduleIntelligent.bind(this)
        };
        this.currentAlgorithm = 'intelligent';
        this.performanceMetrics = {
            throughput: 0,
            avgWaitTime: 0,
            resourceUtilization: 0,
            taskSuccessRate: 0
        };
        
        this.initializeScheduler();
        console.log("📅 Advanced Task Scheduler initialized");
    }

    initializeScheduler() {
        // Start background monitoring
        setInterval(() => {
            this.updatePerformanceMetrics();
            this.optimizeResourceAllocation();
        }, 30000); // Every 30 seconds
    }

    // Task Management
    addTask(task) {
        const enhancedTask = {
            ...task,
            id: task.id || `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            status: 'queued',
            priority: task.priority || 'medium',
            deadline: task.deadline || null,
            estimatedDuration: task.estimatedDuration || 300, // 5 minutes default
            resourceRequirements: task.resourceRequirements || {
                cpu: 1,
                memory: 512,
                gpu: 0,
                storage: 100
            },
            dependencies: task.dependencies || [],
            createdAt: new Date(),
            queuedAt: new Date(),
            startedAt: null,
            completedAt: null,
            actualDuration: 0,
            success: false,
            error: null
        };

        this.taskQueue.push(enhancedTask);
        this.emit('taskAdded', enhancedTask);
        
        console.log(`📋 Task added to queue: ${enhancedTask.id} (${enhancedTask.type})`);
        return enhancedTask;
    }

    scheduleTasks() {
        const algorithm = this.schedulingAlgorithms[this.currentAlgorithm];
        if (!algorithm) {
            throw new Error(`Unknown scheduling algorithm: ${this.currentAlgorithm}`);
        }

        const scheduledTasks = algorithm();
        scheduledTasks.forEach(task => {
            this.startTask(task);
        });

        return scheduledTasks;
    }

    // Scheduling Algorithms
    scheduleFIFO() {
        return this.taskQueue
            .filter(task => task.status === 'queued' && this.canAllocateResources(task))
            .sort((a, b) => a.queuedAt - b.queuedAt);
    }

    schedulePriority() {
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        
        return this.taskQueue
            .filter(task => task.status === 'queued' && this.canAllocateResources(task))
            .sort((a, b) => {
                const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
                if (priorityDiff !== 0) return priorityDiff;
                return a.queuedAt - b.queuedAt; // FIFO for same priority
            });
    }

    scheduleDeadline() {
        const now = new Date();
        
        return this.taskQueue
            .filter(task => task.status === 'queued' && this.canAllocateResources(task))
            .sort((a, b) => {
                if (a.deadline && b.deadline) {
                    return a.deadline - b.deadline;
                }
                if (a.deadline) return -1;
                if (b.deadline) return 1;
                return a.queuedAt - b.queuedAt;
            });
    }

    scheduleResource() {
        return this.taskQueue
            .filter(task => task.status === 'queued' && this.canAllocateResources(task))
            .sort((a, b) => {
                const aEfficiency = this.calculateResourceEfficiency(a);
                const bEfficiency = this.calculateResourceEfficiency(b);
                return bEfficiency - aEfficiency;
            });
    }

    scheduleIntelligent() {
        const now = new Date();
        
        return this.taskQueue
            .filter(task => task.status === 'queued' && this.canAllocateResources(task))
            .map(task => ({
                ...task,
                score: this.calculateIntelligentScore(task, now)
            }))
            .sort((a, b) => b.score - a.score)
            .map(task => {
                const { score, ...taskWithoutScore } = task;
                return taskWithoutScore;
            });
    }

    calculateIntelligentScore(task, now) {
        let score = 0;

        // Priority score (40% weight)
        const priorityScores = { critical: 1.0, high: 0.8, medium: 0.6, low: 0.4 };
        score += priorityScores[task.priority] * 0.4;

        // Deadline urgency score (30% weight)
        if (task.deadline) {
            const timeUntilDeadline = task.deadline - now;
            const urgency = Math.max(0, 1 - (timeUntilDeadline / (24 * 60 * 60 * 1000))); // 24 hours
            score += urgency * 0.3;
        }

        // Resource efficiency score (20% weight)
        const efficiency = this.calculateResourceEfficiency(task);
        score += efficiency * 0.2;

        // Wait time score (10% weight)
        const waitTime = now - task.queuedAt;
        const waitTimeScore = Math.min(waitTime / (60 * 60 * 1000), 1); // 1 hour max
        score += waitTimeScore * 0.1;

        return score;
    }

    calculateResourceEfficiency(task) {
        const req = task.resourceRequirements;
        const totalResourceUsage = req.cpu + (req.memory / 1024) + req.gpu + (req.storage / 1000);
        const estimatedOutput = task.estimatedDuration * task.priority === 'critical' ? 2 : 1;
        
        return estimatedOutput / totalResourceUsage;
    }

    // Resource Management
    canAllocateResources(task) {
        const req = task.resourceRequirements;
        return (
            req.cpu <= this.resourcePool.cpu.available &&
            req.memory <= this.resourcePool.memory.available &&
            req.gpu <= this.resourcePool.gpu.available &&
            req.storage <= this.resourcePool.storage.available
        );
    }

    allocateResources(task) {
        const req = task.resourceRequirements;
        
        this.resourcePool.cpu.available -= req.cpu;
        this.resourcePool.cpu.reserved += req.cpu;
        
        this.resourcePool.memory.available -= req.memory;
        this.resourcePool.memory.reserved += req.memory;
        
        this.resourcePool.gpu.available -= req.gpu;
        this.resourcePool.gpu.reserved += req.gpu;
        
        this.resourcePool.storage.available -= req.storage;
        this.resourcePool.storage.reserved += req.storage;
    }

    releaseResources(task) {
        const req = task.resourceRequirements;
        
        this.resourcePool.cpu.available += req.cpu;
        this.resourcePool.cpu.reserved -= req.cpu;
        
        this.resourcePool.memory.available += req.memory;
        this.resourcePool.memory.reserved -= req.memory;
        
        this.resourcePool.gpu.available += req.gpu;
        this.resourcePool.gpu.reserved -= req.gpu;
        
        this.resourcePool.storage.available += req.storage;
        this.resourcePool.storage.reserved -= req.storage;
    }

    // Task Execution
    startTask(task) {
        if (!this.canAllocateResources(task)) {
            console.warn(`⚠️ Cannot allocate resources for task: ${task.id}`);
            return false;
        }

        task.status = 'running';
        task.startedAt = new Date();
        this.allocateResources(task);
        this.runningTasks.set(task.id, task);
        
        // Remove from queue
        const queueIndex = this.taskQueue.findIndex(t => t.id === task.id);
        if (queueIndex !== -1) {
            this.taskQueue.splice(queueIndex, 1);
        }

        console.log(`🚀 Task started: ${task.id} (${task.type})`);
        this.emit('taskStarted', task);
        
        return true;
    }

    completeTask(taskId, result = {}) {
        const task = this.runningTasks.get(taskId);
        if (!task) {
            console.warn(`⚠️ Task not found: ${taskId}`);
            return false;
        }

        task.status = 'completed';
        task.completedAt = new Date();
        task.actualDuration = (task.completedAt - task.startedAt) / 1000; // seconds
        task.success = result.success !== false;
        task.error = result.error || null;
        task.result = result;

        this.releaseResources(task);
        this.runningTasks.delete(taskId);
        this.completedTasks.push(task);

        console.log(`✅ Task completed: ${taskId} (${task.success ? 'SUCCESS' : 'FAILED'})`);
        this.emit('taskCompleted', task);
        
        return true;
    }

    // Performance Monitoring
    updatePerformanceMetrics() {
        const now = new Date();
        
        // Calculate throughput (tasks per hour)
        const recentCompleted = this.completedTasks.filter(task => 
            (now - task.completedAt) < 60 * 60 * 1000 // Last hour
        );
        this.performanceMetrics.throughput = recentCompleted.length;

        // Calculate average wait time
        const waitTimes = this.completedTasks.map(task => 
            (task.startedAt - task.queuedAt) / 1000 // seconds
        );
        this.performanceMetrics.avgWaitTime = waitTimes.length > 0 ? 
            waitTimes.reduce((sum, time) => sum + time, 0) / waitTimes.length : 0;

        // Calculate resource utilization
        const totalResources = this.resourcePool.cpu.total + this.resourcePool.memory.total + 
                              this.resourcePool.gpu.total + this.resourcePool.storage.total;
        const usedResources = this.resourcePool.cpu.reserved + this.resourcePool.memory.reserved + 
                             this.resourcePool.gpu.reserved + this.resourcePool.storage.reserved;
        this.performanceMetrics.resourceUtilization = usedResources / totalResources;

        // Calculate task success rate
        const recentTasks = this.completedTasks.filter(task => 
            (now - task.completedAt) < 24 * 60 * 60 * 1000 // Last 24 hours
        );
        this.performanceMetrics.taskSuccessRate = recentTasks.length > 0 ? 
            recentTasks.filter(task => task.success).length / recentTasks.length : 0;
    }

    // Resource Optimization
    optimizeResourceAllocation() {
        // Check for resource fragmentation
        const fragmentationThreshold = 0.2; // 20%
        
        Object.keys(this.resourcePool).forEach(resourceType => {
            const resource = this.resourcePool[resourceType];
            const utilization = resource.reserved / resource.total;
            
            if (utilization < fragmentationThreshold && this.runningTasks.size > 0) {
                console.log(`🔧 Low resource utilization detected for ${resourceType}: ${(utilization * 100).toFixed(1)}%`);
                this.defragmentResources(resourceType);
            }
        });
    }

    defragmentResources(resourceType) {
        // Implement resource defragmentation logic
        console.log(`🧹 Defragmenting ${resourceType} resources...`);
        
        // This could involve:
        // 1. Consolidating small tasks
        // 2. Rescheduling tasks for better resource utilization
        // 3. Adjusting resource allocation policies
    }

    // Advanced Features
    setSchedulingAlgorithm(algorithm) {
        if (!this.schedulingAlgorithms[algorithm]) {
            throw new Error(`Unknown scheduling algorithm: ${algorithm}`);
        }
        
        this.currentAlgorithm = algorithm;
        console.log(`📅 Scheduling algorithm changed to: ${algorithm}`);
    }

    getSchedulingAlgorithm() {
        return this.currentAlgorithm;
    }

    // Task Dependencies
    checkDependencies(task) {
        if (!task.dependencies || task.dependencies.length === 0) {
            return true;
        }

        return task.dependencies.every(depId => {
            const depTask = this.completedTasks.find(t => t.id === depId);
            return depTask && depTask.success;
        });
    }

    // Queue Management
    getQueueStatus() {
        return {
            queued: this.taskQueue.length,
            running: this.runningTasks.size,
            completed: this.completedTasks.length,
            resourceUtilization: this.performanceMetrics.resourceUtilization
        };
    }

    getTaskStatus(taskId) {
        const queuedTask = this.taskQueue.find(t => t.id === taskId);
        if (queuedTask) return queuedTask;

        const runningTask = this.runningTasks.get(taskId);
        if (runningTask) return runningTask;

        const completedTask = this.completedTasks.find(t => t.id === taskId);
        return completedTask || null;
    }

    // Priority Management
    updateTaskPriority(taskId, newPriority) {
        const task = this.taskQueue.find(t => t.id === taskId);
        if (task) {
            task.priority = newPriority;
            console.log(`📊 Task priority updated: ${taskId} -> ${newPriority}`);
            return true;
        }
        return false;
    }

    // Resource Pool Management
    updateResourcePool(resourceType, newTotal) {
        if (this.resourcePool[resourceType]) {
            const currentTotal = this.resourcePool[resourceType].total;
            const difference = newTotal - currentTotal;
            
            this.resourcePool[resourceType].total = newTotal;
            this.resourcePool[resourceType].available += difference;
            
            console.log(`🔧 Resource pool updated: ${resourceType} ${currentTotal} -> ${newTotal}`);
            return true;
        }
        return false;
    }

    // Analytics
    getAnalytics() {
        return {
            performance: this.performanceMetrics,
            resourcePool: this.resourcePool,
            queueStatus: this.getQueueStatus(),
            schedulingAlgorithm: this.currentAlgorithm,
            recentTasks: this.completedTasks.slice(-10)
        };
    }

    // Event handling
    emit(event, data) {
        // Simulate event emission
        console.log(`📡 Event: ${event}`, data);
    }
}

module.exports = AdvancedTaskScheduler; 