/**
 * Renderer Task Manager
 * Manages tasks in the renderer process and coordinates with main process
 */
class RendererTaskManager {
    constructor() {
        this.tasks = new Map();
        this.intervals = new Map();
        this.isInitialized = false;
        this.pausedTasks = new Set();
        this.mainProcessTasks = new Set();
    }

    async initialize() {
        try {
            console.log('🔄 Initializing Renderer Task Manager...');
            
            // Register with main process
            if (window.neuralAI && window.neuralAI.taskManager) {
                // Get existing tasks from main process
                const mainTasks = await window.neuralAI.taskManager.getAllTasks();
                mainTasks.forEach(task => {
                    this.mainProcessTasks.add(task.id);
                });
            }
            
            this.isInitialized = true;
            console.log('✅ Renderer Task Manager initialized');
            
        } catch (error) {
            console.error('❌ Renderer Task Manager initialization failed:', error);
        }
    }

    addTask(taskId, taskFunction, interval = null) {
        // Check if task already exists
        if (this.tasks.has(taskId)) {
            console.warn(`Task ${taskId} already exists, skipping...`);
            return taskId;
        }

        this.tasks.set(taskId, {
            function: taskFunction,
            interval: interval,
            status: 'PENDING',
            lastRun: null,
            nextRun: null,
            runCount: 0
        });

        console.log(`📝 Task ${taskId} added to Renderer Task Manager`);
        return taskId;
    }

    startTask(taskId) {
        const task = this.tasks.get(taskId);
        if (!task) {
            console.warn(`Task ${taskId} not found`);
            return false;
        }

        if (task.interval) {
            // Clear existing interval if any
            if (this.intervals.has(taskId)) {
                clearInterval(this.intervals.get(taskId));
            }

            // Start new interval
            const intervalId = setInterval(() => {
                this.executeTask(taskId);
            }, task.interval);

            this.intervals.set(taskId, intervalId);
            console.log(`▶️ Task ${taskId} started with interval ${task.interval}ms`);
        } else {
            // Execute once
            this.executeTask(taskId);
        }

        task.status = 'RUNNING';
        return true;
    }

    async executeTask(taskId) {
        const task = this.tasks.get(taskId);
        if (!task || task.status === 'PAUSED') return;

        try {
            task.status = 'EXECUTING';
            task.lastRun = new Date();
            task.runCount++;

            await task.function();
            
            task.status = 'COMPLETED';
            task.nextRun = task.interval ? new Date(Date.now() + task.interval) : null;
        } catch (error) {
            console.error(`Task ${taskId} failed:`, error);
            task.status = 'FAILED';
            task.error = error.message;
        }
    }

    pauseTask(taskId) {
        const task = this.tasks.get(taskId);
        if (task) {
            task.status = 'PAUSED';
            this.pausedTasks.add(taskId);
            
            // Clear interval if running
            if (this.intervals.has(taskId)) {
                clearInterval(this.intervals.get(taskId));
                this.intervals.delete(taskId);
            }
            
            console.log(`⏸️ Task ${taskId} paused`);
        }
    }

    resumeTask(taskId) {
        const task = this.tasks.get(taskId);
        if (task && task.status === 'PAUSED') {
            this.pausedTasks.delete(taskId);
            this.startTask(taskId);
            console.log(`▶️ Task ${taskId} resumed`);
        }
    }

    stopTask(taskId) {
        const task = this.tasks.get(taskId);
        if (task) {
            task.status = 'STOPPED';
            
            // Clear interval if running
            if (this.intervals.has(taskId)) {
                clearInterval(this.intervals.get(taskId));
                this.intervals.delete(taskId);
            }
            
            console.log(`⏹️ Task ${taskId} stopped`);
        }
    }

    getTaskStatus(taskId) {
        return this.tasks.get(taskId);
    }

    getAllTasks() {
        return Array.from(this.tasks.entries()).map(([id, task]) => ({
            id,
            status: task.status,
            lastRun: task.lastRun,
            nextRun: task.nextRun,
            runCount: task.runCount,
            error: task.error
        }));
    }

