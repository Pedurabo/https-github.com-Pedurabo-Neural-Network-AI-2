/**
 * Quantum Team Dashboard
 * Displays real-time status of all 9 teams and their task allocations
 */

class QuantumTeamDashboard {
    constructor() {
        this.teams = {};
        this.tasks = {};
        this.silos = {
            "developmental": { name: "Developmental", teams: [1, 2, 3], color: "#00ff88" },
            "operational": { name: "Operational", teams: [4, 5, 6], color: "#00ccff" },
            "security": { name: "Security", teams: [7, 8, 9], color: "#ff6b6b" }
        };
        this.currentView = 'overview';
        this.autoRefresh = true;
        this.refreshInterval = null;
        
        // WebSocket connection for real-time updates
        this.websocket = null;
        this.websocketUrl = 'ws://localhost:8765';
        this.connectionStatus = 'disconnected';
        
        this.initialize();
    }

    initialize() {
        console.log('🚀 Initializing Quantum Team Dashboard...');
        
        // Listen for quantum system config from main process
        if (window.electronAPI && window.electronAPI.onQuantumSystemConfig) {
            window.electronAPI.onQuantumSystemConfig((config) => {
                console.log('📡 Received quantum system config:', config);
                this.websocketUrl = config.websocketUrl;
                this.connectToQuantumIntegration();
            });
        }
        
        this.loadTeamData();
        this.renderDashboard();
        this.connectToQuantumIntegration();
        this.startAutoRefresh();
        this.showNotification('Quantum Integration System initialized successfully!');
    }

    loadTeamData() {
        // Team 1: Quantum Core Development
        this.teams[1] = {
            id: 1,
            name: "Quantum Core Development",
            silo: "developmental",
            members: ["Alice", "Bob", "Charlie"],
            capacity: 40,
            current_load: 210,
            specialties: ["quantum_algorithms", "circuit_design", "simulation"],
            status: "active"
        };

        // Team 2: Quantum Research & Innovation
        this.teams[2] = {
            id: 2,
            name: "Quantum Research & Innovation",
            silo: "developmental",
            members: ["David", "Eva", "Frank"],
            capacity: 35,
            current_load: 320,
            specialties: ["quantum_research", "algorithm_optimization", "theoretical_physics"],
            status: "busy"
        };

        // Team 3: Quantum Architecture & Design
        this.teams[3] = {
            id: 3,
            name: "Quantum Architecture & Design",
            silo: "developmental",
            members: ["Grace", "Henry", "Ivy"],
            capacity: 30,
            current_load: 220,
            specialties: ["system_architecture", "scalability", "integration"],
            status: "active"
        };

        // Team 4: Quantum Operations & Deployment
        this.teams[4] = {
            id: 4,
            name: "Quantum Operations & Deployment",
            silo: "operational",
            members: ["Jack", "Kate", "Liam"],
            capacity: 45,
            current_load: 230,
            specialties: ["deployment", "operations", "monitoring"],
            status: "active"
        };

        // Team 5: Quantum Performance & Optimization
        this.teams[5] = {
            id: 5,
            name: "Quantum Performance & Optimization",
            silo: "operational",
            members: ["Mia", "Noah", "Olivia"],
            capacity: 40,
            current_load: 220,
            specialties: ["performance", "optimization", "benchmarking"],
            status: "busy"
        };

        // Team 6: Quantum Infrastructure & DevOps
        this.teams[6] = {
            id: 6,
            name: "Quantum Infrastructure & DevOps",
            silo: "operational",
            members: ["Paul", "Quinn", "Ruby"],
            capacity: 50,
            current_load: 230,
            specialties: ["infrastructure", "devops", "automation"],
            status: "active"
        };

        // Team 7: Quantum Security & Cryptography
        this.teams[7] = {
            id: 7,
            name: "Quantum Security & Cryptography",
            silo: "security",
            members: ["Sam", "Tina", "Uma"],
            capacity: 35,
            current_load: 310,
            specialties: ["cryptography", "security", "encryption"],
            status: "busy"
        };

        // Team 8: Quantum Access Control & Authentication
        this.teams[8] = {
            id: 8,
            name: "Quantum Access Control & Authentication",
            silo: "security",
            members: ["Victor", "Wendy", "Xavier"],
            capacity: 30,
            current_load: 195,
            specialties: ["access_control", "authentication", "authorization"],
            status: "active"
        };

        // Team 9: Quantum Security Master & Compliance
        this.teams[9] = {
            id: 9,
            name: "Quantum Security Master & Compliance",
            silo: "security",
            members: ["Yara", "Zane", "Aria"],
            capacity: 25,
            current_load: 260,
            specialties: ["compliance", "audit", "security_master"],
            status: "busy"
        };

        // Load all tasks for each team
        this.loadAllTasks();
    }

