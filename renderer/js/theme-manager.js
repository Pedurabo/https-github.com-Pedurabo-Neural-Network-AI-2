// Enhanced Theme Manager for Neural Network AI
// Handles Matrix, Enterprise Dark, Blue, Purple, Cyberpunk, Neon, Holographic, and Quantum themes

class ThemeManager {
    constructor() {
        this.currentTheme = 'matrix';
        this.themes = {
            matrix: {
                name: 'Matrix',
                description: 'Classic Matrix-style green on black',
                colors: {
                    '--bg-primary': '#000000',
                    '--bg-secondary': '#001100',
                    '--bg-tertiary': '#002200',
                    '--bg-surface': '#003300',
                    '--text-primary': '#00ff00',
                    '--text-secondary': '#00cc00',
                    '--text-muted': '#008800',
                    '--primary': '#00ff00',
                    '--secondary': '#00cc00',
                    '--accent': '#ffff00',
                    '--success': '#00ff00',
                    '--warning': '#ffff00',
                    '--error': '#ff0000',
                    '--border': '#00ff00',
                    '--border-light': '#003300',
                    '--shadow': '0 4px 6px rgba(0, 255, 0, 0.1)',
                    '--shadow-lg': '0 10px 25px rgba(0, 255, 0, 0.2)',
                    '--status-online': '#00ff00',
                    '--status-offline': '#ff0000',
                    '--status-warning': '#ffff00',
                    '--status-budget': '#ffff00',
                    '--gradient-primary': 'linear-gradient(135deg, #00ff00 0%, #00cc00 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #003300 0%, #001100 100%)',
                    '--glow-primary': '0 0 20px rgba(0, 255, 0, 0.5)',
                    '--glow-secondary': '0 0 10px rgba(0, 255, 0, 0.3)'
                },
                animations: {
                    '--animation-primary': 'matrix-glow 2s infinite',
                    '--animation-secondary': 'matrix-pulse 3s infinite'
                }
            },
            enterprise: {
                name: 'Enterprise Dark',
                description: 'Professional dark enterprise theme',
                colors: {
                    '--bg-primary': '#1a1a1a',
                    '--bg-secondary': '#2d2d2d',
                    '--bg-tertiary': '#404040',
                    '--bg-surface': '#333333',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#cccccc',
                    '--text-muted': '#999999',
                    '--primary': '#007acc',
                    '--secondary': '#005a9e',
                    '--accent': '#ff6b35',
                    '--success': '#28a745',
                    '--warning': '#ffc107',
                    '--error': '#dc3545',
                    '--border': '#404040',
                    '--border-light': '#555555',
                    '--shadow': '0 4px 6px rgba(0, 0, 0, 0.3)',
                    '--shadow-lg': '0 10px 25px rgba(0, 0, 0, 0.4)',
                    '--status-online': '#28a745',
                    '--status-offline': '#dc3545',
                    '--status-warning': '#ffc107',
                    '--status-budget': '#ff6b35',
                    '--gradient-primary': 'linear-gradient(135deg, #007acc 0%, #005a9e 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)',
                    '--glow-primary': '0 0 20px rgba(0, 122, 204, 0.5)',
                    '--glow-secondary': '0 0 10px rgba(0, 122, 204, 0.3)'
                },
                animations: {
                    '--animation-primary': 'enterprise-pulse 2s infinite',
                    '--animation-secondary': 'enterprise-fade 4s infinite'
                }
            },
            blue: {
                name: 'Blue',
                description: 'Modern blue theme with clean design',
                colors: {
                    '--bg-primary': '#0a1929',
                    '--bg-secondary': '#132f4c',
                    '--bg-tertiary': '#173a5e',
                    '--bg-surface': '#1e4976',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#b2bac2',
                    '--text-muted': '#7c8b95',
                    '--primary': '#1976d2',
                    '--secondary': '#42a5f5',
                    '--accent': '#90caf9',
                    '--success': '#4caf50',
                    '--warning': '#ff9800',
                    '--error': '#f44336',
                    '--border': '#173a5e',
                    '--border-light': '#1e4976',
                    '--shadow': '0 4px 6px rgba(25, 118, 210, 0.2)',
                    '--shadow-lg': '0 10px 25px rgba(25, 118, 210, 0.3)',
                    '--status-online': '#4caf50',
                    '--status-offline': '#f44336',
                    '--status-warning': '#ff9800',
                    '--status-budget': '#ff9800',
                    '--gradient-primary': 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #132f4c 0%, #0a1929 100%)',
                    '--glow-primary': '0 0 20px rgba(25, 118, 210, 0.5)',
                    '--glow-secondary': '0 0 10px rgba(25, 118, 210, 0.3)'
                },
                animations: {
                    '--animation-primary': 'blue-wave 3s infinite',
                    '--animation-secondary': 'blue-shimmer 5s infinite'
                }
            },
            purple: {
                name: 'Purple',
                description: 'Elegant purple theme with modern aesthetics',
                colors: {
                    '--bg-primary': '#1a1a2e',
                    '--bg-secondary': '#16213e',
                    '--bg-tertiary': '#0f3460',
                    '--bg-surface': '#533483',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#e8e8e8',
                    '--text-muted': '#b8b8b8',
                    '--primary': '#9c27b0',
                    '--secondary': '#ba68c8',
                    '--accent': '#e1bee7',
                    '--success': '#4caf50',
                    '--warning': '#ff9800',
                    '--error': '#f44336',
                    '--border': '#0f3460',
                    '--border-light': '#533483',
                    '--shadow': '0 4px 6px rgba(156, 39, 176, 0.2)',
                    '--shadow-lg': '0 10px 25px rgba(156, 39, 176, 0.3)',
                    '--status-online': '#4caf50',
                    '--status-offline': '#f44336',
                    '--status-warning': '#ff9800',
                    '--status-budget': '#ba68c8',
                    '--gradient-primary': 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #16213e 0%, #1a1a2e 100%)',
                    '--glow-primary': '0 0 20px rgba(156, 39, 176, 0.5)',
                    '--glow-secondary': '0 0 10px rgba(156, 39, 176, 0.3)'
                },
                animations: {
                    '--animation-primary': 'purple-shimmer 4s infinite',
                    '--animation-secondary': 'purple-glow 6s infinite'
                }
            },
            cyberpunk: {
                name: 'Cyberpunk',
                description: 'Futuristic cyberpunk with neon accents',
                colors: {
                    '--bg-primary': '#0a0a0f',
                    '--bg-secondary': '#1a1a2e',
                    '--bg-tertiary': '#16213e',
                    '--bg-surface': '#0f3460',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#e94560',
                    '--text-muted': '#533483',
                    '--primary': '#e94560',
                    '--secondary': '#f39c12',
                    '--accent': '#00d4ff',
                    '--success': '#00ff88',
                    '--warning': '#f39c12',
                    '--error': '#e74c3c',
                    '--border': '#e94560',
                    '--border-light': '#533483',
                    '--shadow': '0 4px 6px rgba(233, 69, 96, 0.3)',
                    '--shadow-lg': '0 10px 25px rgba(233, 69, 96, 0.4)',
                    '--status-online': '#00ff88',
                    '--status-offline': '#e74c3c',
                    '--status-warning': '#f39c12',
                    '--status-budget': '#00d4ff',
                    '--gradient-primary': 'linear-gradient(135deg, #e94560 0%, #f39c12 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #1a1a2e 0%, #0a0a0f 100%)',
                    '--glow-primary': '0 0 20px rgba(233, 69, 96, 0.6)',
                    '--glow-secondary': '0 0 10px rgba(0, 212, 255, 0.4)'
                },
                animations: {
                    '--animation-primary': 'cyberpunk-pulse 2s infinite',
                    '--animation-secondary': 'cyberpunk-scan 4s infinite'
                }
            },
            neon: {
                name: 'Neon',
                description: 'Vibrant neon colors with high contrast',
                colors: {
                    '--bg-primary': '#000000',
                    '--bg-secondary': '#0a0a0a',
                    '--bg-tertiary': '#1a1a1a',
                    '--bg-surface': '#2a2a2a',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#ff00ff',
                    '--text-muted': '#00ffff',
                    '--primary': '#ff00ff',
                    '--secondary': '#00ffff',
                    '--accent': '#ffff00',
                    '--success': '#00ff00',
                    '--warning': '#ff8000',
                    '--error': '#ff0000',
                    '--border': '#ff00ff',
                    '--border-light': '#00ffff',
                    '--shadow': '0 4px 6px rgba(255, 0, 255, 0.4)',
                    '--shadow-lg': '0 10px 25px rgba(255, 0, 255, 0.5)',
                    '--status-online': '#00ff00',
                    '--status-offline': '#ff0000',
                    '--status-warning': '#ff8000',
                    '--status-budget': '#ffff00',
                    '--gradient-primary': 'linear-gradient(135deg, #ff00ff 0%, #00ffff 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)',
                    '--glow-primary': '0 0 25px rgba(255, 0, 255, 0.7)',
                    '--glow-secondary': '0 0 15px rgba(0, 255, 255, 0.5)'
                },
                animations: {
                    '--animation-primary': 'neon-flicker 1.5s infinite',
                    '--animation-secondary': 'neon-pulse 3s infinite'
                }
            },
            holographic: {
                name: 'Holographic',
                description: 'Futuristic holographic interface',
                colors: {
                    '--bg-primary': '#0a0a0a',
                    '--bg-secondary': '#1a1a1a',
                    '--bg-tertiary': '#2a2a2a',
                    '--bg-surface': '#3a3a3a',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#00ffff',
                    '--text-muted': '#888888',
                    '--primary': '#00ffff',
                    '--secondary': '#ff00ff',
                    '--accent': '#ffff00',
                    '--success': '#00ff00',
                    '--warning': '#ff8000',
                    '--error': '#ff0000',
                    '--border': '#00ffff',
                    '--border-light': '#ff00ff',
                    '--shadow': '0 4px 6px rgba(0, 255, 255, 0.3)',
                    '--shadow-lg': '0 10px 25px rgba(0, 255, 255, 0.4)',
                    '--status-online': '#00ff00',
                    '--status-offline': '#ff0000',
                    '--status-warning': '#ff8000',
                    '--status-budget': '#ffff00',
                    '--gradient-primary': 'linear-gradient(135deg, #00ffff 0%, #ff00ff 50%, #ffff00 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                    '--glow-primary': '0 0 30px rgba(0, 255, 255, 0.8)',
                    '--glow-secondary': '0 0 20px rgba(255, 0, 255, 0.6)'
                },
                animations: {
                    '--animation-primary': 'holographic-shimmer 2s infinite',
                    '--animation-secondary': 'holographic-rotate 8s infinite'
                }
            },
            quantum: {
                name: 'Quantum',
                description: 'Quantum computing inspired theme',
                colors: {
                    '--bg-primary': '#000011',
                    '--bg-secondary': '#001122',
                    '--bg-tertiary': '#002233',
                    '--bg-surface': '#003344',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#00ffff',
                    '--text-muted': '#0088ff',
                    '--primary': '#00ffff',
                    '--secondary': '#0088ff',
                    '--accent': '#ff0088',
                    '--success': '#00ff88',
                    '--warning': '#ff8800',
                    '--error': '#ff0088',
                    '--border': '#00ffff',
                    '--border-light': '#0088ff',
                    '--shadow': '0 4px 6px rgba(0, 255, 255, 0.2)',
                    '--shadow-lg': '0 10px 25px rgba(0, 255, 255, 0.3)',
                    '--status-online': '#00ff88',
                    '--status-offline': '#ff0088',
                    '--status-warning': '#ff8800',
                    '--status-budget': '#00ffff',
                    '--gradient-primary': 'linear-gradient(135deg, #00ffff 0%, #0088ff 50%, #ff0088 100%)',
                    '--gradient-secondary': 'linear-gradient(135deg, #002233 0%, #001122 100%)',
                    '--glow-primary': '0 0 25px rgba(0, 255, 255, 0.6)',
                    '--glow-secondary': '0 0 15px rgba(0, 136, 255, 0.4)'
                },
                animations: {
                    '--animation-primary': 'quantum-superposition 3s infinite',
                    '--animation-secondary': 'quantum-entanglement 5s infinite'
                }
            }
        };

        this.initializeTheme();
        this.setupAdvancedAnimations();
    }

