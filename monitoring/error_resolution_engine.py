#!/usr/bin/env python3
"""
Automated Error Resolution Engine
Provides intelligent error detection and automated resolution
"""

import sys
import os
import re
import subprocess
import importlib
import logging
from datetime import datetime
from pathlib import Path
import json
from typing import Dict, List, Any, Optional
from collections import defaultdict, deque
import time
import threading

# Add project root to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

logger = logging.getLogger(__name__)


class ErrorResolutionEngine:
    """Automated error resolution engine"""

    def __init__(self):
        self.common_fixes = {
            'ImportError': self._fix_import_error,
            'ModuleNotFoundError': self._fix_import_error,
            'AttributeError': self._fix_attribute_error,
            'SyntaxError': self._fix_syntax_error,
            'IndentationError': self._fix_indentation_error,
            'FileNotFoundError': self._fix_file_not_found,
            'PermissionError': self._fix_permission_error
        }
        
        self.resolution_history = deque(maxlen=1000)
        self.success_rate = defaultdict(int)
        self.total_attempts = defaultdict(int)
        self.running = False
        
        # Package installation mapping
        self.package_mappings = {
            'matplotlib': 'matplotlib',
            'seaborn': 'seaborn',
            'numpy': 'numpy',
            'pandas': 'pandas',
            'scipy': 'scipy',
            'sklearn': 'scikit-learn',
            'cv2': 'opencv-python',
            'PIL': 'Pillow',
            'requests': 'requests',
            'flask': 'Flask',
            'django': 'Django',
            'pytest': 'pytest',
            'jupyter': 'jupyter',
            'notebook': 'notebook'
        }
        
        self.setup_logging()

    def setup_logging(self):
        """Setup error resolution logging"""
        if not os.path.exists('logs'):
            os.makedirs('logs')
            
        handler = logging.FileHandler('logs/error_resolution.log')
        formatter = logging.Formatter(
            '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
        )
        handler.setFormatter(formatter)
        
        resolution_logger = logging.getLogger('error_resolution')
        resolution_logger.setLevel(logging.INFO)
        resolution_logger.addHandler(handler)

    def resolve_error(self, error_info: Dict[str, Any]) -> Dict[str, Any]:
        """Resolve a specific error"""
        try:
            error_type = error_info.get('error_type', 'Unknown')
            error_message = error_info.get('error_message', '')
            file_path = error_info.get('file_path', '')
            line_number = error_info.get('line_number', 0)
            
            logger.info(f"Attempting to resolve {error_type}: {error_message}")
            
            self.total_attempts[error_type] += 1
            
            # Try specific resolution method
            if error_type in self.common_fixes:
                resolution_result = self.common_fixes[error_type](
                    error_message, file_path, line_number
                )
            else:
                resolution_result = self._generic_resolution(
                    error_type, error_message, file_path, line_number
                )
            
            # Track success
            if resolution_result.get('success', False):
                self.success_rate[error_type] += 1
            
            # Record resolution attempt
            resolution_record = {
                'timestamp': datetime.now().isoformat(),
                'error_type': error_type,
                'error_message': error_message,
                'file_path': file_path,
                'line_number': line_number,
                'resolution_method': resolution_result.get('method', 'unknown'),
                'success': resolution_result.get('success', False),
                'details': resolution_result.get('details', '')
            }
            
            self.resolution_history.append(resolution_record)
            
            return resolution_result
            
        except Exception as e:
            logger.error(f"Error during resolution: {e}")
            return {
                'success': False,
                'method': 'exception_handling',
                'details': f"Resolution failed: {str(e)}"
            }

    def _fix_import_error(self, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Fix import and module not found errors"""
        try:
            # Extract module name from error message
            module_match = re.search(r"No module named ['\"]([^'\"]+)['\"]", error_message)
            if not module_match:
                module_match = re.search(r"cannot import name ['\"]([^'\"]+)['\"]", error_message)
            
            if module_match:
                module_name = module_match.group(1)
                
                # Try to install the package
                package_name = self.package_mappings.get(module_name, module_name)
                
                try:
                    # Install package
                    result = subprocess.run(
                        [sys.executable, '-m', 'pip', 'install', package_name],
                        capture_output=True,
                        text=True,
                        timeout=300
                    )
                    
                    if result.returncode == 0:
                        logger.info(f"Successfully installed {package_name}")
                        return {
                            'success': True,
                            'method': 'package_installation',
                            'details': f"Installed package: {package_name}"
                        }
                    else:
                        logger.error(f"Failed to install {package_name}: {result.stderr}")
                        
                except subprocess.TimeoutExpired:
                    logger.error(f"Package installation timeout for {package_name}")
                
                # Try alternative installation methods
                return self._try_alternative_import_fixes(module_name, file_path)
            
            return {
                'success': False,
                'method': 'import_analysis',
                'details': f"Could not extract module name from: {error_message}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'import_fix_exception',
                'details': f"Import fix failed: {str(e)}"
            }

    def _try_alternative_import_fixes(self, module_name: str, file_path: str) -> Dict[str, Any]:
        """Try alternative methods to fix import errors"""
        try:
            if file_path and os.path.exists(file_path):
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Check if matplotlib backend issue
                if module_name in ['matplotlib', 'plt'] and 'matplotlib' in content:
                    fixed_content = self._fix_matplotlib_backend(content)
                    if fixed_content != content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(fixed_content)
                        
                        return {
                            'success': True,
                            'method': 'matplotlib_backend_fix',
                            'details': 'Fixed matplotlib backend configuration'
                        }
            
            return {
                'success': False,
                'method': 'alternative_import_fixes',
                'details': f"No alternative fixes available for {module_name}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'alternative_fix_exception',
                'details': f"Alternative fix failed: {str(e)}"
            }

    def _fix_matplotlib_backend(self, content: str) -> str:
        """Fix matplotlib backend issues"""
        lines = content.split('\n')
        fixed_lines = []
        matplotlib_imported = False
        backend_set = False
        
        for line in lines:
            # Check if matplotlib is imported
            if 'import matplotlib' in line and not line.strip().startswith('#'):
                matplotlib_imported = True
                fixed_lines.append(line)
                
                # Add backend configuration if not already present
                if not backend_set and 'matplotlib.use' not in content:
                    fixed_lines.append('matplotlib.use(\'Agg\')')
                    backend_set = True
                    
            elif 'from matplotlib' in line and not line.strip().startswith('#'):
                # Add matplotlib import with backend before from import
                if not matplotlib_imported and not backend_set:
                    fixed_lines.append('import matplotlib')
                    fixed_lines.append('matplotlib.use(\'Agg\')')
                    matplotlib_imported = True
                    backend_set = True
                fixed_lines.append(line)
            else:
                fixed_lines.append(line)
        
        return '\n'.join(fixed_lines)

    def _fix_attribute_error(self, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Fix attribute errors"""
        try:
            # Common attribute error fixes
            fixes_applied = []
            
            if file_path and os.path.exists(file_path):
                with open(file_path, 'r', encoding='utf-8') as f:
                    lines = f.readlines()
                
                if 0 <= line_number - 1 < len(lines):
                    problematic_line = lines[line_number - 1].strip()
                    
                    # Fix common matplotlib attribute errors
                    if 'plt' in error_message and 'matplotlib' not in ''.join(lines[:10]):
                        # Add matplotlib import at the top
                        import_line = 'import matplotlib.pyplot as plt\n'
                        lines.insert(0, import_line)
                        fixes_applied.append('Added matplotlib.pyplot import')
                    
                    # Write back the file
                    if fixes_applied:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.writelines(lines)
                        
                        return {
                            'success': True,
                            'method': 'attribute_error_fix',
                            'details': f"Applied fixes: {', '.join(fixes_applied)}"
                        }
            
            return {
                'success': False,
                'method': 'attribute_error_analysis',
                'details': f"Could not automatically fix attribute error: {error_message}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'attribute_fix_exception',
                'details': f"Attribute fix failed: {str(e)}"
            }

    def _fix_syntax_error(self, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Fix syntax errors"""
        try:
            if file_path and os.path.exists(file_path):
                with open(file_path, 'r', encoding='utf-8') as f:
                    lines = f.readlines()
                
                if 0 <= line_number - 1 < len(lines):
                    problematic_line = lines[line_number - 1]
                    
                    # Fix common syntax issues
                    fixes_applied = []
                    
                    # Remove malformed colons like "def :function_name():"
                    if re.search(r'def\s*:\s*\w+', problematic_line):
                        lines[line_number - 1] = re.sub(r'def\s*:\s*', 'def ', problematic_line)
                        fixes_applied.append('Fixed malformed function definition')
                    
                    # Remove malformed colons like "class :ClassName:"
                    if re.search(r'class\s*:\s*\w+', problematic_line):
                        lines[line_number - 1] = re.sub(r'class\s*:\s*', 'class ', problematic_line)
                        fixes_applied.append('Fixed malformed class definition')
                    
                    # Fix malformed except clauses like "except :Exception"
                    if re.search(r'except\s*:\s*\w+', problematic_line):
                        lines[line_number - 1] = re.sub(r'except\s*:\s*', 'except ', problematic_line)
                        fixes_applied.append('Fixed malformed except clause')
                    
                    if fixes_applied:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.writelines(lines)
                        
                        return {
                            'success': True,
                            'method': 'syntax_error_fix',
                            'details': f"Applied fixes: {', '.join(fixes_applied)}"
                        }
            
            return {
                'success': False,
                'method': 'syntax_error_analysis',
                'details': f"Could not automatically fix syntax error: {error_message}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'syntax_fix_exception',
                'details': f"Syntax fix failed: {str(e)}"
            }

    def _fix_indentation_error(self, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Fix indentation errors"""
        try:
            if file_path and os.path.exists(file_path):
                with open(file_path, 'r', encoding='utf-8') as f:
                    lines = f.readlines()
                
                if 0 <= line_number - 1 < len(lines):
                    # Analyze indentation pattern
                    fixed_lines = self._fix_indentation_pattern(lines, line_number - 1)
                    
                    if fixed_lines != lines:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.writelines(fixed_lines)
                        
                        return {
                            'success': True,
                            'method': 'indentation_fix',
                            'details': f"Fixed indentation around line {line_number}"
                        }
            
            return {
                'success': False,
                'method': 'indentation_analysis',
                'details': f"Could not automatically fix indentation: {error_message}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'indentation_fix_exception',
                'details': f"Indentation fix failed: {str(e)}"
            }

    def _fix_indentation_pattern(self, lines: List[str], error_line: int) -> List[str]:
        """Fix indentation pattern around error line"""
        fixed_lines = lines.copy()
        
        # Simple indentation fix: ensure consistent 4-space indentation
        for i in range(max(0, error_line - 2), min(len(lines), error_line + 3)):
            line = lines[i]
            if line.strip():  # Non-empty line
                # Count leading spaces
                leading_spaces = len(line) - len(line.lstrip())
                # Convert to proper indentation (multiple of 4)
                if leading_spaces % 4 != 0:
                    proper_indent = (leading_spaces // 4) * 4
                    if line.lstrip().startswith(('def ', 'class ', 'if ', 'for ', 'while ', 'try:', 'except', 'with ')):
                        # These should typically be at a certain level
                        pass
                    fixed_lines[i] = ' ' * proper_indent + line.lstrip()
        
        return fixed_lines

    def _fix_file_not_found(self, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Fix file not found errors"""
        try:
            # Extract missing file path from error message
            path_match = re.search(r"['\"]([^'\"]+)['\"]", error_message)
            if path_match:
                missing_path = path_match.group(1)
                
                # Try to create missing directories
                if '/' in missing_path or '\\' in missing_path:
                    directory = os.path.dirname(missing_path)
                    if directory and not os.path.exists(directory):
                        os.makedirs(directory, exist_ok=True)
                        
                        return {
                            'success': True,
                            'method': 'directory_creation',
                            'details': f"Created missing directory: {directory}"
                        }
            
            return {
                'success': False,
                'method': 'file_not_found_analysis',
                'details': f"Could not resolve file not found: {error_message}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'file_fix_exception',
                'details': f"File fix failed: {str(e)}"
            }

    def _fix_permission_error(self, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Fix permission errors"""
        try:
            # Extract file path from error message
            path_match = re.search(r"['\"]([^'\"]+)['\"]", error_message)
            if path_match:
                target_path = path_match.group(1)
                
                try:
                    # Try to fix permissions (Unix/Linux systems)
                    if os.name != 'nt':  # Not Windows
                        os.chmod(target_path, 0o644)
                        return {
                            'success': True,
                            'method': 'permission_fix',
                            'details': f"Fixed permissions for: {target_path}"
                        }
                except:
                    pass
            
            return {
                'success': False,
                'method': 'permission_analysis',
                'details': f"Could not fix permissions: {error_message}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'permission_fix_exception',
                'details': f"Permission fix failed: {str(e)}"
            }

    def _generic_resolution(self, error_type: str, error_message: str, file_path: str, line_number: int) -> Dict[str, Any]:
        """Generic resolution approach for unknown error types"""
        try:
            # Log the unknown error for future enhancement
            logger.info(f"Unknown error type encountered: {error_type}")
            
            # Try basic fixes
            if 'import' in error_message.lower():
                return self._fix_import_error(error_message, file_path, line_number)
            
            if 'attribute' in error_message.lower():
                return self._fix_attribute_error(error_message, file_path, line_number)
            
            return {
                'success': False,
                'method': 'generic_resolution',
                'details': f"No specific resolution available for {error_type}"
            }
            
        except Exception as e:
            return {
                'success': False,
                'method': 'generic_resolution_exception',
                'details': f"Generic resolution failed: {str(e)}"
            }

    def get_resolution_stats(self) -> Dict[str, Any]:
        """Get resolution statistics"""
        stats = {
            'total_resolutions': len(self.resolution_history),
            'success_by_type': {},
            'recent_resolutions': list(self.resolution_history)[-10:],
            'overall_success_rate': 0
        }
        
        total_successes = 0
        for error_type in self.total_attempts:
            successes = self.success_rate[error_type]
            attempts = self.total_attempts[error_type]
            success_rate = (successes / attempts * 100) if attempts > 0 else 0
            
            stats['success_by_type'][error_type] = {
                'attempts': attempts,
                'successes': successes,
                'success_rate': success_rate
            }
            
            total_successes += successes
        
        total_attempts = sum(self.total_attempts.values())
        if total_attempts > 0:
            stats['overall_success_rate'] = (total_successes / total_attempts * 100)
        
        return stats

    def export_resolution_report(self) -> str:
        """Export resolution report to file"""
        try:
            stats = self.get_resolution_stats()
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            report_file = f"logs/error_resolution_report_{timestamp}.json"
            
            with open(report_file, 'w') as f:
                json.dump(stats, f, indent=2, default=str)
            
            logger.info(f"Resolution report exported to: {report_file}")
            return report_file
            
        except Exception as e:
            logger.error(f"Failed to export resolution report: {e}")
            return ""


def setup_global_error_resolution():
    """Setup global error resolution engine"""
    global error_resolution_engine
    
    try:
        error_resolution_engine = ErrorResolutionEngine()
        logger.info("Error Resolution Engine initialized successfully")
        return error_resolution_engine
        
    except Exception as e:
        logger.error(f"Failed to initialize Error Resolution Engine: {e}")
        return None


if __name__ == "__main__":
    # Test the error resolution engine
    engine = setup_global_error_resolution()
    
    if engine:
        # Test resolution
        test_error = {
            'error_type': 'ImportError',
            'error_message': "No module named 'matplotlib'",
            'file_path': 'test_file.py',
            'line_number': 1
        }
        
        result = engine.resolve_error(test_error)
        print(f"Resolution result: {result}")
        
        # Print stats
        stats = engine.get_resolution_stats()
        print(f"Resolution stats: {stats}")