/**
 * Quantum State Manager
 * Handles quantum state visualization, Bloch sphere representation, and state vector management
 */

class QuantumStateManager {
    constructor() {
        this.states = {};
        this.current_state_id = null;
        this.visualization_mode = 'bloch'; // 'bloch', 'vector', 'density'
        this.animation_speed = 1.0;
        this.auto_update = true;
        
        this.bloch_canvas = null;
        this.bloch_ctx = null;
        this.vector_canvas = null;
        this.vector_ctx = null;
        
        this.initialize();
    }

    initialize() {
        console.log('🚀 Initializing Quantum State Manager...');
        this.setupCanvases();
        this.setupEventListeners();
        this.createDefaultStates();
        this.startAutoUpdate();
        this.showNotification('Quantum State Manager initialized!');
    }

    setupCanvases() {
        // Setup Bloch sphere canvas
        this.bloch_canvas = document.getElementById('blochCanvas');
        if (this.bloch_canvas) {
            this.bloch_ctx = this.bloch_canvas.getContext('2d');
            this.bloch_canvas.width = 300;
            this.bloch_canvas.height = 300;
        }
        
        // Setup state vector canvas
        this.vector_canvas = document.getElementById('vectorCanvas');
        if (this.vector_canvas) {
            this.vector_ctx = this.vector_canvas.getContext('2d');
            this.vector_canvas.width = 400;
            this.vector_canvas.height = 300;
        }
    }

    setupEventListeners() {
        // Visualization mode selector
        document.addEventListener('change', (e) => {
            if (e.target.id === 'visualizationMode') {
                this.visualization_mode = e.target.value;
                this.updateVisualization();
            }
        });
        
        // Animation speed control
        document.addEventListener('input', (e) => {
            if (e.target.id === 'animationSpeed') {
                this.animation_speed = parseFloat(e.target.value);
            }
        });
        
        // Auto-update toggle
        document.addEventListener('change', (e) => {
            if (e.target.id === 'autoUpdate') {
                this.auto_update = e.target.checked;
                if (this.auto_update) {
                    this.startAutoUpdate();
                } else {
                    this.stopAutoUpdate();
                }
            }
        });
    }

    createDefaultStates() {
        // Create some default quantum states
        this.createState('|0⟩', { theta: 0, phi: 0 }, 'Computational basis state |0⟩');
        this.createState('|1⟩', { theta: Math.PI, phi: 0 }, 'Computational basis state |1⟩');
        this.createState('|+⟩', { theta: Math.PI/2, phi: 0 }, 'Superposition state |+⟩ = (|0⟩ + |1⟩)/√2');
        this.createState('|-⟩', { theta: Math.PI/2, phi: Math.PI }, 'Superposition state |-⟩ = (|0⟩ - |1⟩)/√2');
        this.createState('|i⟩', { theta: Math.PI/2, phi: Math.PI/2 }, 'Superposition state |i⟩ = (|0⟩ + i|1⟩)/√2');
        this.createState('|-i⟩', { theta: Math.PI/2, phi: -Math.PI/2 }, 'Superposition state |-i⟩ = (|0⟩ - i|1⟩)/√2');
        
        this.current_state_id = '|0⟩';
        this.updateVisualization();
    }

    createState(name, parameters, description = '') {
        const state_id = name;
        const state = {
            id: state_id,
            name: name,
            description: description,
            parameters: parameters,
            created_at: new Date(),
            modified_at: new Date(),
            amplitude_real: this.calculateAmplitudeReal(parameters),
            amplitude_imag: this.calculateAmplitudeImag(parameters),
            probability_0: this.calculateProbability0(parameters),
            probability_1: this.calculateProbability1(parameters)
        };
        
        this.states[state_id] = state;
        this.updateStateList();
        
        return state_id;
    }

    calculateAmplitudeReal(parameters) {
        const { theta, phi } = parameters;
        return Math.cos(theta / 2);
    }

    calculateAmplitudeImag(parameters) {
        const { theta, phi } = parameters;
        return Math.sin(theta / 2) * Math.cos(phi);
    }

    calculateProbability0(parameters) {
        const { theta } = parameters;
        return Math.pow(Math.cos(theta / 2), 2);
    }

    calculateProbability1(parameters) {
        const { theta } = parameters;
        return Math.pow(Math.sin(theta / 2), 2);
    }

