/**
 * Theme Showcase Dashboard
 * Demonstrates all available themes with live previews and theme-aware components
 */

class ThemeShowcaseDashboard {
    constructor() {
        this.currentTheme = 'matrix';
        this.themes = [
            'matrix', 'enterprise', 'blue', 'purple', 'cyberpunk', 
            'neon', 'holographic', 'quantum', 'sunset', 'light', 'dark'
        ];
        this.initialize();
    }

    initialize() {
        this.createDashboard();
        this.setupEventListeners();
        this.loadCurrentTheme();
        console.log("🎨 Theme Showcase Dashboard initialized");
    }

    createDashboard() {
        const container = document.getElementById('theme-showcase-container');
        if (!container) return;

        container.innerHTML = `
            <div class="theme-showcase-header">
                <h1>🎨 Theme Showcase Dashboard</h1>
                <p>Explore all available themes with live previews and theme-aware components</p>
            </div>

            <div class="theme-selector-grid">
                ${this.themes.map(theme => `
                    <div class="theme-option-card" data-theme="${theme}">
                        <div class="theme-preview" style="background: ${this.getThemePreview(theme)}">
                            <div class="theme-accent" style="background: ${this.getThemeAccent(theme)}"></div>
                        </div>
                        <div class="theme-info">
                            <h3>${this.getThemeName(theme)}</h3>
                            <p>${this.getThemeDescription(theme)}</p>
                            <button class="apply-theme-btn" data-theme="${theme}">Apply Theme</button>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="theme-components-showcase">
                <h2>Theme-Aware Components</h2>
                <div class="components-grid">
                    <div class="component-section">
                        <h3>Cards</h3>
                        <div id="cards-showcase"></div>
                    </div>
                    <div class="component-section">
                        <h3>Buttons</h3>
                        <div id="buttons-showcase"></div>
                    </div>
                    <div class="component-section">
                        <h3>Progress Indicators</h3>
                        <div id="progress-showcase"></div>
                    </div>
                    <div class="component-section">
                        <h3>Status Indicators</h3>
                        <div id="status-showcase"></div>
                    </div>
                </div>
            </div>

            <div class="theme-analytics">
                <h2>Theme Analytics</h2>
                <div class="analytics-grid">
                    <div class="analytics-card">
                        <h3>Theme Usage</h3>
                        <canvas id="theme-usage-chart"></canvas>
                    </div>
                    <div class="analytics-card">
                        <h3>Color Distribution</h3>
                        <canvas id="color-distribution-chart"></canvas>
                    </div>
                </div>
            </div>
        `;

        this.createComponents();
        this.createCharts();
    }

    createComponents() {
        if (window.themeAwareComponents) {
            const components = window.themeAwareComponents;
            
            // Create cards showcase
            const cardsContainer = document.getElementById('cards-showcase');
            if (cardsContainer) {
                components.createCard(cardsContainer, {
                    title: 'Sample Card',
                    content: 'This is a theme-aware card component that automatically adapts to the current theme.',
                    style: 'margin: 8px;'
                });
            }

            // Create buttons showcase
            const buttonsContainer = document.getElementById('buttons-showcase');
            if (buttonsContainer) {
                components.createButton(buttonsContainer, {
                    text: 'Primary Button',
                    style: 'margin: 8px;'
                });
                components.createButton(buttonsContainer, {
                    text: 'Secondary Button',
                    style: 'margin: 8px; background-color: var(--secondary);'
                });
            }

            // Create progress indicators showcase
            const progressContainer = document.getElementById('progress-showcase');
            if (progressContainer) {
                components.createProgressIndicator(progressContainer, {
                    label: 'System Performance',
                    value: 75,
                    showPercentage: true
                });
                components.createProgressIndicator(progressContainer, {
                    label: 'Memory Usage',
                    value: 45,
                    showPercentage: true
                });
            }

            // Create status indicators showcase
            const statusContainer = document.getElementById('status-showcase');
            if (statusContainer) {
                components.createStatusIndicator(statusContainer, {
                    status: 'success',
                    label: 'System Online'
                });
                components.createStatusIndicator(statusContainer, {
                    status: 'warning',
                    label: 'High CPU Usage'
                });
                components.createStatusIndicator(statusContainer, {
                    status: 'error',
                    label: 'Connection Lost'
                });
            }
        }
    }

    createCharts() {
        // Theme usage chart
        const usageCtx = document.getElementById('theme-usage-chart');
        if (usageCtx) {
            const usageChart = new Chart(usageCtx, {
                type: 'doughnut',
                data: {
                    labels: this.themes.map(theme => this.getThemeName(theme)),
                    datasets: [{
                        data: this.themes.map(() => Math.floor(Math.random() * 100) + 10),
                        backgroundColor: this.themes.map(theme => this.getThemeColor(theme, 'primary')),
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: 'var(--text)'
                            }
                        }
                    }
                }
            });
        }

        // Color distribution chart
        const colorCtx = document.getElementById('color-distribution-chart');
        if (colorCtx) {
            const colorChart = new Chart(colorCtx, {
                type: 'bar',
                data: {
                    labels: ['Primary', 'Secondary', 'Accent', 'Success', 'Warning', 'Error'],
                    datasets: [{
                        label: 'Color Usage',
                        data: [30, 25, 15, 10, 12, 8],
                        backgroundColor: [
                            'var(--primary)',
                            'var(--secondary)',
                            'var(--accent)',
                            'var(--success)',
                            'var(--warning)',
                            'var(--error)'
                        ],
                        borderWidth: 1,
                        borderColor: 'var(--border)'
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                color: 'var(--text)'
                            },
                            grid: {
                                color: 'var(--border)'
                            }
                        },
                        x: {
                            ticks: {
                                color: 'var(--text)'
                            },
                            grid: {
                                color: 'var(--border)'
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
        }
    }

    setupEventListeners() {
        // Theme option cards
        document.querySelectorAll('.theme-option-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const theme = card.dataset.theme;
                this.applyTheme(theme);
            });
        });

        // Apply theme buttons
        document.querySelectorAll('.apply-theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const theme = btn.dataset.theme;
                this.applyTheme(theme);
            });
        });

        // Listen for theme changes from other parts of the app
        document.addEventListener('themeChanged', (event) => {
            this.updateDashboard(event.detail.theme);
        });
    }

    applyTheme(theme) {
        this.currentTheme = theme;
        
        // Update body class
        document.body.className = `theme-${theme}`;
        
        // Update theme integration
        if (window.themeIntegration) {
            window.themeIntegration.applyTheme(theme);
        }
        
        // Update theme-aware components
        if (window.themeAwareComponents) {
            window.themeAwareComponents.updateAllComponents(theme);
        }
        
        // Trigger theme change event
        document.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: theme }
        }));
        
        // Update dashboard
        this.updateDashboard(theme);
        
        // Save theme preference
        localStorage.setItem('selectedTheme', theme);
        
        console.log(`🎨 Applied theme: ${theme}`);
    }

    updateDashboard(theme) {
        // Update active theme indicator
        document.querySelectorAll('.theme-option-card').forEach(card => {
            card.classList.toggle('active', card.dataset.theme === theme);
        });
        
        // Update charts with new theme colors
        this.updateCharts();
    }

    updateCharts() {
        // Update chart colors based on current theme
        const colors = this.getCurrentThemeColors();
        
        // Update existing charts if they exist
        if (window.themeUsageChart) {
            window.themeUsageChart.data.datasets[0].backgroundColor = 
                this.themes.map(theme => this.getThemeColor(theme, 'primary'));
            window.themeUsageChart.update();
        }
    }

    loadCurrentTheme() {
        // Load theme from localStorage or use default
        const savedTheme = localStorage.getItem('selectedTheme') || 'matrix';
        this.applyTheme(savedTheme);
    }

    // Helper methods
    getThemeName(theme) {
        const names = {
            matrix: 'Matrix',
            enterprise: 'Enterprise',
            blue: 'Blue',
            purple: 'Purple',
            cyberpunk: 'Cyberpunk',
            neon: 'Neon',
            holographic: 'Holographic',
            quantum: 'Quantum',
            sunset: 'Sunset',
            light: 'Light',
            dark: 'Dark'
        };
        return names[theme] || theme;
    }

    getThemeDescription(theme) {
        const descriptions = {
            matrix: 'Classic Matrix-style green on black',
            enterprise: 'Professional dark enterprise theme',
            blue: 'Modern blue theme with clean design',
            purple: 'Elegant purple theme with modern aesthetics',
            cyberpunk: 'Futuristic cyberpunk with neon accents',
            neon: 'Vibrant neon colors with high contrast',
            holographic: 'Futuristic holographic interface',
            quantum: 'Quantum computing inspired theme',
            sunset: 'Warm orange and purple sunset colors',
            light: 'Clean light theme',
            dark: 'Dark theme for low-light environments'
        };
        return descriptions[theme] || 'Theme description';
    }

    getThemePreview(theme) {
        const previews = {
            matrix: 'linear-gradient(135deg, #000000 0%, #001100 100%)',
            enterprise: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
            blue: 'linear-gradient(135deg, #0a1929 0%, #132f4c 100%)',
            purple: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            cyberpunk: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)',
            neon: 'linear-gradient(135deg, #000000 0%, #0a0a0a 100%)',
            holographic: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            quantum: 'linear-gradient(135deg, #000011 0%, #001122 100%)',
            sunset: 'linear-gradient(135deg, #2c1810 0%, #3d2317 100%)',
            light: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
            dark: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
        };
        return previews[theme] || previews.default;
    }

    getThemeAccent(theme) {
        const accents = {
            matrix: '#00ff00',
            enterprise: '#007acc',
            blue: '#1976d2',
            purple: '#9c27b0',
            cyberpunk: '#e94560',
            neon: '#ff00ff',
            holographic: '#00ffff',
            quantum: '#00ffff',
            sunset: '#ff6b35',
            light: '#0066cc',
            dark: '#00ff88'
        };
        return accents[theme] || '#00ff88';
    }

    getThemeColor(theme, colorType) {
        if (window.themeIntegration) {
            // Temporarily apply theme to get colors
            const originalTheme = window.themeIntegration.currentTheme;
            window.themeIntegration.applyTheme(theme);
            const colors = window.themeIntegration.getCurrentColors();
            window.themeIntegration.applyTheme(originalTheme);
            return colors[colorType] || colors.primary;
        }
        return '#00ff88';
    }

    getCurrentThemeColors() {
        if (window.themeIntegration) {
            return window.themeIntegration.getCurrentColors();
        }
        return {
            primary: '#00ff88',
            secondary: '#00ccff',
            accent: '#ffaa00',
            background: '#1a1a1a',
            surface: '#2a2a2a',
            text: '#ffffff',
            textSecondary: '#b0b0b0',
            border: '#404040'
        };
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.themeShowcaseDashboard = new ThemeShowcaseDashboard();
});

console.log("🎨 Theme Showcase Dashboard loaded"); 