    clearAllTasks() {
        // Clear all intervals
        this.intervals.forEach(intervalId => clearInterval(intervalId));
        this.intervals.clear();
        this.tasks.clear();
        this.pausedTasks.clear();
        console.log('🗑️ All renderer tasks cleared');
    }

    // Check if a task should be managed by renderer or main process
    shouldManageLocally(taskId) {
        // Tasks that should be managed locally (renderer-side)
        const localTasks = [
            'neural-animation',
            'performance-monitoring',
            'time-update',
            'app-system-monitoring',
            'quantum-page-update',
            'neural-page-update',
            'quantum-status-updates',
            'aegis-renderer-monitor',
            'system-integration-monitor'
        ];
        
        return localTasks.includes(taskId);
    }

    // Unified task management interface
    async addTaskUnified(taskId, taskFunction, interval) {
        if (this.shouldManageLocally(taskId)) {
            return this.addTask(taskId, taskFunction, interval);
        } else {
            // Delegate to main process
            if (window.neuralAI && window.neuralAI.taskManager) {
                return await window.neuralAI.taskManager.addTask(taskId, taskFunction, interval);
            }
        }
    }

    async startTaskUnified(taskId) {
        if (this.shouldManageLocally(taskId)) {
            return this.startTask(taskId);
        } else {
            // Delegate to main process
            if (window.neuralAI && window.neuralAI.taskManager) {
                return await window.neuralAI.taskManager.startTask(taskId);
            }
        }
    }

    async pauseTaskUnified(taskId) {
        if (this.shouldManageLocally(taskId)) {
            return this.pauseTask(taskId);
        } else {
            // Delegate to main process
            if (window.neuralAI && window.neuralAI.taskManager) {
                return await window.neuralAI.taskManager.pauseTask(taskId);
            }
        }
    }

    async resumeTaskUnified(taskId) {
        if (this.shouldManageLocally(taskId)) {
            return this.resumeTask(taskId);
        } else {
            // Delegate to main process
            if (window.neuralAI && window.neuralAI.taskManager) {
                return await window.neuralAI.taskManager.resumeTask(taskId);
            }
        }
    }

    async stopTaskUnified(taskId) {
        if (this.shouldManageLocally(taskId)) {
            return this.stopTask(taskId);
        } else {
            // Delegate to main process
            if (window.neuralAI && window.neuralAI.taskManager) {
                return await window.neuralAI.taskManager.stopTask(taskId);
            }
        }
    }

    // Get all tasks from both renderer and main process
    async getAllTasksUnified() {
        const rendererTasks = this.getAllTasks();
        let mainTasks = [];
        
        if (window.neuralAI && window.neuralAI.taskManager) {
            try {
                mainTasks = await window.neuralAI.taskManager.getAllTasks();
            } catch (error) {
                console.error('Failed to get main process tasks:', error);
            }
        }
        
        return [...rendererTasks, ...mainTasks];
    }

    // Resume all paused tasks
    async resumeAllTasks() {
        const pausedTasks = Array.from(this.pausedTasks);
        pausedTasks.forEach(taskId => {
            this.resumeTask(taskId);
        });
        
        // Also resume main process tasks
        if (window.neuralAI && window.neuralAI.taskManager) {
            try {
                await window.neuralAI.taskManager.resumeAllTasks();
            } catch (error) {
                console.error('Failed to resume main process tasks:', error);
            }
        }
        
        return { resumed: pausedTasks.length };
    }

    // Get task statistics
    getTaskStats() {
        const allTasks = this.getAllTasks();
        const running = allTasks.filter(t => t.status === 'RUNNING').length;
        const paused = allTasks.filter(t => t.status === 'PAUSED').length;
        const stopped = allTasks.filter(t => t.status === 'STOPPED').length;
        const completed = allTasks.filter(t => t.status === 'COMPLETED').length;
        const failed = allTasks.filter(t => t.status === 'FAILED').length;
        
        return {
            total: allTasks.length,
            running,
            paused,
            stopped,
            completed,
            failed
        };
    }
}

// Initialize global renderer task manager
window.rendererTaskManager = new RendererTaskManager();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.rendererTaskManager.initialize();
});

console.log('🔄 Renderer Task Manager loaded'); 