    updateState(state_id, parameters) {
        if (!this.states[state_id]) return false;
        
        const state = this.states[state_id];
        state.parameters = { ...state.parameters, ...parameters };
        state.modified_at = new Date();
        state.amplitude_real = this.calculateAmplitudeReal(state.parameters);
        state.amplitude_imag = this.calculateAmplitudeImag(state.parameters);
        state.probability_0 = this.calculateProbability0(state.parameters);
        state.probability_1 = this.calculateProbability1(state.parameters);
        
        this.updateVisualization();
        return true;
    }

    selectState(state_id) {
        if (this.states[state_id]) {
            this.current_state_id = state_id;
            this.updateVisualization();
            this.showNotification(`Selected state: ${this.states[state_id].name}`);
        }
    }

    deleteState(state_id) {
        if (this.states[state_id] && Object.keys(this.states).length > 1) {
            delete this.states[state_id];
            if (this.current_state_id === state_id) {
                this.current_state_id = Object.keys(this.states)[0];
            }
            this.updateStateList();
            this.updateVisualization();
            this.showNotification('State deleted');
        }
    }

    updateStateList() {
        const stateList = document.getElementById('stateList');
        if (!stateList) return;
        
        stateList.innerHTML = '';
        Object.values(this.states).forEach(state => {
            const stateItem = document.createElement('div');
            stateItem.className = `state-item ${state.id === this.current_state_id ? 'selected' : ''}`;
            stateItem.innerHTML = `
                <div class="state-name">${state.name}</div>
                <div class="state-description">${state.description}</div>
                <div class="state-probabilities">
                    P(|0⟩): ${(state.probability_0 * 100).toFixed(1)}% | 
                    P(|1⟩): ${(state.probability_1 * 100).toFixed(1)}%
                </div>
            `;
            stateItem.addEventListener('click', () => this.selectState(state.id));
            stateList.appendChild(stateItem);
        });
    }

    updateVisualization() {
        if (this.visualization_mode === 'bloch') {
            this.drawBlochSphere();
        } else if (this.visualization_mode === 'vector') {
            this.drawStateVector();
        } else if (this.visualization_mode === 'density') {
            this.drawDensityMatrix();
        }
        
        this.updateStateInfo();
    }

    drawBlochSphere() {
        if (!this.bloch_ctx || !this.bloch_canvas) return;
        
        const ctx = this.bloch_ctx;
        const canvas = this.bloch_canvas;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 20;
        
        // Clear canvas
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw Bloch sphere outline
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.stroke();
        
        // Draw coordinate axes
        this.drawCoordinateAxes(ctx, centerX, centerY, radius);
        
        // Draw current state
        if (this.current_state_id && this.states[this.current_state_id]) {
            this.drawStateOnBloch(ctx, centerX, centerY, radius, this.states[this.current_state_id]);
        }
        
        // Draw grid lines
        this.drawBlochGrid(ctx, centerX, centerY, radius);
    }

    drawCoordinateAxes(ctx, centerX, centerY, radius) {
        ctx.strokeStyle = '#666666';
        ctx.lineWidth = 1;
        
        // X-axis
        ctx.beginPath();
        ctx.moveTo(centerX - radius, centerY);
        ctx.lineTo(centerX + radius, centerY);
        ctx.stroke();
        ctx.fillStyle = '#ff6b6b';
        ctx.fillText('X', centerX + radius + 10, centerY);
        
        // Y-axis
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - radius);
        ctx.lineTo(centerX, centerY + radius);
        ctx.stroke();
        ctx.fillStyle = '#00ccff';
        ctx.fillText('Y', centerX, centerY - radius - 10);
        
