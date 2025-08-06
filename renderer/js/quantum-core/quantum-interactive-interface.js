/**
 * Quantum Interactive Interface
 * Provides user controls for quantum operations and circuit creation
 */

class QuantumInteractiveInterface {
    constructor() {
        this.websocket = null;
        this.websocketUrl = 'ws://localhost:8765';
        this.connectionStatus = 'disconnected';
        this.currentCircuit = null;
        this.availableGates = ['H', 'X', 'Y', 'Z', 'CNOT', 'SWAP', 'RX', 'RY', 'RZ', 'CCX', 'CRZ'];
        this.qubitCount = 2;
        this.executionHistory = [];
        this.quantumState = null;
        this.algorithmTemplates = {
            'Bell State': ['H', 'CNOT'],
            'Quantum Teleportation': ['H', 'CNOT', 'H', 'CNOT', 'H'],
            'Grover Search': ['H', 'X', 'H', 'CNOT', 'H', 'X', 'H'],
            'Quantum Fourier Transform': ['H', 'S', 'T', 'H'],
            'Custom': []
        };
        
        this.initialize();
    }

    initialize() {
        console.log('🚀 Initializing Quantum Interactive Interface...');
        this.setupEventListeners();
        this.connectToQuantumServer();
        this.updateConnectionStatus();
        this.showNotification('Quantum Interactive Interface initialized successfully!', 'success');
        this.initializeQuantumVisualization();
    }

    setupEventListeners() {
        // Circuit creation controls
        document.getElementById('createCircuitBtn')?.addEventListener('click', () => this.createCircuit());
        document.getElementById('clearCircuitBtn')?.addEventListener('click', () => this.clearCircuit());
        document.getElementById('executeCircuitBtn')?.addEventListener('click', () => this.executeCircuit());
        
        // Gate addition controls
        document.getElementById('addGateBtn')?.addEventListener('click', () => this.addGate());
        
        // Algorithm templates
        document.getElementById('loadAlgorithmBtn')?.addEventListener('click', () => this.loadAlgorithm());
        
        // Advanced controls
        document.getElementById('optimizeCircuitBtn')?.addEventListener('click', () => this.optimizeCircuit());
        document.getElementById('measureQubitBtn')?.addEventListener('click', () => this.measureQubit());
        document.getElementById('entangleQubitsBtn')?.addEventListener('click', () => this.entangleQubits());
        
        // Real-time controls
        document.getElementById('startRealTimeBtn')?.addEventListener('click', () => this.startRealTimeProcessing());
        document.getElementById('stopRealTimeBtn')?.addEventListener('click', () => this.stopRealTimeProcessing());
    }

    connectToQuantumServer() {
        try {
            console.log(`🔌 Connecting to Quantum Integration Server: ${this.websocketUrl}`);
            this.websocket = new WebSocket(this.websocketUrl);
            
            this.websocket.onopen = () => {
                console.log('✅ Connected to Quantum Integration Server');
                this.connectionStatus = 'connected';
                this.updateConnectionStatus();
                this.showNotification('Connected to Quantum Server!', 'success');
                
                // Send initial handshake
                this.sendMessage({
                    type: 'handshake',
                    client: 'quantum-interface',
                    version: '2.0.0'
                });
            };
            
            this.websocket.onmessage = (event) => {
                const message = JSON.parse(event.data);
                this.handleServerMessage(message);
            };
            
            this.websocket.onclose = () => {
                console.log('❌ Disconnected from Quantum Integration Server');
                this.connectionStatus = 'disconnected';
                this.updateConnectionStatus();
                this.showNotification('Disconnected from Quantum Server', 'error');
                
                // Attempt to reconnect
                setTimeout(() => this.connectToQuantumServer(), 5000);
            };
            
            this.websocket.onerror = (error) => {
                console.error('WebSocket error:', error);
                this.connectionStatus = 'error';
                this.updateConnectionStatus();
                this.showNotification('Connection error', 'error');
            };
            
        } catch (error) {
            console.error('Failed to connect to quantum server:', error);
            this.showNotification('Failed to connect to quantum server', 'error');
        }
    }

