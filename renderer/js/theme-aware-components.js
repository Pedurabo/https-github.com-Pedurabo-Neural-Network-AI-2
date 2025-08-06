/**
 * Theme-Aware UI Components
 * Dynamic components that automatically adapt to theme changes
 */

class ThemeAwareComponents {
    constructor() {
        this.components = new Map();
        this.observers = new Map();
        this.initialize();
    }

    initialize() {
        // Listen for theme changes
        document.addEventListener('themeChanged', (event) => {
            this.updateAllComponents(event.detail.theme);
        });

        // Initialize theme integration
        if (window.themeIntegration) {
            this.themeIntegration = window.themeIntegration;
        } else {
            // Create a basic theme integration if not available
            this.themeIntegration = {
                getCurrentColors: () => ({
                    primary: '#00ff88',
                    secondary: '#00ccff',
                    background: '#1a1a1a',
                    surface: '#2a2a2a',
                    text: '#ffffff',
                    textSecondary: '#b0b0b0',
                    border: '#404040'
                }),
                getColor: (name) => this.themeIntegration.getCurrentColors()[name] || '#00ff88'
            };
        }

        console.log("🎨 Theme-Aware Components initialized");
    }

    // Create a theme-aware card component
    createCard(container, options = {}) {
        const cardId = `card-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const colors = this.themeIntegration.getCurrentColors();
        
        const card = document.createElement('div');
        card.id = cardId;
        card.className = 'theme-aware-card';
        card.style.cssText = `
            background-color: ${colors.surface};
            color: ${colors.text};
            border: 1px solid ${colors.border};
            border-radius: 8px;
            padding: 16px;
            margin: 8px 0;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            ${options.style || ''}
        `;

        if (options.title) {
            const title = document.createElement('h3');
            title.textContent = options.title;
            title.style.cssText = `
                margin: 0 0 12px 0;
                color: ${colors.text};
                font-size: 18px;
                font-weight: 600;
            `;
            card.appendChild(title);
        }

        if (options.content) {
            const content = document.createElement('div');
            content.innerHTML = options.content;
            content.style.cssText = `
                color: ${colors.textSecondary};
                line-height: 1.5;
            `;
            card.appendChild(content);
        }

        container.appendChild(card);
        
        // Store component for theme updates
        this.components.set(cardId, {
            type: 'card',
            element: card,
            options: options
        });

        return card;
    }

    // Create a theme-aware button component
    createButton(container, options = {}) {
        const buttonId = `button-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const colors = this.themeIntegration.getCurrentColors();
        
        const button = document.createElement('button');
        button.id = buttonId;
        button.className = 'theme-aware-button';
        button.textContent = options.text || 'Button';
        button.style.cssText = `
            background-color: ${colors.primary};
            color: ${colors.text};
            border: none;
            border-radius: 6px;
            padding: 8px 16px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.3s ease;
            ${options.style || ''}
        `;

        // Add hover effects
        button.addEventListener('mouseenter', () => {
            button.style.backgroundColor = this.adjustColor(colors.primary, -20);
            button.style.transform = 'translateY(-1px)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.backgroundColor = colors.primary;
            button.style.transform = 'translateY(0)';
        });

        if (options.onClick) {
            button.addEventListener('click', options.onClick);
        }

        container.appendChild(button);
        
        this.components.set(buttonId, {
            type: 'button',
            element: button,
            options: options
        });

        return button;
    }

    // Create a theme-aware progress indicator
    createProgressIndicator(container, options = {}) {
        const progressId = `progress-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const colors = this.themeIntegration.getCurrentColors();
        
        const progressContainer = document.createElement('div');
        progressContainer.id = progressId;
        progressContainer.className = 'theme-aware-progress';
        progressContainer.style.cssText = `
            width: 100%;
            margin: 8px 0;
        `;

        if (options.label) {
            const label = document.createElement('div');
            label.textContent = options.label;
            label.style.cssText = `
                font-size: 12px;
                color: ${colors.textSecondary};
                margin-bottom: 4px;
            `;
            progressContainer.appendChild(label);
        }

        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            width: 100%;
            height: 8px;
            background-color: ${colors.border};
            border-radius: 4px;
            overflow: hidden;
        `;

        const progressFill = document.createElement('div');
        progressFill.style.cssText = `
            height: 100%;
            background-color: ${colors.primary};
            width: ${Math.min(100, Math.max(0, options.value || 0))}%;
            transition: width 0.3s ease;
        `;

        progressBar.appendChild(progressFill);
        progressContainer.appendChild(progressBar);

        if (options.showPercentage) {
            const percentage = document.createElement('div');
            percentage.textContent = `${Math.round(options.value || 0)}%`;
            percentage.style.cssText = `
                font-size: 12px;
                color: ${colors.textSecondary};
                text-align: right;
                margin-top: 2px;
            `;
            progressContainer.appendChild(percentage);
        }

        container.appendChild(progressContainer);
        
        this.components.set(progressId, {
            type: 'progress',
            element: progressContainer,
            options: options,
            progressFill: progressFill
        });

        return progressContainer;
    }

