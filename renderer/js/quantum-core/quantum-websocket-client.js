/**
 * Quantum WebSocket Client
 * Connects frontend quantum interface with Python integration layer
 * Enables real-time communication and data synchronization
 */

class QuantumWebSocketClient {
    constructor(serverUrl = 'ws://localhost:8765') {
        this.serverUrl = serverUrl;
        this.websocket = null;
        this.connected = false;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 2000;
        this.messageQueue = [];
        this.eventListeners = new Map();
        this.heartbeatInterval = null;
        this.lastHeartbeat = Date.now();
        
        this.initialize();
    }

    initialize() {
        console.log('🚀 Initializing Quantum WebSocket Client...');
        this.connect();
        this.setupEventListeners();
    }

    connect() {
        try {
            console.log(`🔌 Connecting to ${this.serverUrl}...`);
            this.websocket = new WebSocket(this.serverUrl);
            
            this.websocket.onopen = () => {
                console.log('✅ WebSocket connected successfully!');
                this.connected = true;
                this.reconnectAttempts = 0;
                this.startHeartbeat();
                this.processMessageQueue();
                this.emit('connected');
            };
            
            this.websocket.onmessage = (event) => {
                this.handleMessage(event.data);
            };
            
            this.websocket.onclose = (event) => {
                console.log('🔌 WebSocket connection closed');
                this.connected = false;
                this.stopHeartbeat();
                this.emit('disconnected', event);
                
                if (this.reconnectAttempts < this.maxReconnectAttempts) {
                    this.scheduleReconnect();
                }
            };
            
            this.websocket.onerror = (error) => {
                console.error('❌ WebSocket error:', error);
                this.emit('error', error);
            };
            
        } catch (error) {
            console.error('❌ Failed to create WebSocket connection:', error);
            this.scheduleReconnect();
        }
    }

    scheduleReconnect() {
        this.reconnectAttempts++;
        const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
        
        console.log(`🔄 Scheduling reconnect attempt ${this.reconnectAttempts} in ${delay}ms...`);
        
        setTimeout(() => {
            if (!this.connected) {
                this.connect();
            }
        }, delay);
    }

    startHeartbeat() {
        this.heartbeatInterval = setInterval(() => {
            if (this.connected) {
                this.send({
                    type: 'heartbeat',
                    data: { timestamp: Date.now() }
                });
                this.lastHeartbeat = Date.now();
            }
        }, 30000); // Send heartbeat every 30 seconds
    }

