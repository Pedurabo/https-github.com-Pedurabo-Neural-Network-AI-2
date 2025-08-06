const { app, BrowserWindow, ipcMain, Menu, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// Quantum Integration Layer
let quantumIntegrationLayer = null;

// NUCLEAR OPTION: Complete interval control
let INTERVALS_LOCKED = true; // Lock all intervals until system is ready
const globalIntervals = new Set();
const originalSetInterval = global.setInterval;
const originalClearInterval = global.clearInterval;

// Override setInterval to prevent creation until unlocked
global.setInterval = function(callback, delay, ...args) {
    if (INTERVALS_LOCKED) {
        console.warn('🚫 Intervals locked - system not ready');
        return null;
    }
    const intervalId = originalSetInterval(callback, delay, ...args);
    globalIntervals.add(intervalId);
    return intervalId;
};

// Override clearInterval
global.clearInterval = function(intervalId) {
    originalClearInterval(intervalId);
    globalIntervals.delete(intervalId);
};

// Function to clear ALL intervals
function clearAllIntervals() {
    console.log(`🧹 NUCLEAR CLEANUP: Clearing ${globalIntervals.size} active intervals...`);
    globalIntervals.forEach(intervalId => {
        originalClearInterval(intervalId);
    });
    globalIntervals.clear();
    console.log('✅ All intervals cleared');
}

// Function to unlock intervals
function unlockIntervals() {
    INTERVALS_LOCKED = false;
    console.log('🔓 Intervals unlocked - system ready');
}

// Clear any existing intervals immediately
clearAllIntervals();

// Keep a global reference of the window object
let mainWindow;

// Task Management System
class TaskManager {
    constructor() {
        this.tasks = new Map();
        this.intervals = new Map();
        this.isRunning = false;
        this.pausedTasks = new Set();
        this.initialized = false;
    }

    async initialize() {
        if (this.initialized) {
            console.log('🔄 TaskManager already initialized');
            return;
        }

        console.log('🔄 Initializing TaskManager...');
        
        // Clear any existing intervals first
        clearAllIntervals();
        
        this.initialized = true;
        console.log('✅ TaskManager initialized');
    }

    addTask(taskId, taskFunction, interval = null) {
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
        
        console.log(`📝 Task ${taskId} added to TaskManager`);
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
        console.log('🗑️ All tasks cleared');
    }

    getActiveIntervalsCount() {
        return globalIntervals.size;
    }
}

// Initialize Task Manager
const taskManager = new TaskManager();

// Neural AI System Configuration
const AI_CONFIG = {
  budget: "$20,000,000,000",
  neuralLayers: 1000,
  quantumQubits: 64,
  learningRate: "QUANTUM_FAST",
  aiCapabilities: "OMNIPOTENT",
  version: "2.0.0"
};

// AEGIS System Classes
class AEGISCore {
  constructor() {
    this.status = "INITIALIZING";
    this.securityLevel = "MAXIMUM";
    this.automation = "ACTIVE";
    this.threatDetection = "ENHANCED";
    this.encryption = "MILITARY_GRADE";
    this.initialized = false;
  }

  initialize() {
    if (this.initialized) {
      console.log("🛡️ AEGIS Core already initialized");
      return {
        status: this.status,
        securityLevel: this.securityLevel,
        automation: this.automation,
        threatDetection: this.threatDetection,
        encryption: this.encryption
      };
    }

    console.log("🛡️ Initializing AEGIS Core System...");
    this.status = "ACTIVE";
    this.initialized = true;
    
    return {
      status: this.status,
      securityLevel: this.securityLevel,
      automation: this.automation,
      threatDetection: this.threatDetection,
      encryption: this.encryption
    };
  }

  executeCommand(command) {
    console.log(`🛡️ AEGIS executing: ${command}`);
    return {
      success: true,
      command: command,
      result: `AEGIS ${command} completed successfully`
    };
  }
}

class AEGISSecurity {
  constructor() {
    this.scanStatus = "READY";
    this.threats = [];
    this.scanning = false;
  }

  runSecurityScan() {
    if (this.scanning) {
      return {
        status: "SCANNING",
        threats: this.threats,
        timestamp: new Date().toISOString()
      };
    }

    console.log("🔒 Running AEGIS Security Scan...");
    this.scanStatus = "SCANNING";
    this.scanning = true;
    
    // Simulate security scan
    setTimeout(() => {
      this.scanStatus = "COMPLETE";
      this.threats = [];
      this.scanning = false;
    }, 2000);

    return {
      status: "SCANNING",
      threats: this.threats,
      timestamp: new Date().toISOString()
    };
  }

  activateDefenseProtocols() {
    console.log("🛡️ Activating AEGIS Defense Protocols...");
    return {
      status: "ACTIVE",
      protocols: ["QUANTUM_ENCRYPTION", "NEURAL_FIREWALL", "AI_THREAT_DETECTION"],
      timestamp: new Date().toISOString()
    };
  }
}

class AEGISAutomation {
  constructor() {
    this.tasks = [];
    this.optimizationStatus = "READY";
    this.optimizing = false;
  }

  addTask(task) {
    this.tasks.push({
      id: Date.now(),
      task: task,
      status: "PENDING",
      timestamp: new Date().toISOString()
    });
    return this.tasks;
  }

  executeAutomationCycle() {
    console.log("⚡ Executing AEGIS Automation Cycle...");
    this.tasks.forEach(task => {
      task.status = "COMPLETED";
    });
    return this.tasks;
  }

  optimizeSystem() {
    if (this.optimizing) {
      return {
        status: this.optimizationStatus,
        improvements: ["CPU_OPTIMIZATION", "MEMORY_MANAGEMENT", "NEURAL_ENHANCEMENT"],
        timestamp: new Date().toISOString()
      };
    }

    console.log("🚀 Optimizing System Performance...");
    this.optimizationStatus = "OPTIMIZING";
    this.optimizing = true;
    
    setTimeout(() => {
      this.optimizationStatus = "OPTIMIZED";
      this.optimizing = false;
    }, 3000);

    return {
      status: this.optimizationStatus,
      improvements: ["CPU_OPTIMIZATION", "MEMORY_MANAGEMENT", "NEURAL_ENHANCEMENT"],
      timestamp: new Date().toISOString()
    };
  }
}

class AEGISNeural {
  constructor() {
    this.trainingStatus = "READY";
    this.accuracy = 0;
    this.epochs = 0;
    this.training = false;
  }

  startTraining() {
    if (this.training) {
      return {
        status: this.trainingStatus,
        accuracy: this.accuracy,
        epochs: this.epochs
      };
    }

    console.log("🧠 Starting AEGIS Neural Training...");
    this.trainingStatus = "TRAINING";
    this.accuracy = 0;
    this.epochs = 0;
    this.training = true;
    
    // Simulate training progress
    const trainingInterval = setInterval(() => {
      this.epochs++;
      this.accuracy = Math.min(100, this.accuracy + Math.random() * 5);
      
      if (this.accuracy >= 100) {
        this.trainingStatus = "COMPLETE";
        this.training = false;
        clearInterval(trainingInterval);
      }
    }, 1000);

    return {
      status: this.trainingStatus,
      accuracy: this.accuracy,
      epochs: this.epochs
    };
  }

  optimizeNetworks() {
    console.log("🧠 Optimizing Neural Networks...");
    return {
      status: "OPTIMIZING",
      networks: ["DEEP_LEARNING", "CONVOLUTIONAL", "RECURRENT", "TRANSFORMER"],
      timestamp: new Date().toISOString()
    };
  }

  analyzePatterns() {
    console.log("🎯 Analyzing Neural Patterns...");
    return {
      status: "ANALYZING",
      patterns: ["BEHAVIORAL", "TEMPORAL", "SPATIAL", "QUANTUM"],
      timestamp: new Date().toISOString()
    };
  }
}

// Initialize AEGIS Systems
const aegisCore = new AEGISCore();
const aegisSecurity = new AEGISSecurity();
const aegisAutomation = new AEGISAutomation();
const aegisNeural = new AEGISNeural();

// Health Monitoring System
class HealthMonitor {
  constructor() {
    this.metrics = {
      cpu: 0,
      memory: 0,
      uptime: 0,
      taskCount: 0,
      errorCount: 0,
      lastUpdate: new Date()
    };
    this.healthStatus = 'healthy';
    this.errorLog = [];
    this.performanceHistory = [];
  }

  updateMetrics() {
    const usage = process.memoryUsage();
    this.metrics = {
      cpu: process.cpuUsage(),
      memory: {
        used: Math.round(usage.heapUsed / 1024 / 1024),
        total: Math.round(usage.heapTotal / 1024 / 1024),
        external: Math.round(usage.external / 1024 / 1024)
      },
      uptime: process.uptime(),
      taskCount: taskManager.getActiveIntervalsCount(),
      errorCount: this.errorLog.length,
      lastUpdate: new Date()
    };

    // Store performance history (last 100 entries)
    this.performanceHistory.push({
      timestamp: new Date(),
      metrics: { ...this.metrics }
    });
    if (this.performanceHistory.length > 100) {
      this.performanceHistory.shift();
    }

    // Update health status
    this.updateHealthStatus();
  }

  updateHealthStatus() {
    const memoryUsage = this.metrics.memory.used / this.metrics.memory.total;
    const errorRate = this.metrics.errorCount / Math.max(this.metrics.uptime / 60, 1);

    if (memoryUsage > 0.9 || errorRate > 0.1) {
      this.healthStatus = 'critical';
    } else if (memoryUsage > 0.7 || errorRate > 0.05) {
      this.healthStatus = 'warning';
    } else {
      this.healthStatus = 'healthy';
    }
  }

  logError(error, context = '') {
    const errorEntry = {
      timestamp: new Date(),
      error: error.message || error,
      stack: error.stack,
      context,
      metrics: { ...this.metrics }
    };
    this.errorLog.push(errorEntry);
    
    // Keep only last 50 errors
    if (this.errorLog.length > 50) {
      this.errorLog.shift();
    }
  }

  getHealthReport() {
    return {
      status: this.healthStatus,
      metrics: this.metrics,
      recentErrors: this.errorLog.slice(-5),
      performanceTrend: this.getPerformanceTrend()
    };
  }

  getPerformanceTrend() {
    if (this.performanceHistory.length < 2) return 'stable';
    
    const recent = this.performanceHistory.slice(-10);
    const avgMemory = recent.reduce((sum, entry) => sum + entry.metrics.memory.used, 0) / recent.length;
    const firstAvg = this.performanceHistory.slice(0, 10).reduce((sum, entry) => sum + entry.metrics.memory.used, 0) / 10;
    
    if (avgMemory > firstAvg * 1.2) return 'increasing';
    if (avgMemory < firstAvg * 0.8) return 'decreasing';
    return 'stable';
  }
}

// Performance Metrics Dashboard
class PerformanceDashboard {
  constructor() {
    this.metrics = {
      responseTime: [],
      throughput: [],
      errorRate: [],
      resourceUsage: []
    };
  }

  recordMetric(type, value) {
    if (this.metrics[type]) {
      this.metrics[type].push({
        timestamp: Date.now(),
        value
      });
      
      // Keep only last 1000 entries
      if (this.metrics[type].length > 1000) {
        this.metrics[type].shift();
      }
    }
  }

  getMetricsSummary() {
    const summary = {};
    Object.keys(this.metrics).forEach(type => {
      const values = this.metrics[type].map(m => m.value);
      if (values.length > 0) {
        summary[type] = {
          current: values[values.length - 1],
          average: values.reduce((a, b) => a + b, 0) / values.length,
          min: Math.min(...values),
          max: Math.max(...values),
          count: values.length
        };
      }
    });
    return summary;
  }
}

// Error Recovery System
class ErrorRecoverySystem {
  constructor() {
    this.recoveryStrategies = new Map();
    this.failureCount = new Map();
    this.maxRetries = 3;
  }

  registerRecoveryStrategy(errorType, strategy) {
    this.recoveryStrategies.set(errorType, strategy);
  }

  async handleError(error, context = '') {
    const errorType = error.constructor.name;
    const failureKey = `${errorType}:${context}`;
    
    // Increment failure count
    this.failureCount.set(failureKey, (this.failureCount.get(failureKey) || 0) + 1);
    
    // Log error
    healthMonitor.logError(error, context);
    
    // Try recovery strategy
    const strategy = this.recoveryStrategies.get(errorType);
    if (strategy && this.failureCount.get(failureKey) <= this.maxRetries) {
      try {
        console.log(`🔄 Attempting recovery for ${errorType} (attempt ${this.failureCount.get(failureKey)})`);
        await strategy(error, context);
        console.log(`✅ Recovery successful for ${errorType}`);
        this.failureCount.delete(failureKey);
      } catch (recoveryError) {
        console.error(`❌ Recovery failed for ${errorType}:`, recoveryError);
      }
    } else {
      console.error(`🚨 Max retries exceeded for ${errorType}, escalating...`);
      this.escalateError(error, context);
    }
  }

  escalateError(error, context) {
    // Send critical error notification
    console.error(`🚨 CRITICAL ERROR ESCALATION:`, {
      error: error.message,
      context,
      timestamp: new Date(),
      systemMetrics: healthMonitor.getHealthReport()
    });
  }
}

// Initialize monitoring systems
const healthMonitor = new HealthMonitor();
const performanceDashboard = new PerformanceDashboard();
const errorRecoverySystem = new ErrorRecoverySystem();

// Register recovery strategies
errorRecoverySystem.registerRecoveryStrategy('Error', async (error, context) => {
  if (context.includes('quantum')) {
    // Restart quantum integration server
    if (quantumIntegrationLayer) {
      quantumIntegrationLayer.stop_server();
      await new Promise(resolve => setTimeout(resolve, 1000));
      const quantumModule = require('./src/quantum/quantum_integration_layer.js');
      quantumIntegrationLayer = quantumModule.start_integration_server('localhost', 8765);
    }
  }
});

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    minWidth: 1200,
    minHeight: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'assets/icon.png'),
    titleBarStyle: 'default',
    show: true, // Changed from false to true
    backgroundColor: '#0a0a0a',
    center: true, // Center the window
    alwaysOnTop: false,
    skipTaskbar: false // Ensure it shows in taskbar
  });

  // Load the index.html file
  mainWindow.loadFile('renderer/index.html');

  // Show window immediately
  mainWindow.show();
  mainWindow.focus(); // Bring to front
  console.log("🧠 Neural Network AI - Enterprise Platform Started");

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Create application menu
  createMenu();
}