    // Create a theme-aware status indicator
    createStatusIndicator(container, options = {}) {
        const statusId = `status-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const colors = this.themeIntegration.getCurrentColors();
        
        const statusContainer = document.createElement('div');
        statusContainer.id = statusId;
        statusContainer.className = 'theme-aware-status';
        statusContainer.style.cssText = `
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            border-radius: 6px;
            background-color: ${colors.surface};
            border: 1px solid ${colors.border};
        `;

        const indicator = document.createElement('div');
        indicator.style.cssText = `
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: ${this.getStatusColor(options.status, colors)};
            animation: pulse 2s infinite;
        `;

        const label = document.createElement('span');
        label.textContent = options.label || 'Status';
        label.style.cssText = `
            color: ${colors.text};
            font-size: 14px;
        `;

        statusContainer.appendChild(indicator);
        statusContainer.appendChild(label);

        // Add pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { opacity: 1; }
                50% { opacity: 0.5; }
                100% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);

        container.appendChild(statusContainer);
        
        this.components.set(statusId, {
            type: 'status',
            element: statusContainer,
            options: options,
            indicator: indicator
        });

        return statusContainer;
    }

    // Create a theme-aware data table
    createDataTable(container, options = {}) {
        const tableId = `table-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const colors = this.themeIntegration.getCurrentColors();
        
        const tableContainer = document.createElement('div');
        tableContainer.id = tableId;
        tableContainer.className = 'theme-aware-table';
        tableContainer.style.cssText = `
            background-color: ${colors.surface};
            border-radius: 8px;
            overflow: hidden;
            border: 1px solid ${colors.border};
        `;

        const table = document.createElement('table');
        table.style.cssText = `
            width: 100%;
            border-collapse: collapse;
        `;

        // Create header
        if (options.headers && options.headers.length > 0) {
            const thead = document.createElement('thead');
            const headerRow = document.createElement('tr');
            
            options.headers.forEach(header => {
                const th = document.createElement('th');
                th.textContent = header;
                th.style.cssText = `
                    padding: 12px;
                    text-align: left;
                    background-color: ${colors.background};
                    color: ${colors.text};
                    font-weight: 600;
                    border-bottom: 1px solid ${colors.border};
                `;
                headerRow.appendChild(th);
            });
            
            thead.appendChild(headerRow);
            table.appendChild(thead);
        }

        // Create body
        if (options.data && options.data.length > 0) {
            const tbody = document.createElement('tbody');
            
            options.data.forEach((row, index) => {
                const tr = document.createElement('tr');
                tr.style.cssText = `
                    background-color: ${index % 2 === 0 ? colors.surface : colors.background};
                    transition: background-color 0.3s ease;
                `;

                row.forEach(cell => {
                    const td = document.createElement('td');
                    td.textContent = cell;
                    td.style.cssText = `
                        padding: 12px;
                        color: ${colors.text};
                        border-bottom: 1px solid ${colors.border};
                    `;
                    tr.appendChild(td);
                });

                tbody.appendChild(tr);
            });
            
            table.appendChild(tbody);
        }

        tableContainer.appendChild(table);
        container.appendChild(tableContainer);
        
        this.components.set(tableId, {
            type: 'table',
            element: tableContainer,
            options: options
        });

        return tableContainer;
    }

    // Update all components when theme changes
    updateAllComponents(newTheme) {
        this.components.forEach((component, id) => {
            this.updateComponent(component, newTheme);
        });
    }

    // Update individual component
    updateComponent(component, theme) {
        const colors = this.themeIntegration.getCurrentColors();
        
        switch (component.type) {
            case 'card':
                component.element.style.backgroundColor = colors.surface;
                component.element.style.color = colors.text;
                component.element.style.borderColor = colors.border;
                break;
                
            case 'button':
                component.element.style.backgroundColor = colors.primary;
                component.element.style.color = colors.text;
                break;
                
            case 'progress':
                const progressBar = component.element.querySelector('div[style*="background-color"]');
                if (progressBar) {
                    progressBar.style.backgroundColor = colors.border;
                }
                if (component.progressFill) {
                    component.progressFill.style.backgroundColor = colors.primary;
                }
                break;
                
            case 'status':
                component.element.style.backgroundColor = colors.surface;
                component.element.style.borderColor = colors.border;
                if (component.indicator) {
                    component.indicator.style.backgroundColor = this.getStatusColor(component.options.status, colors);
                }
                break;
                
            case 'table':
                component.element.style.backgroundColor = colors.surface;
                component.element.style.borderColor = colors.border;
                break;
        }
    }

    // Helper methods
    getStatusColor(status, colors) {
        const statusColors = {
            success: colors.success || '#4CAF50',
            error: colors.error || '#ff4444',
            warning: colors.warning || '#FF9800',
            info: colors.info || '#2196F3'
        };
        return statusColors[status] || colors.primary;
    }

    adjustColor(color, amount) {
        // Simple color adjustment for hover effects
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * amount);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }

    // Remove component
    removeComponent(componentId) {
        const component = this.components.get(componentId);
        if (component && component.element.parentNode) {
            component.element.parentNode.removeChild(component.element);
            this.components.delete(componentId);
        }
    }

    // Get component by ID
    getComponent(componentId) {
        return this.components.get(componentId);
    }

    // Get all components
    getAllComponents() {
        return Array.from(this.components.values());
    }
}

// Create global instance
const themeAwareComponents = new ThemeAwareComponents();

// Make available globally
window.themeAwareComponents = themeAwareComponents;

console.log("🎨 Theme-Aware Components loaded"); 