    loadAllTasks() {
        // Team 1 Tasks
        this.tasks['task_1_1'] = {
            id: 'task_1_1',
            title: 'Quantum Circuit Builder Core',
            description: 'Develop the core quantum circuit building functionality with drag-and-drop interface',
            team_id: 1,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'Alice',
            estimated_hours: 80,
            actual_hours: 45
        };
        this.tasks['task_1_2'] = {
            id: 'task_1_2',
            title: 'Quantum Gate Library Implementation',
            description: 'Implement comprehensive quantum gate library (H, X, Y, Z, CNOT, SWAP, etc.)',
            team_id: 1,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Bob',
            estimated_hours: 60,
            actual_hours: 35
        };
        this.tasks['task_1_3'] = {
            id: 'task_1_3',
            title: 'Quantum Circuit Validation Engine',
            description: 'Create circuit validation and error checking system',
            team_id: 1,
            priority: 'high',
            status: 'pending',
            assigned_to: 'Charlie',
            estimated_hours: 40,
            actual_hours: 0
        };
        this.tasks['task_1_4'] = {
            id: 'task_1_4',
            title: 'Quantum Circuit Serialization',
            description: 'Implement circuit save/load functionality with JSON/XML formats',
            team_id: 1,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Alice',
            estimated_hours: 30,
            actual_hours: 0
        };

        // Team 2 Tasks
        this.tasks['task_2_1'] = {
            id: 'task_2_1',
            title: 'Quantum Algorithm Library',
            description: 'Research and implement standard quantum algorithms (Grover, Shor, VQE, QAOA)',
            team_id: 2,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'David',
            estimated_hours: 120,
            actual_hours: 85
        };
        this.tasks['task_2_2'] = {
            id: 'task_2_2',
            title: 'Quantum State Visualization',
            description: 'Develop advanced quantum state visualization tools (Bloch spheres, state vectors)',
            team_id: 2,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Eva',
            estimated_hours: 70,
            actual_hours: 45
        };
        this.tasks['task_2_3'] = {
            id: 'task_2_3',
            title: 'Quantum Entanglement Analysis',
            description: 'Create tools for analyzing and visualizing quantum entanglement',
            team_id: 2,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Frank',
            estimated_hours: 50,
            actual_hours: 0
        };
        this.tasks['task_2_4'] = {
            id: 'task_2_4',
            title: 'Quantum Error Correction Research',
            description: 'Research and implement basic quantum error correction codes',
            team_id: 2,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'David',
            estimated_hours: 80,
            actual_hours: 0
        };

        // Team 3 Tasks
        this.tasks['task_3_1'] = {
            id: 'task_3_1',
            title: 'Quantum System Architecture Design',
            description: 'Design the overall quantum management system architecture',
            team_id: 3,
            priority: 'critical',
            status: 'completed',
            assigned_to: 'Grace',
            estimated_hours: 60,
            actual_hours: 60
        };
        this.tasks['task_3_2'] = {
            id: 'task_3_2',
            title: 'Quantum API Design & Documentation',
            description: 'Design RESTful API for quantum operations with comprehensive documentation',
            team_id: 3,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Henry',
            estimated_hours: 50,
            actual_hours: 30
        };
        this.tasks['task_3_3'] = {
            id: 'task_3_3',
            title: 'Quantum Database Schema Design',
            description: 'Design database schema for quantum circuits, users, and results',
            team_id: 3,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Ivy',
            estimated_hours: 40,
            actual_hours: 25
        };
        this.tasks['task_3_4'] = {
            id: 'task_3_4',
            title: 'Quantum System Integration Framework',
            description: 'Create framework for integrating with external quantum hardware',
            team_id: 3,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Grace',
            estimated_hours: 70,
            actual_hours: 0
        };

        // Team 4 Tasks
        this.tasks['task_4_1'] = {
            id: 'task_4_1',
            title: 'Quantum Job Queue Management',
            description: 'Implement job queue system for quantum circuit execution',
            team_id: 4,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'Jack',
            estimated_hours: 60,
            actual_hours: 40
        };
        this.tasks['task_4_2'] = {
            id: 'task_4_2',
            title: 'Quantum Backend Integration',
            description: 'Integrate with quantum simulators (Qiskit, Cirq, etc.)',
            team_id: 4,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Kate',
            estimated_hours: 80,
            actual_hours: 55
        };
        this.tasks['task_4_3'] = {
            id: 'task_4_3',
            title: 'Quantum Result Processing',
            description: 'Process and format quantum execution results',
            team_id: 4,
            priority: 'high',
            status: 'pending',
            assigned_to: 'Liam',
            estimated_hours: 40,
            actual_hours: 0
        };
        this.tasks['task_4_4'] = {
            id: 'task_4_4',
            title: 'Quantum System Monitoring',
            description: 'Implement real-time monitoring of quantum operations',
            team_id: 4,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Jack',
            estimated_hours: 50,
            actual_hours: 0
        };

        // Team 5 Tasks
        this.tasks['task_5_1'] = {
            id: 'task_5_1',
            title: 'Quantum Performance Benchmarking',
            description: 'Create benchmarking system for quantum circuit performance',
            team_id: 5,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Mia',
            estimated_hours: 60,
            actual_hours: 35
        };
        this.tasks['task_5_2'] = {
            id: 'task_5_2',
            title: 'Quantum Circuit Optimization',
            description: 'Implement circuit optimization algorithms',
            team_id: 5,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Noah',
            estimated_hours: 70,
            actual_hours: 45
        };
        this.tasks['task_5_3'] = {
            id: 'task_5_3',
            title: 'Quantum Resource Management',
            description: 'Manage quantum resources (qubits, memory, execution time)',
            team_id: 5,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Olivia',
            estimated_hours: 50,
            actual_hours: 0
        };
        this.tasks['task_5_4'] = {
            id: 'task_5_4',
            title: 'Quantum Load Balancing',
            description: 'Implement load balancing for quantum operations',
            team_id: 5,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Mia',
            estimated_hours: 40,
            actual_hours: 0
        };

        // Team 6 Tasks
        this.tasks['task_6_1'] = {
            id: 'task_6_1',
            title: 'Quantum Infrastructure Setup',
            description: 'Set up cloud infrastructure for quantum operations',
            team_id: 6,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'Paul',
            estimated_hours: 80,
            actual_hours: 60
        };
        this.tasks['task_6_2'] = {
            id: 'task_6_2',
            title: 'Quantum CI/CD Pipeline',
            description: 'Create continuous integration/deployment pipeline',
            team_id: 6,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Quinn',
            estimated_hours: 60,
            actual_hours: 40
        };
        this.tasks['task_6_3'] = {
            id: 'task_6_3',
            title: 'Quantum Containerization',
            description: 'Containerize quantum applications with Docker',
            team_id: 6,
            priority: 'high',
            status: 'pending',
            assigned_to: 'Ruby',
            estimated_hours: 40,
            actual_hours: 0
        };
        this.tasks['task_6_4'] = {
            id: 'task_6_4',
            title: 'Quantum Backup & Recovery',
            description: 'Implement backup and disaster recovery systems',
            team_id: 6,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Paul',
            estimated_hours: 50,
            actual_hours: 0
        };

        // Team 7 Tasks
        this.tasks['task_7_1'] = {
            id: 'task_7_1',
            title: 'Quantum Cryptography Implementation',
            description: 'Implement quantum-safe cryptographic algorithms',
            team_id: 7,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'Sam',
            estimated_hours: 100,
            actual_hours: 75
        };
        this.tasks['task_7_2'] = {
            id: 'task_7_2',
            title: 'Quantum Key Distribution',
            description: 'Implement quantum key distribution protocols',
            team_id: 7,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Tina',
            estimated_hours: 80,
            actual_hours: 55
        };
        this.tasks['task_7_3'] = {
            id: 'task_7_3',
            title: 'Quantum Random Number Generation',
            description: 'Create quantum random number generator',
            team_id: 7,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Uma',
            estimated_hours: 60,
            actual_hours: 0
        };
        this.tasks['task_7_4'] = {
            id: 'task_7_4',
            title: 'Quantum Encryption Standards',
            description: 'Implement post-quantum encryption standards',
            team_id: 7,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Sam',
            estimated_hours: 70,
            actual_hours: 0
        };

        // Team 8 Tasks
        this.tasks['task_8_1'] = {
            id: 'task_8_1',
            title: 'Quantum User Authentication System',
            description: 'Implement secure user authentication for quantum system',
            team_id: 8,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'Victor',
            estimated_hours: 60,
            actual_hours: 45
        };
        this.tasks['task_8_2'] = {
            id: 'task_8_2',
            title: 'Quantum Role-Based Access Control',
            description: 'Implement RBAC system for quantum operations',
            team_id: 8,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Wendy',
            estimated_hours: 50,
            actual_hours: 30
        };
        this.tasks['task_8_3'] = {
            id: 'task_8_3',
            title: 'Quantum Session Management',
            description: 'Manage secure quantum user sessions',
            team_id: 8,
            priority: 'high',
            status: 'pending',
            assigned_to: 'Xavier',
            estimated_hours: 40,
            actual_hours: 0
        };
        this.tasks['task_8_4'] = {
            id: 'task_8_4',
            title: 'Quantum API Security',
            description: 'Secure quantum API endpoints with authentication',
            team_id: 8,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Victor',
            estimated_hours: 45,
            actual_hours: 0
        };

        // Team 9 Tasks
        this.tasks['task_9_1'] = {
            id: 'task_9_1',
            title: 'Quantum Security Audit System',
            description: 'Create comprehensive security audit system',
            team_id: 9,
            priority: 'critical',
            status: 'in_progress',
            assigned_to: 'Yara',
            estimated_hours: 70,
            actual_hours: 50
        };
        this.tasks['task_9_2'] = {
            id: 'task_9_2',
            title: 'Quantum Compliance Framework',
            description: 'Implement compliance framework for quantum operations',
            team_id: 9,
            priority: 'high',
            status: 'in_progress',
            assigned_to: 'Zane',
            estimated_hours: 80,
            actual_hours: 60
        };
        this.tasks['task_9_3'] = {
            id: 'task_9_3',
            title: 'Quantum Threat Detection',
            description: 'Implement threat detection for quantum systems',
            team_id: 9,
            priority: 'high',
            status: 'pending',
            assigned_to: 'Aria',
            estimated_hours: 60,
            actual_hours: 0
        };
        this.tasks['task_9_4'] = {
            id: 'task_9_4',
            title: 'Quantum Incident Response',
            description: 'Create incident response system for quantum security',
            team_id: 9,
            priority: 'medium',
            status: 'pending',
            assigned_to: 'Yara',
            estimated_hours: 50,
            actual_hours: 0
        };
    }

