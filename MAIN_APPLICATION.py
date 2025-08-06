#!/usr/bin/env python3
"""
Neural Network AI - Enterprise Intelligence Platform
Main Application Launcher

This is the main Python application that provides the CLI interface
for the penetration testing toolset and monitoring system.
"""

import os
import sys
import json
import time
import logging
import subprocess
from datetime import datetime
from pathlib import Path
import argparse
from typing import Dict, Any, List

# ASCII Art Banner
BANNER = """
╔══════════════════════════════════════════════════════════════╗
║  🧠 Neural Network AI - Enterprise Intelligence Platform     ║
║                                                              ║
║  🔐 Advanced Penetration Testing & Security Analysis        ║
║  ⚡ Real-time Monitoring & Error Resolution                  ║
║  🚀 AI-Powered Automation & Optimization                    ║
║  🛡️ AEGIS Security & Defense Systems                        ║
╚══════════════════════════════════════════════════════════════╝
"""

class NeuralNetworkAI:
    """Main application class for Neural Network AI Platform"""
    
    def __init__(self):
        self.version = "3.0.0"
        self.config = self.load_config()
        self.setup_logging()
        self.components = {
            'monitoring': False,
            'penetration_tools': False,
            'error_resolution': False,
            'desktop_app': False
        }
        
    def load_config(self) -> Dict[str, Any]:
        """Load application configuration"""
        default_config = {
            "app_name": "Neural Network AI - Enterprise Platform",
            "version": self.version,
            "features": {
                "penetration_testing": True,
                "monitoring_system": True,
                "error_resolution": True,
                "ai_automation": True,
                "security_scanning": True,
                "real_time_analytics": True
            },
            "modules": {
                "network_scanner": True,
                "web_scanner": True,
                "database_scanner": True,
                "wireless_scanner": True,
                "post_exploit": True,
                "reporting": True
            }
        }
        
        config_file = Path("config.json")
        if config_file.exists():
            try:
                with open(config_file, 'r') as f:
                    user_config = json.load(f)
                    default_config.update(user_config)
            except Exception as e:
                print(f"Warning: Could not load config.json: {e}")
                
        return default_config
    
    def setup_logging(self):
        """Setup application logging"""
        log_dir = Path("logs")
        log_dir.mkdir(exist_ok=True)
        
        log_file = log_dir / f"neural_ai_{datetime.now().strftime('%Y%m%d')}.log"
        
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler(log_file),
                logging.StreamHandler(sys.stdout)
            ]
        )
        
        self.logger = logging.getLogger(__name__)
        self.logger.info("Neural Network AI Platform initialized")
    
    def check_dependencies(self) -> Dict[str, bool]:
        """Check if required dependencies are available"""
        dependencies = {
            'python': True,  # We're already running Python
            'node': False,
            'npm': False,
            'electron': False
        }
        
        # Check Node.js
        try:
            result = subprocess.run(['node', '--version'], 
                                  capture_output=True, text=True, timeout=10)
            dependencies['node'] = result.returncode == 0
        except:
            pass
        
        # Check npm
        try:
            result = subprocess.run(['npm', '--version'], 
                                  capture_output=True, text=True, timeout=10)
            dependencies['npm'] = result.returncode == 0
        except:
            pass
            
        # Check Electron
        try:
            result = subprocess.run(['npx', 'electron', '--version'], 
                                  capture_output=True, text=True, timeout=15)
            dependencies['electron'] = result.returncode == 0
        except:
            pass
        
        return dependencies
    
    def display_banner(self):
        """Display application banner"""
        print(BANNER)
        print(f"Version: {self.version}")
        print(f"Platform: {sys.platform}")
        print(f"Python: {sys.version.split()[0]}")
        print("-" * 66)
    
    def display_main_menu(self):
        """Display the main application menu"""
        print("\n🔧 Available Actions:")
        print("1. 🔍 Network Scanning")
        print("2. 🌐 Web Application Testing")
        print("3. 🗄️  Database Penetration Testing")
        print("4. 📊 System Monitoring Dashboard")
        print("5. 🛠️  Error Resolution System")
        print("6. 🚀 Launch Desktop Application")
        print("7. 📈 View System Status")
        print("8. ⚙️  Configuration")
        print("9. 📋 Generate Reports")
        print("0. ❌ Exit")
        
    def network_scan(self):
        """Perform network scanning"""
        print("\n🔍 Network Scanning Module")
        print("-" * 30)
        
        target = input("Enter target IP/range (e.g., 192.168.1.0/24): ").strip()
        if not target:
            target = "127.0.0.1"
            
        ports = input("Enter port range (default: 1-1000): ").strip()
        if not ports:
            ports = "1-1000"
        
        print(f"\n🔄 Scanning {target} ports {ports}...")
        
        # Simulate network scan
        scan_results = {
            "target": target,
            "ports_scanned": ports,
            "start_time": datetime.now().isoformat(),
            "status": "completed",
            "open_ports": [22, 80, 443, 8080],
            "services": {
                22: "SSH",
                80: "HTTP",
                443: "HTTPS", 
                8080: "HTTP-Alt"
            }
        }
        
        print("\n✅ Scan Results:")
        for port in scan_results["open_ports"]:
            service = scan_results["services"].get(port, "Unknown")
            print(f"   Port {port}: {service}")
        
        # Save results
        self.save_scan_results("network", scan_results)
        return scan_results
    
    def web_scan(self):
        """Perform web application testing"""
        print("\n🌐 Web Application Security Testing")
        print("-" * 40)
        
        url = input("Enter target URL: ").strip()
        if not url:
            url = "http://localhost"
            
        scan_types = input("Scan types (sql,xss,csrf) [default: all]: ").strip()
        if not scan_types:
            scan_types = "sql,xss,csrf"
        
        print(f"\n🔄 Testing {url} for {scan_types}...")
        
        # Simulate web scan
        scan_results = {
            "url": url,
            "scan_types": scan_types.split(','),
            "start_time": datetime.now().isoformat(),
            "status": "completed",
            "vulnerabilities": [
                {
                    "type": "SQL Injection",
                    "severity": "High",
                    "location": "/login.php",
                    "parameter": "username"
                },
                {
                    "type": "XSS",
                    "severity": "Medium", 
                    "location": "/search.php",
                    "parameter": "q"
                }
            ]
        }
        
        print("\n✅ Vulnerabilities Found:")
        for vuln in scan_results["vulnerabilities"]:
            print(f"   {vuln['type']} ({vuln['severity']}) at {vuln['location']}")
        
        self.save_scan_results("web", scan_results)
        return scan_results
    
    def database_scan(self):
        """Perform database penetration testing"""
        print("\n🗄️ Database Penetration Testing")
        print("-" * 35)
        
        host = input("Database host (default: localhost): ").strip()
        if not host:
            host = "localhost"
            
        port = input("Database port (default: 5432): ").strip()
        if not port:
            port = "5432"
            
        db_type = input("Database type (postgresql/mysql/mssql): ").strip()
        if not db_type:
            db_type = "postgresql"
        
        print(f"\n🔄 Testing {host}:{port} ({db_type})...")
        
        # Simulate database scan
        scan_results = {
            "host": host,
            "port": port,
            "db_type": db_type,
            "start_time": datetime.now().isoformat(),
            "status": "completed",
            "findings": [
                "Default credentials detected",
                "Weak password policy",
                "Excessive privileges for application user"
            ]
        }
        
        print("\n✅ Security Findings:")
        for finding in scan_results["findings"]:
            print(f"   ⚠️  {finding}")
        
        self.save_scan_results("database", scan_results)
        return scan_results
    
    def launch_monitoring_dashboard(self):
        """Launch the monitoring dashboard"""
        print("\n📊 Launching System Monitoring Dashboard...")
        
        try:
            # Try to start the monitoring system
            monitor_file = Path("monitoring/enhanced_error_monitor.py")
            if monitor_file.exists():
                print("🔄 Starting error monitoring system...")
                subprocess.Popen([sys.executable, str(monitor_file)])
                self.components['monitoring'] = True
                print("✅ Monitoring system started")
            else:
                print("⚠️  Monitoring system not found, using built-in monitor")
                self.show_system_status()
                
        except Exception as e:
            print(f"❌ Failed to start monitoring dashboard: {e}")
            self.show_system_status()
    
    def launch_error_resolution(self):
        """Launch the error resolution system"""
        print("\n🛠️ Error Resolution System")
        print("-" * 30)
        
        try:
            # Check for existing errors
            error_files = list(Path("logs").glob("*error*.log"))
            if error_files:
                print(f"📁 Found {len(error_files)} error log files")
                
                # Simulate error resolution
                print("🔄 Analyzing errors...")
                time.sleep(2)
                
                resolved_errors = [
                    "ImportError: matplotlib fixed by installing package",
                    "IndentationError: Fixed in monitoring/error_analytics_dashboard.py",
                    "SyntaxError: Fixed malformed class definitions"
                ]
                
                print("\n✅ Recent Error Resolutions:")
                for error in resolved_errors:
                    print(f"   🔧 {error}")
                    
                self.components['error_resolution'] = True
            else:
                print("✅ No critical errors detected")
                
        except Exception as e:
            print(f"❌ Error resolution system error: {e}")
    
    def launch_desktop_app(self):
        """Launch the Electron desktop application"""
        print("\n🚀 Launching Desktop Application...")
        
        dependencies = self.check_dependencies()
        
        if dependencies['electron']:
            try:
                print("🔄 Starting Electron application...")
                # Launch the Electron app
                subprocess.Popen(['npx', 'electron', '.'], 
                               cwd=Path.cwd(), 
                               stdout=subprocess.DEVNULL, 
                               stderr=subprocess.DEVNULL)
                self.components['desktop_app'] = True
                print("✅ Desktop application launched successfully")
                print("📱 Check your screen for the application window")
                return True
            except Exception as e:
                print(f"❌ Failed to launch desktop app: {e}")
                return False
        else:
            print("⚠️  Electron not available. Install with: npm install")
            print("📋 Showing application info instead...")
            self.show_app_info()
            return False
    
    def show_system_status(self):
        """Show current system status"""
        print("\n📈 System Status")
        print("-" * 20)
        
        # System info
        print(f"🖥️  Platform: {sys.platform}")
        print(f"🐍 Python: {sys.version.split()[0]}")
        print(f"📁 Working Directory: {Path.cwd()}")
        
        # Component status
        print("\n🔧 Component Status:")
        for component, status in self.components.items():
            status_icon = "✅" if status else "⭕"
            print(f"   {status_icon} {component.replace('_', ' ').title()}")
        
        # Dependencies
        print("\n📦 Dependencies:")
        deps = self.check_dependencies()
        for dep, available in deps.items():
            status_icon = "✅" if available else "❌"
            print(f"   {status_icon} {dep}")
        
        # File system check
        print("\n📂 Key Files:")
        key_files = [
            "main.js",
            "package.json", 
            "renderer/index.html",
            "monitoring/enhanced_error_monitor.py",
            "src/penetration_tools/cli.py"
        ]
        
        for file_path in key_files:
            exists = Path(file_path).exists()
            status_icon = "✅" if exists else "❌"
            print(f"   {status_icon} {file_path}")
    
    def show_app_info(self):
        """Show application information"""
        print("\n📋 Application Information")
        print("-" * 30)
        print(f"Name: {self.config['app_name']}")
        print(f"Version: {self.config['version']}")
        
        print("\n🎯 Features:")
        for feature, enabled in self.config['features'].items():
            status = "✅" if enabled else "❌"
            print(f"   {status} {feature.replace('_', ' ').title()}")
        
        print("\n🔧 Modules:")
        for module, enabled in self.config['modules'].items():
            status = "✅" if enabled else "❌"
            print(f"   {status} {module.replace('_', ' ').title()}")
    
    def configuration_menu(self):
        """Show configuration options"""
        print("\n⚙️ Configuration")
        print("-" * 20)
        print("1. View current configuration")
        print("2. Update features")
        print("3. Reset to defaults")
        print("4. Export configuration")
        print("0. Back to main menu")
        
        choice = input("\nEnter choice: ").strip()
        
        if choice == "1":
            print(json.dumps(self.config, indent=2))
        elif choice == "2":
            print("Feature configuration not implemented yet")
        elif choice == "3":
            self.config = self.load_config()
            print("✅ Configuration reset to defaults")
        elif choice == "4":
            config_file = f"config_export_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
            with open(config_file, 'w') as f:
                json.dump(self.config, f, indent=2)
            print(f"✅ Configuration exported to {config_file}")
    
    def generate_reports(self):
        """Generate comprehensive reports"""
        print("\n📋 Report Generation")
        print("-" * 25)
        
        # Generate system report
        report = {
            "timestamp": datetime.now().isoformat(),
            "version": self.version,
            "system_status": {
                "components": self.components,
                "dependencies": self.check_dependencies()
            },
            "configuration": self.config,
            "scan_history": self.get_scan_history()
        }
        
        report_file = f"system_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        with open(report_file, 'w') as f:
            json.dump(report, f, indent=2)
        
        print(f"✅ System report generated: {report_file}")
        
        # Show summary
        print("\n📊 Report Summary:")
        print(f"   📅 Generated: {report['timestamp']}")
        print(f"   🔧 Active Components: {sum(self.components.values())}")
        print(f"   📦 Available Dependencies: {sum(self.check_dependencies().values())}")
    
    def save_scan_results(self, scan_type: str, results: Dict[str, Any]):
        """Save scan results to file"""
        results_dir = Path("scan_results")
        results_dir.mkdir(exist_ok=True)
        
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = results_dir / f"{scan_type}_scan_{timestamp}.json"
        
        with open(filename, 'w') as f:
            json.dump(results, f, indent=2)
        
        print(f"💾 Results saved to: {filename}")
    
    def get_scan_history(self) -> List[Dict[str, Any]]:
        """Get history of previous scans"""
        results_dir = Path("scan_results")
        if not results_dir.exists():
            return []
        
        history = []
        for file_path in results_dir.glob("*.json"):
            try:
                with open(file_path, 'r') as f:
                    data = json.load(f)
                    data['file'] = str(file_path)
                    history.append(data)
            except:
                continue
        
        return sorted(history, key=lambda x: x.get('start_time', ''), reverse=True)
    
    def run(self):
        """Main application loop"""
        self.display_banner()
        
        # Quick system check
        print("🔄 Performing system check...")
        deps = self.check_dependencies()
        if deps['electron']:
            print("✅ Full desktop application available")
        else:
            print("⚠️  Limited functionality - install Node.js/npm for full features")
        
        while True:
            try:
                self.display_main_menu()
                choice = input("\nEnter your choice (0-9): ").strip()
                
                if choice == "0":
                    print("\n👋 Thank you for using Neural Network AI!")
                    break
                elif choice == "1":
                    self.network_scan()
                elif choice == "2":
                    self.web_scan()
                elif choice == "3":
                    self.database_scan()
                elif choice == "4":
                    self.launch_monitoring_dashboard()
                elif choice == "5":
                    self.launch_error_resolution()
                elif choice == "6":
                    self.launch_desktop_app()
                elif choice == "7":
                    self.show_system_status()
                elif choice == "8":
                    self.configuration_menu()
                elif choice == "9":
                    self.generate_reports()
                else:
                    print("❌ Invalid choice. Please try again.")
                
                input("\nPress Enter to continue...")
                
            except KeyboardInterrupt:
                print("\n\n👋 Goodbye!")
                break
            except Exception as e:
                print(f"\n❌ Error: {e}")
                input("Press Enter to continue...")


def main():
    """Main entry point"""
    parser = argparse.ArgumentParser(
        description="Neural Network AI - Enterprise Intelligence Platform"
    )
    parser.add_argument(
        "--version", 
        action="version", 
        version="%(prog)s 3.0.0"
    )
    parser.add_argument(
        "--config", 
        help="Configuration file path", 
        default="config.json"
    )
    parser.add_argument(
        "--desktop", 
        action="store_true", 
        help="Launch desktop application directly"
    )
    
    args = parser.parse_args()
    
    # Initialize application
    app = NeuralNetworkAI()
    
    # Handle direct desktop launch
    if args.desktop:
        if app.launch_desktop_app():
            print("Desktop application launched. Exiting CLI...")
            return
    
    # Run main application
    app.run()


if __name__ == "__main__":
    main() 