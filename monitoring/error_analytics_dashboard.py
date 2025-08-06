#!/usr/bin/env python3
"""
Error Analytics Dashboard
Provides real-time analytics and visualization for error monitoring
"""

import sys
import re
"""
Error Analytics Dashboard
Visualize and analyze system errors for :better understanding and resolution
"""

import json
import time
import threading
from datetime import datetime, timedelta
from typing import Dict, List, Any, Optional
import logging
from collections import defaultdict, Counter
import os

# Optional imports with error handling
try:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    import seaborn as sns
    import numpy as np
    import pandas as pd
    from matplotlib.figure import Figure
    from matplotlib.backends.backend_agg import FigureCanvasAgg
    PLOTTING_AVAILABLE = True
except ImportError:
    PLOTTING_AVAILABLE = False
    print(f"Warning: Plotting libraries not available: {e}")

    try:
        from flask import Flask, render_template, jsonify, request
        from flask_socketio import SocketIO, emit
        FLASK_AVAILABLE = True
    except ImportError:
        FLASK_AVAILABLE = False

    logger = logging.getLogger(__name__)


    class ErrorAnalyticsDashboard:
        """Interactive error analytics dashboard"""

        def __init__(self, error_monitor=None):
            self.error_monitor = error_monitor
            self.analytics_data = {
                'error_trends': [],
                'error_distribution': {},
                'module_analysis': {},
                'severity_breakdown': {},
                'resolution_stats': {},
                'performance_metrics': []
            }

            self.update_interval = 30  # seconds
            self.is_running = False
            self.update_thread = None

            # Setup logging
            self.setup_logging()

            # Initialize web dashboard if Flask is available
            if FLASK_AVAILABLE:
                self.setup_web_dashboard()

            logger.info("Error Analytics Dashboard initialized")

        def setup_logging(self):
            """Setup dashboard logging"""
            if not os.path.exists('logs'):
                os.makedirs('logs')

            dashboard_logger = logging.getLogger('error_analytics')
            dashboard_logger.setLevel(logging.INFO)

            handler = logging.FileHandler('logs/error_analytics.log')
            handler.setFormatter(logging.Formatter(
                '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
            ))
            dashboard_logger.addHandler(handler)

        def setup_web_dashboard(self):
            """Setup Flask web dashboard"""
            try:
                self.app = Flask(__name__)
                self.app.config['SECRET_KEY'] = 'error_analytics_secret_key'
                self.socketio = SocketIO(self.app, cors_allowed_origins="*")

                @self.app.route('/')
                def dashboard():
                    return self.render_dashboard_html()

                @self.app.route('/api/analytics')
                def get_analytics():
                    return jsonify(self.get_analytics_data())

                @self.app.route('/api/errors')
                def get_errors():
                    page = request.args.get('page', 1, type=int)
                    per_page = request.args.get('per_page', 50, type=int)
                    return jsonify(self.get_paginated_errors(page, per_page))

                @self.app.route('/api/trends')
                def get_trends():
                    days = request.args.get('days', 7, type=int)
                    return jsonify(self.get_error_trends(days))

                @self.socketio.on('connect')
                def handle_connect():
                    emit('connected', {'status': 'connected'})

                @self.socketio.on('request_update')
                def handle_update_request():
                    emit('analytics_update', self.get_analytics_data())

                logger.info("Web dashboard setup completed")

            except Exception as e:
                logger.error(f"Error setting up web dashboard: {e}")

        def start_dashboard(self, port: int = 5000):
            """Start the analytics dashboard"""
            if not FLASK_AVAILABLE:
                logger.error("Flask not available, cannot start web dashboard")
                return False

            try:
                self.is_running = True

                # Start update thread
                self.update_thread = threading.Thread(
                    target=self._update_loop,
                    daemon=True
                )
                self.update_thread.start()

                # Start Flask app
                self.socketio.run(self.app, host='0.0.0.0', port=port, debug=False)

                return True
            except Exception as e:
                logger.error(f"Error starting dashboard: {e}")
                return False

        def stop_dashboard(self):
            """Stop the analytics dashboard"""
            self.is_running = False
            if self.update_thread:
                self.update_thread.join(timeout=5)
            logger.info("Dashboard stopped")

        def _update_loop(self):
            """Update loop for real-time analytics"""
            while self.is_running:
                try:
                    self.update_analytics()
                    time.sleep(self.update_interval)
                except Exception as e:
                    logger.error(f"Error in update loop: {e}")
                    time.sleep(self.update_interval)

        def update_analytics(self):
            """Update analytics data"""
            try:
                if self.error_monitor:
                    # Get error data from monitor
                    errors = list(self.error_monitor.errors)
                    system_health = self.error_monitor.system_health_history[-1] if self.error_monitor.system_health_history else None
                else:
                    # Load from files
                    errors = self.load_errors_from_files()
                    system_health = None

                    # Update analytics
                    self._update_error_trends(errors)
                    self._update_error_distribution(errors)
                    self._update_module_analysis(errors)
                    self._update_severity_breakdown(errors)
                    self._update_resolution_stats(errors)
                    self._update_performance_metrics(system_health)

                    # Emit update if web dashboard is running
                    if FLASK_AVAILABLE and hasattr(self, 'socketio'):
                        self.socketio.emit('analytics_update', self.get_analytics_data())

                    logger.info("Analytics updated")

            except Exception as e:
                logger.error(f"Error updating analytics: {e}")

        def load_errors_from_files(self) -> List[Dict]:
            """Load errors from log files"""
            errors = []

            try:
                # Load from error export files
                logs_dir = 'logs/errors'
                if os.path.exists(logs_dir):
                    for file in os.listdir(logs_dir):
                        if file.endswith('.json'):
                            file_path = os.path.join(logs_dir, file)
                            try:
                                with open(file_path, 'r') as f:
                                    file_errors = json.load(f)
                                    errors.extend(file_errors)
                            except Exception as e:
                                logger.error(f"Error loading {file_path}: {e}")

                # Load from alert files
                alert_files = ['logs/ai_ml_alerts.json', 'logs/operational_alerts.json']
                for alert_file in alert_files:
                    if os.path.exists(alert_file):
                        try:
                            with open(alert_file, 'r') as f:
                                alerts = json.load(f)
                                for alert in alerts:
                                    errors.append({
                                        'error_type': alert.get('type', 'ALERT'),
                                        'error_message': alert.get('message', ''),
                                        'timestamp': alert.get('timestamp', ''),
                                        'severity': alert.get('severity', 'MEDIUM')
                                    })
                        except Exception as e:
                            logger.error(f"Error loading {alert_file}: {e}")

            except Exception as e:
                logger.error(f"Error loading errors from files: {e}")

            return errors

        def _update_error_trends(self, errors: List[Dict]):
            """Update error trends over time"""
            try:
                # Group errors by hour
                hourly_errors = defaultdict(int)
                daily_errors = defaultdict(int)

                for error in errors:
                    try:
                        if isinstance(error.get('timestamp'), str):
                            dt = datetime.fromisoformat(error['timestamp'].replace('Z', '+00:00'))
                        else:
                            dt = error.get('timestamp', datetime.now())

                        hour_key = dt.strftime('%Y-%m-%d %H:00')
                        day_key = dt.strftime('%Y-%m-%d')

                        hourly_errors[hour_key] += 1
                        daily_errors[day_key] += 1

                    except Exception as e:
                        logger.error(f"Error parsing timestamp: {e}")

                self.analytics_data['error_trends'] = {
                    'hourly': dict(hourly_errors),
                    'daily': dict(daily_errors)
                }

            except Exception as e:
                logger.error(f"Error updating error trends: {e}")

        def _update_error_distribution(self, errors: List[Dict]):
            """Update error type distribution"""
            try:
                error_types = Counter()
                error_messages = Counter()

                for error in errors:
                    error_type = error.get('error_type', 'Unknown')
                    error_message = error.get('error_message', 'Unknown')

                    error_types[error_type] += 1
                    error_messages[error_message] += 1

                self.analytics_data['error_distribution'] = {
                    'types': dict(error_types.most_common(20)),
                    'messages': dict(error_messages.most_common(20))
                }

            except Exception as e:
                logger.error(f"Error updating error distribution: {e}")

        def _update_module_analysis(self, errors: List[Dict]):
            """Update module-level error analysis"""
            try:
                module_errors = defaultdict(lambda: {
                    'count': 0,
                    'types': Counter(),
                    'severity': Counter()
                })

                for error in errors:
                    module = error.get('module', 'unknown')
                    error_type = error.get('error_type', 'Unknown')
                    severity = error.get('severity', 'MEDIUM')

                    module_errors[module]['count'] += 1
                    module_errors[module]['types'][error_type] += 1
                    module_errors[module]['severity'][severity] += 1

                # Convert to regular dict
                self.analytics_data['module_analysis'] = {
                    module: {
                        'count': data['count'],
                        'types': dict(data['types'].most_common(5)),
                        'severity': dict(data['severity'])
                    }
                    for module, data in module_errors.items()
                }

            except Exception as e:
                logger.error(f"Error updating module analysis: {e}")

        def _update_severity_breakdown(self, errors: List[Dict]):
            """Update severity breakdown"""
            try:
                severity_counts = Counter()
                severity_by_type = defaultdict(lambda: Counter())

                for error in errors:
                    severity = error.get('severity', 'MEDIUM')
                    error_type = error.get('error_type', 'Unknown')

                    severity_counts[severity] += 1
                    severity_by_type[error_type][severity] += 1

                self.analytics_data['severity_breakdown'] = {
                    'overall': dict(severity_counts),
                    'by_type': {
                        error_type: dict(severity_counts)
                        for error_type, severity_counts in severity_by_type.items()
                    }
                }

            except Exception as e:
                logger.error(f"Error updating severity breakdown: {e}")

        def _update_resolution_stats(self, errors: List[Dict]):
            """Update resolution statistics"""
            try:
                resolved_count = sum(1 for error in errors if error.get('resolved', False))
                total_count = len(errors)

                resolution_time = []
                for error in errors:
                    if error.get('resolved') and error.get('resolution_time'):
                        try:
                            if isinstance(error['timestamp'], str):
                                error_time = datetime.fromisoformat(error['timestamp'].replace('Z', '+00:00'))
                            else:
                                error_time = error['timestamp']

                            if isinstance(error['resolution_time'], str):
                                resolve_time = datetime.fromisoformat(error['resolution_time'].replace('Z', '+00:00'))
                            else:
                                resolve_time = error['resolution_time']

                            resolution_time.append((resolve_time - error_time).total_seconds())
                        except Exception:
                            pass

                self.analytics_data['resolution_stats'] = {
                    'total_errors': total_count,
                    'resolved_errors': resolved_count,
                    'resolution_rate': (resolved_count / total_count * 100) if total_count > 0 else 0,
                    'avg_resolution_time': sum(resolution_time) / len(resolution_time) if resolution_time else 0,
                    'resolution_methods': Counter(
                        error.get('resolution_method', 'unknown')
                        for error in errors
                        if error.get('resolved')
                    )
                }

            except Exception as e:
                logger.error(f"Error updating resolution stats: {e}")

        def _update_performance_metrics(self, system_health):
            """Update performance metrics"""
            try:
                if system_health:
                    self.analytics_data['performance_metrics'].append({
                        'timestamp': system_health.timestamp.isoformat(),
                        'cpu_usage': system_health.cpu_usage,
                        'memory_usage': system_health.memory_usage,
                        'disk_usage': system_health.disk_usage,
                        'active_threads': system_health.active_threads,
                        'error_count': system_health.error_count
                    })

                    # Keep only last 1000 metrics
                    if len(self.analytics_data['performance_metrics']) > 1000:
                        self.analytics_data['performance_metrics'] = self.analytics_data['performance_metrics'][-1000:]

            except Exception as e:
                logger.error(f"Error updating performance metrics: {e}")

        def get_analytics_data(self) -> Dict[str, Any]:
            """Get current analytics data"""
            return self.analytics_data

        def get_paginated_errors(self, page: int = 1, per_page: int = 50) -> Dict[str, Any]:
            """Get paginated error data"""
            try:
                if self.error_monitor:
                    errors = list(self.error_monitor.errors)
                else:
                    errors = self.load_errors_from_files()

                start_idx = (page - 1) * per_page
                end_idx = start_idx + per_page

                return {
                    'errors': errors[start_idx:end_idx],
                    'total': len(errors),
                    'page': page,
                    'per_page': per_page,
                    'pages': (len(errors) + per_page - 1) // per_page
                }
            except Exception as e:
                logger.error(f"Error getting paginated errors: {e}")
                return {'errors': [], 'total': 0, 'page': 1, 'per_page': 50, 'pages': 0}

        def get_error_trends(self, days: int = 7) -> Dict[str, Any]:
            """Get error trends for specified number of days"""
            try:
                if self.error_monitor:
                    errors = list(self.error_monitor.errors)
                else:
                    errors = self.load_errors_from_files()

                # Filter errors by date
                cutoff_date = datetime.now() - timedelta(days=days)
                recent_errors = []

                for error in errors:
                    try:
                        if isinstance(error.get('timestamp'), str):
                            dt = datetime.fromisoformat(error['timestamp'].replace('Z', '+00:00'))
                        else:
                            dt = error.get('timestamp', datetime.now())

                        if dt >= cutoff_date:
                            recent_errors.append(error)
                    except Exception:
                        pass

                # Update trends for recent errors
                self._update_error_trends(recent_errors)

                return self.analytics_data['error_trends']

            except Exception as e:
                logger.error(f"Error getting error trends: {e}")
                return {'hourly': {}, 'daily': {}}

        def generate_visualizations(self) -> Dict[str, str]:
            """Generate error visualization charts"""
            if not PLOTTING_AVAILABLE:
                return {}

            try:
                charts = {}

                # Error trend chart
                charts['error_trend'] = self._create_error_trend_chart()

                # Error distribution chart
                charts['error_distribution'] = self._create_error_distribution_chart()

                # Module analysis chart
                charts['module_analysis'] = self._create_module_analysis_chart()

                # Severity breakdown chart
                charts['severity_breakdown'] = self._create_severity_chart()

                return charts

            except Exception as e:
                logger.error(f"Error generating visualizations: {e}")
                return {}

        def _create_error_trend_chart(self) -> str:
            """Create error trend visualization"""
            try:
                fig, ax = plt.subplots(figsize=(12, 6))

                trends = self.analytics_data.get('error_trends', {})
                daily_data = trends.get('daily', {})

                if daily_data:
                    dates = list(daily_data.keys())
                    counts = list(daily_data.values())

                    ax.plot(dates, counts, marker='o', linewidth=2, markersize=6)
                    ax.set_title('Error Trends Over Time', fontsize=14, fontweight='bold')
                    ax.set_xlabel('Date')
                    ax.set_ylabel('Error Count')
                    ax.tick_params(axis='x', rotation=45)
                    ax.grid(True, alpha=0.3)

                    # Save chart
                    chart_path = 'reports/error_trend_chart.png'
                    plt.tight_layout()
                    plt.savefig(chart_path, dpi=300, bbox_inches='tight')
                    plt.close()

                return chart_path

            except Exception as e:
                logger.error(f"Error creating trend chart: {e}")
                return ""

        def _create_error_distribution_chart(self) -> str:
            """Create error distribution visualization"""
            try:
                fig, ax = plt.subplots(figsize=(12, 8))

                distribution = self.analytics_data.get('error_distribution', {})
                error_types = distribution.get('types', {})

                if error_types:
                    types = list(error_types.keys())[:10]  # Top 10
                    counts = list(error_types.values())[:10]

                    bars = ax.bar(types, counts, color='skyblue', alpha=0.7)
                    ax.set_title('Error Type Distribution', fontsize=14, fontweight='bold')
                    ax.set_xlabel('Error Type')
                    ax.set_ylabel('Count')
                    ax.tick_params(axis='x', rotation=45)

                    # Add value labels on bars
                    for bar, count in zip(bars, counts):
                        ax.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 0.1,
                                str(count), ha='center', va='bottom')

                    # Save chart
                    chart_path = 'reports/error_distribution_chart.png'
                    plt.tight_layout()
                    plt.savefig(chart_path, dpi=300, bbox_inches='tight')
                    plt.close()

                return chart_path

            except Exception as e:
                logger.error(f"Error creating distribution chart: {e}")
                return ""

        def _create_module_analysis_chart(self) -> str:
            """Create module analysis visualization"""
            try:
                fig, ax = plt.subplots(figsize=(12, 8))

                module_analysis = self.analytics_data.get('module_analysis', {})

                if module_analysis:
                    modules = list(module_analysis.keys())
                    counts = [data['count'] for data in module_analysis.values()]

                    # Sort by count
                    sorted_data = sorted(zip(modules, counts), key=lambda x: x[1], reverse=True)
                    modules, counts = zip(*sorted_data[:15])  # Top 15

                    bars = ax.bar(modules, counts, color='lightcoral', alpha=0.7)
                    ax.set_title('Errors by Module', fontsize=14, fontweight='bold')
                    ax.set_xlabel('Module')
                    ax.set_ylabel('Error Count')
                    ax.tick_params(axis='x', rotation=45)

                    # Save chart
                    chart_path = 'reports/module_analysis_chart.png'
                    plt.tight_layout()
                    plt.savefig(chart_path, dpi=300, bbox_inches='tight')
                    plt.close()

                return chart_path

            except Exception as e:
                logger.error(f"Error creating module analysis chart: {e}")
                return ""

        def _create_severity_chart(self) -> str:
            """Create severity breakdown visualization"""
            try:
                fig, ax = plt.subplots(figsize=(10, 8))

                severity_breakdown = self.analytics_data.get('severity_breakdown', {})
                overall_severity = severity_breakdown.get('overall', {})

                if overall_severity:
                    severities = list(overall_severity.keys())
                    counts = list(overall_severity.values())

                    colors = ['red', 'orange', 'yellow', 'green']
                    wedges, texts, autotexts = ax.pie(counts, labels=severities, autopct='%1.1f%%',
                                                       colors=colors[:len(severities)], startangle=90)
                    ax.set_title('Error Severity Breakdown', fontsize=14, fontweight='bold')

                    # Save chart
                    chart_path = 'reports/severity_breakdown_chart.png'
                    plt.tight_layout()
                    plt.savefig(chart_path, dpi=300, bbox_inches='tight')
                    plt.close()

                return chart_path

            except Exception as e:
                logger.error(f"Error creating severity chart: {e}")
                return ""

        def render_dashboard_html(self) -> str:
            """Render the dashboard HTML"""
            html_template = """
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Error Analytics Dashboard</title>
<script src="https://cdn.socket.io/4.0.1/socket.io.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<style>
body {
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
margin: 0;
padding: 20px;
background-color: #f5f5f5;
}
.container {
max-width: 1400px;
margin: 0 auto;
}
.header {
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
color: white;
padding: 20px;
border-radius: 10px;
margin-bottom: 20px;
text-align: center;
}
.stats-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 20px;
margin-bottom: 30px;
}
.stat-card {
background: white;
padding: 20px;
border-radius: 10px;
box-shadow: 0 2px 10px rgba(0,0,0,0.1);
text-align: center;
}
.stat-number {
font-size: 2.5em;
font-weight: bold;
color: #667eea;
}
.stat-label {
color: #666;
margin-top: 5px;
}
.chart-container {
background: white;
padding: 20px;
border-radius: 10px;
box-shadow: 0 2px 10px rgba(0,0,0,0.1);
margin-bottom: 20px;
}
.chart-title {
font-size: 1.2em;
font-weight: bold;
margin-bottom: 15px;
color: #333;
}
.error-list {
background: white;
padding: 20px;
border-radius: 10px;
box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.error-item {
padding: 10px;
border-bottom: 1px solid #eee;
display: flex;
justify-content: space-between;
align-items: center;
}
.error-type {
font-weight: bold;
color: #e74c3c;
}
.error-message {
color: #666;
flex: 1;
margin: 0 15px;
}
.error-time {
color: #999;
font-size: 0.9em;
}
.severity-high { color: #e74c3c; }
.severity-medium { color: #f39c12; }
.severity-low { color: #27ae60; }
.refresh-btn {
background: #667eea;
color: white;
border: none;
padding: 10px 20px;
border-radius: 5px;
cursor: pointer;
margin-bottom: 20px;
}
.refresh-btn:hover {
background: #5a6fd8;
}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>Error Analytics Dashboard</h1>
<p>Real-time monitoring and analysis of system errors</p>
</div>

<button class="refresh-btn" onclick="refreshData()">Refresh Data</button>

<div class="stats-grid">
<div class="stat-card">
<div class="stat-number" id="total-errors">-</div>
<div class="stat-label">Total Errors</div>
</div>
<div class="stat-card">
<div class="stat-number" id="resolved-errors">-</div>
<div class="stat-label">Resolved Errors</div>
</div>
<div class="stat-card">
<div class="stat-number" id="resolution-rate">-</div>
<div class="stat-label">Resolution Rate (%)</div>
</div>
<div class="stat-card">
<div class="stat-number" id="active-errors">-</div>
<div class="stat-label">Active Errors</div>
</div>
</div>

<div class="chart-container">
<div class="chart-title">Error Trends</div>
<canvas id="trendChart" width="400" height="200"></canvas>
</div>

<div class="chart-container">
<div class="chart-title">Error Distribution</div>
<canvas id="distributionChart" width="400" height="200"></canvas>
</div>

<div class="error-list">
<div class="chart-title">Recent Errors</div>
<div id="error-list"></div>
</div>
</div>

<script>
let socket = io();
let trendChart, distributionChart;

socket.on('connect', function() {
console.log('Connected to dashboard');
refreshData();
});

socket.on('analytics_update', function(data) {
updateDashboard(data);
});

function refreshData() {
fetch('/api/analytics')
.then(response => response.json())
.then(data => updateDashboard(data));
}

function updateDashboard(data) {
// Update stats
const resolutionStats = data.resolution_stats || {};
document.getElementById('total-errors').textContent = resolutionStats.total_errors || 0;
document.getElementById('resolved-errors').textContent = resolutionStats.resolved_errors || 0;
document.getElementById('resolution-rate').textContent =
(resolutionStats.resolution_rate || 0).toFixed(1);
document.getElementById('active-errors').textContent =
(resolutionStats.total_errors || 0) - (resolutionStats.resolved_errors || 0);

// Update charts
updateTrendChart(data.error_trends);
updateDistributionChart(data.error_distribution);

// Update error list
updateErrorList();
}

function updateTrendChart(trends) {
const ctx = document.getElementById('trendChart').getContext('2d');

if (trendChart) {
trendChart.destroy();
}

const dailyData = trends?.daily || {};
const labels = Object.keys(dailyData);
const data = Object.values(dailyData);

trendChart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Errors per Day',
data: data,
borderColor: '#667eea',
backgroundColor: 'rgba(102, 126, 234, 0.1)',
tension: 0.1
}]
},
options: {
responsive: true,
scales: {
y: {
beginAtZero: true
}
}
}
});
}

function updateDistributionChart(distribution) {
const ctx = document.getElementById('distributionChart').getContext('2d');

if (distributionChart) {
distributionChart.destroy();
}

const errorTypes = distribution?.types || {};
const labels = Object.keys(errorTypes);
const data = Object.values(errorTypes);

distributionChart = new Chart(ctx, {
type: 'bar',
data: {
labels: labels,
datasets: [{
label: 'Error Count',
data: data,
backgroundColor: 'rgba(102, 126, 234, 0.7)'
}]
},
options: {
responsive: true,
scales: {
y: {
beginAtZero: true
}
}
}
});
}

function updateErrorList() {
fetch('/api/errors?page=1&per_page=20')
.then(response => response.json())
.then(data => {
const errorList = document.getElementById('error-list');
errorList.innerHTML = '';

data.errors.forEach(error => {
const errorItem = document.createElement('div');
errorItem.className = 'error-item';

const severity = error.severity || 'MEDIUM';
const severityClass = `severity-${severity.toLowerCase()}`;

errorItem.innerHTML = `
<span class="error-type ${severityClass}">${error.error_type || 'Unknown'}</span>
<span class="error-message">${error.error_message || 'No message'}</span>
<span class="error-time">${error.timestamp || 'Unknown time'}</span>
`;

errorList.appendChild(errorItem);
});
});
}

// Auto-refresh every 30 seconds
setInterval(refreshData, 30000);
</script>
</body>
</html>
"""

            return html_template

        def generate_analytics_report(self) -> str:
            """Generate comprehensive analytics report"""
            try:
                report = {
                    'timestamp': datetime.now().isoformat(),
                    'summary': self.get_analytics_data(),
                    'recommendations': self._generate_recommendations(),
                    'charts': self.generate_visualizations()
                }

                # Save report
                report_file = f"reports/analytics_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
                with open(report_file, 'w') as f:
                    json.dump(report, f, indent=2, default=str)

                logger.info(f"Analytics report generated: {report_file}")
                return report_file

            except Exception as e:
                logger.error(f"Error generating analytics report: {e}")
                return ""

        def _generate_recommendations(self) -> List[str]:
            """Generate recommendations based on error analysis"""
            recommendations = []

            try:
                analytics = self.get_analytics_data()

                # Check error volume
                total_errors = analytics.get('resolution_stats', {}).get('total_errors', 0)
                if total_errors > 1000:
                    recommendations.append("High error volume detected. Consider implementing automated error resolution.")

                # Check resolution rate
                resolution_rate = analytics.get('resolution_stats', {}).get('resolution_rate', 0)
                if resolution_rate < 50:
                    recommendations.append("Low resolution rate. Review error handling procedures.")

                # Check for common error patterns
                error_distribution = analytics.get('error_distribution', {})
                common_errors = error_distribution.get('types', {})

                if 'ImportError' in common_errors:
                    recommendations.append("Frequent import errors. Review dependency management.")

                if 'AttributeError' in common_errors:
                    recommendations.append("Frequent attribute errors. Review object initialization.")

                if 'MemoryError' in common_errors:
                    recommendations.append("Memory errors detected. Optimize memory usage.")

                # Check module analysis
                module_analysis = analytics.get('module_analysis', {})
                high_error_modules = [
                    module for module, data in module_analysis.items()
                    if data.get('count', 0) > 100
                ]

                if high_error_modules:
                    recommendations.append(f"High error modules detected: {', '.join(high_error_modules)}. Review these modules.")

            except Exception as e:
                logger.error(f"Error generating recommendations: {e}")

            return recommendations


    # Global dashboard instance
    analytics_dashboard = ErrorAnalyticsDashboard()


    def setup_global_analytics_dashboard(error_monitor=None):
        """Setup global analytics dashboard"""
        global analytics_dashboard
        analytics_dashboard = ErrorAnalyticsDashboard(error_monitor)
        return analytics_dashboard


    if __name__ == "__main__":
        # Test the analytics dashboard
        dashboard = setup_global_analytics_dashboard()

        # Start the dashboard
        print("Starting Error Analytics Dashboard...")
        print("Access the dashboard at: http://localhost:5000")

        try:
            dashboard.start_dashboard(port=5000)
        except KeyboardInterrupt:
            print("\nStopping dashboard...")
            dashboard.stop_dashboard()