        // Z-axis (projection)
        ctx.strokeStyle = '#ffff00';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillText('Z', centerX, centerY - radius - 10);
    }

    drawStateOnBloch(ctx, centerX, centerY, radius, state) {
        const { theta, phi } = state.parameters;
        
        // Convert spherical coordinates to Cartesian
        const x = radius * Math.sin(theta) * Math.cos(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(theta);
        
        // Project 3D point to 2D (simple projection)
        const projectedX = centerX + x;
        const projectedY = centerY - y; // Flip Y for screen coordinates
        
        // Draw state vector
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(projectedX, projectedY);
        ctx.stroke();
        
        // Draw state point
        ctx.fillStyle = '#00ff88';
        ctx.beginPath();
        ctx.arc(projectedX, projectedY, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        // Draw state label
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Arial';
        ctx.fillText(state.name, projectedX + 10, projectedY - 10);
        
        // Draw coordinates
        ctx.fillStyle = '#cccccc';
        ctx.font = '10px Arial';
        ctx.fillText(`θ: ${(theta * 180 / Math.PI).toFixed(1)}°`, projectedX + 10, projectedY + 5);
        ctx.fillText(`φ: ${(phi * 180 / Math.PI).toFixed(1)}°`, projectedX + 10, projectedY + 20);
    }

    drawBlochGrid(ctx, centerX, centerY, radius) {
        ctx.strokeStyle = '#333333';
        ctx.lineWidth = 1;
        
        // Draw latitude lines
        for (let i = 1; i < 4; i++) {
            const angle = (i * Math.PI) / 4;
            const y = centerY - radius * Math.cos(angle);
            const r = radius * Math.sin(angle);
            
            ctx.beginPath();
            ctx.arc(centerX, y, r, 0, 2 * Math.PI);
            ctx.stroke();
        }
        
        // Draw longitude lines
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI) / 4;
            const x1 = centerX + radius * Math.cos(angle);
            const y1 = centerY;
            const x2 = centerX - radius * Math.cos(angle);
            const y2 = centerY;
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
    }

    drawStateVector() {
        if (!this.vector_ctx || !this.vector_canvas) return;
        
        const ctx = this.vector_ctx;
        const canvas = this.vector_canvas;
        
        // Clear canvas
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (!this.current_state_id || !this.states[this.current_state_id]) return;
        
        const state = this.states[this.current_state_id];
        
        // Draw state vector representation
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const vectorLength = 100;
        
        // Draw basis states
        ctx.fillStyle = '#666666';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('|0⟩', centerX - 100, centerY + 120);
        ctx.fillText('|1⟩', centerX + 100, centerY + 120);
        
        // Draw probability bars
        const barWidth = 60;
        const barHeight = 150;
        
        // |0⟩ probability bar
        ctx.fillStyle = '#00ff88';
        ctx.fillRect(centerX - 100 - barWidth/2, centerY - barHeight/2, barWidth, barHeight * state.probability_0);
        
        // |1⟩ probability bar
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(centerX + 100 - barWidth/2, centerY - barHeight/2, barWidth, barHeight * state.probability_1);
        
        // Draw probability labels
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Arial';
        ctx.fillText(`${(state.probability_0 * 100).toFixed(1)}%`, centerX - 100, centerY + 80);
        ctx.fillText(`${(state.probability_1 * 100).toFixed(1)}%`, centerX + 100, centerY + 80);
        
        // Draw amplitude information
        ctx.fillStyle = '#cccccc';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`α = ${state.amplitude_real.toFixed(3)} + ${state.amplitude_imag.toFixed(3)}i`, 10, 30);
        ctx.fillText(`β = ${Math.sqrt(1 - state.amplitude_real**2 - state.amplitude_imag**2).toFixed(3)}`, 10, 50);
    }

    drawDensityMatrix() {
        if (!this.vector_ctx || !this.vector_canvas) return;
        
        const ctx = this.vector_ctx;
        const canvas = this.vector_canvas;
        
        // Clear canvas
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (!this.current_state_id || !this.states[this.current_state_id]) return;
        
        const state = this.states[this.current_state_id];
        
        // Calculate density matrix elements
        const alpha = state.amplitude_real + state.amplitude_imag * 1j;
        const beta = Math.sqrt(1 - state.amplitude_real**2 - state.amplitude_imag**2);
        
        const rho_00 = state.probability_0;
        const rho_11 = state.probability_1;
        const rho_01 = alpha * Math.conjugate(beta);
        const rho_10 = beta * Math.conjugate(alpha);
        
        // Draw density matrix
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const cellSize = 60;
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        
        // Draw matrix brackets
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - cellSize - 20, centerY - cellSize - 20);
        ctx.lineTo(centerX - cellSize - 20, centerY + cellSize + 20);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(centerX + cellSize + 20, centerY - cellSize - 20);
        ctx.lineTo(centerX + cellSize + 20, centerY + cellSize + 20);
        ctx.stroke();
        
        // Draw matrix elements
        ctx.fillText(rho_00.toFixed(3), centerX - cellSize/2, centerY - cellSize/2);
        ctx.fillText(rho_01.toFixed(3), centerX + cellSize/2, centerY - cellSize/2);
        ctx.fillText(rho_10.toFixed(3), centerX - cellSize/2, centerY + cellSize/2);
        ctx.fillText(rho_11.toFixed(3), centerX + cellSize/2, centerY + cellSize/2);
        
        // Draw labels
        ctx.fillStyle = '#666666';
        ctx.fillText('|0⟩⟨0|', centerX - cellSize/2, centerY - cellSize - 40);
        ctx.fillText('|0⟩⟨1|', centerX + cellSize/2, centerY - cellSize - 40);
        ctx.fillText('|1⟩⟨0|', centerX - cellSize/2, centerY + cellSize + 40);
        ctx.fillText('|1⟩⟨1|', centerX + cellSize/2, centerY + cellSize + 40);
    }

    updateStateInfo() {
        const infoContainer = document.getElementById('stateInfo');
        if (!infoContainer || !this.current_state_id || !this.states[this.current_state_id]) return;
        
        const state = this.states[this.current_state_id];
        
        infoContainer.innerHTML = `
            <div class="state-info-header">
                <h3>${state.name}</h3>
                <p>${state.description}</p>
            </div>
            <div class="state-info-content">
                <div class="info-section">
                    <h4>Parameters:</h4>
                    <div class="parameter">
                        <span>θ (theta):</span>
                        <span>${(state.parameters.theta * 180 / Math.PI).toFixed(2)}°</span>
                    </div>
                    <div class="parameter">
                        <span>φ (phi):</span>
                        <span>${(state.parameters.phi * 180 / Math.PI).toFixed(2)}°</span>
                    </div>
                </div>
                <div class="info-section">
                    <h4>Amplitudes:</h4>
                    <div class="amplitude">
                        <span>α (real):</span>
                        <span>${state.amplitude_real.toFixed(4)}</span>
                    </div>
                    <div class="amplitude">
                        <span>α (imag):</span>
                        <span>${state.amplitude_imag.toFixed(4)}</span>
                    </div>
                </div>
                <div class="info-section">
                    <h4>Probabilities:</h4>
                    <div class="probability">
                        <span>P(|0⟩):</span>
                        <span>${(state.probability_0 * 100).toFixed(2)}%</span>
                    </div>
                    <div class="probability">
                        <span>P(|1⟩):</span>
                        <span>${(state.probability_1 * 100).toFixed(2)}%</span>
                    </div>
                </div>
                <div class="info-section">
                    <h4>Properties:</h4>
                    <div class="property">
                        <span>Normalization:</span>
                        <span>${((state.probability_0 + state.probability_1) * 100).toFixed(2)}%</span>
                    </div>
                    <div class="property">
                        <span>Purity:</span>
                        <span>${(state.probability_0**2 + state.probability_1**2).toFixed(4)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    startAutoUpdate() {
        if (this.auto_update) {
            this.updateInterval = setInterval(() => {
                this.updateVisualization();
            }, 1000 / this.animation_speed);
        }
    }

    stopAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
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
    getCurrentState() {
        return this.current_state_id ? this.states[this.current_state_id] : null;
    }

    getAllStates() {
        return Object.values(this.states);
    }

    exportStates() {
        const statesData = {
            states: this.states,
            current_state_id: this.current_state_id,
            export_time: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(statesData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `quantum-states-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('States exported successfully!');
    }

    importStates(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const statesData = JSON.parse(e.target.result);
                this.states = statesData.states || {};
                this.current_state_id = statesData.current_state_id || Object.keys(this.states)[0];
                this.updateStateList();
                this.updateVisualization();
                this.showNotification('States imported successfully!');
            } catch (error) {
                this.showNotification('Failed to import states!', 'error');
            }
        };
        reader.readAsText(file);
    }
}

// Global state manager instance
window.quantumStateManager = null;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.quantumStateManager = new QuantumStateManager();
});

// Global functions for UI controls
function exportStates() {
    if (window.quantumStateManager) {
        window.quantumStateManager.exportStates();
    }
}

function importStates() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
        if (e.target.files[0] && window.quantumStateManager) {
            window.quantumStateManager.importStates(e.target.files[0]);
        }
    };
    input.click();
}

function changeVisualizationMode(mode) {
    if (window.quantumStateManager) {
        window.quantumStateManager.visualization_mode = mode;
        window.quantumStateManager.updateVisualization();
    }
} 