    setupAdvancedAnimations() {
        // Add advanced CSS animations to the document
        const style = document.createElement('style');
        style.textContent = `
            @keyframes matrix-glow {
                0%, 100% { box-shadow: 0 0 20px rgba(0, 255, 0, 0.5); }
                50% { box-shadow: 0 0 30px rgba(0, 255, 0, 0.8); }
            }
            
            @keyframes matrix-pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.7; }
            }
            
            @keyframes enterprise-pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.02); }
            }
            
            @keyframes enterprise-fade {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.8; }
            }
            
            @keyframes blue-wave {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-2px); }
            }
            
            @keyframes blue-shimmer {
                0% { background-position: -200% center; }
                100% { background-position: 200% center; }
            }
            
            @keyframes purple-shimmer {
                0%, 100% { box-shadow: 0 0 20px rgba(156, 39, 176, 0.5); }
                50% { box-shadow: 0 0 30px rgba(156, 39, 176, 0.8); }
            }
            
            @keyframes purple-glow {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.6; }
            }
            
            @keyframes cyberpunk-pulse {
                0%, 100% { box-shadow: 0 0 20px rgba(233, 69, 96, 0.6); }
                50% { box-shadow: 0 0 30px rgba(233, 69, 96, 0.9); }
            }
            
            @keyframes cyberpunk-scan {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
            
            @keyframes neon-flicker {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.8; }
                75% { opacity: 0.9; }
            }
            
            @keyframes neon-pulse {
                0%, 100% { box-shadow: 0 0 25px rgba(255, 0, 255, 0.7); }
                50% { box-shadow: 0 0 35px rgba(255, 0, 255, 1); }
            }
            
            @keyframes holographic-shimmer {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            @keyframes holographic-rotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            @keyframes quantum-superposition {
                0%, 100% { opacity: 1; transform: scale(1); }
                50% { opacity: 0.7; transform: scale(1.05); }
            }
            
            @keyframes quantum-entanglement {
                0% { box-shadow: 0 0 25px rgba(0, 255, 255, 0.6); }
                50% { box-shadow: 0 0 35px rgba(0, 136, 255, 0.8); }
                100% { box-shadow: 0 0 25px rgba(255, 0, 136, 0.6); }
            }
        `;
        document.head.appendChild(style);
    }

