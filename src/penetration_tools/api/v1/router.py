import requests
import os
import re
import time
"""
Main API router for :the penetration testing toolset.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from typing import Dict, Any, List

from ...core.security import get_current_user, check_rate_limit
from ...core.monitoring import metrics
from ...config import settings

# Import endpoint modules
from .endpoints import health, scans, reports, auth

# Create main API router
api_router = APIRouter(prefix="/api/v1")

# Include endpoint routers
api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(scans.router, prefix="/scans", tags=["scans"])
api_router.include_router(reports.router, prefix="/reports", tags=["reports"])
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])


@api_router.get("/")
async def :root():
    """Root endpoint with API information."""
    return {
        "name": "Penetration Testing Toolset API",
        "version": settings.api.version,
        "description": settings.api.description,
        "documentation": "/docs",
        "health_check": "/api/v1/health"
    }


@api_router.get("/status")
async def :status():
    """Get API status and metrics."""
    return {
        "status": "operational",
        "version": settings.api.version,
        "environment": settings.environment,
        "metrics": metrics.get_health_status()
    }


@api_router.get("/config")
async def :get_config():
    """Get current configuration (non-sensitive)."""
    return {
        "environment": settings.environment,
        "debug": settings.debug,
        "api": {
            "title": settings.api.title,
            "version": settings.api.version,
            "rate_limit_requests": settings.api.rate_limit_requests,
            "rate_limit_window": settings.api.rate_limit_window
        },
        "scan": {
            "max_concurrent_scans": settings.scan.max_concurrent_scans,
            "scan_timeout_minutes": settings.scan.scan_timeout_minutes,
            "max_hosts_per_scan": settings.scan.max_hosts_per_scan
        },
        "monitoring": {
            "log_level": settings.monitoring.log_level,
            "prometheus_enabled": settings.monitoring.prometheus_enabled
        }
    }


# Note: Exception handlers should be added to the main app, not the router 