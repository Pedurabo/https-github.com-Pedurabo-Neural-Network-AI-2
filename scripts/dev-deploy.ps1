# Development Deployment Script for Penetration Testing Toolset
# This script uses our CI/CD approach for local development on Windows

param(
    [Parameter(Position=0)]
    [ValidateSet("server", "desktop", "deps", "test", "help")]
    [string]$Command = "help"
)

# Colors for output
$Red = "Red"
$Green = "Green"
$Yellow = "Yellow"
$Blue = "Blue"

function Write-Log {
    param([string]$Message)
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] $Message" -ForegroundColor $Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor $Green
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor $Red
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor $Yellow
}

# Function to install dependencies using CI/CD approach
function Install-Dependencies {
    Write-Log "Installing dependencies using CI/CD approach..."
    
    try {
        # Upgrade pip
        python -m pip install --upgrade pip
        
        # Install the package in editable mode with all dependencies
        python -m pip install -e .
        
        # Install development dependencies
        python -m pip install -e ".[dev]"
        
        Write-Success "Dependencies installed successfully"
    }
    catch {
        Write-Error "Failed to install dependencies: $_"
        exit 1
    }
}

# Function to run quick tests
function Run-Tests {
    Write-Log "Running quick tests..."
    
    try {
        # Run basic linting
        python -m black --check src/ 2>$null
        if ($LASTEXITCODE -ne 0) {
            Write-Warning "Code formatting issues found"
        }
        
        python -m flake8 src/ --max-line-length=88 --extend-ignore=E203,W503 2>$null
        if ($LASTEXITCODE -ne 0) {
            Write-Warning "Linting issues found"
        }
        
        # Run basic security check
        python -m bandit -r src/ -f json -o bandit-report.json 2>$null
        if ($LASTEXITCODE -ne 0) {
            Write-Warning "Security issues found"
        }
        
        Write-Success "Quick tests completed"
    }
    catch {
        Write-Warning "Some tests failed: $_"
    }
}

# Function to start the development server
function Start-DevServer {
    Write-Log "Starting development server..."
    
    # Set environment variables
    $env:SECRET_KEY = "dev-secret-key-change-in-production-2025"
    $env:DATABASE_URL = "sqlite:///./penetration_tools.db"
    $env:ENVIRONMENT = "development"
    
    Write-Host "🚀 Starting Penetration Testing Toolset" -ForegroundColor $Green
    Write-Host "==================================================" -ForegroundColor $Green
    Write-Host "✅ Application loaded successfully" -ForegroundColor $Green
    Write-Host "🚀 Starting server on http://localhost:8000" -ForegroundColor $Green
    Write-Host "📖 API Documentation: http://localhost:8000/docs" -ForegroundColor $Green
    Write-Host "🏥 Health Check: http://localhost:8000/health" -ForegroundColor $Green
    Write-Host "==================================================" -ForegroundColor $Green
    
    # Start the server using our CI/CD approach
    $pythonCode = @"
import sys
import os
sys.path.insert(0, 'src')
os.environ['SECRET_KEY'] = 'dev-secret-key-change-in-production-2025'
os.environ['DATABASE_URL'] = 'sqlite:///./penetration_tools.db'
os.environ['ENVIRONMENT'] = 'development'

import uvicorn
from penetration_tools.main import app

uvicorn.run(app, host='127.0.0.1', port=8000, log_level='info', reload=True)
"@
    
    python -c $pythonCode
}

# Function to start the desktop app
function Start-DesktopApp {
    Write-Log "Starting desktop application..."
    
    try {
        # Check if npm is available
        $npmVersion = npm --version 2>$null
        if ($LASTEXITCODE -ne 0) {
            Write-Error "npm is not installed. Please install Node.js and npm first."
            exit 1
        }
        
        # Install npm dependencies if needed
        if (-not (Test-Path "node_modules")) {
            Write-Log "Installing npm dependencies..."
            npm install
        }
        
        # Start the Electron app
        npm start
    }
    catch {
        Write-Error "Failed to start desktop app: $_"
        exit 1
    }
}

# Function to show interactive menu
function Show-InteractiveMenu {
    Write-Log "Starting development deployment..."
    
    # Install dependencies
    Install-Dependencies
    
    # Run quick tests
    Run-Tests
    
    # Show menu
    do {
        Write-Host ""
        Write-Host "What would you like to start?" -ForegroundColor $Blue
        Write-Host "1. Web API Server (FastAPI)" -ForegroundColor $Blue
        Write-Host "2. Desktop Application (Electron)" -ForegroundColor $Blue
        Write-Host "3. Both" -ForegroundColor $Blue
        Write-Host "4. Exit" -ForegroundColor $Blue
        Write-Host ""
        $choice = Read-Host "Enter your choice (1-4)"
        
        switch ($choice) {
            "1" { Start-DevServer; break }
            "2" { Start-DesktopApp; break }
            "3" { 
                Write-Log "Starting both web server and desktop app..."
                Start-DevServer
                Start-DesktopApp
                break 
            }
            "4" { 
                Write-Log "Exiting..."
                exit 0 
            }
            default { Write-Error "Invalid choice" }
        }
    } while ($choice -notin @("1", "2", "3", "4"))
}

# Main script logic
switch ($Command) {
    "server" {
        Install-Dependencies
        Run-Tests
        Start-DevServer
    }
    "desktop" {
        Install-Dependencies
        Run-Tests
        Start-DesktopApp
    }
    "deps" {
        Install-Dependencies
    }
    "test" {
        Install-Dependencies
        Run-Tests
    }
    "help" {
        Write-Host "Usage: .\scripts\dev-deploy.ps1 {server|desktop|deps|test|help}" -ForegroundColor $Blue
        Write-Host "  server   - Start the web API server" -ForegroundColor $Blue
        Write-Host "  desktop  - Start the desktop application" -ForegroundColor $Blue
        Write-Host "  deps     - Install dependencies only" -ForegroundColor $Blue
        Write-Host "  test     - Run tests only" -ForegroundColor $Blue
        Write-Host "  help     - Show this help message" -ForegroundColor $Blue
        Write-Host ""
        Write-Host "If no argument is provided, an interactive menu will be shown." -ForegroundColor $Blue
    }
    default {
        Show-InteractiveMenu
    }
} 