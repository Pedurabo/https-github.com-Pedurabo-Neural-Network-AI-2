/**
 * Theme Integration Utility
 * Provides theme-aware styling and color schemes for optimization systems
 */

class ThemeIntegration {
    constructor() {
        this.currentTheme = 'default';
        this.colorSchemes = {
            default: {
                primary: '#00ff88',
                secondary: '#00ccff',
                accent: '#ffaa00',
                error: '#ff4444',
                success: '#4CAF50',
                warning: '#FF9800',
                info: '#2196F3',
                background: '#1a1a1a',
                surface: '#2a2a2a',
                text: '#ffffff',
                textSecondary: '#b0b0b0',
                border: '#404040'
            },
            dark: {
                primary: '#00ff88',
                secondary: '#00ccff',
                accent: '#ffaa00',
                error: '#ff4444',
                success: '#4CAF50',
                warning: '#FF9800',
                info: '#2196F3',
                background: '#1a1a1a',
                surface: '#2a2a2a',
                text: '#ffffff',
                textSecondary: '#b0b0b0',
                border: '#404040'
            },
            light: {
                primary: '#0066cc',
                secondary: '#0099ff',
                accent: '#ff6600',
                error: '#cc0000',
                success: '#388e3c',
                warning: '#f57c00',
                info: '#1976d2',
                background: '#ffffff',
                surface: '#f5f5f5',
                text: '#333333',
                textSecondary: '#666666',
                border: '#e0e0e0'
            },
            matrix: {
                primary: '#00ff00',
                secondary: '#00cc00',
                accent: '#ffff00',
                error: '#ff0000',
                success: '#00ff00',
                warning: '#ffff00',
                info: '#00cc00',
                background: '#000000',
                surface: '#001100',
                text: '#00ff00',
                textSecondary: '#00cc00',
                border: '#00ff00'
            },
            enterprise: {
                primary: '#007acc',
                secondary: '#005a9e',
                accent: '#ff6b35',
                error: '#dc3545',
                success: '#28a745',
                warning: '#ffc107',
                info: '#007acc',
                background: '#1a1a1a',
                surface: '#2d2d2d',
                text: '#ffffff',
                textSecondary: '#cccccc',
                border: '#404040'
            },
            blue: {
                primary: '#1976d2',
                secondary: '#42a5f5',
                accent: '#90caf9',
                error: '#f44336',
                success: '#4caf50',
                warning: '#ff9800',
                info: '#1976d2',
                background: '#0a1929',
                surface: '#132f4c',
                text: '#ffffff',
                textSecondary: '#b2bac2',
                border: '#173a5e'
            },
            purple: {
                primary: '#9c27b0',
                secondary: '#ba68c8',
                accent: '#e1bee7',
                error: '#f44336',
                success: '#4caf50',
                warning: '#ff9800',
                info: '#9c27b0',
                background: '#1a1a2e',
                surface: '#16213e',
                text: '#ffffff',
                textSecondary: '#e8e8e8',
                border: '#0f3460'
            },
            cyberpunk: {
                primary: '#e94560',
                secondary: '#f39c12',
                accent: '#00d4ff',
                error: '#e74c3c',
                success: '#00ff88',
                warning: '#f39c12',
                info: '#00d4ff',
                background: '#0a0a0f',
                surface: '#1a1a2e',
                text: '#ffffff',
                textSecondary: '#e94560',
                border: '#e94560'
            },
            neon: {
                primary: '#ff00ff',
                secondary: '#00ffff',
                accent: '#ffff00',
                error: '#ff0000',
                success: '#00ff00',
                warning: '#ff8000',
                info: '#00ffff',
                background: '#000000',
                surface: '#0a0a0a',
                text: '#ffffff',
                textSecondary: '#ff00ff',
                border: '#ff00ff'
            },
            holographic: {
                primary: '#00ffff',
                secondary: '#ff00ff',
                accent: '#ffff00',
                error: '#ff0000',
                success: '#00ff00',
                warning: '#ff8000',
                info: '#ff00ff',
                background: '#0a0a0a',
                surface: '#1a1a1a',
                text: '#ffffff',
                textSecondary: '#00ffff',
                border: '#00ffff'
            },
            quantum: {
                primary: '#00ffff',
                secondary: '#0088ff',
                accent: '#ff0088',
                error: '#ff0088',
                success: '#00ff88',
                warning: '#ff8800',
                info: '#0088ff',
                background: '#000011',
                surface: '#001122',
                text: '#ffffff',
                textSecondary: '#00ffff',
                border: '#00ffff'
            },
            sunset: {
                primary: '#ff6b35',
                secondary: '#ff8e53',
                accent: '#ffd700',
                error: '#ff4757',
                success: '#2ed573',
                warning: '#ffa502',
                info: '#3742fa',
                background: '#2c1810',
                surface: '#3d2317',
                text: '#ffffff',
                textSecondary: '#ffb8a2',
                border: '#ff6b35'
            }
        };

        this.initializeTheme();
        console.log("🎨 Theme Integration initialized");
    }

