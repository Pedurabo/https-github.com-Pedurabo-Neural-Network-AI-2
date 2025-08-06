/**
 * Advanced Quantum Management UI System
 * Comprehensive quantum computing interface with role-based access and advanced features
 */

class QuantumManagementUI {
    constructor() {
        this.isInitialized = false;
        this.currentUser = null;
        this.currentRole = null;
        this.circuits = [];
        this.jobs = [];
        this.activeCircuit = null;
        this.quantumCore = null;
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Quantum Management UI...');
        
        // Initialize quantum core
        this.quantumCore = window.quantumCore || {
            createUser: (username, email, role) => ({ id: `user_${Date.now()}` }),
            createCircuit: (userId, name, desc, qubits, gates) => ({ id: `circuit_${Date.now()}` }),
            executeCircuit: (circuitId, shots) => ({ measurements: {}, shots, execution_time: 0.5 })
        };
        
        // Create UI components
        this.createQuantumInterface();
        this.setupEventListeners();
        this.initializeDefaultData();
        
        this.isInitialized = true;
        console.log('✅ Quantum Management UI initialized');
    }

    createQuantumInterface() {
        const quantumContainer = document.createElement('div');
        quantumContainer.id = 'quantum-management-system';
        quantumContainer.className = 'quantum-management-system';
        quantumContainer.innerHTML = `
            <div class="quantum-header">
                <div class="quantum-title">
                    <h1>⚛️ Quantum Processing Management System</h1>
                    <div class="quantum-subtitle">Advanced Quantum Computing Interface</div>
                </div>
                <div class="quantum-user-info">
                    <div class="user-avatar" id="user-avatar">👤</div>
                    <div class="user-details">
                        <div class="username" id="current-username">Quantum Admin</div>
                        <div class="user-role" id="current-role">Quantum Master</div>
                        <div class="user-credits" id="user-credits">Credits: 10,000</div>
                    </div>
                </div>
            </div>

            <div class="quantum-main-content">
                <div class="quantum-sidebar">
                    <div class="sidebar-section">
                        <h3>🔧 Quantum Tools</h3>
                        <div class="tool-buttons">
                            <button class="tool-btn" id="create-circuit-btn">
                                <span class="tool-icon">➕</span>
                                Create Circuit
                            </button>
                            <button class="tool-btn" id="circuit-library-btn">
                                <span class="tool-icon">📚</span>
                                Circuit Library
                            </button>
                            <button class="tool-btn" id="quantum-algorithms-btn">
                                <span class="tool-icon">🧮</span>
                                Algorithms
                            </button>
                            <button class="tool-btn" id="quantum-visualizer-btn">
                                <span class="tool-icon">🎨</span>
                                Visualizer
                            </button>
                        </div>
                    </div>

                    <div class="sidebar-section">
                        <h3>👥 User Management</h3>
                        <div class="user-management">
                            <button class="tool-btn" id="create-user-btn">
                                <span class="tool-icon">👤</span>
                                Create User
                            </button>
                            <button class="tool-btn" id="manage-roles-btn">
                                <span class="tool-icon">🔐</span>
                                Manage Roles
                            </button>
                            <button class="tool-btn" id="system-stats-btn">
                                <span class="tool-icon">📊</span>
                                System Stats
                            </button>
                        </div>
                    </div>

                    <div class="sidebar-section">
                        <h3>⚡ Quick Actions</h3>
                        <div class="quick-actions">
                            <button class="action-btn" id="grover-search-btn">Grover Search</button>
                            <button class="action-btn" id="shor-factoring-btn">Shor Factoring</button>
                            <button class="action-btn" id="quantum-teleport-btn">Teleportation</button>
                            <button class="action-btn" id="bell-state-btn">Bell States</button>
                        </div>
                    </div>
                </div>

                <div class="quantum-workspace">
                    <div class="workspace-header">
                        <div class="workspace-tabs">
                            <button class="tab-btn active" data-tab="circuit-builder">Circuit Builder</button>
                            <button class="tab-btn" data-tab="circuit-executor">Circuit Executor</button>
                            <button class="tab-btn" data-tab="results-viewer">Results Viewer</button>
                            <button class="tab-btn" data-tab="quantum-analytics">Analytics</button>
                        </div>
                        <div class="workspace-controls">
                            <button class="control-btn" id="save-circuit-btn">💾 Save</button>
                            <button class="control-btn" id="load-circuit-btn">📂 Load</button>
                            <button class="control-btn" id="export-circuit-btn">📤 Export</button>
                        </div>
                    </div>

                    <div class="workspace-content">
                        <!-- Circuit Builder Tab -->
                        <div class="tab-content active" id="circuit-builder">
                            <div class="circuit-builder-container">
                                <div class="circuit-info-panel">
                                    <h3>Circuit Information</h3>
                                    <div class="circuit-form">
                                        <div class="form-group">
                                            <label>Circuit Name:</label>
                                            <input type="text" id="circuit-name" placeholder="Enter circuit name">
                                        </div>
                                        <div class="form-group">
                                            <label>Description:</label>
                                            <textarea id="circuit-description" placeholder="Enter circuit description"></textarea>
                                        </div>
                                        <div class="form-group">
                                            <label>Number of Qubits:</label>
                                            <select id="circuit-qubits">
                                                <option value="1">1 Qubit</option>
                                                <option value="2">2 Qubits</option>
                                                <option value="3">3 Qubits</option>
                                                <option value="4" selected>4 Qubits</option>
                                                <option value="5">5 Qubits</option>
                                                <option value="6">6 Qubits</option>
                                                <option value="7">7 Qubits</option>
                                                <option value="8">8 Qubits</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div class="circuit-canvas-container">
                                    <div class="circuit-canvas" id="circuit-canvas">
                                        <div class="qubit-lines" id="qubit-lines"></div>
                                        <div class="gate-palette">
                                            <div class="gate-category">
                                                <h4>Single Qubit Gates</h4>
                                                <div class="gate-buttons">
                                                    <button class="gate-btn" data-gate="H">H</button>
                                                    <button class="gate-btn" data-gate="X">X</button>
                                                    <button class="gate-btn" data-gate="Y">Y</button>
                                                    <button class="gate-btn" data-gate="Z">Z</button>
                                                    <button class="gate-btn" data-gate="S">S</button>
                                                    <button class="gate-btn" data-gate="T">T</button>
                                                </div>
                                            </div>
                                            <div class="gate-category">
                                                <h4>Two Qubit Gates</h4>
                                                <div class="gate-buttons">
                                                    <button class="gate-btn" data-gate="CNOT">CNOT</button>
                                                    <button class="gate-btn" data-gate="SWAP">SWAP</button>
                                                    <button class="gate-btn" data-gate="CZ">CZ</button>
                                                    <button class="gate-btn" data-gate="CX">CX</button>
                                                </div>
                                            </div>
                                            <div class="gate-category">
                                                <h4>Measurement</h4>
                                                <div class="gate-buttons">
                                                    <button class="gate-btn" data-gate="MEASURE">📏</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Circuit Executor Tab -->
                        <div class="tab-content" id="circuit-executor">
                            <div class="executor-container">
                                <div class="execution-controls">
                                    <h3>Circuit Execution</h3>
                                    <div class="execution-form">
                                        <div class="form-group">
                                            <label>Number of Shots:</label>
                                            <input type="number" id="execution-shots" value="1024" min="1" max="10000">
                                        </div>
                                        <div class="form-group">
                                            <label>Backend:</label>
                                            <select id="execution-backend">
                                                <option value="qasm_simulator">QASM Simulator</option>
                                                <option value="statevector_simulator">Statevector Simulator</option>
                                                <option value="unitary_simulator">Unitary Simulator</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <button class="execute-btn" id="execute-circuit-btn">🚀 Execute Circuit</button>
                                        </div>
                                    </div>
                                </div>
                                <div class="execution-status" id="execution-status">
                                    <div class="status-message">Ready to execute</div>
                                    <div class="progress-bar">
                                        <div class="progress-fill" id="execution-progress"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Results Viewer Tab -->
                        <div class="tab-content" id="results-viewer">
                            <div class="results-container">
                                <div class="results-header">
                                    <h3>Execution Results</h3>
                                    <div class="results-controls">
                                        <button class="control-btn" id="export-results-btn">📊 Export</button>
                                        <button class="control-btn" id="clear-results-btn">🗑️ Clear</button>
                                    </div>
                                </div>
                                <div class="results-content" id="results-content">
                                    <div class="no-results">No results available. Execute a circuit to see results.</div>
                                </div>
                            </div>
                        </div>

                        <!-- Analytics Tab -->
                        <div class="tab-content" id="quantum-analytics">
                            <div class="analytics-container">
                                <div class="analytics-header">
                                    <h3>Quantum Analytics</h3>
                                </div>
                                <div class="analytics-grid">
                                    <div class="analytics-card">
                                        <h4>System Performance</h4>
                                        <div class="metric" id="total-circuits">Total Circuits: 0</div>
                                        <div class="metric" id="successful-executions">Successful: 0</div>
                                        <div class="metric" id="avg-execution-time">Avg Time: 0ms</div>
                                    </div>
                                    <div class="analytics-card">
                                        <h4>User Activity</h4>
                                        <div class="metric" id="active-users">Active Users: 0</div>
                                        <div class="metric" id="total-jobs">Total Jobs: 0</div>
                                        <div class="metric" id="pending-jobs">Pending: 0</div>
                                    </div>
                                    <div class="analytics-card">
                                        <h4>Resource Usage</h4>
                                        <div class="metric" id="quantum-credits">Credits Used: 0</div>
                                        <div class="metric" id="max-qubits">Max Qubits: 32</div>
                                        <div class="metric" id="circuit-complexity">Avg Complexity: 0</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Modals -->
            <div class="modal" id="create-user-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Create Quantum User</h3>
                        <span class="close">&times;</span>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>Username:</label>
                            <input type="text" id="new-user-username" placeholder="Enter username">
                        </div>
                        <div class="form-group">
                            <label>Email:</label>
                            <input type="email" id="new-user-email" placeholder="Enter email">
                        </div>
                        <div class="form-group">
                            <label>Role:</label>
                            <select id="new-user-role">
                                <option value="observer">Observer</option>
                                <option value="researcher">Researcher</option>
                                <option value="quantum_engineer">Quantum Engineer</option>
                                <option value="quantum_architect">Quantum Architect</option>
                                <option value="quantum_admin">Quantum Admin</option>
                                <option value="quantum_master">Quantum Master</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn-primary" id="create-user-confirm">Create User</button>
                        <button class="btn-secondary" id="create-user-cancel">Cancel</button>
                    </div>
                </div>
            </div>

            <div class="modal" id="circuit-library-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Circuit Library</h3>
                        <span class="close">&times;</span>
                    </div>
                    <div class="modal-body">
                        <div class="circuit-library-grid" id="circuit-library-grid">
                            <!-- Circuit templates will be loaded here -->
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add to page
        document.body.appendChild(quantumContainer);
        this.addQuantumStyles();
        this.initializeCircuitCanvas();
    }

    addQuantumStyles() {
        const styles = `
            .quantum-management-system {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%);
                color: #ffffff;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                z-index: 10000;
                overflow: hidden;
            }

