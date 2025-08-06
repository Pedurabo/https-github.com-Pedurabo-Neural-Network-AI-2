/**
 * Task Manager JavaScript
 * Dedicated task manager window functionality
 */

class TaskManagerWindow {
    constructor() {
        this.selectedTask = null;
        this.charts = {};
        this.updateInterval = null;
        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
        this.initializeCharts();
        this.startUpdates();
        this.loadTasks();
        console.log("📋 Task Manager Window initialized");
    }

    setupEventListeners() {
        // Window control buttons
        document.getElementById('minimize-btn').addEventListener('click', () => {
            this.minimizeWindow();
        });

        document.getElementById('maximize-btn').addEventListener('click', () => {
            this.maximizeWindow();
        });

        document.getElementById('close-btn').addEventListener('click', () => {
            this.closeWindow();
        });

        // Task control buttons
        document.getElementById('start-all-tasks').addEventListener('click', () => {
            this.startAllTasks();
        });

        document.getElementById('pause-all-tasks').addEventListener('click', () => {
            this.pauseAllTasks();
        });

        document.getElementById('stop-all-tasks').addEventListener('click', () => {
            this.stopAllTasks();
        });

        document.getElementById('refresh-tasks').addEventListener('click', () => {
            this.refreshTasks();
        });

        document.getElementById('add-task').addEventListener('click', () => {
            this.showAddTaskDialog();
        });

        document.getElementById('clear-completed').addEventListener('click', () => {
            this.clearCompletedTasks();
        });

        // Log control buttons
        document.getElementById('clear-log').addEventListener('click', () => {
            this.clearLog();
        });

        document.getElementById('export-log').addEventListener('click', () => {
            this.exportLog();
        });

        // Log filter
        document.getElementById('log-level-filter').addEventListener('change', (e) => {
            this.filterLog(e.target.value);
        });
    }

    minimizeWindow() {
        if (window.electronAPI) {
            window.electronAPI.minimize();
        }
    }

    maximizeWindow() {
        if (window.electronAPI) {
            window.electronAPI.maximize();
        }
    }

    closeWindow() {
        if (window.electronAPI) {
            window.electronAPI.close();
        }
    }

    startUpdates() {
        this.updateInterval = setInterval(() => {
            this.updateOverview();
            this.updateTaskList();
            this.updatePerformanceMetrics();
            this.updateFooter();
        }, 2000);
    }

    loadTasks() {
        // Simulate loading tasks from the main process
        this.updateOverview();
        this.updateTaskList();
        this.updatePerformanceMetrics();
        this.updateFooter();
        this.loadLog();
    }

    updateOverview() {
        // Simulate task counts
        const activeTasks = Math.floor(Math.random() * 10) + 5;
        const pausedTasks = Math.floor(Math.random() * 3);
        const completedTasks = Math.floor(Math.random() * 50) + 20;
        const failedTasks = Math.floor(Math.random() * 5);

        document.getElementById('active-tasks-count').textContent = activeTasks;
        document.getElementById('paused-tasks-count').textContent = pausedTasks;
        document.getElementById('completed-tasks-count').textContent = completedTasks;
        document.getElementById('failed-tasks-count').textContent = failedTasks;
    }