    initializeTheme() {
        // Try to get current theme from various sources
        this.currentTheme = this.detectCurrentTheme();
        this.applyTheme(this.currentTheme);
    }

    detectCurrentTheme() {
        // Check if we're in a browser environment
        if (typeof window !== 'undefined') {
            // Try to get from theme manager
            if (window.themeManager && window.themeManager.currentTheme) {
                return window.themeManager.currentTheme;
            }
            
            // Try to get from localStorage
            const storedTheme = localStorage.getItem('selectedTheme');
            if (storedTheme) {
                return storedTheme;
            }
            
            // Check body class
            const body = document.body;
            if (body) {
                const themeClass = Array.from(body.classList).find(cls => cls.startsWith('theme-'));
                if (themeClass) {
                    return themeClass.replace('theme-', '');
                }
            }
        }
        
        return 'default';
    }

    applyTheme(theme) {
        this.currentTheme = theme;
        const colors = this.colorSchemes[theme] || this.colorSchemes.default;
        
        // Apply theme to CSS custom properties if in browser environment
        if (typeof document !== 'undefined') {
            Object.entries(colors).forEach(([key, value]) => {
                document.documentElement.style.setProperty(`--${key}`, value);
            });
        }
        
        console.log(`🎨 Applied theme: ${theme}`);
        return colors;
    }

    getCurrentColors() {
        return this.colorSchemes[this.currentTheme] || this.colorSchemes.default;
    }

    getColor(colorName) {
        const colors = this.getCurrentColors();
        return colors[colorName] || colors.primary;
    }

    // Chart color schemes for different themes
    getChartColors() {
        const chartSchemes = {
            default: ['#00ff88', '#00ccff', '#ffaa00', '#ff4444'],
            dark: ['#00ff88', '#00ccff', '#ffaa00', '#ff4444'],
            light: ['#0066cc', '#0099ff', '#ff6600', '#cc0000'],
            matrix: ['#00ff00', '#00cc00', '#ffff00', '#ff0000'],
            enterprise: ['#007acc', '#005a9e', '#ff6b35', '#dc3545'],
            blue: ['#1976d2', '#42a5f5', '#90caf9', '#f44336'],
            purple: ['#9c27b0', '#ba68c8', '#e1bee7', '#f44336'],
            cyberpunk: ['#e94560', '#f39c12', '#00d4ff', '#e74c3c'],
            neon: ['#ff00ff', '#00ffff', '#ffff00', '#ff0000'],
            holographic: ['#00ffff', '#ff00ff', '#ffff00', '#ff0000'],
            quantum: ['#00ffff', '#0088ff', '#ff0088', '#00ff88'],
            sunset: ['#ff6b35', '#ff8e53', '#ffd700', '#ff4757']
        };
        
        return chartSchemes[this.currentTheme] || chartSchemes.default;
    }

    // Status color mapping
    getStatusColor(status) {
        const statusColors = {
            success: this.getColor('success'),
            error: this.getColor('error'),
            warning: this.getColor('warning'),
            info: this.getColor('info'),
            primary: this.getColor('primary'),
            secondary: this.getColor('secondary')
        };
        
        return statusColors[status] || statusColors.primary;
    }

