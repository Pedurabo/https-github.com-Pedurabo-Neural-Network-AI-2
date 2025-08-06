#!/bin/bash

# Development Deployment Script for Penetration Testing Toolset
# This script uses our CI/CD approach for local development

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log() {
    echo -e "${BLUE}[$(date +'%H:%M:%S')]${NC} $1"
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" >&2
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Function to install dependencies using CI/CD approach
install_dependencies() {
    log "Installing dependencies using CI/CD approach..."
    
    # Upgrade pip
    python -m pip install --upgrade pip
    
    # Install the package in editable mode with all dependencies
    python -m pip install -e .
    
    # Install development dependencies
    python -m pip install -e ".[dev]"
    
    success "Dependencies installed successfully"
}

# Function to run quick tests
run_tests() {
    log "Running quick tests..."
    
    # Run basic linting
    python -m black --check src/ || warning "Code formatting issues found"
    python -m flake8 src/ --max-line-length=88 --extend-ignore=E203,W503 || warning "Linting issues found"
    
    # Run basic security check
    python -m bandit -r src/ -f json -o bandit-report.json || warning "Security issues found"
    
    success "Quick tests completed"
}

# Function to start the development server
start_dev_server() {
    log "Starting development server..."
    
    # Set environment variables
    export SECRET_KEY="dev-secret-key-change-in-production-2025"
    export DATABASE_URL="sqlite:///./penetration_tools.db"
    export ENVIRONMENT="development"
    
    # Start the server using our CI/CD approach
    python -c "
import sys
import os
sys.path.insert(0, 'src')
os.environ['SECRET_KEY'] = 'dev-secret-key-change-in-production-2025'
os.environ['DATABASE_URL'] = 'sqlite:///./penetration_tools.db'
os.environ['ENVIRONMENT'] = 'development'

import uvicorn
from penetration_tools.main import app

print('🚀 Starting Penetration Testing Toolset')
print('==================================================')
print('✅ Application loaded successfully')
print('🚀 Starting server on http://localhost:8000')
print('📖 API Documentation: http://localhost:8000/docs')
print('🏥 Health Check: http://localhost:8000/health')
print('==================================================')

uvicorn.run(app, host='127.0.0.1', port=8000, log_level='info', reload=True)
"
}

# Function to start the desktop app
start_desktop_app() {
    log "Starting desktop application..."
    
    # Check if npm is available
    if ! command -v npm &> /dev/null; then
        error "npm is not installed. Please install Node.js and npm first."
        exit 1
    fi
    
    # Install npm dependencies if needed
    if [ ! -d "node_modules" ]; then
        log "Installing npm dependencies..."
        npm install
    fi
    
    # Start the Electron app
    npm start
}

# Main function
main() {
    log "Starting development deployment..."
    
    # Install dependencies
    install_dependencies
    
    # Run quick tests
    run_tests
    
    # Ask user what to start
    echo ""
    echo "What would you like to start?"
    echo "1. Web API Server (FastAPI)"
    echo "2. Desktop Application (Electron)"
    echo "3. Both"
    echo "4. Exit"
    echo ""
    read -p "Enter your choice (1-4): " choice
    
    case $choice in
        1)
            start_dev_server
            ;;
        2)
            start_desktop_app
            ;;
        3)
            # Start both in background
            log "Starting both web server and desktop app..."
            start_dev_server &
            SERVER_PID=$!
            sleep 5
            start_desktop_app &
            DESKTOP_PID=$!
            
            # Wait for either to finish
            wait $SERVER_PID $DESKTOP_PID
            ;;
        4)
            log "Exiting..."
            exit 0
            ;;
        *)
            error "Invalid choice"
            exit 1
            ;;
    esac
}

# Handle command line arguments
case "${1:-}" in
    "server")
        install_dependencies
        run_tests
        start_dev_server
        ;;
    "desktop")
        install_dependencies
        run_tests
        start_desktop_app
        ;;
    "deps")
        install_dependencies
        ;;
    "test")
        install_dependencies
        run_tests
        ;;
    "help"|"-h"|"--help")
        echo "Usage: $0 {server|desktop|deps|test|help}"
        echo "  server   - Start the web API server"
        echo "  desktop  - Start the desktop application"
        echo "  deps     - Install dependencies only"
        echo "  test     - Run tests only"
        echo "  help     - Show this help message"
        echo ""
        echo "If no argument is provided, an interactive menu will be shown."
        ;;
    "")
        main
        ;;
    *)
        error "Unknown option: $1"
        echo "Use '$0 help' for usage information"
        exit 1
        ;;
esac 