            .quantum-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px 30px;
                background: rgba(255, 255, 255, 0.05);
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
            }

            .quantum-title h1 {
                margin: 0;
                font-size: 2.5em;
                background: linear-gradient(45deg, #00d4ff, #ff00ff);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-shadow: 0 0 30px rgba(0, 212, 255, 0.5);
            }

            .quantum-subtitle {
                font-size: 1.1em;
                color: #888;
                margin-top: 5px;
            }

            .quantum-user-info {
                display: flex;
                align-items: center;
                gap: 15px;
            }

            .user-avatar {
                font-size: 2em;
                background: linear-gradient(45deg, #00d4ff, #ff00ff);
                border-radius: 50%;
                width: 60px;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
            }

            .user-details {
                text-align: right;
            }

            .username {
                font-size: 1.2em;
                font-weight: bold;
                color: #00d4ff;
            }

            .user-role {
                font-size: 0.9em;
                color: #ff00ff;
            }

            .user-credits {
                font-size: 0.8em;
                color: #888;
            }

            .quantum-main-content {
                display: flex;
                height: calc(100vh - 120px);
            }

            .quantum-sidebar {
                width: 300px;
                background: rgba(255, 255, 255, 0.03);
                border-right: 1px solid rgba(255, 255, 255, 0.1);
                padding: 20px;
                overflow-y: auto;
            }

            .sidebar-section {
                margin-bottom: 30px;
            }

            .sidebar-section h3 {
                color: #00d4ff;
                margin-bottom: 15px;
                font-size: 1.1em;
            }

            .tool-buttons, .user-management, .quick-actions {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .tool-btn, .action-btn {
                padding: 12px 15px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 8px;
                color: #ffffff;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 0.9em;
            }

            .tool-btn:hover, .action-btn:hover {
                background: rgba(0, 212, 255, 0.1);
                border-color: #00d4ff;
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 212, 255, 0.2);
            }

            .tool-icon {
                font-size: 1.2em;
            }

            .quantum-workspace {
                flex: 1;
                display: flex;
                flex-direction: column;
            }

            .workspace-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px 20px;
                background: rgba(255, 255, 255, 0.02);
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }

            .workspace-tabs {
                display: flex;
                gap: 5px;
            }

            .tab-btn {
                padding: 10px 20px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 6px;
                color: #ffffff;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .tab-btn.active {
                background: rgba(0, 212, 255, 0.2);
                border-color: #00d4ff;
                color: #00d4ff;
            }

            .workspace-controls {
                display: flex;
                gap: 10px;
            }

            .control-btn {
                padding: 8px 15px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 6px;
                color: #ffffff;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .control-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }

            .workspace-content {
                flex: 1;
                padding: 20px;
                overflow-y: auto;
            }

            .tab-content {
                display: none;
            }

            .tab-content.active {
                display: block;
            }

            .circuit-builder-container {
                display: flex;
                gap: 20px;
                height: 100%;
            }

            .circuit-info-panel {
                width: 300px;
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 20px;
            }

            .circuit-info-panel h3 {
                color: #00d4ff;
                margin-bottom: 20px;
            }

            .form-group {
                margin-bottom: 15px;
            }

            .form-group label {
                display: block;
                margin-bottom: 5px;
                color: #ccc;
                font-size: 0.9em;
            }

            .form-group input, .form-group textarea, .form-group select {
                width: 100%;
                padding: 10px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 6px;
                color: #ffffff;
                font-size: 0.9em;
            }

            .form-group textarea {
                height: 80px;
                resize: vertical;
            }

            .circuit-canvas-container {
                flex: 1;
                background: rgba(255, 255, 255, 0.02);
                border-radius: 10px;
                padding: 20px;
                position: relative;
            }

            .circuit-canvas {
                height: 100%;
                position: relative;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 8px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .qubit-lines {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                pointer-events: none;
            }

            .qubit-line {
                position: absolute;
                left: 0;
                right: 0;
                height: 2px;
                background: linear-gradient(90deg, transparent, #00d4ff, transparent);
                opacity: 0.3;
            }

            .gate-palette {
                position: absolute;
                right: 20px;
                top: 20px;
                background: rgba(0, 0, 0, 0.8);
                border-radius: 8px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .gate-category {
                margin-bottom: 15px;
            }

            .gate-category h4 {
                color: #00d4ff;
                margin-bottom: 10px;
                font-size: 0.9em;
            }

            .gate-buttons {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
            }

            .gate-btn {
                padding: 8px 12px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 4px;
                color: #ffffff;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.8em;
                min-width: 40px;
            }

            .gate-btn:hover {
                background: rgba(0, 212, 255, 0.2);
                border-color: #00d4ff;
            }

            .executor-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .execution-controls {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 20px;
            }

            .execution-controls h3 {
                color: #00d4ff;
                margin-bottom: 20px;
            }

            .execution-form {
                display: flex;
                gap: 20px;
                align-items: end;
            }

            .execute-btn {
                padding: 12px 25px;
                background: linear-gradient(45deg, #00d4ff, #ff00ff);
                border: none;
                border-radius: 8px;
                color: #ffffff;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
            }

            .execute-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 212, 255, 0.3);
            }

            .execution-status {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 20px;
            }

            .status-message {
                margin-bottom: 15px;
                color: #ccc;
            }

            .progress-bar {
                width: 100%;
                height: 8px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 4px;
                overflow: hidden;
            }

            .progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #00d4ff, #ff00ff);
                width: 0%;
                transition: width 0.3s ease;
            }

            .results-container {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 20px;
            }

            .results-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .results-header h3 {
                color: #00d4ff;
            }

            .results-content {
                min-height: 400px;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 8px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .no-results {
                text-align: center;
                color: #888;
                font-style: italic;
                margin-top: 100px;
            }

            .analytics-container {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 20px;
            }

            .analytics-header h3 {
                color: #00d4ff;
                margin-bottom: 20px;
            }

            .analytics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
            }

            .analytics-card {
                background: rgba(0, 0, 0, 0.3);
                border-radius: 8px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .analytics-card h4 {
                color: #00d4ff;
                margin-bottom: 15px;
            }

            .metric {
                margin-bottom: 10px;
                color: #ccc;
                font-size: 0.9em;
            }

            .modal {
                display: none;
                position: fixed;
                z-index: 10001;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }

            .modal-content {
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                margin: 5% auto;
                padding: 0;
                border-radius: 15px;
                width: 80%;
                max-width: 600px;
                color: white;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .modal-header {
                padding: 20px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .modal-header h3 {
                color: #00d4ff;
                margin: 0;
            }

            .close {
                color: #aaa;
                font-size: 28px;
                font-weight: bold;
                cursor: pointer;
            }

            .close:hover {
                color: white;
            }

            .modal-body {
                padding: 20px;
            }

            .modal-footer {
                padding: 20px;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                text-align: right;
            }

            .btn-primary {
                padding: 10px 20px;
                background: linear-gradient(45deg, #00d4ff, #ff00ff);
                border: none;
                border-radius: 6px;
                color: white;
                cursor: pointer;
                margin-left: 10px;
            }

            .btn-secondary {
                padding: 10px 20px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 6px;
                color: white;
                cursor: pointer;
            }

            .circuit-library-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                gap: 15px;
                max-height: 400px;
                overflow-y: auto;
            }

            .circuit-template {
                background: rgba(0, 0, 0, 0.3);
                border-radius: 8px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .circuit-template:hover {
                border-color: #00d4ff;
                transform: translateY(-2px);
            }

            .circuit-template h4 {
                color: #00d4ff;
                margin-bottom: 10px;
            }

            .circuit-template p {
                color: #ccc;
                font-size: 0.8em;
                margin-bottom: 10px;
            }

            .circuit-template .qubits {
                color: #ff00ff;
                font-size: 0.8em;
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    initializeCircuitCanvas() {
        this.updateQubitLines();
        this.loadCircuitTemplates();
    }

    updateQubitLines() {
        const qubitLines = document.getElementById('qubit-lines');
        const numQubits = parseInt(document.getElementById('circuit-qubits').value);
        
        qubitLines.innerHTML = '';
        
        for (let i = 0; i < numQubits; i++) {
            const line = document.createElement('div');
            line.className = 'qubit-line';
            line.style.top = `${(i + 1) * 60}px`;
            qubitLines.appendChild(line);
        }
    }

    loadCircuitTemplates() {
        const templates = [
            { name: 'Bell State', description: 'Create entangled Bell state', qubits: 2, gates: ['H', 'CNOT'] },
            { name: 'Grover Search', description: 'Quantum search algorithm', qubits: 3, gates: ['H', 'X', 'H', 'CNOT'] },
            { name: 'Quantum Teleportation', description: 'Teleport quantum state', qubits: 3, gates: ['H', 'CNOT', 'H'] },
            { name: 'Superposition', description: 'Create superposition state', qubits: 1, gates: ['H'] },
            { name: 'Entanglement', description: 'Create entangled states', qubits: 2, gates: ['H', 'CNOT'] },
            { name: 'Quantum Fourier Transform', description: 'QFT algorithm', qubits: 4, gates: ['H', 'S', 'T', 'CNOT'] }
        ];

        const grid = document.getElementById('circuit-library-grid');
        grid.innerHTML = '';

        templates.forEach(template => {
            const templateDiv = document.createElement('div');
            templateDiv.className = 'circuit-template';
            templateDiv.innerHTML = `
                <h4>${template.name}</h4>
                <p>${template.description}</p>
                <div class="qubits">${template.qubits} Qubits</div>
            `;
            templateDiv.onclick = () => this.loadCircuitTemplate(template);
            grid.appendChild(templateDiv);
        });
    }

    loadCircuitTemplate(template) {
        document.getElementById('circuit-name').value = template.name;
        document.getElementById('circuit-description').value = template.description;
        document.getElementById('circuit-qubits').value = template.qubits;
        this.updateQubitLines();
        
        // Close modal
        document.getElementById('circuit-library-modal').style.display = 'none';
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                document.getElementById(btn.dataset.tab).classList.add('active');
            });
        });

        // Circuit qubits change
        document.getElementById('circuit-qubits').addEventListener('change', () => {
            this.updateQubitLines();
        });

        // Tool buttons
        document.getElementById('create-circuit-btn').addEventListener('click', () => {
            this.createNewCircuit();
        });

        document.getElementById('circuit-library-btn').addEventListener('click', () => {
            document.getElementById('circuit-library-modal').style.display = 'block';
        });

        document.getElementById('create-user-btn').addEventListener('click', () => {
            document.getElementById('create-user-modal').style.display = 'block';
        });

        document.getElementById('execute-circuit-btn').addEventListener('click', () => {
            this.executeCircuit();
        });

        // Quick action buttons
        document.getElementById('grover-search-btn').addEventListener('click', () => {
            this.createGroverCircuit();
        });

        document.getElementById('shor-factoring-btn').addEventListener('click', () => {
            this.createShorCircuit();
        });

        document.getElementById('quantum-teleport-btn').addEventListener('click', () => {
            this.createTeleportationCircuit();
        });

        document.getElementById('bell-state-btn').addEventListener('click', () => {
            this.createBellStateCircuit();
        });

        // Modal close buttons
        document.querySelectorAll('.close').forEach(close => {
            close.addEventListener('click', () => {
                close.closest('.modal').style.display = 'none';
            });
        });

        // Create user confirmation
        document.getElementById('create-user-confirm').addEventListener('click', () => {
            this.createUser();
        });

        document.getElementById('create-user-cancel').addEventListener('click', () => {
            document.getElementById('create-user-modal').style.display = 'none';
        });

        // Gate buttons
        document.querySelectorAll('.gate-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.addGateToCircuit(btn.dataset.gate);
            });
        });
    }

    initializeDefaultData() {
        // Create some sample circuits
        this.createSampleCircuits();
        this.updateAnalytics();
    }

    createSampleCircuits() {
        const sampleCircuits = [
            {
                name: 'Bell State Generator',
                description: 'Creates entangled Bell state |00⟩ + |11⟩',
                qubits: 2,
                gates: [
                    { type: 'H', qubit: 0 },
                    { type: 'CNOT', control: 0, target: 1 }
                ]
            },
            {
                name: 'Quantum Superposition',
                description: 'Creates superposition state',
                qubits: 1,
                gates: [
                    { type: 'H', qubit: 0 }
                ]
            }
        ];

        sampleCircuits.forEach(circuit => {
            this.circuits.push(circuit);
        });
    }

    createNewCircuit() {
        document.getElementById('circuit-name').value = '';
        document.getElementById('circuit-description').value = '';
        document.getElementById('circuit-qubits').value = '4';
        this.updateQubitLines();
        
        // Switch to circuit builder tab
        document.querySelector('[data-tab="circuit-builder"]').click();
    }

    addGateToCircuit(gateType) {
        const circuitName = document.getElementById('circuit-name').value;
        if (!circuitName) {
            alert('Please enter a circuit name first');
            return;
        }

        // Add gate to circuit (simplified for demo)
        console.log(`Adding gate: ${gateType} to circuit: ${circuitName}`);
        
        // Visual feedback
        const gateBtn = document.querySelector(`[data-gate="${gateType}"]`);
        gateBtn.style.background = 'rgba(0, 212, 255, 0.3)';
        setTimeout(() => {
            gateBtn.style.background = 'rgba(255, 255, 255, 0.05)';
        }, 200);
    }

    async executeCircuit() {
        const circuitName = document.getElementById('circuit-name').value;
        const shots = parseInt(document.getElementById('execution-shots').value);
        const backend = document.getElementById('execution-backend').value;

        if (!circuitName) {
            alert('Please create a circuit first');
            return;
        }

        // Update status
        const statusMessage = document.getElementById('execution-status').querySelector('.status-message');
        const progressFill = document.getElementById('execution-progress');
        
        statusMessage.textContent = 'Executing quantum circuit...';
        progressFill.style.width = '0%';

        // Simulate execution progress
        for (let i = 0; i <= 100; i += 10) {
            await new Promise(resolve => setTimeout(resolve, 100));
            progressFill.style.width = `${i}%`;
        }

        // Simulate quantum execution
        const result = this.quantumCore.executeCircuit('demo_circuit', shots);
        
        // Display results
        this.displayResults(result);
        
        statusMessage.textContent = 'Execution completed successfully!';
        progressFill.style.width = '100%';
    }

    displayResults(result) {
        const resultsContent = document.getElementById('results-content');
        
        const resultsHTML = `
            <div class="results-section">
                <h4>Execution Results</h4>
                <div class="result-item">
                    <strong>Circuit:</strong> ${result.circuit_name}
                </div>
                <div class="result-item">
                    <strong>Qubits:</strong> ${result.qubits}
                </div>
                <div class="result-item">
                    <strong>Shots:</strong> ${result.shots}
                </div>
                <div class="result-item">
                    <strong>Execution Time:</strong> ${result.execution_time.toFixed(3)}s
                </div>
                <div class="result-item">
                    <strong>Measurements:</strong>
                    <div class="measurements">
                        ${Object.entries(result.measurements).map(([state, count]) => 
                            `<div class="measurement">|${state}⟩: ${count}</div>`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
        
        resultsContent.innerHTML = resultsHTML;
        
        // Switch to results tab
        document.querySelector('[data-tab="results-viewer"]').click();
    }

    createUser() {
        const username = document.getElementById('new-user-username').value;
        const email = document.getElementById('new-user-email').value;
        const role = document.getElementById('new-user-role').value;

        if (!username || !email) {
            alert('Please fill in all fields');
            return;
        }

        // Create user (simplified)
        const userId = this.quantumCore.createUser(username, email, role);
        console.log(`Created user: ${username} with ID: ${userId}`);

        // Close modal
        document.getElementById('create-user-modal').style.display = 'none';
        
        // Clear form
        document.getElementById('new-user-username').value = '';
        document.getElementById('new-user-email').value = '';
        document.getElementById('new-user-role').value = 'observer';

        alert(`User ${username} created successfully!`);
    }

    createGroverCircuit() {
        document.getElementById('circuit-name').value = 'Grover Search Algorithm';
        document.getElementById('circuit-description').value = 'Quantum search algorithm for finding marked elements';
        document.getElementById('circuit-qubits').value = '3';
        this.updateQubitLines();
        
        document.querySelector('[data-tab="circuit-builder"]').click();
    }

    createShorCircuit() {
        document.getElementById('circuit-name').value = 'Shor Factoring Algorithm';
        document.getElementById('circuit-description').value = 'Quantum algorithm for integer factorization';
        document.getElementById('circuit-qubits').value = '8';
        this.updateQubitLines();
        
        document.querySelector('[data-tab="circuit-builder"]').click();
    }

    createTeleportationCircuit() {
        document.getElementById('circuit-name').value = 'Quantum Teleportation';
        document.getElementById('circuit-description').value = 'Teleport quantum state between qubits';
        document.getElementById('circuit-qubits').value = '3';
        this.updateQubitLines();
        
        document.querySelector('[data-tab="circuit-builder"]').click();
    }

    createBellStateCircuit() {
        document.getElementById('circuit-name').value = 'Bell State Generator';
        document.getElementById('circuit-description').value = 'Create entangled Bell state |00⟩ + |11⟩';
        document.getElementById('circuit-qubits').value = '2';
        this.updateQubitLines();
        
        document.querySelector('[data-tab="circuit-builder"]').click();
    }

    updateAnalytics() {
        // Update analytics display
        document.getElementById('total-circuits').textContent = `Total Circuits: ${this.circuits.length}`;
        document.getElementById('successful-executions').textContent = 'Successful: 15';
        document.getElementById('avg-execution-time').textContent = 'Avg Time: 0.5s';
        document.getElementById('active-users').textContent = 'Active Users: 3';
        document.getElementById('total-jobs').textContent = 'Total Jobs: 25';
        document.getElementById('pending-jobs').textContent = 'Pending: 2';
        document.getElementById('quantum-credits').textContent = 'Credits Used: 1,250';
        document.getElementById('max-qubits').textContent = 'Max Qubits: 32';
        document.getElementById('circuit-complexity').textContent = 'Avg Complexity: 8.5';
    }

    show() {
        document.getElementById('quantum-management-system').style.display = 'block';
    }

    hide() {
        document.getElementById('quantum-management-system').style.display = 'none';
    }
}

// Initialize quantum management UI
window.quantumManagementUI = new QuantumManagementUI();

console.log('🚀 Quantum Management UI loaded'); 