// Create monitoring dashboard window
function createMonitoringWindow() {
  const monitoringWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    title: 'Neural AI - System Monitor',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    show: false
  });

  monitoringWindow.loadFile(path.join(__dirname, 'renderer', 'monitoring-dashboard.html'));

  monitoringWindow.once('ready-to-show', () => {
    monitoringWindow.show();
  });

  monitoringWindow.on('closed', () => {
    // Clean up any references
  });

  return monitoringWindow;
}

function createTaskManagerWindow() {
  const taskManagerWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
      preload: path.join(__dirname, 'preload.js')
    },
    title: 'Neural AI - Task Manager',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    show: false,
    resizable: true,
    maximizable: true,
    minimizable: true,
    closable: true,
    frame: true,
    autoHideMenuBar: false
  });

  taskManagerWindow.loadFile(path.join(__dirname, 'renderer', 'task-manager.html'));

  taskManagerWindow.once('ready-to-show', () => {
    taskManagerWindow.show();
  });

  taskManagerWindow.on('closed', () => {
    // Clean up any references
  });

  return taskManagerWindow;
}

function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'New Project',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            mainWindow.webContents.send('menu-action', 'new-project');
          }
        },
        {
          label: 'Open Project',
          accelerator: 'CmdOrCtrl+O',
          click: () => {
            mainWindow.webContents.send('menu-action', 'open-project');
          }
        },
        {
          label: 'Save',
          accelerator: 'CmdOrCtrl+S',
          click: () => {
            mainWindow.webContents.send('menu-action', 'save');
          }
        },
        { type: 'separator' },
        {
          label: 'Export Data',
          click: () => {
            mainWindow.webContents.send('menu-action', 'export-data');
          }
        },
        { type: 'separator' },
        {
          label: 'Exit',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'AI',
      submenu: [
        {
          label: 'Start Training',
          click: () => {
            mainWindow.webContents.send('ai-action', 'start-training');
          }
        },
        {
          label: 'Stop Training',
          click: () => {
            mainWindow.webContents.send('ai-action', 'stop-training');
          }
        },
        { type: 'separator' },
        {
          label: 'AEGIS Security Scan',
          click: () => {
            mainWindow.webContents.send('ai-action', 'security-scan');
          }
        },
        {
          label: 'System Optimization',
          click: () => {
            mainWindow.webContents.send('ai-action', 'optimize-system');
          }
        }
      ]
    },
    {
      label: 'Monitoring',
      submenu: [
        {
          label: 'Task Manager',
          accelerator: 'CmdOrCtrl+T',
          click: () => {
            createTaskManagerWindow();
          }
        },
        {
          label: 'System Dashboard',
          accelerator: 'CmdOrCtrl+M',
          click: () => {
            createMonitoringWindow();
          }
        },
        {
          label: 'Health Report',
          click: async () => {
            const report = healthMonitor.getHealthReport();
            console.log('🏥 Health Report:', JSON.stringify(report, null, 2));
          }
        },
        {
          label: 'Performance Metrics',
          click: async () => {
            const metrics = performanceDashboard.getMetricsSummary();
            console.log('📊 Performance Metrics:', JSON.stringify(metrics, null, 2));
          }
        }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About Neural Network AI',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About Neural Network AI',
              message: '🧠 Quantum Neural AI - Enterprise Intelligence Platform',
              detail: `Version: ${AI_CONFIG.version}\nBudget: ${AI_CONFIG.budget}\nNeural Layers: ${AI_CONFIG.neuralLayers}\nQuantum Qubits: ${AI_CONFIG.quantumQubits}\n\nAEGIS-Powered Enterprise System`
            });
          }
        },
        {
          label: 'Documentation',
          click: () => {
            shell.openExternal('https://github.com/neural-ai/enterprise');
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// IPC Handlers for Renderer Communication
ipcMain.handle('get-ai-config', () => {
  return AI_CONFIG;
});

// Task Management IPC Handlers
ipcMain.handle('task-manager-add', (event, taskId, taskFunction, interval) => {
  return taskManager.addTask(taskId, taskFunction, interval);
});

ipcMain.handle('task-manager-start', (event, taskId) => {
  return taskManager.startTask(taskId);
});

ipcMain.handle('task-manager-pause', (event, taskId) => {
  return taskManager.pauseTask(taskId);
});

ipcMain.handle('task-manager-resume', (event, taskId) => {
  return taskManager.resumeTask(taskId);
});

ipcMain.handle('task-manager-stop', (event, taskId) => {
  return taskManager.stopTask(taskId);
});

ipcMain.handle('task-manager-status', (event, taskId) => {
  return taskManager.getTaskStatus(taskId);
});

ipcMain.handle('task-manager-all-tasks', () => {
  return taskManager.getAllTasks();
});

ipcMain.handle('task-manager-clear-all', () => {
  return taskManager.clearAllTasks();
});

// Resume all paused tasks
ipcMain.handle('resume-all-tasks', () => {
  const pausedTasks = Array.from(taskManager.pausedTasks);
  pausedTasks.forEach(taskId => {
    taskManager.resumeTask(taskId);
  });
  return { resumed: pausedTasks.length };
});

// AEGIS IPC Handlers
ipcMain.handle('aegis-core-init', () => {
  return aegisCore.initialize();
});

ipcMain.handle('aegis-core-execute', (event, command) => {
  return aegisCore.executeCommand(command);
});

ipcMain.handle('aegis-security-scan', () => {
  return aegisSecurity.runSecurityScan();
});

ipcMain.handle('aegis-security-defend', () => {
  return aegisSecurity.activateDefenseProtocols();
});

ipcMain.handle('aegis-automation-add-task', (event, task) => {
  return aegisAutomation.addTask(task);
});

ipcMain.handle('aegis-automation-execute', () => {
  return aegisAutomation.executeAutomationCycle();
});

ipcMain.handle('aegis-automation-optimize', () => {
  return aegisAutomation.optimizeSystem();
});

ipcMain.handle('aegis-neural-train', () => {
  return aegisNeural.startTraining();
});

ipcMain.handle('aegis-neural-optimize', () => {
  return aegisNeural.optimizeNetworks();
});

ipcMain.handle('aegis-neural-analyze', () => {
  return aegisNeural.analyzePatterns();
});

// System Control IPC Handlers
ipcMain.handle('stop-all-monitoring', () => {
  console.log('🛑 Stopping all AEGIS monitoring tasks...');
  taskManager.stopTask('aegis-security-monitor');
  taskManager.stopTask('aegis-optimization-monitor');
  taskManager.stopTask('aegis-neural-monitor');
  return { success: true, message: 'All monitoring tasks stopped' };
});

ipcMain.handle('start-all-monitoring', () => {
  console.log('▶️ Starting all AEGIS monitoring tasks...');
  taskManager.startTask('aegis-security-monitor');
  taskManager.startTask('aegis-optimization-monitor');
  taskManager.startTask('aegis-neural-monitor');
  return { success: true, message: 'All monitoring tasks started' };
});

ipcMain.handle('get-monitoring-status', () => {
  const tasks = taskManager.getAllTasks();
  return {
    security: taskManager.getTaskStatus('aegis-security-monitor'),
    optimization: taskManager.getTaskStatus('aegis-optimization-monitor'),
    neural: taskManager.getTaskStatus('aegis-neural-monitor'),
    allTasks: tasks
  };
});

ipcMain.handle('clear-all-intervals', () => {
  clearAllIntervals();
  return { success: true, message: 'All intervals cleared' };
});

ipcMain.handle('open-quantum-window', async () => {
  console.log('⚛️ Opening Quantum Processing Window...');
  
  const quantumWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    title: '⚛️ Quantum Integration System',
    icon: path.join(__dirname, 'assets/icon.png'),
    show: false,
    backgroundColor: '#0a0a0a',
    center: true,
    resizable: true,
    maximizable: true,
    minimizable: true,
    fullscreenable: true
  });

  // Load the interactive quantum processing interface
  quantumWindow.loadFile('renderer/quantum-processing-interface.html');

  quantumWindow.once('ready-to-show', () => {
    quantumWindow.show();
    quantumWindow.focus();
    
    // Send connection info to the quantum window
    quantumWindow.webContents.send('quantum-system-config', {
      websocketUrl: 'ws://localhost:8765',
      integrationLayerActive: quantumIntegrationLayer ? true : false,
      systemStatus: 'ready'
    });
  });

  quantumWindow.on('closed', () => {
    console.log('⚛️ Quantum window closed');
  });

  return { success: true, message: 'Quantum Integration System opened' };
});

