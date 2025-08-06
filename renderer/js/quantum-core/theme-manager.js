/**
 * Theme Manager for Quantum Processing Interface
 * Handles theme switching, persistence, and theme selector modal
 */

class ThemeManager {
    constructor() {
        this.currentTheme = 'dark';
        this.themes = {
            dark: {
                name: 'Dark Theme',
                description: 'Professional dark theme for quantum computing',
                preview: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                accent: '#e94560'
            },
            light: {
                name: 'Light Theme',
                description: 'Clean light theme for daytime use',
                preview: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #e2e8f0 100%)',
                accent: '#3b82f6'
            },
            cyberpunk: {
                name: 'Cyberpunk Theme',
                description: 'Futuristic neon cyberpunk aesthetic',
                preview: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a1a 100%)',
                accent: '#00ff88'
            },
            quantum: {
                name: 'Quantum Theme',
                description: 'Quantum-inspired blue and purple theme',
                preview: 'linear-gradient(135deg, #0f1419 0%, #1a2332 50%, #334155 100%)',
                accent: '#6366f1'
            },
            matrix: {
                name: 'Matrix Theme',
                description: 'Classic green matrix digital rain theme',
                preview: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a1a 100%)',
                accent: '#00ff00'
            },
            sunset: {
                name: 'Sunset Theme',
                description: 'Warm orange and purple sunset colors',
                preview: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 50%, #4a2c5a 100%)',
                accent: '#ff6b35'
            }
        };
        
        this.init();
    }

    init() {
        this.loadSavedTheme();
        this.createThemeSelector();
        this.bindEvents();
        this.applyTheme(this.currentTheme);
        console.log('🎨 Theme Manager initialized');
    }

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('quantum-theme');
        if (savedTheme && this.themes[savedTheme]) {
            this.currentTheme = savedTheme;
        }
    }

    saveTheme(themeName) {
        localStorage.setItem('quantum-theme', themeName);
    }

    createThemeSelector() {
        const themeSelector = document.createElement('div');
        themeSelector.className = 'theme-selector';
        themeSelector.id = 'theme-selector';
        
        themeSelector.innerHTML = `
            <div class="theme-selector-header">
                <h3>🎨 Choose Your Theme</h3>
                <button class="theme-close-btn" onclick="window.themeManager.closeThemeSelector()">×</button>
            </div>
            <div class="theme-grid">
                ${Object.entries(this.themes).map(([key, theme]) => `
                    <div class="theme-option ${key === this.currentTheme ? 'active' : ''}" 
                         data-theme="${key}" 
                         onclick="window.themeManager.selectTheme('${key}')">
                        <div class="theme-preview" style="background: ${theme.preview}">
                            <div class="theme-preview-accent" style="background: ${theme.accent}"></div>
                        </div>
                        <div class="theme-info">
                            <h4>${theme.name}</h4>
                            <p>${theme.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        document.body.appendChild(themeSelector);
    }

    bindEvents() {
        // Theme toggle button
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleThemeSelector();
            });
        }

        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                this.toggleThemeSelector();
            }
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            const themeSelector = document.getElementById('theme-selector');
            if (themeSelector && e.target === themeSelector) {
                this.closeThemeSelector();
            }
        });
    }

    toggleThemeSelector() {
        const themeSelector = document.getElementById('theme-selector');
        if (themeSelector) {
            if (themeSelector.style.display === 'block') {
                this.closeThemeSelector();
            } else {
                this.openThemeSelector();
            }
        }
    }

    openThemeSelector() {
        const themeSelector = document.getElementById('theme-selector');
        if (themeSelector) {
            themeSelector.style.display = 'block';
            // Update active theme indicator
            document.querySelectorAll('.theme-option').forEach(option => {
                option.classList.remove('active');
            });
            const activeOption = themeSelector.querySelector(`[data-theme="${this.currentTheme}"]`);
            if (activeOption) {
                activeOption.classList.add('active');
            }
        }
    }

    closeThemeSelector() {
        const themeSelector = document.getElementById('theme-selector');
        if (themeSelector) {
            themeSelector.style.display = 'none';
        }
    }

    selectTheme(themeName) {
        if (this.themes[themeName]) {
            this.currentTheme = themeName;
            this.applyTheme(themeName);
            this.saveTheme(themeName);
            this.closeThemeSelector();
            
            // Update active indicator
            document.querySelectorAll('.theme-option').forEach(option => {
                option.classList.remove('active');
            });
            const activeOption = document.querySelector(`[data-theme="${themeName}"]`);
            if (activeOption) {
                activeOption.classList.add('active');
            }
            
            console.log(`🎨 Theme switched to: ${themeName}`);
        }
    }

    applyTheme(themeName) {
        const root = document.documentElement;
        
        // Remove all existing theme classes
        root.classList.remove('theme-light', 'theme-cyberpunk', 'theme-quantum', 'theme-matrix', 'theme-sunset');
        
        // Add new theme class if not dark (dark is default)
        if (themeName !== 'dark') {
            root.classList.add(`theme-${themeName}`);
        }
        
        // Update theme toggle button icon based on theme
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            const themeIcons = {
                dark: '🌙',
                light: '☀️',
                cyberpunk: '🤖',
                quantum: '⚛️',
                matrix: '💚',
                sunset: '🌅'
            };
            themeToggle.textContent = themeIcons[themeName] || '🎨';
        }
    }

    getCurrentTheme() {
        return this.currentTheme;
    }

    getThemeInfo(themeName) {
        return this.themes[themeName] || null;
    }
}

// Initialize theme manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeManager;
} 