    updateTaskList() {
        const taskListBody = document.getElementById('task-list-body');
        if (!taskListBody) return;

        // Simulate task data
        const tasks = [
            {
                id: 'aegis-security-monitor',
                status: 'running',
                lastRun: new Date(Date.now() - 30000).toLocaleTimeString(),
                nextRun: new Date(Date.now() + 30000).toLocaleTimeString(),
                runCount: 45
            },
            {
                id: 'aegis-optimization-monitor',
                status: 'running',
                lastRun: new Date(Date.now() - 60000).toLocaleTimeString(),
                nextRun: new Date(Date.now() + 30000).toLocaleTimeString(),
                runCount: 23
            },
            {
                id: 'aegis-neural-monitor',
                status: 'paused',
                lastRun: new Date(Date.now() - 120000).toLocaleTimeString(),
                nextRun: '--',
                runCount: 12
            },
            {
                id: 'production-optimizer',
                status: 'completed',
                lastRun: new Date(Date.now() - 180000).toLocaleTimeString(),
                nextRun: '--',
                runCount: 8
            },
            {
                id: 'intelligent-workflow-optimizer',
                status: 'failed',
                lastRun: new Date(Date.now() - 240000).toLocaleTimeString(),
                nextRun: new Date(Date.now() + 60000).toLocaleTimeString(),
                runCount: 3
            }
        ];

        taskListBody.innerHTML = tasks.map(task => `
            <div class="task-item" data-task-id="${task.id}">
                <div class="task-id">${task.id}</div>
                <div class="task-status">
                    <span class="status-badge ${task.status}">${task.status}</span>
                </div>
                <div class="task-last-run">${task.lastRun}</div>
                <div class="task-next-run">${task.nextRun}</div>
                <div class="task-run-count">${task.runCount}</div>
                <div class="task-actions">
                    ${this.getTaskActionButtons(task.status, task.id)}
            </div>
            </div>
        `).join('');

        // Add click event listeners to task items
        taskListBody.querySelectorAll('.task-item').forEach(item => {
            item.addEventListener('click', () => {
                this.selectTask(item.dataset.taskId);
            });
        });
    }

    getTaskActionButtons(status, taskId) {
        switch (status) {
            case 'running':
                return `
                    <button class="task-action-btn pause" onclick="this.pauseTask('${taskId}')" title="Pause">
                        <i class="fas fa-pause"></i>
                    </button>
                    <button class="task-action-btn stop" onclick="this.stopTask('${taskId}')" title="Stop">
                        <i class="fas fa-stop"></i>
                    </button>
                `;
            case 'paused':
                return `
                    <button class="task-action-btn play" onclick="this.resumeTask('${taskId}')" title="Resume">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="task-action-btn stop" onclick="this.stopTask('${taskId}')" title="Stop">
                        <i class="fas fa-stop"></i>
                    </button>
                `;
            case 'completed':
                return `
                    <button class="task-action-btn play" onclick="this.restartTask('${taskId}')" title="Restart">
                        <i class="fas fa-redo"></i>
                    </button>
                `;
            case 'failed':
                return `
                    <button class="task-action-btn play" onclick="this.retryTask('${taskId}')" title="Retry">
                        <i class="fas fa-redo"></i>
                    </button>
                    <button class="task-action-btn stop" onclick="this.stopTask('${taskId}')" title="Stop">
                        <i class="fas fa-stop"></i>
                    </button>
                `;
            default:
                return `
                    <button class="task-action-btn play" onclick="this.startTask('${taskId}')" title="Start">
                        <i class="fas fa-play"></i>
                    </button>
                `;
        }
    }

    selectTask(taskId) {
        // Remove previous selection
        document.querySelectorAll('.task-item').forEach(item => {
            item.classList.remove('selected');
        });

        // Add selection to clicked item
        const selectedItem = document.querySelector(`[data-task-id="${taskId}"]`);
        if (selectedItem) {
            selectedItem.classList.add('selected');
        }

        this.selectedTask = taskId;
        this.updateTaskDetails(taskId);
    }