    handleServerMessage(message) {
        console.log('📨 Received message from quantum server:', message);
        
        switch (message.type) {
            case 'circuit_execution_result':
                this.handleExecutionResult(message);
                break;
            case 'quantum_state_update':
                this.updateQuantumState(message.state);
                break;
            case 'optimization_result':
                this.handleOptimizationResult(message);
                break;
            case 'error':
                this.showNotification(`Server error: ${message.message}`, 'error');
                break;
            default:
                console.log('Unknown message type:', message.type);
        }
    }

    sendMessage(message) {
        if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
            this.websocket.send(JSON.stringify(message));
        } else {
            console.warn('WebSocket not connected, cannot send message');
        }
    }

    updateConnectionStatus() {
        const statusElement = document.getElementById('connectionStatus');
        if (statusElement) {
            const statusMap = {
                'connected': '🟢 Connected to Quantum Server',
                'disconnected': '🔴 Disconnected',
                'error': '🔴 Connection Error'
            };
            statusElement.textContent = statusMap[this.connectionStatus] || '🟡 Connecting...';
            statusElement.className = `status-indicator ${this.connectionStatus}`;
        }
    }

    createCircuit() {
        const circuitName = document.getElementById('circuitNameInput')?.value || 'Quantum Circuit';
        const qubitCount = parseInt(document.getElementById('qubitCountInput')?.value) || 2;
        
        this.currentCircuit = {
            name: circuitName,
            qubits: qubitCount,
            gates: [],
            created: new Date().toISOString()
        };
        
        this.updateCircuitDisplay();
        this.showNotification(`Circuit "${circuitName}" created with ${qubitCount} qubits`, 'success');
    }

    addGate() {
        if (!this.currentCircuit) {
            this.showNotification('Please create a circuit first', 'warning');
            return;
        }
        
        const gateType = document.getElementById('gateTypeSelect')?.value;
        const targetQubit = parseInt(document.getElementById('targetQubitInput')?.value) || 0;
        const controlQubit = document.getElementById('controlQubitInput')?.value ? 
            parseInt(document.getElementById('controlQubitInput').value) : null;
        
        if (targetQubit >= this.currentCircuit.qubits) {
            this.showNotification('Target qubit out of range', 'error');
            return;
        }
        
        const gate = {
            type: gateType,
            target: targetQubit,
            control: controlQubit,
            timestamp: new Date().toISOString()
        };
        
        this.currentCircuit.gates.push(gate);
        this.updateCircuitDisplay();
        this.showNotification(`Added ${gateType} gate to qubit ${targetQubit}`, 'success');
    }

    executeCircuit() {
        if (!this.currentCircuit || this.currentCircuit.gates.length === 0) {
            this.showNotification('No circuit to execute', 'warning');
            return;
        }
        
        this.showNotification('Executing quantum circuit...', 'info');
        
        const executionMessage = {
            type: 'execute_circuit',
            circuit: this.currentCircuit,
            options: {
                shots: 1000,
                optimization_level: 1
            }
        };
        
        this.sendMessage(executionMessage);
        
        // Add to execution history
        this.executionHistory.push({
            circuit: this.currentCircuit,
            timestamp: new Date().toISOString(),
            status: 'executing'
        });
        
        this.updateExecutionHistory();
    }

    handleExecutionResult(message) {
        console.log('📊 Circuit execution result:', message);
        
        // Update execution history
        const lastExecution = this.executionHistory[this.executionHistory.length - 1];
        if (lastExecution) {
            lastExecution.status = 'completed';
            lastExecution.result = message.result;
            lastExecution.executionTime = message.execution_time;
        }
        
        this.updateExecutionHistory();
        this.updateResultsDisplay(message.result);
        this.showNotification(`Circuit executed successfully in ${message.execution_time}ms`, 'success');
    }

    loadAlgorithm() {
        const algorithmName = document.getElementById('algorithmSelect')?.value;
        if (!algorithmName || algorithmName === 'Custom') {
            this.showNotification('Please select a valid algorithm', 'warning');
            return;
        }
        
        const gates = this.algorithmTemplates[algorithmName];
        if (!gates) {
            this.showNotification('Algorithm template not found', 'error');
            return;
        }
        
        // Create circuit with algorithm gates
        this.createCircuit();
        gates.forEach((gateType, index) => {
            const gate = {
                type: gateType,
                target: index % this.currentCircuit.qubits,
                control: gateType === 'CNOT' ? Math.floor(index / this.currentCircuit.qubits) : null,
                timestamp: new Date().toISOString()
            };
            this.currentCircuit.gates.push(gate);
        });
        
        this.updateCircuitDisplay();
        this.showNotification(`Loaded ${algorithmName} algorithm`, 'success');
    }

    optimizeCircuit() {
        if (!this.currentCircuit || this.currentCircuit.gates.length === 0) {
            this.showNotification('No circuit to optimize', 'warning');
            return;
        }
        
        this.showNotification('Optimizing quantum circuit...', 'info');
        
        const optimizationMessage = {
            type: 'optimize_circuit',
            circuit: this.currentCircuit,
            optimization_level: 2
        };
        
        this.sendMessage(optimizationMessage);
    }

    handleOptimizationResult(message) {
        console.log('🔧 Circuit optimization result:', message);
        
        if (message.optimized_circuit) {
            this.currentCircuit = message.optimized_circuit;
            this.updateCircuitDisplay();
            this.showNotification(`Circuit optimized! Reduced from ${message.original_gates} to ${message.optimized_gates} gates`, 'success');
        }
    }

    measureQubit() {
        const qubitIndex = parseInt(document.getElementById('measureQubitInput')?.value) || 0;
        
        if (!this.quantumState) {
            this.showNotification('No quantum state to measure', 'warning');
            return;
        }
        
        const measurementMessage = {
            type: 'measure_qubit',
            qubit_index: qubitIndex,
            shots: 100
        };
        
        this.sendMessage(measurementMessage);
        this.showNotification(`Measuring qubit ${qubitIndex}...`, 'info');
    }

    entangleQubits() {
        const qubit1 = parseInt(document.getElementById('entangleQubit1Input')?.value) || 0;
        const qubit2 = parseInt(document.getElementById('entangleQubit2Input')?.value) || 1;
        
        if (qubit1 === qubit2) {
            this.showNotification('Cannot entangle qubit with itself', 'error');
            return;
        }
        
        const entanglementMessage = {
            type: 'create_entanglement',
            qubit1: qubit1,
            qubit2: qubit2,
            method: 'bell_state'
        };
        
        this.sendMessage(entanglementMessage);
        this.showNotification(`Creating entanglement between qubits ${qubit1} and ${qubit2}...`, 'info');
    }

    startRealTimeProcessing() {
        this.showNotification('Starting real-time quantum processing...', 'info');
        
        const realTimeMessage = {
            type: 'start_real_time',
            interval: 1000, // 1 second updates
            metrics: ['state_vector', 'entanglement_entropy', 'coherence_time']
        };
        
        this.sendMessage(realTimeMessage);
    }

    stopRealTimeProcessing() {
        this.showNotification('Stopping real-time processing...', 'info');
        
        const stopMessage = {
            type: 'stop_real_time'
        };
        
        this.sendMessage(stopMessage);
    }

    updateQuantumState(state) {
        this.quantumState = state;
        this.updateQuantumVisualization();
    }

    initializeQuantumVisualization() {
        // Initialize quantum state visualization
        const canvas = document.getElementById('quantumStateCanvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }

    updateQuantumVisualization() {
        if (!this.quantumState) return;
        
        const canvas = document.getElementById('quantumStateCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, width, height);
        
        // Draw quantum state representation
        if (this.quantumState.state_vector) {
            this.drawStateVector(ctx, width, height);
        }
        
        if (this.quantumState.bloch_sphere) {
            this.drawBlochSphere(ctx, width, height);
        }
    }

    drawStateVector(ctx, width, height) {
        const stateVector = this.quantumState.state_vector;
        const numStates = stateVector.length;
        const barWidth = width / numStates;
        
        ctx.fillStyle = '#00ff88';
        stateVector.forEach((amplitude, index) => {
            const barHeight = Math.abs(amplitude) * height * 0.8;
            const x = index * barWidth;
            const y = height - barHeight;
            
            ctx.fillRect(x, y, barWidth - 2, barHeight);
            
            // Draw probability text
            ctx.fillStyle = '#ffffff';
            ctx.font = '12px Arial';
            ctx.fillText(`${(Math.abs(amplitude) ** 2).toFixed(3)}`, x, height - 5);
            ctx.fillStyle = '#00ff88';
        });
    }

    drawBlochSphere(ctx, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 4;
        
        // Draw sphere outline
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.stroke();
        
        // Draw state vector
        if (this.quantumState.bloch_sphere) {
            const { theta, phi } = this.quantumState.bloch_sphere;
            const x = centerX + radius * Math.sin(theta) * Math.cos(phi);
            const y = centerY + radius * Math.sin(theta) * Math.sin(phi);
            
            ctx.fillStyle = '#ff6b6b';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, 2 * Math.PI);
            ctx.fill();
        }
    }

    updateCircuitDisplay() {
        const circuitDisplay = document.getElementById('circuitDisplay');
        if (!circuitDisplay || !this.currentCircuit) return;
        
        let html = `<h4>Circuit: ${this.currentCircuit.name}</h4>`;
        html += `<p>Qubits: ${this.currentCircuit.qubits}</p>`;
        html += `<p>Gates: ${this.currentCircuit.gates.length}</p>`;
        html += '<div class="gate-list">';
        
        this.currentCircuit.gates.forEach((gate, index) => {
            const controlText = gate.control !== null ? ` (control: ${gate.control})` : '';
            html += `<div class="gate-item">${index + 1}. ${gate.type} → Qubit ${gate.target}${controlText}</div>`;
        });
        
        html += '</div>';
        circuitDisplay.innerHTML = html;
    }

    updateExecutionHistory() {
        const historyDisplay = document.getElementById('executionHistory');
        if (!historyDisplay) return;
        
        let html = '<h4>Execution History</h4>';
        
        this.executionHistory.slice(-5).reverse().forEach((execution, index) => {
            const statusIcon = execution.status === 'completed' ? '✅' : '⏳';
            const timeText = execution.executionTime ? ` (${execution.executionTime}ms)` : '';
            html += `<div class="history-item">${statusIcon} ${execution.circuit.name}${timeText}</div>`;
        });
        
        historyDisplay.innerHTML = html;
    }

    updateResultsDisplay(results) {
        const resultsDisplay = document.getElementById('resultsDisplay');
        if (!resultsDisplay) return;
        
        let html = '<h4>Execution Results</h4>';
        
        if (results.measurements) {
            html += '<div class="measurements">';
            Object.entries(results.measurements).forEach(([state, count]) => {
                const probability = (count / results.shots * 100).toFixed(1);
                html += `<div class="measurement-item">|${state}⟩: ${count} (${probability}%)</div>`;
            });
            html += '</div>';
        }
        
        if (results.state_vector) {
            html += '<div class="state-vector">';
            html += '<h5>Final State Vector:</h5>';
            results.state_vector.forEach((amplitude, index) => {
                const probability = (Math.abs(amplitude) ** 2 * 100).toFixed(1);
                html += `<div>|${index}⟩: ${amplitude.toFixed(3)} (${probability}%)</div>`;
            });
            html += '</div>';
        }
        
        resultsDisplay.innerHTML = html;
    }

    clearCircuit() {
        this.currentCircuit = null;
        this.updateCircuitDisplay();
        this.showNotification('Circuit cleared', 'info');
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
}

// Initialize the interface when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.quantumInterface = new QuantumInteractiveInterface();
});

// Global functions for HTML onclick handlers
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected tab content
    const selectedContent = document.getElementById(tabName + 'Tab');
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
    
    // Add active class to selected tab
    const selectedTab = document.querySelector(`[onclick="switchTab('${tabName}')"]`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
} 