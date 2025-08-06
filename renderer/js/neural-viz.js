// Neural Network Visualization for Electron.js Neural Network AI

class NeuralVisualization {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.isRunning = false;
        this.currentTheme = 'matrix';
        this.accuracy = 78.5;
        this.trainingStatus = 'TRAINING';
        
        this.initializeVisualization();
    }

    initializeVisualization() {
        this.canvas = document.getElementById('neural-canvas');
        if (!this.canvas) {
            console.error('Neural canvas not found');
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 400;
        this.canvas.height = 300;

        // Start animation
        this.startAnimation();
    }

    startAnimation() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.animate();
    }

    stopAnimation() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }

    animate() {
        if (!this.isRunning) return;

        this.drawNeuralNetwork();
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    drawNeuralNetwork() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Background based on theme
        const bgColor = this.getThemeColor('bg-primary');
        this.ctx.fillStyle = bgColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Matrix digital rain effect (only for matrix theme)
        if (this.currentTheme === 'matrix') {
            this.drawMatrixRain();
        }

        // Neural network layers
        const layers = 4;
        const nodesPerLayer = 8;
        
        for (let layer = 0; layer < layers; layer++) {
            const layerX = 50 + (layer * 80);
            for (let i = 0; i < nodesPerLayer; i++) {
                const y = 50 + (i * 25);
                
                // Pulse effect
                const pulse = Math.sin(Date.now() * 0.003 + layer + i) * 0.3 + 0.7;
                const nodeSize = 6 * pulse;
                
                // Node color based on theme
                const nodeColor = this.getNodeColor(layer);
                
                // Draw node
                this.ctx.beginPath();
                this.ctx.arc(layerX, y, nodeSize, 0, 2 * Math.PI);
                this.ctx.fillStyle = nodeColor;
                this.ctx.fill();
                this.ctx.strokeStyle = this.getThemeColor('text-primary');
                this.ctx.lineWidth = 1;
                this.ctx.stroke();
                
                // Node label
                this.ctx.fillStyle = this.getThemeColor('text-primary');
                this.ctx.font = '8px Courier';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(`N${layer}${i}`, layerX, y - 10);
            }
        }

        // Neural connections
        for (let layer = 0; layer < layers - 1; layer++) {
            for (let i = 0; i < nodesPerLayer; i++) {
                for (let j = 0; j < nodesPerLayer; j++) {
                    if (Math.random() < 0.4) {
                        const x1 = 50 + (layer * 80);
                        const y1 = 50 + (i * 25);
                        const x2 = 50 + ((layer + 1) * 80);
                        const y2 = 50 + (j * 25);
                        
                        const pulse = Math.sin(Date.now() * 0.002 + layer + i + j) * 0.5 + 0.5;
                        const connectionColor = this.getConnectionColor(pulse);
                        
                        this.ctx.beginPath();
                        this.ctx.moveTo(x1, y1);
                        this.ctx.lineTo(x2, y2);
                        this.ctx.strokeStyle = connectionColor;
                        this.ctx.lineWidth = 1;
                        this.ctx.stroke();
                    }
                }
            }
        }

        // Training progress bar
        const progressWidth = (this.accuracy / 100) * 300;
        this.ctx.fillStyle = this.getThemeColor('bg-tertiary');
        this.ctx.fillRect(50, 250, 300, 10);
        this.ctx.fillStyle = this.getThemeColor('success');
        this.ctx.fillRect(50, 250, progressWidth, 10);
        
        this.ctx.fillStyle = this.getThemeColor('text-primary');
        this.ctx.font = '10px Courier';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`TRAINING: ${this.accuracy.toFixed(1)}% COMPLETE`, 200, 270);
        
        // Training status
        this.ctx.fillStyle = this.getThemeColor('text-secondary');
        this.ctx.font = '8px Courier';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`STATUS: ${this.trainingStatus}`, 200, 285);
    }

    drawMatrixRain() {
        const time = Date.now() * 0.05;
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * this.canvas.width;
            const y = (time + i * 20) % this.canvas.height;
            const char = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'[Math.floor(Math.random() * 50)];
            
            this.ctx.fillStyle = this.getThemeColor('text-muted');
            this.ctx.font = '10px Courier';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(char, x, y);
        }
    }

    // Theme support methods
    getThemeColor(colorName) {
        const root = document.documentElement;
        const computedStyle = getComputedStyle(root);
        return computedStyle.getPropertyValue(`--${colorName}`).trim();
    }

    getNodeColor(layer) {
        const colors = [
            this.getThemeColor('primary'),
            this.getThemeColor('secondary'),
            this.getThemeColor('accent'),
            this.getThemeColor('success')
        ];
        return colors[layer % colors.length];
    }

    getConnectionColor(pulse) {
        const baseColor = this.getThemeColor('primary');
        if (this.currentTheme === 'matrix') {
            const intensity = Math.floor(255 * pulse);
            return `#00${intensity.toString(16).padStart(2, '0')}00`;
        } else {
            return baseColor;
        }
    }

    updateTheme(themeName) {
        this.currentTheme = themeName;
    }

    // Public methods for external control
    updateAccuracy(accuracy) {
        this.accuracy = accuracy;
    }

    setTrainingStatus(status) {
        this.trainingStatus = status;
    }
}

// Initialize neural visualization when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.neuralVisualization = new NeuralVisualization();
}); 