    updateTaskDetails(taskId) {
        const detailsContainer = document.getElementById('task-details');
        if (!detailsContainer) return;

        // Simulate task details
        const taskDetails = {
            id: taskId,
            status: 'running',
            description: 'AEGIS Security monitoring task for system protection',
            interval: '60 seconds',
            lastRun: new Date().toLocaleString(),
            nextRun: new Date(Date.now() + 60000).toLocaleString(),
            runCount: 45,
            successRate: '98.5%',
            averageExecutionTime: '2.3 seconds',
            memoryUsage: '15.2 MB',
            cpuUsage: '3.1%'
        };

        detailsContainer.innerHTML = `
            <div class="task-details">
                <h3>${taskDetails.id}</h3>
                <div class="detail-item">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value">
                        <span class="status-badge ${taskDetails.status}">${taskDetails.status}</span>
                    </span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Description:</span>
                    <span class="detail-value">${taskDetails.description}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Interval:</span>
                    <span class="detail-value">${taskDetails.interval}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Last Run:</span>
                    <span class="detail-value">${taskDetails.lastRun}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Next Run:</span>
                    <span class="detail-value">${taskDetails.nextRun}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Run Count:</span>
                    <span class="detail-value">${taskDetails.runCount}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Success Rate:</span>
                    <span class="detail-value">${taskDetails.successRate}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Avg Execution Time:</span>
                    <span class="detail-value">${taskDetails.averageExecutionTime}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Memory Usage:</span>
                    <span class="detail-value">${taskDetails.memoryUsage}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">CPU Usage:</span>
                    <span class="detail-value">${taskDetails.cpuUsage}</span>
                </div>
            </div>
        `;
    }

    initializeCharts() {
        this.createExecutionTimeChart();
        this.createSuccessRateChart();
        this.createSystemLoadChart();
    }