    stopHeartbeat() {
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
            this.heartbeatInterval = null;
        }
    }

    send(message) {
        if (this.connected && this.websocket) {
            try {
                this.websocket.send(JSON.stringify(message));
            } catch (error) {
                console.error('❌ Error sending message:', error);
                this.messageQueue.push(message);
            }
        } else {
            this.messageQueue.push(message);
        }
    }

    processMessageQueue() {
        while (this.messageQueue.length > 0) {
            const message = this.messageQueue.shift();
            this.send(message);
        }
    }

    handleMessage(data) {
        try {
            const message = JSON.parse(data);
            console.log('📨 Received message:', message.type);
            
            // Emit event for message type
            this.emit(message.type, message.data);
            
            // Handle specific message types
            switch (message.type) {
                case 'system_status':
                    this.handleSystemStatus(message.data);
                    break;
                case 'team_status':
                    this.handleTeamStatus(message.data);
                    break;
                case 'task_progress_updated':
                    this.handleTaskProgressUpdate(message.data);
                    break;
                case 'circuit_created':
                    this.handleCircuitCreated(message.data);
                    break;
                case 'circuit_executed':
                    this.handleCircuitExecuted(message.data);
                    break;
                case 'algorithm_executed':
                    this.handleAlgorithmExecuted(message.data);
                    break;
                case 'error':
                    this.handleError(message.data);
                    break;
                case 'heartbeat':
                    this.handleHeartbeat(message.data);
                    break;
                default:
                    console.log('📨 Unhandled message type:', message.type);
            }
            
        } catch (error) {
            console.error('❌ Error parsing message:', error);
        }
    }

    handleSystemStatus(data) {
        console.log('📊 System status updated:', data);
        
        // Update UI with system status
        this.updateSystemStatusUI(data);
        
        // Emit system status event
        this.emit('systemStatusUpdated', data);
    }

    handleTeamStatus(data) {
        console.log('👥 Team status updated:', data);
        
        // Update team dashboard
        if (window.quantumDashboard) {
            window.quantumDashboard.updateTeamStatus(data);
        }
        
        // Emit team status event
        this.emit('teamStatusUpdated', data);
    }

    handleTaskProgressUpdate(data) {
        console.log('📈 Task progress updated:', data);
        
        // Update task progress in UI
        this.updateTaskProgressUI(data);
        
        // Emit task progress event
        this.emit('taskProgressUpdated', data);
    }

    handleCircuitCreated(data) {
        console.log('🔧 Circuit created:', data);
        
        // Update circuit simulator
        if (window.quantumSimulator) {
            window.quantumSimulator.onCircuitCreated(data);
        }
        
        // Emit circuit created event
        this.emit('circuitCreated', data);
    }

    handleCircuitExecuted(data) {
        console.log('⚡ Circuit executed:', data);
        
        // Update circuit simulator with results
        if (window.quantumSimulator) {
            window.quantumSimulator.onCircuitExecuted(data);
        }
        
        // Emit circuit executed event
        this.emit('circuitExecuted', data);
    }

    handleAlgorithmExecuted(data) {
        console.log('🧮 Algorithm executed:', data);
        
        // Update algorithm results in UI
        this.updateAlgorithmResultsUI(data);
        
        // Emit algorithm executed event
        this.emit('algorithmExecuted', data);
    }

    handleError(data) {
        console.error('❌ Server error:', data.message);
        
        // Show error notification
        this.showNotification(data.message, 'error');
        
        // Emit error event
        this.emit('error', data);
    }

    handleHeartbeat(data) {
        // Update last heartbeat time
        this.lastHeartbeat = Date.now();
    }

    updateSystemStatusUI(data) {
        // Update system status display
        const statusContainer = document.getElementById('systemStatus');
        if (statusContainer) {
            statusContainer.innerHTML = `
                <div class="status-item">
                    <span>Active Teams:</span>
                    <span>${this.countActiveTeams(data.team_status)}/9</span>
                </div>
                <div class="status-item">
                    <span>Completed Tasks:</span>
                    <span>${data.task_progress.completed_tasks}/${data.task_progress.total_tasks}</span>
                </div>
                <div class="status-item">
                    <span>Active Circuits:</span>
                    <span>${data.active_circuits}</span>
                </div>
                <div class="status-item">
                    <span>System Status:</span>
                    <span class="status-ready">${data.quantum_processor_status}</span>
                </div>
            `;
        }
    }

    updateTaskProgressUI(data) {
        // Update task progress bars
        const progressBars = document.querySelectorAll('.progress-fill');
        if (progressBars.length > 0) {
            // Update progress based on team
            const teamId = data.team_id;
            const progress = data.progress;
            
            // Find corresponding progress bar and update
            progressBars.forEach(bar => {
                if (bar.dataset.team === teamId) {
                    bar.style.width = `${progress}%`;
                }
            });
        }
    }

    updateAlgorithmResultsUI(data) {
        // Update algorithm results display
        const resultsContainer = document.getElementById('algorithmResults');
        if (resultsContainer) {
            resultsContainer.innerHTML = `
                <div class="algorithm-result">
                    <h4>${data.algorithm.toUpperCase()} Algorithm</h4>
                    <div class="result-data">
                        <pre>${JSON.stringify(data.result, null, 2)}</pre>
                    </div>
                </div>
            `;
        }
    }

    countActiveTeams(teamStatus) {
        let activeCount = 0;
        for (const team of Object.values(teamStatus)) {
            if (team.status === 'active' || team.status === 'busy') {
                activeCount++;
            }
        }
        return activeCount;
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        if (notification) {
            notification.textContent = message;
            notification.className = `notification show ${type}`;
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    // Event handling methods
    on(event, callback) {
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, []);
        }
        this.eventListeners.get(event).push(callback);
    }

    off(event, callback) {
        if (this.eventListeners.has(event)) {
            const listeners = this.eventListeners.get(event);
            const index = listeners.indexOf(callback);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        }
    }

    emit(event, data) {
        if (this.eventListeners.has(event)) {
            this.eventListeners.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in event listener for ${event}:`, error);
                }
            });
        }
    }

    // API methods for quantum operations
    createCircuit(name, numQubits, numClassicalBits = 0) {
        this.send({
            type: 'create_circuit',
            data: {
                name: name,
                num_qubits: numQubits,
                num_classical_bits: numClassicalBits
            }
        });
    }

    executeCircuit(circuitId) {
        this.send({
            type: 'execute_circuit',
            data: {
                circuit_id: circuitId
            }
        });
    }

    getCircuitInfo(circuitId) {
        this.send({
            type: 'get_circuit_info',
            data: {
                circuit_id: circuitId
            }
        });
    }

    listCircuits() {
        this.send({
            type: 'list_circuits',
            data: {}
        });
    }

    exportCircuit(circuitId) {
        this.send({
            type: 'export_circuit',
            data: {
                circuit_id: circuitId
            }
        });
    }

    importCircuit(circuitData) {
        this.send({
            type: 'import_circuit',
            data: {
                circuit_data: circuitData
            }
        });
    }

    runAlgorithm(algorithmName, parameters = {}) {
        this.send({
            type: 'run_algorithm',
            data: {
                algorithm: algorithmName,
                parameters: parameters
            }
        });
    }

    getTeamStatus() {
        this.send({
            type: 'get_team_status',
            data: {}
        });
    }

    updateTaskProgress(teamId, taskId, status, progress = 0) {
        this.send({
            type: 'update_task_progress',
            data: {
                team_id: teamId,
                task_id: taskId,
                status: status,
                progress: progress
            }
        });
    }

    getSystemStatus() {
        this.send({
            type: 'get_system_status',
            data: {}
        });
    }

    disconnect() {
        if (this.websocket) {
            this.websocket.close();
        }
        this.stopHeartbeat();
        this.connected = false;
    }

    // Utility methods
    isConnected() {
        return this.connected;
    }

    getConnectionStatus() {
        return {
            connected: this.connected,
            reconnectAttempts: this.reconnectAttempts,
            lastHeartbeat: this.lastHeartbeat
        };
    }
}

// Global WebSocket client instance
window.quantumWebSocketClient = null;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.quantumWebSocketClient = new QuantumWebSocketClient();
    
    // Set up global event listeners
    window.quantumWebSocketClient.on('connected', () => {
        console.log('🎉 Quantum WebSocket Client connected!');
        showNotification('Connected to Quantum Processing Server', 'success');
    });
    
    window.quantumWebSocketClient.on('disconnected', () => {
        console.log('🔌 Quantum WebSocket Client disconnected');
        showNotification('Disconnected from Quantum Processing Server', 'error');
    });
    
    window.quantumWebSocketClient.on('error', (error) => {
        console.error('❌ Quantum WebSocket Client error:', error);
        showNotification('Connection error: ' + error.message, 'error');
    });
});

// Global notification function
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.textContent = message;
        notification.className = `notification show ${type}`;
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
} 