    initializeTheme() {
        // Load saved theme from localStorage
        const savedTheme = localStorage.getItem('neural-ai-theme');
        if (savedTheme && this.themes[savedTheme]) {
            this.currentTheme = savedTheme;
        }

        this.applyTheme(this.currentTheme);
        this.setupEnhancedThemeSelector();
    }

    applyTheme(themeName) {
        const theme = this.themes[themeName];
        if (!theme) {
            console.error(`Theme ${themeName} not found`);
            return;
        }

        this.currentTheme = themeName;
        localStorage.setItem('neural-ai-theme', themeName);

        // Apply CSS variables
        const root = document.documentElement;
        
        // Apply colors
        Object.entries(theme.colors).forEach(([property, value]) => {
            root.style.setProperty(property, value);
        });

        // Apply animations
        if (theme.animations) {
            Object.entries(theme.animations).forEach(([property, value]) => {
                root.style.setProperty(property, value);
            });
        }

        // Update theme-specific elements
        this.updateThemeSpecificElements(themeName);

        // Trigger theme change event
        this.triggerThemeChangeEvent(themeName);

        console.log(`🎨 Theme changed to: ${theme.name}`);
    }

    updateThemeSpecificElements(themeName) {
        const theme = this.themes[themeName];

        // Update header background
        const header = document.querySelector('header');
        if (header) {
            header.style.background = theme.colors['--gradient-secondary'];
            header.style.borderBottom = themeName === 'matrix' ? '2px solid var(--primary)' : '1px solid var(--border)';
        }

        // Update sidebar
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.style.borderRight = themeName === 'matrix' ? '2px solid var(--primary)' : '1px solid var(--border)';
        }