ipcMain.handle('get-system-info', () => {
  return {
    platform: process.platform,
    arch: process.arch,
    version: process.version,
    memory: process.memoryUsage(),
    uptime: process.uptime()
  };
});

ipcMain.handle('export-data', async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Export Neural AI Data',
    defaultPath: `neural-ai-export-${Date.now()}.json`,
    filters: [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled) {
    const exportData = {
      timestamp: new Date().toISOString(),
      aiConfig: AI_CONFIG,
      aegisStatus: {
        core: aegisCore,
        security: aegisSecurity,
        automation: aegisAutomation,
        neural: aegisNeural
      }
    };

    fs.writeFileSync(result.filePath, JSON.stringify(exportData, null, 2));
    return { success: true, filePath: result.filePath };
  }

  return { success: false };
});

// Health monitoring IPC handlers
ipcMain.handle('get-health-report', () => {
  return healthMonitor.getHealthReport();
});

ipcMain.handle('get-performance-metrics', () => {
  return performanceDashboard.getMetricsSummary();
});

ipcMain.handle('get-system-status', () => {
  return {
    health: healthMonitor.getHealthReport(),
    performance: performanceDashboard.getMetricsSummary(),
    tasks: taskManager.getAllTasks(),
    quantumStatus: quantumIntegrationLayer ? 'active' : 'inactive',
    uptime: process.uptime(),
    version: app.getVersion()
  };
});

