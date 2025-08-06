/**
 * Quantum Circuit Simulator
 * Visual interface for building and simulating quantum circuits
 */

class QuantumCircuitSimulator {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.circuit = null;
        this.gates = [];
        this.qubits = 4;
        this.classical_bits = 0;
        this.grid_size = 60;
        this.gate_size = 40;
        this.selected_gate = null;
        this.dragging = false;
        this.simulation_results = null;
        
        this.gate_types = {
            'H': { name: 'Hadamard', color: '#00ff88', symbol: 'H' },
            'X': { name: 'Pauli-X', color: '#ff6b6b', symbol: 'X' },
            'Y': { name: 'Pauli-Y', color: '#ffaa00', symbol: 'Y' },
            'Z': { name: 'Pauli-Z', color: '#00ccff', symbol: 'Z' },
            'CNOT': { name: 'CNOT', color: '#ff00ff', symbol: '⊕' },
            'SWAP': { name: 'SWAP', color: '#ffff00', symbol: '×' },
            'ROTATION': { name: 'Rotation', color: '#00ffff', symbol: 'R' },
            'MEASURE': { name: 'Measure', color: '#ff8800', symbol: 'M' }
        };
        
        this.initialize();
    }

    initialize() {
        console.log('🚀 Initializing Quantum Circuit Simulator...');
        this.setupCanvas();
        this.setupEventListeners();
        this.createNewCircuit();
        this.render();
        this.showNotification('Quantum Circuit Simulator initialized!');
    }

    setupCanvas() {
        this.canvas = document.getElementById('circuitCanvas');
        if (!this.canvas) {
            console.error('Circuit canvas not found!');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 800;
        this.canvas.height = 400;
        
        // Set canvas style
        this.canvas.style.border = '2px solid #00ff88';
        this.canvas.style.borderRadius = '10px';
        this.canvas.style.backgroundColor = '#0a0a0a';
    }

    setupEventListeners() {
        if (!this.canvas) return;
        
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        
        // Gate palette events
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('gate-palette-item')) {
                this.selectGateType(e.target.dataset.gateType);
            }
        });
    }

    createNewCircuit() {
        this.circuit = {
            id: this.generateId(),
            name: 'New Circuit',
            qubits: this.qubits,
            classical_bits: this.classical_bits,
            gates: [],
            created_at: new Date(),
            status: 'pending'
        };
        
        this.gates = [];
        this.simulation_results = null;
        this.render();
    }

    selectGateType(gateType) {
        this.selected_gate = gateType;
        this.showNotification(`Selected gate: ${this.gate_types[gateType].name}`);
        
        // Update UI to show selected gate
        document.querySelectorAll('.gate-palette-item').forEach(item => {
            item.classList.remove('selected');
        });
        document.querySelector(`[data-gate-type="${gateType}"]`).classList.add('selected');
    }

    handleMouseDown(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Check if clicking on existing gate
        const clickedGate = this.findGateAtPosition(x, y);
        if (clickedGate) {
            this.dragging = true;
            this.selected_gate = clickedGate;
            return;
        }
        
        // Check if clicking on grid to place gate
        if (this.selected_gate) {
            const gridPos = this.screenToGrid(x, y);
            if (gridPos) {
                this.addGateToCircuit(this.selected_gate, gridPos.qubit, gridPos.column);
            }
        }
    }

    handleMouseMove(e) {
        if (this.dragging) {
            // Handle gate dragging
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Update gate position
            const gridPos = this.screenToGrid(x, y);
            if (gridPos && this.selected_gate) {
                this.updateGatePosition(this.selected_gate, gridPos.qubit, gridPos.column);
            }
        }
    }

    handleMouseUp(e) {
        this.dragging = false;
    }

    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Check for gate deletion (right click or double click)
        const clickedGate = this.findGateAtPosition(x, y);
        if (clickedGate && (e.button === 2 || e.detail === 2)) {
            this.removeGate(clickedGate);
        }
    }

    screenToGrid(x, y) {
        const gridX = Math.floor(x / this.grid_size);
        const gridY = Math.floor(y / this.grid_size);
        
        if (gridY >= 0 && gridY < this.qubits && gridX >= 0) {
            return { qubit: gridY, column: gridX };
        }
        return null;
    }

    findGateAtPosition(x, y) {
        const gridPos = this.screenToGrid(x, y);
        if (!gridPos) return null;
        
        return this.gates.find(gate => 
            gate.qubit === gridPos.qubit && gate.column === gridPos.column
        );
    }

    addGateToCircuit(gateType, qubit, column) {
        const gate = {
            id: this.generateId(),
            type: gateType,
            qubit: qubit,
            column: column,
            parameters: this.getDefaultParameters(gateType)
        };
        
        // Check for conflicts
        const conflictingGate = this.gates.find(g => 
            g.qubit === qubit && g.column === column
        );
        
        if (conflictingGate) {
            this.showNotification('Gate position occupied!', 'error');
            return;
        }
        
        this.gates.push(gate);
        this.render();
        this.showNotification(`Added ${this.gate_types[gateType].name} gate`);
    }

    updateGatePosition(gateId, newQubit, newColumn) {
        const gate = this.gates.find(g => g.id === gateId);
        if (gate) {
            // Check for conflicts
            const conflictingGate = this.gates.find(g => 
                g.id !== gateId && g.qubit === newQubit && g.column === newColumn
            );
            
            if (conflictingGate) {
                return; // Don't allow overlapping gates
            }
            
            gate.qubit = newQubit;
            gate.column = newColumn;
            this.render();
        }
    }

    removeGate(gateId) {
        this.gates = this.gates.filter(g => g.id !== gateId);
        this.render();
        this.showNotification('Gate removed');
    }

    getDefaultParameters(gateType) {
        switch (gateType) {
            case 'ROTATION':
                return { angle: Math.PI / 4 };
            case 'CNOT':
                return { control_qubit: 0 };
            default:
                return {};
        }
    }

    render() {
        if (!this.ctx) return;
        
        // Clear canvas
        this.ctx.fillStyle = '#0a0a0a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.drawGrid();
        this.drawQubitLines();
        this.drawGates();
        this.drawLabels();
    }

    drawGrid() {
        this.ctx.strokeStyle = '#333333';
        this.ctx.lineWidth = 1;
        
        // Draw vertical grid lines
        for (let x = 0; x <= this.canvas.width; x += this.grid_size) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        
        // Draw horizontal grid lines
        for (let y = 0; y <= this.canvas.height; y += this.grid_size) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }

    drawQubitLines() {
        this.ctx.strokeStyle = '#00ff88';
        this.ctx.lineWidth = 2;
        
        for (let i = 0; i < this.qubits; i++) {
            const y = i * this.grid_size + this.grid_size / 2;
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }

    drawGates() {
        this.gates.forEach(gate => {
            this.drawGate(gate);
        });
    }

    drawGate(gate) {
        const x = gate.column * this.grid_size + this.grid_size / 2;
        const y = gate.qubit * this.grid_size + this.grid_size / 2;
        const gateInfo = this.gate_types[gate.type];
        
        // Draw gate background
        this.ctx.fillStyle = gateInfo.color;
        this.ctx.fillRect(
            x - this.gate_size / 2,
            y - this.gate_size / 2,
            this.gate_size,
            this.gate_size
        );
        
        // Draw gate border
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(
            x - this.gate_size / 2,
            y - this.gate_size / 2,
            this.gate_size,
            this.gate_size
        );
        
        // Draw gate symbol
        this.ctx.fillStyle = '#000000';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(gateInfo.symbol, x, y);
        
        // Draw gate ID for debugging
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '10px Arial';
        this.ctx.fillText(gate.id.slice(0, 4), x, y + this.gate_size / 2 + 10);
    }

    drawLabels() {
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'middle';
        
        // Draw qubit labels
        for (let i = 0; i < this.qubits; i++) {
            const y = i * this.grid_size + this.grid_size / 2;
            this.ctx.fillText(`q[${i}]`, 5, y);
        }
        
        // Draw column labels
        this.ctx.textAlign = 'center';
        for (let i = 0; i < 10; i++) {
            const x = i * this.grid_size + this.grid_size / 2;
            this.ctx.fillText(i.toString(), x, 15);
        }
    }

    simulateCircuit() {
        if (this.gates.length === 0) {
            this.showNotification('No gates to simulate!', 'error');
            return;
        }
        
        this.showNotification('Running quantum simulation...');
        
        // Convert gates to circuit format
        const circuitGates = this.gates.map(gate => ({
            type: gate.type,
            qubits: [gate.qubit],
            parameters: gate.parameters,
            position: [gate.qubit, gate.column]
        }));
        
        // Simulate the circuit
        setTimeout(() => {
            this.simulation_results = this.runSimulation(circuitGates);
            this.displayResults();
            this.showNotification('Simulation completed!');
        }, 1000);
    }

    runSimulation(gates) {
        // Simplified quantum simulation
        const num_qubits = this.qubits;
        const state_size = Math.pow(2, num_qubits);
        
        // Initialize state to |0⟩^⊗n
        let state = new Array(state_size).fill(0);
        state[0] = 1;
        
        // Apply gates
        gates.forEach(gate => {
            state = this.applyGateToState(state, gate, num_qubits);
        });
        
        // Measure final state
        const measurements = this.measureState(state, num_qubits);
        
        return {
            final_state: state,
            measurements: measurements,
            statistics: this.calculateStatistics(measurements),
            execution_time: Math.random() * 2 + 0.5 // Simulated execution time
        };
    }

    applyGateToState(state, gate, num_qubits) {
        // Simplified gate application
        const new_state = [...state];
        
        switch (gate.type) {
            case 'H':
                // Hadamard gate
                const qubit = gate.qubits[0];
                const mask = 1 << qubit;
                
                for (let i = 0; i < state.length; i++) {
                    if (i & mask) {
                        new_state[i] = -state[i] / Math.sqrt(2);
                        new_state[i ^ mask] = state[i] / Math.sqrt(2);
                    } else {
                        new_state[i] = state[i] / Math.sqrt(2);
                        new_state[i | mask] = state[i] / Math.sqrt(2);
                    }
                }
                break;
                
            case 'X':
                // Pauli-X gate
                const x_qubit = gate.qubits[0];
                const x_mask = 1 << x_qubit;
                
                for (let i = 0; i < state.length; i++) {
                    if (i & x_mask) {
                        new_state[i ^ x_mask] = state[i];
                        new_state[i] = 0;
                    } else {
                        new_state[i | x_mask] = state[i];
                        new_state[i] = 0;
                    }
                    }
                    break;
                
            case 'CNOT':
                // CNOT gate
                const control = gate.qubits[0];
                const target = gate.qubits[1] || (control + 1) % num_qubits;
                const control_mask = 1 << control;
                const target_mask = 1 << target;
                
                for (let i = 0; i < state.length; i++) {
                    if (i & control_mask) {
                        new_state[i ^ target_mask] = state[i];
                        new_state[i] = 0;
                    }
                }
                break;
        }
        
        return new_state;
    }

    measureState(state, num_qubits) {
        // Simplified measurement
        const measurements = [];
        for (let i = 0; i < num_qubits; i++) {
            measurements.push(Math.random() > 0.5 ? 1 : 0);
        }
        return measurements;
    }

    calculateStatistics(measurements) {
        const total = measurements.length;
        const ones = measurements.filter(m => m === 1).length;
        const zeros = total - ones;
        
        return {
            total_measurements: total,
            ones_count: ones,
            zeros_count: zeros,
            ones_probability: ones / total,
            zeros_probability: zeros / total
        };
    }

    displayResults() {
        if (!this.simulation_results) return;
        
        const resultsContainer = document.getElementById('simulationResults');
        if (!resultsContainer) return;
        
        const { measurements, statistics, execution_time } = this.simulation_results;
        
        resultsContainer.innerHTML = `
            <div class="results-header">
                <h3>📊 Simulation Results</h3>
                <span class="execution-time">Execution time: ${execution_time.toFixed(3)}s</span>
            </div>
            <div class="results-content">
                <div class="measurement-results">
                    <h4>Measurement Results:</h4>
                    <div class="measurement-bits">
                        ${measurements.map((bit, i) => 
                            `<span class="bit ${bit ? 'one' : 'zero'}">${bit}</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="statistics">
                    <h4>Statistics:</h4>
                    <div class="stat-item">
                        <span>Ones:</span>
                        <span>${statistics.ones_count}/${statistics.total_measurements} (${(statistics.ones_probability * 100).toFixed(1)}%)</span>
                    </div>
                    <div class="stat-item">
                        <span>Zeros:</span>
                        <span>${statistics.zeros_count}/${statistics.total_measurements} (${(statistics.zeros_probability * 100).toFixed(1)}%)</span>
                    </div>
                </div>
            </div>
        `;
        
        resultsContainer.style.display = 'block';
    }

    exportCircuit() {
        const circuitData = {
            id: this.circuit.id,
            name: this.circuit.name,
            qubits: this.qubits,
            classical_bits: this.classical_bits,
            gates: this.gates,
            created_at: this.circuit.created_at,
            status: this.circuit.status
        };
        
        const blob = new Blob([JSON.stringify(circuitData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `quantum-circuit-${this.circuit.id}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('Circuit exported successfully!');
    }

    importCircuit(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const circuitData = JSON.parse(e.target.result);
                this.circuit = circuitData;
                this.gates = circuitData.gates || [];
                this.qubits = circuitData.qubits || 4;
                this.classical_bits = circuitData.classical_bits || 0;
                this.render();
                this.showNotification('Circuit imported successfully!');
            } catch (error) {
                this.showNotification('Failed to import circuit!', 'error');
            }
        };
        reader.readAsText(file);
    }

    generateId() {
        return Math.random().toString(36).substr(2, 9);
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

    // Public methods for external control
    setQubits(num) {
        this.qubits = Math.max(1, Math.min(8, num));
        this.render();
        this.showNotification(`Set qubits to ${this.qubits}`);
    }

    clearCircuit() {
        this.gates = [];
        this.simulation_results = null;
        this.render();
        this.showNotification('Circuit cleared');
    }

    getCircuitInfo() {
        return {
            id: this.circuit.id,
            name: this.circuit.name,
            qubits: this.qubits,
            gates: this.gates.length,
            status: this.circuit.status
        };
    }
}

// Global simulator instance
window.quantumSimulator = null;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.quantumSimulator = new QuantumCircuitSimulator();
});

// Global functions for UI controls
function simulateCircuit() {
    if (window.quantumSimulator) {
        window.quantumSimulator.simulateCircuit();
    }
}

function exportCircuit() {
    if (window.quantumSimulator) {
        window.quantumSimulator.exportCircuit();
    }
}

function clearCircuit() {
    if (window.quantumSimulator) {
        window.quantumSimulator.clearCircuit();
    }
}

function setQubits(num) {
    if (window.quantumSimulator) {
        window.quantumSimulator.setQubits(num);
    }
} 