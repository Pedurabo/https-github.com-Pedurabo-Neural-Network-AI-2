#!/bin/bash

# Penetration Testing Toolset - CI/CD Deployment Script
# This script orchestrates the deployment using our CI/CD pipeline

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" >&2
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Configuration
PROJECT_NAME="penetration-tools"
ENVIRONMENT=${1:-"development"}
DOCKER_IMAGE="penetration-tools:latest"
KUBERNETES_NAMESPACE="penetration-tools"

# Function to check prerequisites
check_prerequisites() {
    log "Checking prerequisites..."
    
    # Check if we're in a CI/CD environment
    if [ -n "$CI" ]; then
        log "Running in CI/CD environment"
        return 0
    fi
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        error "Docker is not installed"
        exit 1
    fi
    
    # Check kubectl
    if ! command -v kubectl &> /dev/null; then
        error "kubectl is not installed"
        exit 1
    fi
    
    # Check Python
    if ! command -v python3 &> /dev/null; then
        error "Python 3 is not installed"
        exit 1
    fi
    
    success "Prerequisites check passed"
}

# Function to install dependencies using CI/CD approach
install_dependencies() {
    log "Installing dependencies using CI/CD approach..."
    
    # Use pip to install from pyproject.toml
    python3 -m pip install --upgrade pip
    python3 -m pip install -e .
    
    # Install development dependencies if needed
    if [ "$ENVIRONMENT" = "development" ]; then
        python3 -m pip install -e ".[dev]"
    fi
    
    success "Dependencies installed successfully"
}

# Function to run tests
run_tests() {
    log "Running tests..."
    
    # Run linting
    log "Running code quality checks..."
    python3 -m black --check src/ || warning "Code formatting issues found"
    python3 -m flake8 src/ --max-line-length=88 --extend-ignore=E203,W503 || warning "Linting issues found"
    python3 -m mypy src/ --ignore-missing-imports || warning "Type checking issues found"
    
    # Run security checks
    log "Running security checks..."
    python3 -m bandit -r src/ -f json -o bandit-report.json || warning "Security issues found"
    python3 -m safety check --json --output safety-report.json || warning "Vulnerability issues found"
    
    # Run unit tests
    log "Running unit tests..."
    python3 -m pytest tests/ -v --cov=src/ --cov-report=xml --cov-report=html || error "Tests failed"
    
    success "Tests completed"
}

# Function to build Docker image
build_docker_image() {
    log "Building Docker image..."
    
    # Build the image
    docker build -t $DOCKER_IMAGE . || error "Docker build failed"
    
    success "Docker image built successfully"
}

# Function to deploy to Kubernetes
deploy_to_kubernetes() {
    log "Deploying to Kubernetes..."
    
    # Create namespace if it doesn't exist
    kubectl create namespace $KUBERNETES_NAMESPACE --dry-run=client -o yaml | kubectl apply -f -
    
    # Apply Kubernetes manifests
    kubectl apply -f k8s/production/ -n $KUBERNETES_NAMESPACE || error "Kubernetes deployment failed"
    
    # Wait for deployment to be ready
    kubectl wait --for=condition=available --timeout=300s deployment/penetration-tools -n $KUBERNETES_NAMESPACE || error "Deployment timeout"
    
    success "Kubernetes deployment completed"
}

# Function to deploy infrastructure (Terraform)
deploy_infrastructure() {
    log "Deploying infrastructure with Terraform..."
    
    cd infrastructure/terraform
    
    # Initialize Terraform
    terraform init || error "Terraform initialization failed"
    
    # Plan the deployment
    terraform plan -var="environment=$ENVIRONMENT" || error "Terraform plan failed"
    
    # Apply the deployment
    terraform apply -var="environment=$ENVIRONMENT" -auto-approve || error "Terraform apply failed"
    
    cd ../..
    
    success "Infrastructure deployment completed"
}

# Function to deploy monitoring stack
deploy_monitoring() {
    log "Deploying monitoring stack..."
    
    # Deploy Prometheus and Grafana
    kubectl apply -f k8s/monitoring/ -n $KUBERNETES_NAMESPACE || warning "Monitoring deployment failed"
    
    success "Monitoring stack deployed"
}

# Function to run health checks
run_health_checks() {
    log "Running health checks..."
    
    # Wait for service to be ready
    sleep 30
    
    # Check if the service is responding
    if kubectl get svc penetration-tools -n $KUBERNETES_NAMESPACE &> /dev/null; then
        SERVICE_IP=$(kubectl get svc penetration-tools -n $KUBERNETES_NAMESPACE -o jsonpath='{.status.loadBalancer.ingress[0].ip}')
        if [ -n "$SERVICE_IP" ]; then
            # Test health endpoint
            if curl -f http://$SERVICE_IP:8000/health &> /dev/null; then
                success "Health check passed"
            else
                error "Health check failed"
                return 1
            fi
        fi
    fi
    
    success "Health checks completed"
}

# Function to rollback deployment
rollback() {
    log "Rolling back deployment..."
    
    # Rollback Kubernetes deployment
    kubectl rollout undo deployment/penetration-tools -n $KUBERNETES_NAMESPACE || warning "Rollback failed"
    
    # Rollback infrastructure if needed
    if [ "$ENVIRONMENT" = "production" ]; then
        cd infrastructure/terraform
        terraform apply -var="environment=$ENVIRONMENT" -auto-approve || warning "Infrastructure rollback failed"
        cd ../..
    fi
    
    warning "Rollback completed"
}

# Function to cleanup
cleanup() {
    log "Cleaning up..."
    
    # Remove temporary files
    rm -f bandit-report.json safety-report.json
    
    # Clean Docker images if needed
    if [ "$ENVIRONMENT" = "development" ]; then
        docker image prune -f || warning "Docker cleanup failed"
    fi
    
    success "Cleanup completed"
}

# Main deployment function
main() {
    log "Starting CI/CD deployment for $PROJECT_NAME"
    log "Environment: $ENVIRONMENT"
    
    # Set up error handling
    trap 'error "Deployment failed. Rolling back..."; rollback; exit 1' ERR
    
    # Execute deployment steps
    check_prerequisites
    install_dependencies
    run_tests
    
    if [ "$ENVIRONMENT" != "development" ]; then
        build_docker_image
        deploy_infrastructure
        deploy_to_kubernetes
        deploy_monitoring
        run_health_checks
    fi
    
    cleanup
    
    success "Deployment completed successfully!"
    log "Application is now running in $ENVIRONMENT environment"
}

# Handle command line arguments
case "${1:-}" in
    "development"|"staging"|"production")
        ENVIRONMENT=$1
        main
        ;;
    "rollback")
        rollback
        ;;
    "cleanup")
        cleanup
        ;;
    "test")
        check_prerequisites
        install_dependencies
        run_tests
        ;;
    *)
        echo "Usage: $0 {development|staging|production|rollback|cleanup|test}"
        echo "  development  - Deploy to development environment"
        echo "  staging      - Deploy to staging environment"
        echo "  production   - Deploy to production environment"
        echo "  rollback     - Rollback the last deployment"
        echo "  cleanup      - Clean up temporary files"
        echo "  test         - Run tests only"
        exit 1
        ;;
esac 