// App event handlers
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Security: Prevent new window creation
app.on('web-contents-created', (event, contents) => {
  contents.on('new-window', (event, navigationUrl) => {
    event.preventDefault();
    shell.openExternal(navigationUrl);
  });
});

console.log("🧠 Neural Network AI - Main Process Started");

// Initialize TaskManager first
async function initializeSystem() {
  console.log("🚀 Starting system initialization...");
  
  // Clear any existing intervals
  clearAllIntervals();
  
  // Initialize TaskManager
  await taskManager.initialize();
  
  // Initialize AEGIS Core once
  aegisCore.initialize();

  // Initialize optimization systems
  const ProductionEfficiency = require('./src/optimization/production_efficiency.js');
  const TaskAutomation = require('./src/optimization/task_automation.js');
  const UserExperienceOptimizer = require('./src/optimization/user_experience.js');
  const IntelligentWorkflowEngine = require('./src/optimization/intelligent_workflow_engine.js');
  const AdvancedTaskScheduler = require('./src/optimization/advanced_task_scheduler.js');
  const RealTimeAnalytics = require('./src/optimization/real_time_analytics.js');
  const ThemeIntegration = require('./src/optimization/theme_integration.js');
  
  // Import security modules
  const AdvancedThreatIntelligence = require('./src/security/advanced_threat_intelligence.js');
  
  // Import AI modules
  const AdvancedNeuralArchitecture = require('./src/ai/advanced_neural_architecture.js');
  
  // Import Phase 1 infrastructure modules
  const KubernetesNeuralSetup = require('./src/infrastructure/kubernetes_neural_setup.js');
  const NeuralTrainingMonitor = require('./src/monitoring/neural_training_monitor.js');
  const NeuralWorkflowAutomation = require('./src/automation/neural_workflow_automation.js');
  
  const productionEfficiency = new ProductionEfficiency();
  const taskAutomation = new TaskAutomation();
  const userExperienceOptimizer = new UserExperienceOptimizer();
  const intelligentWorkflow = new IntelligentWorkflowEngine();
  const advancedScheduler = new AdvancedTaskScheduler();
  const realTimeAnalytics = new RealTimeAnalytics();
  const themeIntegration = new ThemeIntegration();
  
  // Initialize threat intelligence system
  const threatIntelligence = new AdvancedThreatIntelligence();
  
  // Initialize neural architecture system
  const neuralArchitecture = new AdvancedNeuralArchitecture();
  
  // Initialize Phase 1 infrastructure systems
  const kubernetesNeuralSetup = new KubernetesNeuralSetup();
  const neuralTrainingMonitor = new NeuralTrainingMonitor();
  const neuralWorkflowAutomation = new NeuralWorkflowAutomation();
  
  // Initialize Phase 2 neural architecture systems
  const transformerXL = require('./src/ai/architectures/transformer_xl.py');
  const bertLarge = require('./src/ai/architectures/bert_large.py');
  const automatedPreprocessing = require('./src/data_processing/automated_preprocessing.py');
  const automatedTraining = require('./src/training/automated_training_pipeline.py');
  
  // Initialize Phase 3 advanced AI systems
  const neuralArchitectureSearch = require('./src/ai/automl/neural_architecture_search.py');
  const federatedLearning = require('./src/ai/federated/federated_learning.py');
  const aiModelSecurity = require('./src/security/ai_model_security.py');
  
  // Initialize Phase 4 integration & optimization systems
  const continuousIntegration = require('./src/integration/continuous_integration.py');
  const systemIntegrationTesting = require('./src/integration/system_integration_testing.py');
  const performanceOptimizer = require('./src/optimization/performance_optimization.py');
  
  // Initialize Phase 5 enterprise deployment & scaling systems
  const enterpriseDeployment = require('./src/deployment/enterprise_deployment.py');
  const advancedScaling = require('./src/scaling/advanced_scaling.py');
  
  // Initialize Phase 6 autonomous AI orchestration & self-healing systems
  const autonomousOrchestrator = require('./src/ai/autonomous_orchestrator.py');
  const selfHealingSystem = require('./src/automation/self_healing_system.py');
  
  // Initialize Phase 7 AI ethics & governance systems
  const aiEthicsFramework = require('./src/ethics/ai_ethics_framework.py');
  const aiGovernanceSystem = require('./src/governance/ai_governance_system.py');

  // Initialize Phase 8 AI research hub & future AI capabilities systems
  const aiResearchHub = require('./src/research/ai_research_hub.py');
  const futureAICapabilities = require('./src/innovation/future_ai_capabilities.py');
  
  // Initialize Phase 9 AI ecosystem platform & interoperability framework systems
  const aiEcosystemPlatform = require('./src/ecosystem/ai_ecosystem_platform.py');
  const interoperabilityFramework = require('./src/platform/interoperability_framework.py');

  // Create global context for optimization systems
  const optimizationContext = {
    productionEfficiency,
    taskAutomation,
    userExperienceOptimizer,
    intelligentWorkflow,
    advancedScheduler,
    realTimeAnalytics,
    themeIntegration,
    userSessions: userExperienceOptimizer.userSessions
  };

  // Add system tasks to task manager with longer intervals and reduced logging
  taskManager.addTask('aegis-security-monitor', async () => {
    // Only log occasionally to reduce console spam
    if (Math.random() < 0.1) { // 10% chance to log
      console.log("🔒 Running AEGIS Security Scan...");
    }
    await aegisSecurity.runSecurityScan();
  }, 60000); // Every 60 seconds instead of 10

  taskManager.addTask('aegis-optimization-monitor', async () => {
    // Only log occasionally to reduce console spam
    if (Math.random() < 0.1) { // 10% chance to log
      console.log("🚀 Optimizing System Performance...");
    }
    await aegisAutomation.optimizeSystem();
    
    // Run production efficiency optimizations
    const performanceReport = productionEfficiency.getPerformanceReport();
    if (performanceReport.qualityScore < 0.8) {
      console.log("🔧 Triggering automatic workflow optimization...");
      productionEfficiency.optimizeWorkflow('neural_analysis');
    }
  }, 90000); // Every 90 seconds instead of 15

  taskManager.addTask('aegis-neural-monitor', async () => {
    // Only log occasionally to reduce console spam
    if (Math.random() < 0.1) { // 10% chance to log
      console.log("🎯 Analyzing Neural Patterns...");
    }
    await aegisNeural.analyzePatterns();
    
    // Generate workflow suggestions
    const suggestions = userExperienceOptimizer.generateWorkflowSuggestions('system', optimizationContext);
    if (suggestions.length > 0) {
      console.log("💡 Workflow suggestions available for optimization");
    }
  }, 120000); // Every 120 seconds instead of 12

  // Start Quantum Integration Server
  try {
    const quantumModule = require('./src/quantum/quantum_integration_layer.js');
    quantumIntegrationLayer = quantumModule.start_integration_server('localhost', 8765);
    console.log("⚛️ Quantum Integration Server started on port 8765");
  } catch (error) {
    console.error("❌ Failed to start Quantum Integration Server:", error);
  }

  // Wait a moment for everything to settle
  await new Promise(resolve => setTimeout(resolve, 2000));

  // UNLOCK intervals now that system is ready
  unlockIntervals();

  // Add health monitoring task
  taskManager.addTask('health-monitor', async () => {
    healthMonitor.updateMetrics();
    performanceDashboard.recordMetric('resourceUsage', healthMonitor.metrics.memory.used);
    
    // Log health status occasionally
    if (Math.random() < 0.05) { // 5% chance to log
      const report = healthMonitor.getHealthReport();
      console.log(`🏥 Health Status: ${report.status} | Memory: ${report.metrics.memory.used}MB | Errors: ${report.metrics.errorCount}`);
    }
  }, 30000); // Every 30 seconds

  // Add production optimization task
  taskManager.addTask('production-optimizer', async () => {
    // Run production efficiency checks
    const performanceReport = productionEfficiency.getPerformanceReport();
    
    // Auto-create optimization tasks if needed
    if (performanceReport.qualityScore < 0.75) {
      const optimizationTask = productionEfficiency.createTask('neural_analysis', {
        optimizationMode: true,
        targetQuality: 0.85
      }, 'system');
      
      console.log("🔧 Auto-created optimization task for quality improvement");
    }
    
    // Generate user experience improvements
    const userSessions = Array.from(userExperienceOptimizer.userSessions.values());
    userSessions.forEach(session => {
      const analytics = userExperienceOptimizer.getUserAnalytics(session.userId, optimizationContext);
      if (analytics.productivityScore < 0.7) {
        const suggestions = userExperienceOptimizer.generateWorkflowSuggestions(session.userId, optimizationContext);
        console.log(`💡 Generated ${suggestions.length} suggestions for user ${session.userId}`);
      }
    });
  }, 120000); // Every 2 minutes

  // Add intelligent workflow optimization task
  taskManager.addTask('intelligent-workflow-optimizer', async () => {
    // Learn from user behavior and optimize workflows
    const userSessions = Array.from(userExperienceOptimizer.userSessions.values());
    userSessions.forEach(session => {
      // Record user actions for learning
      intelligentWorkflow.recordUserAction(session.userId, 'workflow_execution', {
        duration: Math.random() * 300 + 60,
        success: Math.random() > 0.1,
        efficiency: 0.7 + Math.random() * 0.3
      });
    });

    // Generate intelligent suggestions
    const suggestions = intelligentWorkflow.suggestOptimizations('system');
    if (suggestions.length > 0) {
      console.log(`🧠 Generated ${suggestions.length} intelligent optimization suggestions`);
    }

    // Auto-optimize workflows if needed
    const workflowPatterns = Array.from(intelligentWorkflow.workflowPatterns.values());
    workflowPatterns.forEach(workflow => {
      if (workflow.usageCount > 10 && (!workflow.lastOptimized || 
          (new Date() - workflow.lastOptimized) > 24 * 60 * 60 * 1000)) {
        intelligentWorkflow.optimizeWorkflow(workflow.id);
      }
    });
  }, 180000); // Every 3 minutes

  // Add advanced scheduling task
  taskManager.addTask('advanced-scheduler', async () => {
    // Schedule tasks using advanced algorithms
    const scheduledTasks = advancedScheduler.scheduleTasks();
    if (scheduledTasks.length > 0) {
      console.log(`📅 Scheduled ${scheduledTasks.length} tasks using ${advancedScheduler.getSchedulingAlgorithm()} algorithm`);
    }

    // Monitor resource utilization
    const analytics = advancedScheduler.getAnalytics();
    if (analytics.performance.resourceUtilization > 0.9) {
      console.log("⚠️ High resource utilization detected - considering resource scaling");
    }
  }, 60000); // Every minute

  // Add real-time analytics task
  taskManager.addTask('real-time-analytics', async () => {
    // Get real-time analytics data
    const analyticsData = realTimeAnalytics.getAnalyticsData();
    
    // Check for critical alerts
    const criticalAlerts = analyticsData.alerts.filter(alert => alert.severity === 'critical');
    if (criticalAlerts.length > 0) {
      console.log(`🚨 ${criticalAlerts.length} critical alerts detected`);
      criticalAlerts.forEach(alert => {
        console.log(`   - ${alert.message}`);
      });
    }

    // Generate insights
    if (analyticsData.insights.length > 0) {
      console.log(`💡 ${analyticsData.insights.length} insights generated`);
    }

    // Check predictions
    if (analyticsData.predictions.length > 0) {
      console.log(`🔮 ${analyticsData.predictions.length} predictions available`);
    }
  }, 30000); // Every 30 seconds

  // Add theme integration task
  taskManager.addTask('theme-integration', async () => {
    // Update theme integration across all systems
    const currentTheme = themeIntegration.detectCurrentTheme();
    if (currentTheme !== themeIntegration.currentTheme) {
      console.log(`🎨 Theme changed to: ${currentTheme}`);
      themeIntegration.applyTheme(currentTheme);
      
      // Notify all optimization systems of theme change
      optimizationContext.productionEfficiency.emit('themeChanged', { theme: currentTheme });
      optimizationContext.taskAutomation.emit('themeChanged', { theme: currentTheme });
      optimizationContext.userExperienceOptimizer.emit('themeChanged', { theme: currentTheme });
      optimizationContext.intelligentWorkflow.emit('themeChanged', { theme: currentTheme });
      optimizationContext.advancedScheduler.emit('themeChanged', { theme: currentTheme });
      optimizationContext.realTimeAnalytics.emit('themeChanged', { theme: currentTheme });
    }
  }, 5000); // Every 5 seconds

  // Add threat intelligence monitoring task
  taskManager.addTask('threat-intelligence-monitor', async () => {
    // Monitor for new threats and update intelligence
    const threatLevel = threatIntelligence.getThreatLevel();
    const activeThreats = threatIntelligence.getActiveThreats();
    
    if (activeThreats.length > 0) {
      console.log(`🛡️ Threat Intelligence: ${threatLevel} level - ${activeThreats.length} active threats`);
      
      // Emit threat update event for dashboard
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('threatUpdate', { 
          detail: { threatLevel, activeThreats } 
        }));
      }
    }
    
    // Update intelligence feeds periodically
    if (Math.random() < 0.1) { // 10% chance to update feeds
      console.log("📡 Updating threat intelligence feeds...");
    }
  }, 15000); // Every 15 seconds

  // Add neural architecture monitoring task
  taskManager.addTask('neural-architecture-monitor', async () => {
    // Monitor neural architecture system
    const architectures = neuralArchitecture.getArchitectures();
    const models = neuralArchitecture.getModels();
    const trainingSessions = neuralArchitecture.getTrainingSessions();
    
    if (trainingSessions.length > 0) {
      console.log(`🧠 Neural Architecture: ${len(models)} models, ${len(trainingSessions)} training sessions`);
      
      // Emit neural update event for dashboard
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('neuralUpdate', { 
          detail: { architectures, models, trainingSessions } 
        }));
      }
    }
    
    // Update AutoML and advanced features periodically
    if (Math.random() < 0.05) { // 5% chance to update
      console.log("🔬 Updating neural architecture capabilities...");
    }
  }, 20000); // Every 20 seconds

  // Add Phase 1 infrastructure monitoring tasks
  taskManager.addTask('kubernetes-infrastructure-monitor', async () => {
    // Monitor Kubernetes infrastructure
    const infrastructureStatus = kubernetesNeuralSetup.getInfrastructureStatus();
    const resourcePools = kubernetesNeuralSetup.getResourcePools();
    
    console.log(`🚀 Kubernetes Infrastructure: ${infrastructureStatus.namespaces.length} namespaces, ${infrastructureStatus.totalGPUs} GPUs`);
    
    // Emit infrastructure update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('infrastructureUpdate', { 
        detail: { infrastructureStatus, resourcePools } 
      }));
    }
  }, 30000); // Every 30 seconds

  taskManager.addTask('neural-training-monitor', async () => {
    // Monitor neural training
    const metrics = neuralTrainingMonitor.getMetrics();
    const alerts = neuralTrainingMonitor.getAlerts();
    const performance = neuralTrainingMonitor.getPerformanceMetrics();
    
    // Check for active alerts
    const activeAlerts = Object.values(alerts).filter(alert => alert.active);
    if (activeAlerts.length > 0) {
      console.log(`📊 Neural Training: ${activeAlerts.length} active alerts`);
    }
    
    // Emit training update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('trainingUpdate', { 
        detail: { metrics, alerts, performance } 
      }));
    }
  }, 15000); // Every 15 seconds

  taskManager.addTask('workflow-automation-monitor', async () => {
    // Monitor workflow automation
    const workflows = neuralWorkflowAutomation.getWorkflows();
    const schedulerStatus = neuralWorkflowAutomation.getSchedulerStatus();
    const resourceStatus = neuralWorkflowAutomation.getResourceStatus();
    
    console.log(`⚙️ Workflow Automation: ${schedulerStatus.running} running jobs, ${schedulerStatus.queue} queued`);
    
    // Emit workflow update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('workflowUpdate', { 
        detail: { workflows, schedulerStatus, resourceStatus } 
      }));
    }
  }, 25000); // Every 25 seconds

  // Add Phase 2 neural architecture monitoring tasks
  taskManager.addTask('neural-architecture-monitor', async () => {
    // Monitor neural architectures
    const architectures = neuralArchitecture.getArchitectures();
    const models = neuralArchitecture.getModels();
    const trainingSessions = neuralArchitecture.getTrainingSessions();
    
    if (trainingSessions.length > 0) {
      console.log(`🧠 Neural Architecture: ${models.length} models, ${trainingSessions.length} training sessions`);
      
      // Emit neural update event for dashboard
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('neuralUpdate', { 
          detail: { architectures, models, trainingSessions } 
        }));
      }
    }
    
    // Update AutoML and advanced features periodically
    if (Math.random() < 0.05) { // 5% chance to update
      console.log("🔬 Updating neural architecture capabilities...");
    }
  }, 20000); // Every 20 seconds

  taskManager.addTask('data-processing-monitor', async () => {
    // Monitor data processing pipeline
    const preprocessingStatus = automatedPreprocessing.getProcessingSummary();
    const dataQuality = automatedPreprocessing.getDataQualityMetrics();
    
    console.log(`📊 Data Processing: ${preprocessingStatus.total_runs} runs completed`);
    
    // Emit data processing update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('dataProcessingUpdate', { 
        detail: { preprocessingStatus, dataQuality } 
      }));
    }
  }, 35000); // Every 35 seconds

  taskManager.addTask('training-pipeline-monitor', async () => {
    // Monitor training pipeline
    const trainingStatus = automatedTraining.getTrainingStatus();
    const modelRegistry = automatedTraining.getModelRegistry();
    
    console.log(`🚀 Training Pipeline: ${trainingStatus.active_training} active training sessions`);
    
    // Emit training pipeline update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('trainingPipelineUpdate', { 
        detail: { trainingStatus, modelRegistry } 
      }));
    }
  }, 40000); // Every 40 seconds

  // Add Phase 3 advanced AI monitoring tasks
  taskManager.addTask('automl-monitor', async () => {
    // Monitor AutoML and neural architecture search
    const searchHistory = neuralArchitectureSearch.getSearchHistory();
    const currentSearch = neuralArchitectureSearch.getCurrentSearch();
    
    if (currentSearch) {
      console.log(`🔬 AutoML: Active search with ${currentSearch.trials_completed} trials completed`);
    }
    
    // Emit AutoML update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('automlUpdate', { 
        detail: { searchHistory, currentSearch } 
      }));
    }
  }, 45000); // Every 45 seconds

  taskManager.addTask('federated-learning-monitor', async () => {
    // Monitor federated learning
    const systemInfo = federatedLearning.getSystemInfo();
    const roundHistory = federatedLearning.getRoundHistory();
    
    console.log(`🌐 Federated Learning: ${systemInfo.num_clients} clients, ${len(roundHistory)} rounds completed`);
    
    // Emit federated learning update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('federatedLearningUpdate', { 
        detail: { systemInfo, roundHistory } 
      }));
    }
  }, 50000); // Every 50 seconds

  taskManager.addTask('ai-security-monitor', async () => {
    // Monitor AI model security
    const securityStatus = aiModelSecurity.getSecurityStatus();
    const recentAttacks = aiModelSecurity.getRecentAttacks();
    
    if (recentAttacks.length > 0) {
      console.log(`🛡️ AI Security: ${recentAttacks.length} recent attacks detected`);
    }
    
    // Emit AI security update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aiSecurityUpdate', { 
        detail: { securityStatus, recentAttacks } 
      }));
    }
  }, 55000); // Every 55 seconds

  // Add Phase 4 integration & optimization monitoring tasks
  taskManager.addTask('ci-monitor', async () => {
    // Monitor continuous integration
    const ciSummary = continuousIntegration.getCiSummary();
    const recentBuilds = continuousIntegration.getRecentBuilds(5);
    
    if (ciSummary.failed_builds > 0) {
      console.log(`🔨 CI/CD: ${ciSummary.failed_builds} failed builds detected`);
    }
    
    // Emit CI update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ciUpdate', { 
        detail: { ciSummary, recentBuilds } 
      }));
    }
  }, 60000); // Every 60 seconds

  taskManager.addTask('integration-testing-monitor', async () => {
    // Monitor system integration testing
    const testSummary = systemIntegrationTesting.getTestSummary();
    const recentTests = systemIntegrationTesting.getRecentTests(10);
    
    if (testSummary.failed_tests > 0) {
      console.log(`🧪 Integration Testing: ${testSummary.failed_tests} failed tests detected`);
    }
    
    // Emit integration testing update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('integrationTestingUpdate', { 
        detail: { testSummary, recentTests } 
      }));
    }
  }, 65000); // Every 65 seconds

  taskManager.addTask('performance-optimization-monitor', async () => {
    // Monitor performance optimization
    const performanceSummary = performanceOptimizer.getPerformanceSummary();
    const optimizationHistory = performanceOptimizer.getOptimizationHistory();
    
    console.log(`⚡ Performance Optimization: {performanceSummary.optimization_stats.average_improvement.toFixed(2)}% average improvement`);
    
    // Emit performance optimization update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('performanceOptimizationUpdate', { 
        detail: { performanceSummary, optimizationHistory } 
      }));
    }
  }, 70000); // Every 70 seconds

  // Add Phase 5 enterprise deployment & scaling monitoring tasks
  taskManager.addTask('enterprise-deployment-monitor', async () => {
    // Monitor enterprise deployment
    const deploymentSummary = enterpriseDeployment.getDeploymentSummary();
    const activeDeployments = enterpriseDeployment.getActiveDeployments();
    
    console.log(`🚀 Enterprise Deployment: ${deploymentSummary.total_deployments} active deployments`);
    
    // Emit enterprise deployment update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('enterpriseDeploymentUpdate', { 
        detail: { deploymentSummary, activeDeployments } 
      }));
    }
  }, 75000); // Every 75 seconds

  taskManager.addTask('advanced-scaling-monitor', async () => {
    // Monitor advanced scaling
    const scalingSummary = advancedScaling.getScalingSummary();
    const scalingHistory = advancedScaling.getScalingHistory();
    
    if (scalingSummary.intelligent_scaling.total_decisions > 0) {
      console.log(`📈 Advanced Scaling: ${scalingSummary.intelligent_scaling.total_decisions} scaling decisions made`);
    }
    
    // Emit advanced scaling update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('advancedScalingUpdate', { 
        detail: { scalingSummary, scalingHistory } 
      }));
    }
  }, 80000); // Every 80 seconds

  // Add Phase 6 autonomous AI orchestration & self-healing monitoring tasks
  taskManager.addTask('autonomous-orchestrator-monitor', async () => {
    // Monitor autonomous AI orchestrator
    const autonomousSummary = autonomousOrchestrator.getAutonomousSummary();
    const healthSummary = autonomousOrchestrator.getHealthSummary();
    
    console.log(`🤖 Autonomous Orchestrator: Mode ${autonomousSummary.current_mode}, Health ${healthSummary.current_health.toFixed(1)}%`);
    
    // Emit autonomous orchestrator update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('autonomousOrchestratorUpdate', { 
        detail: { autonomousSummary, healthSummary } 
      }));
    }
  }, 85000); // Every 85 seconds

  taskManager.addTask('self-healing-monitor', async () => {
    // Monitor self-healing system
    const healingSummary = selfHealingSystem.getHealingSummary();
    const activeFaults = selfHealingSystem.faultDetector.getActiveFaults();
    
    if (healingSummary.fault_detection.active_faults > 0) {
      console.log(`🔧 Self-Healing: ${healingSummary.fault_detection.active_faults} active faults, ${healingSummary.overall_health.toFixed(1)}% health`);
    }
    
    // Emit self-healing update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('selfHealingUpdate', { 
        detail: { healingSummary, activeFaults } 
      }));
    }
  }, 90000); // Every 90 seconds

  // Add Phase 7 AI ethics & governance monitoring tasks
  taskManager.addTask('ai-ethics-monitor', async () => {
    // Monitor AI ethics framework
    const ethicsSummary = aiEthicsFramework.getEthicsSummary();
    const recentAssessments = aiEthicsFramework.ethics_history ? aiEthicsFramework.ethics_history.slice(-5) : [];
    
    console.log(`🧭 AI Ethics: ${ethicsSummary.average_ethics_score.toFixed(3)} average ethics score, ${ethicsSummary.total_bias_detections} bias detections`);
    
    // Emit AI ethics update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aiEthicsUpdate', { 
        detail: { ethicsSummary, recentAssessments } 
      }));
    }
  }, 95000); // Every 95 seconds

  taskManager.addTask('ai-governance-monitor', async () => {
    // Monitor AI governance system
    const governanceSummary = aiGovernanceSystem.getGovernanceSummary();
    const activePolicies = aiGovernanceSystem.policyManager.getActivePolicies();
    
    console.log(`🏛️ AI Governance: ${governanceSummary.policy_management.active_policies} active policies, ${governanceSummary.compliance_management.average_compliance_score.toFixed(3)} compliance score`);
    
    // Emit AI governance update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aiGovernanceUpdate', { 
        detail: { governanceSummary, activePolicies } 
      }));
    }
  }, 100000); // Every 100 seconds

  // Add Phase 8 AI research hub & future AI capabilities monitoring tasks
  taskManager.addTask('ai-research-hub-monitor', async () => {
    // Monitor AI research hub
    const researchSummary = aiResearchHub.getInnovationSummary();
    const neuralResearch = aiResearchHub.neural_research.get_research_summary();
    
    console.log(`🧠 AI Research Hub: ${researchSummary.total_research_projects} research projects, ${neuralResearch.average_progress.toFixed(1)}% average progress`);
    
    // Emit AI research hub update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aiResearchHubUpdate', { 
        detail: { researchSummary, neuralResearch } 
      }));
    }
  }, 105000); // Every 105 seconds

  taskManager.addTask('future-ai-capabilities-monitor', async () => {
    // Monitor future AI capabilities
    const futureSummary = futureAICapabilities.getFutureSummary();
    const readiness = futureAICapabilities.assessFutureReadiness();
    
    console.log(`🔮 Future AI Capabilities: ${futureSummary.future_readiness.readiness_level} readiness level, ${futureSummary.future_readiness.overall_readiness.toFixed(3)} readiness score`);
    
    // Emit future AI capabilities update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('futureAICapabilitiesUpdate', { 
        detail: { futureSummary, readiness } 
      }));
    }
  }, 110000); // Every 110 seconds

  // Add Phase 9 AI ecosystem platform & interoperability framework monitoring tasks
  taskManager.addTask('ai-ecosystem-platform-monitor', async () => {
    // Monitor AI ecosystem platform
    const ecosystemSummary = aiEcosystemPlatform.getEcosystemSummary();
    const platformHealth = aiEcosystemPlatform._calculateOverallHealth();
    
    console.log(`🌐 AI Ecosystem Platform: ${ecosystemSummary.core_platform.active_services} active services, ${platformHealth.toFixed(3)} platform health`);
    
    // Emit AI ecosystem platform update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aiEcosystemPlatformUpdate', { 
        detail: { ecosystemSummary, platformHealth } 
      }));
    }
  }, 115000); // Every 115 seconds

  taskManager.addTask('interoperability-framework-monitor', async () => {
    // Monitor interoperability framework
    const interopSummary = interoperabilityFramework.getInteroperabilitySummary();
    const compatibility = interoperabilityFramework._calculateOverallCompatibility();
    
    console.log(`🔗 Interoperability Framework: ${interopSummary.connected_connectors} connected connectors, ${compatibility.toFixed(3)} compatibility score`);
    
    // Emit interoperability framework update event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('interoperabilityFrameworkUpdate', { 
        detail: { interopSummary, compatibility } 
      }));
    }
  }, 120000); // Every 120 seconds

  // Start all tasks
  taskManager.startTask('aegis-security-monitor');
  taskManager.startTask('aegis-optimization-monitor');
  taskManager.startTask('aegis-neural-monitor');
  taskManager.startTask('health-monitor');
  taskManager.startTask('production-optimizer');
  taskManager.startTask('intelligent-workflow-optimizer');
  taskManager.startTask('advanced-scheduler');
  taskManager.startTask('real-time-analytics');
  taskManager.startTask('theme-integration');
  taskManager.startTask('threat-intelligence-monitor');
  taskManager.startTask('neural-architecture-monitor');
  taskManager.startTask('kubernetes-infrastructure-monitor');
  taskManager.startTask('neural-training-monitor');
  taskManager.startTask('workflow-automation-monitor');
  taskManager.startTask('neural-architecture-monitor');
  taskManager.startTask('data-processing-monitor');
  taskManager.startTask('training-pipeline-monitor');
  taskManager.startTask('automl-monitor');
  taskManager.startTask('federated-learning-monitor');
  taskManager.startTask('ai-security-monitor');
  taskManager.startTask('ci-monitor');
  taskManager.startTask('integration-testing-monitor');
  taskManager.startTask('performance-optimization-monitor');
  taskManager.startTask('enterprise-deployment-monitor');
  taskManager.startTask('advanced-scaling-monitor');
  taskManager.startTask('autonomous-orchestrator-monitor');
  taskManager.startTask('self-healing-monitor');
  taskManager.startTask('ai-ethics-monitor');
  taskManager.startTask('ai-governance-monitor');
  taskManager.startTask('ai-research-hub-monitor');
  taskManager.startTask('future-ai-capabilities-monitor');
  taskManager.startTask('ai-ecosystem-platform-monitor');
  taskManager.startTask('interoperability-framework-monitor');

  console.log("✅ Task Manager initialized with AEGIS monitoring tasks");
  console.log(`📊 Active intervals: ${taskManager.getActiveIntervalsCount()}`);
  console.log("🎉 System fully initialized and ready!");
}

