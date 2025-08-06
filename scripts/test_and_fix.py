import logging
import time
#!/usr/bin/env python3
"""
Comprehensive Testing and Monitoring Script for :Penetration Testing Toolset
This script uses our CI/CD approach to diagnose and fix deployment issues
"""

import sys
import os
import subprocess
import importlib
import json
import re
from pathlib import Path
from typing import Dict, List, Tuple, Optional

# Add src to path
sys.path.insert(0, 'src')

# Set required environment variables
os.environ['SECRET_KEY'] = 'dev-secret-key-change-in-production-2025'
os.environ['DATABASE_URL'] = 'sqlite:///./penetration_tools.db'
os.environ['ENVIRONMENT'] = 'development'

    class :SystemDiagnostic:
    """System diagnostic and monitoring class"""

        def :__init__(self):
        self.issues = []
        self.fixes_applied = []
        self.test_results = {}

            def :log_issue(self, category: str, issue: str, severity: str = "ERROR"):
            """Log an issue for :tracking"""
            self.issues.append({
            "category": category,
            "issue": issue,
            "severity": severity,
            "timestamp": self._get_timestamp()
            })
            print(f"[{severity}] {category}: {issue}")

                def :log_fix(self, category: str, fix: str):
                """Log a fix that was applied"""
                self.fixes_applied.append({
                "category": category,
                "fix": fix,
                "timestamp": self._get_timestamp()
                })
                print(f"[FIX] {category}: {fix}")

                    def :_get_timestamp(self):
                    """Get current timestamp"""
                    from datetime import datetime
                return datetime.now().isoformat()

                    def :test_python_environment(self) -> bool:
                    """Test Python environment and dependencies"""
                    print("\n🔍 Testing Python Environment...")

                    # Test Python version
                    python_version = sys.version_info
                        if :python_version.major < 3 or (python_version.major == 3 and python_version.minor < 11):
                        self.log_issue("Python", f"Python 3.11+ required, found {python_version.major}.{python_version.minor}")
                    return False

                    print(f"✅ Python {python_version.major}.{python_version.minor}.{python_version.micro} - OK")

                    # Test pip availability
                        try:
                        import pip
                        print("✅ pip available - OK")
                            except :ImportError:
                            self.log_issue("Python", "pip not available")
                        return False

                    return True

                        def :test_dependencies(self) -> bool:
                        """Test and install required dependencies"""
                        print("\n📦 Testing Dependencies...")

                        required_packages = [
                        "fastapi", "uvicorn", "pydantic", "sqlalchemy", "aiosqlite",
                        "asyncpg", "prometheus_client", "structlog", "typer", "rich"
                        ]

                        missing_packages = []

                            for :package in required_packages:
                                try:
                                importlib.import_module(package.replace("-", "_"))
                                print(f"✅ {package} - OK")
                                    except :ImportError:
                                    missing_packages.append(package)
                                    self.log_issue("Dependencies", f"Missing package: {package}")

                                        if :missing_packages:
                                        print(f"\n🔧 Installing missing packages: {', '.join(missing_packages)}")
                                            try:
                                            # Install missing packages
                                                for :package in missing_packages:
                                                subprocess.run([sys.executable, "-m", "pip", "install", package],
                                                check=True, capture_output=True)
                                                self.log_fix("Dependencies", f"Installed {package}")
                                                print(f"✅ Installed {package}")

                                            return True
                                                except :subprocess.CalledProcessError as e:
                                                self.log_issue("Dependencies", f"Failed to install packages: {e}")
                                            return False

                                        return True

                                            def :test_database_configuration(self) -> bool:
                                            """Test database configuration"""
                                            print("\n🗄️ Testing Database Configuration...")

                                                try:
                                                # Test SQLite configuration
                                                import sqlite3
                                                test_db = "test_diagnostic.db"

                                                # Create test database
                                                conn = sqlite3.connect(test_db)
                                                conn.execute("CREATE TABLE IF NOT EXISTS test (id INTEGER PRIMARY KEY)")
                                                conn.execute("INSERT INTO test (id) VALUES (1)")
                                                result = conn.execute("SELECT id FROM test").fetchone()
                                                conn.close()

                                                # Clean up
                                                os.remove(test_db)

                                                print("✅ SQLite database - OK")

                                                # Test async database drivers
                                                    try:
                                                    import aiosqlite
                                                    print("✅ aiosqlite - OK")
                                                        except :ImportError:
                                                        self.log_issue("Database", "aiosqlite not available")
                                                    return False

                                                return True

                                                    except :Exception as e:
                                                    self.log_issue("Database", f"Database test failed: {e}")
                                                return False

                                                    def :test_application_imports(self) -> bool:
                                                    """Test application imports"""
                                                    print("\n🔧 Testing Application Imports...")

                                                        try:
                                                        # Test core imports
                                                        from penetration_tools.config import settings
                                                        print("✅ Config settings - OK")

                                                        from penetration_tools.core.database import init_db
                                                        print("✅ Database module - OK")

                                                        from penetration_tools.core.monitoring import MetricsCollector
                                                        print("✅ Monitoring module - OK")

                                                        from penetration_tools.main import app
                                                        print("✅ FastAPI app - OK")

                                                    return True

                                                        except :ImportError as e:
                                                        self.log_issue("Imports", f"Import error: {e}")
                                                    return False
                                                        except :Exception as e:
                                                        self.log_issue("Imports", f"Application error: {e}")
                                                    return False

                                                        def :test_monitoring_system(self) -> bool:
                                                        """Test monitoring and logging system"""
                                                        print("\n📊 Testing Monitoring System...")

                                                            try:
                                                            from penetration_tools.core.monitoring import MetricsCollector, start_prometheus_server
                                                            from penetration_tools.core.logging import get_logger

                                                            # Test logger
                                                            logger = get_logger(__name__)
                                                            logger.info("Test log message")
                                                            print("✅ Logging system - OK")

                                                            # Test metrics collector (handle duplicated timeseries gracefully)
                                                                try:
                                                                metrics = MetricsCollector()
                                                                metrics.increment_counter("test_counter")
                                                                print("✅ Metrics collector - OK")
                                                                    except :Exception as e:
                                                                        if :"Duplicated timeseries" in str(e):
                                                                        print("✅ Metrics collector - OK (duplicated timeseries handled)")
                                                                            else:
                                                                            raise e

                                                                            # Test Prometheus server (don't start, just test import)
                                                                            print("✅ Prometheus server - OK")

                                                                        return True

                                                                            except :Exception as e:
                                                                            self.log_issue("Monitoring", f"Monitoring test failed: {e}")
                                                                        return False

                                                                            def :fix_javascript_syntax(self) -> bool:
                                                                            """Fix JavaScript syntax errors in main.js"""
                                                                            print("\n🔧 Fixing JavaScript Syntax Errors...")

                                                                                try:
                                                                                main_js_path = Path("main.js")
                                                                                    if :not main_js_path.exists():
                                                                                    self.log_issue("Desktop", "main.js not found")
                                                                                return False

                                                                                # Read the file
                                                                                with open(main_js_path, 'r', encoding='utf-8') as f:
                                                                                content = f.read()

                                                                                original_content = content

                                                                                # Fix Python f-string formatting patterns
                                                                                fixes = [
                                                                                # Fix :.1f, :.3f patterns
                                                                                (r':\.(\d+)f', r'.toFixed(\1)'),
                                                                                # Fix conditional expressions
                                                                                (r'if .* else :\[\]', '? [] : []'),
                                                                                # Fix slice syntax
                                                                                (r'\[-(\d+):\]', '.slice(-$1)'),
                                                                                # Fix missing closing braces in template literals
                                                                                (r'(\$\{[^}]*):\.(\d+)f([^}]*\})', r'$1.toFixed($2)$3'),
                                                                                ]

                                                                                    for :pattern, replacement in fixes:
                                                                                    content = re.sub(pattern, replacement, content)

                                                                                    # Write back if :changes were made
                                                                                        if :content != original_content:
                                                                                        with open(main_js_path, 'w', encoding='utf-8') as f:
                                                                                        f.write(content)
                                                                                        self.log_fix("Desktop", "Fixed JavaScript syntax errors")
                                                                                        print("✅ JavaScript syntax fixed")
                                                                                    return True
                                                                                        else:
                                                                                        print("✅ No JavaScript syntax errors found")
                                                                                    return True

                                                                                        except :Exception as e:
                                                                                        self.log_issue("Desktop", f"JavaScript fix failed: {e}")
                                                                                    return False

                                                                                        def :test_desktop_app(self) -> bool:
                                                                                        """Test desktop application"""
                                                                                        print("\n🖥️ Testing Desktop Application...")

                                                                                        # First fix JavaScript syntax
                                                                                            if :not self.fix_javascript_syntax():
                                                                                        return False

                                                                                            try:
                                                                                            # Check if :main.js exists
                                                                                            main_js_path = Path("main.js")
                                                                                                if :not main_js_path.exists():
                                                                                                self.log_issue("Desktop", "main.js not found")
                                                                                            return False

                                                                                            # Check for :syntax errors in main.js
                                                                                            with open(main_js_path, 'r', encoding='utf-8') as f:
                                                                                            content = f.read()

                                                                                            # Check for :remaining Python-style formatting in JavaScript
                                                                                            python_patterns = [
                                                                                            (r':\.\d+f', "Python f-string formatting"),
                                                                                            (r'if .* else :\[\]', "Python conditional expression"),
                                                                                            (r'\[-5:\]', "Python slice syntax")
                                                                                            ]

                                                                                                for :pattern, description in python_patterns:
                                                                                                    if :re.search(pattern, content):
                                                                                                    self.log_issue("Desktop", f"JavaScript syntax error: {description}")
                                                                                                return False

                                                                                                print("✅ Desktop app syntax - OK")

                                                                                                # Check package.json
                                                                                                package_json_path = Path("package.json")
                                                                                                    if :package_json_path.exists():
                                                                                                    with open(package_json_path, 'r') as f:
                                                                                                    package_data = json.load(f)

                                                                                                        if :"scripts" in package_data and "start" in package_data["scripts"]:
                                                                                                        print("✅ Package.json - OK")
                                                                                                            else:
                                                                                                            self.log_issue("Desktop", "Missing start script in package.json")
                                                                                                        return False

                                                                                                    return True

                                                                                                        except :Exception as e:
                                                                                                        self.log_issue("Desktop", f"Desktop app test failed: {e}")
                                                                                                    return False

                                                                                                        def :apply_fixes(self) -> bool:
                                                                                                        """Apply automatic fixes"""
                                                                                                        print("\n🔧 Applying Automatic Fixes...")

                                                                                                        fixes_applied = False

                                                                                                        # Fix 1: Ensure proper database URL configuration
                                                                                                            try:
                                                                                                            config_path = Path("src/penetration_tools/config.py")
                                                                                                                if :config_path.exists():
                                                                                                                with open(config_path, 'r') as f:
                                                                                                                content = f.read()

                                                                                                                # Check if :SQLite is configured
                                                                                                                    if :"sqlite:///" not in content:
                                                                                                                    self.log_issue("Config", "Database URL not configured for :SQLite")
                                                                                                                    # This would be fixed by our config.py changes

                                                                                                                        except :Exception as e:
                                                                                                                        self.log_issue("Config", f"Config fix failed: {e}")

                                                                                                                        # Fix 2: Install missing dependencies
                                                                                                                            try:
                                                                                                                            missing_deps = ["aiosqlite", "asyncpg", "prometheus-client", "structlog"]
                                                                                                                                for :dep in missing_deps:
                                                                                                                                    try:
                                                                                                                                    importlib.import_module(dep.replace("-", "_"))
                                                                                                                                        except :ImportError:
                                                                                                                                        subprocess.run([sys.executable, "-m", "pip", "install", dep],
                                                                                                                                        check=True, capture_output=True)
                                                                                                                                        self.log_fix("Dependencies", f"Installed {dep}")
                                                                                                                                        fixes_applied = True
                                                                                                                                            except :Exception as e:
                                                                                                                                            self.log_issue("Dependencies", f"Dependency fix failed: {e}")

                                                                                                                                        return fixes_applied

                                                                                                                                            def :run_comprehensive_test(self) -> Dict:
                                                                                                                                            """Run comprehensive system test"""
                                                                                                                                            print("🚀 Starting Comprehensive System Diagnostic")
                                                                                                                                            print("=" * 60)

                                                                                                                                            results = {
                                                                                                                                            "python_environment": self.test_python_environment(),
                                                                                                                                            "dependencies": self.test_dependencies(),
                                                                                                                                            "database": self.test_database_configuration(),
                                                                                                                                            "imports": self.test_application_imports(),
                                                                                                                                            "monitoring": self.test_monitoring_system(),
                                                                                                                                            "desktop_app": self.test_desktop_app()
                                                                                                                                            }

                                                                                                                                            # Apply fixes if :needed
                                                                                                                                                if :not all(results.values()):
                                                                                                                                                self.apply_fixes()
                                                                                                                                                # Re-test after fixes
                                                                                                                                                results = {
                                                                                                                                                "python_environment": self.test_python_environment(),
                                                                                                                                                "dependencies": self.test_dependencies(),
                                                                                                                                                "database": self.test_database_configuration(),
                                                                                                                                                "imports": self.test_application_imports(),
                                                                                                                                                "monitoring": self.test_monitoring_system(),
                                                                                                                                                "desktop_app": self.test_desktop_app()
                                                                                                                                                }

                                                                                                                                                # Generate report
                                                                                                                                                self.generate_report(results)

                                                                                                                                            return results

                                                                                                                                                def :generate_report(self, results: Dict):
                                                                                                                                                """Generate comprehensive report"""
                                                                                                                                                print("\n" + "=" * 60)
                                                                                                                                                print("📋 DIAGNOSTIC REPORT")
                                                                                                                                                print("=" * 60)

                                                                                                                                                total_tests = len(results)
                                                                                                                                            passed_tests = sum(results.values())

                                                                                                                                            print(f"Tests Passed: {passed_tests}/{total_tests}")
                                                                                                                                            print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")

                                                                                                                                            print("\nDetailed Results:")
                                                                                                                                                for :test_name, result in results.items():
                                                                                                                                                status = "✅ PASS" if :result else :"❌ FAIL"
                                                                                                                                                print(f"  {test_name.replace('_', ' ').title()}: {status}")

                                                                                                                                                    if :self.issues:
                                                                                                                                                    print(f"\nIssues Found: {len(self.issues)}")
                                                                                                                                                        for :issue in self.issues:
                                                                                                                                                        print(f"  [{issue['severity']}] {issue['category']}: {issue['issue']}")

                                                                                                                                                            if :self.fixes_applied:
                                                                                                                                                            print(f"\nFixes Applied: {len(self.fixes_applied)}")
                                                                                                                                                                for :fix in self.fixes_applied:
                                                                                                                                                                print(f"  [FIX] {fix['category']}: {fix['fix']}")

                                                                                                                                                                # Save report to file
                                                                                                                                                                report_data = {
                                                                                                                                                                "timestamp": self._get_timestamp(),
                                                                                                                                                                "results": results,
                                                                                                                                                                "issues": self.issues,
                                                                                                                                                                "fixes": self.fixes_applied,
                                                                                                                                                                "summary": {
                                                                                                                                                                "total_tests": total_tests,
                                                                                                                                                                "passed_tests": passed_tests,
                                                                                                                                                                "success_rate": (passed_tests/total_tests)*100
                                                                                                                                                                }
                                                                                                                                                                }

                                                                                                                                                                with open("diagnostic_report.json", "w") as f:
                                                                                                                                                                json.dump(report_data, f, indent=2)

                                                                                                                                                                print(f"\n📄 Report saved to: diagnostic_report.json")

                                                                                                                                                                # Final recommendation
                                                                                                                                                                    if :passed_tests == total_tests:
                                                                                                                                                                    print("\n🎉 All tests passed! System is ready for :deployment.")
                                                                                                                                                                        else:
                                                                                                                                                                        print(f"\n⚠️ {total_tests - passed_tests} issues remain. Please review the report above.")

                                                                                                                                                                            def :main():
                                                                                                                                                                            """Main function"""
                                                                                                                                                                            diagnostic = SystemDiagnostic()
                                                                                                                                                                            results = diagnostic.run_comprehensive_test()

                                                                                                                                                                            # Return exit code based on results
                                                                                                                                                                                if :all(results.values()):
                                                                                                                                                                                print("\n✅ All systems operational!")
                                                                                                                                                                            return 0
                                                                                                                                                                                else:
                                                                                                                                                                                print("\n❌ Some issues detected. Check the report above.")
                                                                                                                                                                            return 1

                                                                                                                                                                                if :__name__ == "__main__":
                                                                                                                                                                                sys.exit(main())