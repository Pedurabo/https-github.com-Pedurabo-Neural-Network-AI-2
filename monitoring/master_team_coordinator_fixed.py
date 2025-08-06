"""
Master Team Coordinator - Fixed Version
Central orchestration system for error monitoring teams
"""

import os
import sys
import logging
import subprocess
import threading
from datetime import datetime
from typing import Dict, List, Any

# Add monitoring directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

logger = logging.getLogger(__name__)


class MasterTeamCoordinator:
    """Master coordinator for all error monitoring teams"""

    def __init__(self):
        self.project_name = "Error Monitoring & Logging System"
        self.total_phases = 4
        self.teams = {
            "Team 8": {
                "name": "System Monitoring",
                "phase": 1,
                "launcher": "team_8_system_monitoring_launcher.py",
                "status": "PENDING",
                "dependencies": []
            },
            "Team 9": {
                "name": "Deployment & DevOps",
                "phase": 1,
                "launcher": "team_9_deployment_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 8"]
            },
            "Team 6": {
                "name": "Security Automation",
                "phase": 2,
                "launcher": "team_6_security_automation_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 8", "Team 9"]
            },
            "Team 7": {
                "name": "Workflow Automation",
                "phase": 2,
                "launcher": "team_7_workflow_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 6"]
            },
            "Team 2": {
                "name": "Data Science & Analytics",
                "phase": 3,
                "launcher": "team_2_analytics_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 6", "Team 7"]
            },
            "Team 1": {
                "name": "AI Research Core",
                "phase": 3,
                "launcher": "team_1_ai_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 2"]
            },
            "Team 3": {
                "name": "Model Training & Deployment",
                "phase": 4,
                "launcher": "team_3_model_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 1", "Team 2"]
            },
            "Team 5": {
                "name": "Penetration Testing Core",
                "phase": 4,
                "launcher": "team_5_security_launcher.py",
                "status": "PENDING",
                "dependencies": ["Team 3"]
            }
        }

        self.phase_status = {i: "PENDING" for i in range(1, self.total_phases + 1)}
        self.project_start_time = datetime.now()
        self.coordination_log = []

        # Setup logging
        self.setup_logging()

        logger.info(f"Master Team Coordinator initialized for {self.project_name}")

    def setup_logging(self):
        """Setup master coordinator logging"""
        if not os.path.exists('logs'):
            os.makedirs('logs')

        # Create coordinator log file
        log_file = f"logs/master_coordinator_{datetime.now().strftime('%Y%m%d_%H%M%S')}.log"

        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler(log_file),
                logging.StreamHandler(sys.stdout)
            ]
        )

        logger.info(f"Master coordinator logging initialized: {log_file}")

    def log_coordination_event(self, event_type: str, message: str, team: str = None, phase: int = None):
        """Log coordination events"""
        event = {
            'timestamp': datetime.now(),
            'event_type': event_type,
            'message': message,
            'team': team,
            'phase': phase
        }

        self.coordination_log.append(event)
        logger.info(f"COORDINATION: {event_type} - {message}")

    def check_dependencies(self, team_name: str) -> bool:
        """Check if team dependencies are satisfied"""
        team = self.teams.get(team_name)
        if not team:
            return False

        for dependency in team['dependencies']:
            if self.teams[dependency]['status'] != 'COMPLETED':
                logger.info(f"Team {team_name} waiting for {dependency} to complete")
                return False

        return True

    def get_ready_teams(self, phase: int) -> List[str]:
        """Get teams ready to run for a specific phase"""
        ready_teams = []

        for team_name, team_info in self.teams.items():
            if (team_info['phase'] == phase and
                team_info['status'] == 'PENDING' and
                self.check_dependencies(team_name)):
                ready_teams.append(team_name)

        return ready_teams

    def run_team_launcher(self, team_name: str) -> bool:
        """Run a team's launcher script"""
        try:
            team = self.teams[team_name]
            launcher_file = team['launcher']

            # Check if launcher file exists
            launcher_path = os.path.join(os.path.dirname(__file__), launcher_file)
            if not os.path.exists(launcher_path):
                logger.error(f"Launcher file not found: {launcher_path}")
                return False

            self.log_coordination_event("TEAM_START", f"Starting {team_name}", team_name, team['phase'])

            # Run the launcher script
            result = subprocess.run([sys.executable, launcher_path],
                                  capture_output=True, text=True, timeout=300)

            if result.returncode == 0:
                self.teams[team_name]['status'] = 'COMPLETED'
                self.log_coordination_event("TEAM_SUCCESS", f"{team_name} completed successfully", team_name, team['phase'])
                logger.info(f"Team {team_name} completed successfully")
                return True
            else:
                self.teams[team_name]['status'] = 'FAILED'
                self.log_coordination_event("TEAM_FAILED", f"{team_name} failed", team_name, team['phase'])
                logger.error(f"Team {team_name} failed: {result.stderr}")
                return False

        except subprocess.TimeoutExpired:
            self.teams[team_name]['status'] = 'TIMEOUT'
            self.log_coordination_event("TEAM_TIMEOUT", f"{team_name} timed out", team_name, team['phase'])
            logger.error(f"Team {team_name} timed out")
            return False
        except Exception as e:
            self.teams[team_name]['status'] = 'ERROR'
            self.log_coordination_event("TEAM_ERROR", f"{team_name} error: {e}", team_name, team['phase'])
            logger.error(f"Error running team {team_name}: {e}")
            return False

    def run_phase(self, phase: int) -> bool:
        """Run all teams for a specific phase"""
        logger.info(f"Starting Phase {phase}")
        self.log_coordination_event("PHASE_START", f"Starting Phase {phase}", phase=phase)

        ready_teams = self.get_ready_teams(phase)
        if not ready_teams:
            logger.warning(f"No teams ready for Phase {phase}")
            return False

        logger.info(f"Teams ready for Phase {phase}: {ready_teams}")

        # Run teams in parallel where possible
        threads = []
        results = {}

        for team_name in ready_teams:
            thread = threading.Thread(
                target=lambda t=team_name: results.update({t: self.run_team_launcher(t)}),
                daemon=True
            )
            threads.append(thread)
            thread.start()

        # Wait for all teams to complete
        for thread in threads:
            thread.join()

        # Check results
        successful_teams = sum(1 for success in results.values() if success)
        total_teams = len(ready_teams)

        if successful_teams == total_teams:
            self.phase_status[phase] = "COMPLETED"
            self.log_coordination_event("PHASE_SUCCESS", f"Phase {phase} completed successfully", phase=phase)
            logger.info(f"Phase {phase} completed successfully")
            return True
        else:
            self.phase_status[phase] = "FAILED"
            self.log_coordination_event("PHASE_FAILED", f"Phase {phase} failed", phase=phase)
            logger.error(f"Phase {phase} failed: {successful_teams}/{total_teams} teams succeeded")
            return False

    def run_all_phases(self) -> bool:
        """Run all phases in sequence"""
        logger.info("Starting complete project execution")
        self.log_coordination_event("PROJECT_START", "Starting complete project execution")

        successful_phases = 0
        for phase in range(1, self.total_phases + 1):
            if self.run_phase(phase):
                successful_phases += 1
            else:
                logger.error(f"Phase {phase} failed, stopping execution")
                break

        # Generate final report
        self.generate_final_report(successful_phases)

        return successful_phases == self.total_phases

    def generate_final_report(self, successful_phases: int):
        """Generate final project report"""
        report = {
            'project_name': self.project_name,
            'start_time': self.project_start_time,
            'end_time': datetime.now(),
            'total_phases': self.total_phases,
            'successful_phases': successful_phases,
            'team_status': {name: info['status'] for name, info in self.teams.items()},
            'phase_status': self.phase_status,
            'coordination_events': len(self.coordination_log)
        }

        self.print_project_summary(report)

        # Save report to file
        report_file = f"logs/project_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        try:
            import json
            with open(report_file, 'w') as f:
                json.dump(report, f, default=str, indent=2)
            logger.info(f"Project report saved: {report_file}")
        except Exception as e:
            logger.error(f"Failed to save report: {e}")

    def print_project_summary(self, report: Dict):
        """Print project summary"""
        print("\n" + "=" * 80)
        print("PROJECT EXECUTION SUMMARY")
        print("=" * 80)
        print(f"Project: {report['project_name']}")
        print(f"Start Time: {report['start_time']}")
        print(f"End Time: {report['end_time']}")
        print(f"Duration: {report['end_time'] - report['start_time']}")
        print(f"Phases: {report['successful_phases']}/{report['total_phases']} completed")
        print(f"Success Rate: {(report['successful_phases']/report['total_phases'])*100:.1f}%")
        print("=" * 80)

        print("\nTEAM STATUS:")
        for team_name, status in report['team_status'].items():
            print(f"  {team_name}: {status}")

        print("\nPHASE STATUS:")
        for phase, status in report['phase_status'].items():
            print(f"  Phase {phase}: {status}")

        print("=" * 80)

    def get_project_status(self) -> Dict[str, Any]:
        """Get current project status"""
        return {
            'project_name': self.project_name,
            'total_phases': self.total_phases,
            'team_status': {name: info['status'] for name, info in self.teams.items()},
            'phase_status': self.phase_status,
            'start_time': self.project_start_time,
            'current_time': datetime.now()
        }

    def run_single_team(self, team_name: str) -> bool:
        """Run a single team"""
        if team_name not in self.teams:
            logger.error(f"Team {team_name} not found")
            return False
        
        return self.run_team_launcher(team_name)

    def run_single_phase(self, phase: int) -> bool:
        """Run a single phase"""
        if phase < 1 or phase > self.total_phases:
            logger.error(f"Invalid phase: {phase}")
            return False
        
        return self.run_phase(phase)


def main():
    """Main function"""
    try:
        coordinator = MasterTeamCoordinator()
        
        print("🚀 Master Team Coordinator - Error Monitoring System")
        print("=" * 60)
        print(f"Project: {coordinator.project_name}")
        print(f"Phases: {coordinator.total_phases}")
        print(f"Teams: {len(coordinator.teams)}")
        print("=" * 60)
        
        # Run all phases
        success = coordinator.run_all_phases()
        
        if success:
            print("\n🎉 PROJECT COMPLETED SUCCESSFULLY!")
            print("✅ All phases completed")
            print("✅ All teams deployed")
            print("✅ System ready for production")
        else:
            print("\n⚠️ PROJECT COMPLETED WITH ISSUES")
            print("🔍 Check logs for details")
            print("🔄 Some phases may need manual intervention")
        
    except KeyboardInterrupt:
        print("\n🛑 Project execution interrupted by user")
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        logger.error(f"Unexpected error in main: {e}")


if __name__ == "__main__":
    main() 