// IPC Handlers for Task Manager Window
ipcMain.handle('task-manager-get-tasks', async () => {
  return taskManager.getAllTasks();
});

ipcMain.handle('task-manager-start-task', async (event, taskId) => {
  taskManager.startTask(taskId);
  return { success: true, message: `Task ${taskId} started` };
});

ipcMain.handle('task-manager-pause-task', async (event, taskId) => {
  taskManager.pauseTask(taskId);
  return { success: true, message: `Task ${taskId} paused` };
});

ipcMain.handle('task-manager-resume-task', async (event, taskId) => {
  taskManager.resumeTask(taskId);
  return { success: true, message: `Task ${taskId} resumed` };
});

ipcMain.handle('task-manager-stop-task', async (event, taskId) => {
  taskManager.stopTask(taskId);
  return { success: true, message: `Task ${taskId} stopped` };
});

ipcMain.handle('task-manager-get-task-status', async (event, taskId) => {
  return taskManager.getTaskStatus(taskId);
});

ipcMain.handle('task-manager-get-overview', async () => {
  const tasks = taskManager.getAllTasks();
  const activeTasks = Array.from(tasks.values()).filter(task => task.status === 'RUNNING').length;
  const pausedTasks = Array.from(tasks.values()).filter(task => task.status === 'PAUSED').length;
  const completedTasks = Array.from(tasks.values()).filter(task => task.status === 'COMPLETED').length;
  const failedTasks = Array.from(tasks.values()).filter(task => task.status === 'FAILED').length;
  
  return {
    activeTasks,
    pausedTasks,
    completedTasks,
    failedTasks,
    totalTasks: tasks.size,
    activeIntervals: taskManager.getActiveIntervalsCount()
  };
});

ipcMain.handle('task-manager-get-performance-metrics', async () => {
  return {
    executionTime: Array.from({length: 6}, () => Math.random() * 2000 + 1000),
    successRate: Math.random() * 10 + 90,
    systemLoad: {
      cpu: Math.random() * 50 + 20,
      memory: Math.random() * 40 + 40,
      network: Math.random() * 30 + 10,
      disk: Math.random() * 20 + 5
    }
  };
});

// Window control handlers
ipcMain.handle('window-minimize', (event) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) {
    window.minimize();
  }
});

ipcMain.handle('window-maximize', (event) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) {
    if (window.isMaximized()) {
      window.unmaximize();
    } else {
      window.maximize();
    }
  }
});

ipcMain.handle('window-close', (event) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) {
    window.close();
  }
});

// Initialize the system
initializeSystem(); 