    renderDashboard() {
        this.updateSystemOverview();
        this.renderSilos();
    }

    updateSystemOverview() {
        const totalTasks = Object.keys(this.tasks).length;
        const criticalTasks = Object.values(this.tasks).filter(t => t.priority === 'critical').length;
        const completedTasks = Object.values(this.tasks).filter(t => t.status === 'completed').length;
        const totalCapacity = Object.values(this.teams).reduce((sum, team) => sum + team.capacity, 0);
        const totalLoad = Object.values(this.teams).reduce((sum, team) => sum + team.current_load, 0);
        const systemUtilization = Math.round((totalLoad / totalCapacity) * 100);
        const activeTeams = Object.values(this.teams).filter(t => t.status === 'active' || t.status === 'busy').length;

        document.getElementById('totalTeams').textContent = '9';
        document.getElementById('totalTasks').textContent = totalTasks;
        document.getElementById('criticalTasks').textContent = criticalTasks;
        document.getElementById('completedTasks').textContent = completedTasks;
        document.getElementById('systemUtilization').textContent = systemUtilization + '%';
        document.getElementById('activeTeams').textContent = activeTeams;
    }

    renderSilos() {
        this.renderSilo('developmental', 'developmentalTeams');
        this.renderSilo('operational', 'operationalTeams');
        this.renderSilo('security', 'securityTeams');
    }