        // Update cards with theme-specific effects
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            if (themeName === 'matrix' || themeName === 'cyberpunk' || themeName === 'neon') {
                card.style.boxShadow = theme.colors['--glow-secondary'];
                card.style.border = `1px solid ${theme.colors['--primary']}`;
            } else {
                card.style.boxShadow = theme.colors['--shadow'];
                card.style.border = `1px solid ${theme.colors['--border']}`;
            }
        });

        // Update buttons with theme-specific styling
        const buttons = document.querySelectorAll('.btn, .action-btn');
        buttons.forEach(button => {
            if (themeName === 'matrix' || themeName === 'cyberpunk' || themeName === 'neon') {
                button.style.boxShadow = theme.colors['--glow-secondary'];
            } else {
                button.style.boxShadow = theme.colors['--shadow'];
            }
        });

        // Update neural visualization if available
        if (window.neuralVisualization) {
            window.neuralVisualization.updateTheme(themeName);
        }

        // Apply theme-specific animations to status indicators
        const statusItems = document.querySelectorAll('.status-item');
        statusItems.forEach(item => {
            if (theme.animations && theme.animations['--animation-primary']) {
                item.style.animation = theme.animations['--animation-primary'];
            }
        });
    }

    setupEnhancedThemeSelector() {
        // Update the existing theme selector in the header
        const themeToggle = document.getElementById('theme-toggle');
        const themeOptions = document.getElementById('theme-options');
        
        if (themeToggle) {
            // Update the button text to show current theme
            const span = themeToggle.querySelector('span');
            if (span) {
                span.textContent = this.themes[this.currentTheme].name;
            }
        }

        // Update active theme option
        if (themeOptions) {
            document.querySelectorAll('.theme-option').forEach(option => {
                option.classList.remove('active');
            });
            const activeOption = document.querySelector(`[data-theme="${this.currentTheme}"]`);
            if (activeOption) {
                activeOption.classList.add('active');
            }
        }

        // Add event listeners
        this.setupThemeSelectorEvents();
    }

    setupThemeSelectorEvents() {
        const themeToggle = document.getElementById('theme-toggle');
        const themeOptions = document.getElementById('theme-options');

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                themeOptions.classList.toggle('show');
            });
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.theme-selector')) {
                themeOptions.classList.remove('show');
            }
        });

        // Theme option selection
        const themeOptionElements = document.querySelectorAll('.theme-option');
        themeOptionElements.forEach(option => {
            option.addEventListener('click', () => {
                const themeName = option.dataset.theme;
                this.switchTheme(themeName);
                themeOptions.classList.remove('show');
            });
        });
    }

    switchTheme(themeName) {
        if (!this.themes[themeName]) {
            console.error(`Theme ${themeName} not found`);
            return;
        }

        // Update active theme option
        document.querySelectorAll('.theme-option').forEach(option => {
            option.classList.remove('active');
        });
        document.querySelector(`[data-theme="${themeName}"]`)?.classList.add('active');

        // Update theme toggle button
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            const span = themeToggle.querySelector('span');
            if (span) {
                span.textContent = this.themes[themeName].name;
            }
        }

        // Apply the new theme
        this.applyTheme(themeName);

        // Add activity log entry
        if (window.neuralDashboard) {
            window.neuralDashboard.addActivity('Theme Changed', `Switched to ${this.themes[themeName].name} theme`);
        }
    }

    triggerThemeChangeEvent(themeName) {
        // Dispatch custom event for theme change
        const event = new CustomEvent('themeChanged', {
            detail: {
                theme: themeName,
                themeData: this.themes[themeName]
            }
        });
        document.dispatchEvent(event);
    }

    getCurrentTheme() {
        return {
            name: this.currentTheme,
            data: this.themes[this.currentTheme]
        };
    }

    getAvailableThemes() {
        return Object.keys(this.themes).map(key => ({
            key: key,
            name: this.themes[key].name,
            description: this.themes[key].description
        }));
    }

    // Enhanced theme-specific utilities
    getThemeColor(colorName) {
        const theme = this.themes[this.currentTheme];
        return theme.colors[`--${colorName}`] || theme.colors['--text-primary'];
    }

    addThemeEffect(element, effectType) {
        const theme = this.themes[this.currentTheme];
        
        switch (effectType) {
            case 'glow':
                element.style.boxShadow = theme.colors['--glow-primary'];
                break;
            case 'gradient':
                element.style.background = theme.colors['--gradient-primary'];
                break;
            case 'border':
                element.style.border = `2px solid ${theme.colors['--primary']}`;
                break;
            case 'pulse':
                if (theme.animations && theme.animations['--animation-primary']) {
                    element.style.animation = theme.animations['--animation-primary'];
                }
                break;
            case 'shimmer':
                if (theme.animations && theme.animations['--animation-secondary']) {
                    element.style.animation = theme.animations['--animation-secondary'];
                }
                break;
        }
    }

    removeThemeEffect(element) {
        element.style.boxShadow = '';
        element.style.background = '';
        element.style.border = '';
        element.style.animation = '';
    }

    // New method for dynamic theme effects
    addDynamicEffect(element, effectName) {
        const theme = this.themes[this.currentTheme];
        
        switch (effectName) {
            case 'holographic':
                element.style.background = `linear-gradient(45deg, ${theme.colors['--primary']}, ${theme.colors['--secondary']}, ${theme.colors['--accent']})`;
                element.style.backgroundSize = '200% 200%';
                element.style.animation = 'holographic-shimmer 3s ease-in-out infinite';
                break;
            case 'quantum':
                element.style.boxShadow = `0 0 20px ${theme.colors['--primary']}`;
                element.style.animation = 'quantum-superposition 2s ease-in-out infinite';
                break;
            case 'neon':
                element.style.textShadow = `0 0 10px ${theme.colors['--primary']}`;
                element.style.animation = 'neon-flicker 1s ease-in-out infinite';
                break;
        }
    }
}

// Initialize theme manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
}); 