    createExecutionTimeChart() {
        const ctx = document.getElementById('execution-time-chart');
        if (!ctx) return;

        this.charts.executionTime = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['1m', '2m', '3m', '4m', '5m', '6m'],
                datasets: [{
                    label: 'Execution Time (ms)',
                    data: [1200, 1800, 1500, 2200, 1900, 1600],
                    borderColor: '#00ff88',
                    backgroundColor: 'rgba(0, 255, 136, 0.1)',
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

    createSuccessRateChart() {
        const ctx = document.getElementById('success-rate-chart');
        if (!ctx) return;

        this.charts.successRate = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Success', 'Failed'],
                datasets: [{
                    data: [98, 2],
                    backgroundColor: ['#00ff88', '#ff4444']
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

    createSystemLoadChart() {
        const ctx = document.getElementById('system-load-chart');
        if (!ctx) return;

        this.charts.systemLoad = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['CPU', 'Memory', 'Network', 'Disk'],
                datasets: [{
                    label: 'System Load (%)',
                    data: [45, 62, 28, 15],
                    backgroundColor: ['#00ccff', '#ffaa00', '#00ff88', '#ff4444']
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
                        max: 100,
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

    updatePerformanceMetrics() {
        // Update charts with new data
        if (this.charts.executionTime) {
            const newData = Array.from({length: 6}, () => Math.random() * 2000 + 1000);
            this.charts.executionTime.data.datasets[0].data = newData;
            this.charts.executionTime.update();
        }

        if (this.charts.systemLoad) {
            const newData = [
                Math.random() * 50 + 20,
                Math.random() * 40 + 40,
                Math.random() * 30 + 10,
                Math.random() * 20 + 5
            ];
            this.charts.systemLoad.data.datasets[0].data = newData;
            this.charts.systemLoad.update();
        }
    }

    updateFooter() {
        const totalTasks = Math.floor(Math.random() * 20) + 10;
        const activeIntervals = Math.floor(Math.random() * 8) + 3;
        const lastUpdate = new Date().toLocaleTimeString();
        const uptime = this.formatUptime(Date.now() - 3600000); // 1 hour ago
        const memoryUsage = `${(Math.random() * 200 + 100).toFixed(1)} MB`;

        document.getElementById('total-tasks').textContent = `Total Tasks: ${totalTasks}`;
        document.getElementById('active-intervals').textContent = `Active Intervals: ${activeIntervals}`;
        document.getElementById('last-update').textContent = `Last Update: ${lastUpdate}`;
        document.getElementById('system-uptime').textContent = `Uptime: ${uptime}`;
        document.getElementById('memory-usage').textContent = `Memory: ${memoryUsage}`;
    }

    formatUptime(ms) {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        return `${hours}h ${minutes}m`;
    }

    loadLog() {
        const logContainer = document.getElementById('task-log');
        if (!logContainer) return;

        // Simulate log entries
        const logEntries = [
            { timestamp: new Date().toLocaleTimeString(), level: 'info', message: 'Task aegis-security-monitor started successfully' },
            { timestamp: new Date(Date.now() - 5000).toLocaleTimeString(), level: 'success', message: 'System optimization completed' },
            { timestamp: new Date(Date.now() - 10000).toLocaleTimeString(), level: 'warning', message: 'High memory usage detected' },
            { timestamp: new Date(Date.now() - 15000).toLocaleTimeString(), level: 'error', message: 'Task intelligent-workflow-optimizer failed' },
            { timestamp: new Date(Date.now() - 20000).toLocaleTimeString(), level: 'info', message: 'Neural network training initiated' }
        ];

        logContainer.innerHTML = logEntries.map(entry => `
            <div class="log-entry">
                <span class="log-timestamp">${entry.timestamp}</span>
                <span class="log-level ${entry.level}">${entry.level.toUpperCase()}</span>
                <span class="log-message">${entry.message}</span>
            </div>
        `).join('');
    }

    // Task control methods
    startAllTasks() {
        console.log('Starting all tasks...');
        this.addLogEntry('info', 'All tasks started');
    }

    pauseAllTasks() {
        console.log('Pausing all tasks...');
        this.addLogEntry('warning', 'All tasks paused');
    }

    stopAllTasks() {
        console.log('Stopping all tasks...');
        this.addLogEntry('error', 'All tasks stopped');
    }

    refreshTasks() {
        console.log('Refreshing tasks...');
        this.loadTasks();
        this.addLogEntry('info', 'Task list refreshed');
    }

    showAddTaskDialog() {
        console.log('Showing add task dialog...');
        this.addLogEntry('info', 'Add task dialog opened');
    }

    clearCompletedTasks() {
        console.log('Clearing completed tasks...');
        this.addLogEntry('info', 'Completed tasks cleared');
    }

    // Individual task control methods
    startTask(taskId) {
        console.log(`Starting task: ${taskId}`);
        this.addLogEntry('info', `Task ${taskId} started`);
    }

    pauseTask(taskId) {
        console.log(`Pausing task: ${taskId}`);
        this.addLogEntry('warning', `Task ${taskId} paused`);
    }

    resumeTask(taskId) {
        console.log(`Resuming task: ${taskId}`);
        this.addLogEntry('info', `Task ${taskId} resumed`);
    }

    stopTask(taskId) {
        console.log(`Stopping task: ${taskId}`);
        this.addLogEntry('error', `Task ${taskId} stopped`);
    }

    restartTask(taskId) {
        console.log(`Restarting task: ${taskId}`);
        this.addLogEntry('info', `Task ${taskId} restarted`);
    }

    retryTask(taskId) {
        console.log(`Retrying task: ${taskId}`);
        this.addLogEntry('info', `Task ${taskId} retry initiated`);
    }

    // Log control methods
    clearLog() {
        const logContainer = document.getElementById('task-log');
        if (logContainer) {
            logContainer.innerHTML = '';
        }
    }

    exportLog() {
        console.log('Exporting log...');
        this.addLogEntry('info', 'Log exported');
    }

    filterLog(level) {
        console.log(`Filtering log by level: ${level}`);
        this.addLogEntry('info', `Log filtered by level: ${level}`);
    }

    addLogEntry(level, message) {
        const logContainer = document.getElementById('task-log');
        if (!logContainer) return;

        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerHTML = `
            <span class="log-timestamp">${new Date().toLocaleTimeString()}</span>
            <span class="log-level ${level}">${level.toUpperCase()}</span>
            <span class="log-message">${message}</span>
        `;

        logContainer.insertBefore(entry, logContainer.firstChild);

        // Keep only last 100 entries
        const entries = logContainer.querySelectorAll('.log-entry');
        if (entries.length > 100) {
            entries[entries.length - 1].remove();
        }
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

// Initialize task manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManagerWindow = new TaskManagerWindow();
}); 

console.log("📋 Task Manager Window loaded"); 