    // Performance indicator colors
    getPerformanceColor(score) {
        if (score >= 0.9) return this.getColor('success');
        if (score >= 0.7) return this.getColor('info');
        if (score >= 0.5) return this.getColor('warning');
        return this.getColor('error');
    }

    // Generate gradient for backgrounds
    getGradient(colors = null) {
        const scheme = colors || this.getChartColors();
        return `linear-gradient(135deg, ${scheme[0]} 0%, ${scheme[1]} 50%, ${scheme[2]} 100%)`;
    }

    // Theme-aware styling for components
    getComponentStyles(componentType) {
        const colors = this.getCurrentColors();
        
        const componentStyles = {
            card: {
                backgroundColor: colors.surface,
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                padding: '16px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            },
            button: {
                backgroundColor: colors.primary,
                color: colors.text,
                border: 'none',
                borderRadius: '6px',
                padding: '8px 16px',
                cursor: 'pointer'
            },
            input: {
                backgroundColor: colors.surface,
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: '4px',
                padding: '8px 12px'
            },
            progress: {
                backgroundColor: colors.border,
                progressColor: colors.primary,
                borderRadius: '4px'
            },
            alert: {
                success: {
                    backgroundColor: colors.success,
                    color: '#ffffff',
                    border: `1px solid ${colors.success}`
                },
                error: {
                    backgroundColor: colors.error,
                    color: '#ffffff',
                    border: `1px solid ${colors.error}`
                },
                warning: {
                    backgroundColor: colors.warning,
                    color: '#ffffff',
                    border: `1px solid ${colors.warning}`
                },
                info: {
                    backgroundColor: colors.info,
                    color: '#ffffff',
                    border: `1px solid ${colors.info}`
                }
            }
        };
        
        return componentStyles[componentType] || componentStyles.card;
    }

    // Create theme-aware notification
    createNotification(message, type = 'info', duration = 3000) {
        if (typeof document === 'undefined') return;
        
        const colors = this.getCurrentColors();
        const alertStyles = this.getComponentStyles('alert')[type] || this.getComponentStyles('alert').info;
        
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 6px;
            z-index: 10000;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            background-color: ${alertStyles.backgroundColor};
            color: ${alertStyles.color};
            border: ${alertStyles.border};
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 100);
        
        // Remove after duration
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }

    // Theme-aware progress bar
    createProgressBar(container, progress, label = '') {
        if (typeof document === 'undefined') return;
        
        const colors = this.getCurrentColors();
        const progressStyles = this.getComponentStyles('progress');
        
        const progressContainer = document.createElement('div');
        progressContainer.style.cssText = `
            width: 100%;
            height: 8px;
            background-color: ${progressStyles.backgroundColor};
            border-radius: ${progressStyles.borderRadius};
            overflow: hidden;
            margin: 8px 0;
        `;
        
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            height: 100%;
            background-color: ${progressStyles.progressColor};
            width: ${Math.min(100, Math.max(0, progress))}%;
            transition: width 0.3s ease;
        `;
        
        progressContainer.appendChild(progressBar);
        
        if (label) {
            const labelElement = document.createElement('div');
            labelElement.textContent = label;
            labelElement.style.cssText = `
                font-size: 12px;
                color: ${colors.textSecondary};
                margin-bottom: 4px;
            `;
            container.appendChild(labelElement);
        }
        
        container.appendChild(progressContainer);
        return progressContainer;
    }

    // Listen for theme changes
    listenForThemeChanges() {
        if (typeof document === 'undefined') return;
        
        document.addEventListener('themeChanged', (event) => {
            const newTheme = event.detail.theme;
            this.applyTheme(newTheme);
        });
        
        // Also listen for storage changes
        window.addEventListener('storage', (event) => {
            if (event.key === 'selectedTheme') {
                this.applyTheme(event.newValue || 'default');
            }
        });
    }

    // Get theme information
    getThemeInfo() {
        return {
            current: this.currentTheme,
            available: Object.keys(this.colorSchemes),
            colors: this.getCurrentColors(),
            chartColors: this.getChartColors()
        };
    }
}

// Create global instance
const themeIntegration = new ThemeIntegration();

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeIntegration;
} else {
    // Make available globally in browser
    window.themeIntegration = themeIntegration;
}

module.exports = ThemeIntegration; 