    renderSilo(siloName, containerId) {
        const container = document.getElementById(containerId);
        const siloTeams = Object.values(this.teams).filter(team => team.silo === siloName);
        
        container.innerHTML = '';
        
        siloTeams.forEach(team => {
            const teamCard = this.createTeamCard(team);
            container.appendChild(teamCard);
        });
    }

    createTeamCard(team) {
        const card = document.createElement('div');
        card.className = `team-card team-${team.id}`;
        
        const utilization = Math.round((team.current_load / team.capacity) * 100);
        const teamTasks = Object.values(this.tasks).filter(task => task.team_id === team.id);
        const pendingTasks = teamTasks.filter(t => t.status === 'pending').length;
        const inProgressTasks = teamTasks.filter(t => t.status === 'in_progress').length;
        const completedTasks = teamTasks.filter(t => t.status === 'completed').length;

        card.innerHTML = `
            <div class="team-header">
                <div class="team-name">Team ${team.id}: ${team.name}</div>
                <div class="team-status status-${team.status}">${team.status.toUpperCase()}</div>
            </div>
            <div class="team-members">Members: ${team.members.join(', ')}</div>
            <div class="team-specialties">
                ${team.specialties.map(spec => `<span class="specialty-tag">${spec}</span>`).join('')}
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${utilization}%"></div>
            </div>
            <div style="font-size: 0.8em; color: #cccccc; margin: 10px 0;">
                Utilization: ${utilization}% (${team.current_load}/${team.capacity} hours)
            </div>
            <div class="tasks-container">
                ${teamTasks.map(task => this.createTaskItem(task)).join('')}
            </div>
        `;

        return card;
    }

    createTaskItem(task) {
        const progress = task.estimated_hours > 0 ? Math.round((task.actual_hours / task.estimated_hours) * 100) : 0;
        
        return `
            <div class="task-item task-priority-${task.priority}">
                <div class="task-header">
                    <div class="task-title">${task.title}</div>
                    <div class="task-priority priority-${task.priority}">${task.priority.toUpperCase()}</div>
                </div>
                <div class="task-description">${task.description}</div>
                <div class="task-meta">
                    <span>Assigned: ${task.assigned_to}</span>
                    <span class="task-status status-${task.status.replace('_', '-')}">${task.status.replace('_', ' ').toUpperCase()}</span>
                </div>
                <div style="font-size: 0.7em; color: #aaaaaa; margin-top: 5px;">
                    Progress: ${progress}% (${task.actual_hours}/${task.estimated_hours} hours)
                </div>
            </div>
        `;
    }

    startAutoRefresh() {
        if (this.autoRefresh) {
            this.refreshInterval = setInterval(() => {
                this.updateSystemOverview();
            }, 5000);
        }
    }

    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
        }
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification show ${type}`;
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    connectToQuantumIntegration() {
        try {
            console.log(`🔌 Connecting to Quantum Integration Server: ${this.websocketUrl}`);
            this.websocket = new WebSocket(this.websocketUrl);
            
            this.websocket.onopen = () => {
                console.log('✅ Connected to Quantum Integration Server');
                this.connectionStatus = 'connected';
                this.updateConnectionStatus();
                this.showNotification('Connected to Quantum Integration Server!', 'success');
                
                // Request initial system status
                this.sendMessage({
                    type: 'get_system_status'
                });
            };
            
            this.websocket.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);
                    this.handleQuantumMessage(message);
                } catch (error) {
                    console.error('❌ Error parsing WebSocket message:', error);
                }
            };
            
            this.websocket.onclose = () => {
                console.log('🔌 Disconnected from Quantum Integration Server');
                this.connectionStatus = 'disconnected';
                this.updateConnectionStatus();
                this.showNotification('Disconnected from Quantum Integration Server', 'warning');
                
                // Attempt to reconnect after 5 seconds
                setTimeout(() => {
                    this.connectToQuantumIntegration();
                }, 5000);
            };
            
            this.websocket.onerror = (error) => {
                console.error('❌ WebSocket error:', error);
                this.connectionStatus = 'error';
                this.updateConnectionStatus();
                this.showNotification('Connection error to Quantum Integration Server', 'error');
            };
            
        } catch (error) {
            console.error('❌ Failed to connect to Quantum Integration Server:', error);
            this.showNotification('Failed to connect to integration server', 'error');
        }
    }

    sendMessage(message) {
        if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
            this.websocket.send(JSON.stringify(message));
        } else {
            console.warn('⚠️ WebSocket not connected, cannot send message');
        }
    }

    handleQuantumMessage(message) {
        console.log('📨 Received message from Quantum Integration Server:', message);
        
        switch (message.type) {
            case 'system_status':
            case 'system_status_update':
                this.updateSystemFromQuantumData(message.data);
                break;
                
            case 'team_status':
                this.updateTeamsFromQuantumData(message.data);
                break;
                
            case 'task_progress_updated':
                this.updateTaskProgress(message.data);
                break;
                
            case 'circuit_created':
                this.showNotification(`Quantum circuit created: ${message.data.name}`, 'info');
                break;
                
            case 'circuit_execution_completed':
                this.showNotification(`Circuit execution completed: ${message.data.circuit_id}`, 'success');
                break;
                
            case 'algorithm_completed':
                this.showNotification(`Algorithm completed: ${message.data.algorithm_name}`, 'success');
                break;
                
            case 'error':
                this.showNotification(`Server error: ${message.data.message}`, 'error');
                break;
                
            default:
                console.log('🤷 Unknown message type:', message.type);
        }
    }

    updateSystemFromQuantumData(data) {
        if (data.team_status) {
            this.updateTeamsFromQuantumData(data.team_status);
        }
        
        if (data.task_progress) {
            this.updateTaskProgressOverview(data.task_progress);
        }
        
        this.renderDashboard();
    }

    updateTeamsFromQuantumData(teamData) {
        Object.keys(teamData).forEach(teamId => {
            const quantumTeam = teamData[teamId];
            const localTeamId = parseInt(teamId.replace('team_', ''));
            
            if (this.teams[localTeamId]) {
                this.teams[localTeamId].status = quantumTeam.status;
                this.teams[localTeamId].members_count = quantumTeam.members;
                this.teams[localTeamId].quantum_tasks = quantumTeam.tasks || [];
            }
        });
        
        this.renderDashboard();
    }

    updateTaskProgressOverview(taskProgress) {
        document.getElementById('totalTasks').textContent = taskProgress.total_tasks || 0;
        document.getElementById('completedTasks').textContent = taskProgress.completed_tasks || 0;
        document.getElementById('criticalTasks').textContent = taskProgress.critical_tasks || 0;
        
        const progressPercent = taskProgress.total_tasks > 0 
            ? Math.round((taskProgress.completed_tasks / taskProgress.total_tasks) * 100)
            : 0;
        document.getElementById('systemUtilization').textContent = `${progressPercent}%`;
    }

    updateConnectionStatus() {
        const header = document.querySelector('.header');
        let statusText = '';
        let statusColor = '';
        
        switch (this.connectionStatus) {
            case 'connected':
                statusText = '🟢 Connected to Quantum Integration Server';
                statusColor = '#00ff88';
                break;
            case 'disconnected':
                statusText = '🔴 Disconnected from Quantum Integration Server';
                statusColor = '#ff6b6b';
                break;
            case 'error':
                statusText = '🟡 Connection Error';
                statusColor = '#ffbb33';
                break;
        }
        
        // Update or create status indicator
        let statusElement = document.getElementById('connection-status');
        if (!statusElement) {
            statusElement = document.createElement('div');
            statusElement.id = 'connection-status';
            statusElement.style.cssText = `
                position: absolute;
                top: 10px;
                right: 20px;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 0.9em;
                font-weight: bold;
            `;
            header.style.position = 'relative';
            header.appendChild(statusElement);
        }
        
        statusElement.textContent = statusText;
        statusElement.style.color = statusColor;
        statusElement.style.border = `1px solid ${statusColor}`;
    }

    refreshData() {
        this.updateSystemOverview();
        this.showNotification('Dashboard refreshed successfully!');
    }

    exportReport() {
        const report = {
            timestamp: new Date().toISOString(),
            teams: this.teams,
            tasks: this.tasks,
            systemOverview: {
                totalTeams: 9,
                totalTasks: Object.keys(this.tasks).length,
                criticalTasks: Object.values(this.tasks).filter(t => t.priority === 'critical').length,
                completedTasks: Object.values(this.tasks).filter(t => t.status === 'completed').length
            }
        };

        const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `quantum-team-report-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('Report exported successfully!');
    }

    toggleAutoRefresh() {
        this.autoRefresh = !this.autoRefresh;
        const button = document.querySelector('button[onclick="toggleAutoRefresh()"]');
        
        if (this.autoRefresh) {
            this.startAutoRefresh();
            button.textContent = '⏸️ Auto Refresh';
            this.showNotification('Auto refresh enabled!');
        } else {
            this.stopAutoRefresh();
            button.textContent = '▶️ Auto Refresh';
            this.showNotification('Auto refresh disabled!');
        }
    }
}

// Global functions for button clicks
function refreshData() {
    if (window.quantumDashboard) {
        window.quantumDashboard.refreshData();
    }
}

function exportReport() {
    if (window.quantumDashboard) {
        window.quantumDashboard.exportReport();
    }
}

function toggleAutoRefresh() {
    if (window.quantumDashboard) {
        window.quantumDashboard.toggleAutoRefresh();
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.quantumDashboard = new QuantumTeamDashboard();
}); 