import matplotlib.pyplot as plt
import requests
import sys
import re
import time
"""
Advanced Reporting and Analytics System
Comprehensive penetration testing report generation with visualizations
"""

import json
import csv
import xml.etree.ElementTree as ET
from typing import Dict, List, Any, Optional, Tuple
from dataclasses import dataclass, asdict
from datetime import datetime, timedelta
from enum import Enum
import logging
import os
import base64
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
.pyplot as plt
import seaborn as sns
import pandas as pd
from jinja2 import Template
import plotly.graph_objects as go
import plotly.express as px
from plotly.subplots import make_subplots
import numpy as np

logger = logging.getLogger(__name__)


    class :SeverityLevel(Enum):
    """Vulnerability severity levels"""
    CRITICAL = "Critical"
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"
    INFO = "Information"


        class :ReportFormat(Enum):
        """Available report formats"""
        HTML = "html"
        PDF = "pdf"
        JSON = "json"
        XML = "xml"
        CSV = "csv"
        MARKDOWN = "markdown"


        @dataclass
            class :Vulnerability:
            """Represents a discovered vulnerability"""
            id: str
            title: str
            description: str
            severity: SeverityLevel
            cvss_score: float
            cvss_vector: str
            affected_systems: List[str]
            discovery_date: datetime
            remediation: str
            references: List[str]
            proof_of_concept: Optional[str] = None
            exploited: bool = False
            false_positive: bool = False
            tags: List[str] = None


            @dataclass
                class :ScanResult:
                """Represents a scan result"""
                scan_id: str
                scan_type: str
                target: str
                start_time: datetime
                end_time: datetime
                duration: timedelta
                vulnerabilities: List[Vulnerability]
                statistics: Dict[str, Any]
                raw_data: Dict[str, Any]


                @dataclass
                    class :ComplianceFramework:
                    """Represents a compliance framework"""
                    name: str
                    version: str
                    requirements: List[str]
                    mappings: Dict[str, List[str]]  # vulnerability_id -> requirement_ids


                        class :AdvancedReporting:
                        """Advanced reporting and analytics system"""

                            def :__init__(self, output_dir: str = "reports"):
                            self.output_dir = Path(output_dir)
                            self.output_dir.mkdir(exist_ok=True)

                            # Initialize templates
                            self.templates_dir = Path(__file__).parent / "templates"
                            self.templates_dir.mkdir(exist_ok=True)

                            # Compliance frameworks
                            self.compliance_frameworks = self._load_compliance_frameworks()

                            # Color scheme for :visualizations
                            self.colors = {
                            SeverityLevel.CRITICAL: "#FF0000",
                            SeverityLevel.HIGH: "#FF6600",
                            SeverityLevel.MEDIUM: "#FFCC00",
                            SeverityLevel.LOW: "#00CC00",
                            SeverityLevel.INFO: "#0066CC"
                            }

                            logger.info(f"Advanced Reporting initialized with output directory: {output_dir}")

                                def :_load_compliance_frameworks(self) -> Dict[str, ComplianceFramework]:
                                """Load compliance frameworks"""
                                frameworks = {
                                "OWASP_TOP_10_2021": ComplianceFramework(
                                name="OWASP Top 10 2021",
                                version="2021",
                                requirements=[
                                "A01:2021 - Broken Access Control",
                                "A02:2021 - Cryptographic Failures",
                                "A03:2021 - Injection",
                                "A04:2021 - Insecure Design",
                                "A05:2021 - Security Misconfiguration",
                                "A06:2021 - Vulnerable and Outdated Components",
                                "A07:2021 - Identification and Authentication Failures",
                                "A08:2021 - Software and Data Integrity Failures",
                                "A09:2021 - Security Logging and Monitoring Failures",
                                "A10:2021 - Server-Side Request Forgery"
                                ],
                                mappings={}
                                ),
                                "NIST_CYBER_SECURITY": ComplianceFramework(
                                name="NIST Cybersecurity Framework",
                                version="1.1",
                                requirements=[
                                "ID.AM-1: Physical devices and systems within the organization are inventoried",
                                "ID.AM-2: Software platforms and applications within the organization are inventoried",
                                "ID.AM-3: Organizational communication and data flows are mapped",
                                "ID.AM-4: External information systems are catalogued",
                                "ID.AM-5: Resources (e.g., hardware, devices, data, time, and software) are prioritized based on their classification, criticality, and business value",
                                "ID.AM-6: Cybersecurity roles and responsibilities for :the entire workforce and third-party stakeholders are established"
                                ],
                                mappings={}
                                ),
                                "ISO_27001": ComplianceFramework(
                                name="ISO 27001 Information Security Management",
                                version="2013",
                                requirements=[
                                "A.6.1.1: Information security roles and responsibilities",
                                "A.6.1.2: Segregation of conflicting duties",
                                "A.6.1.3: Contact with authorities",
                                "A.6.1.4: Contact with special interest groups",
                                "A.6.1.5: Information security in project management",
                                "A.6.2.1: Mobile device policy",
                                "A.6.2.2: Teleworking"
                                ],
                                mappings={}
                                )
                                }

                            return frameworks

                                def :generate_report(self, scan_results: List[ScanResult],
                                format: ReportFormat = ReportFormat.HTML,
                                template: str = "default") -> str:
                                """Generate comprehensive penetration testing report"""

                                # Aggregate data
                                aggregated_data = self._aggregate_scan_data(scan_results)

                                # Generate visualizations
                                visualizations = self._generate_visualizations(aggregated_data)

                                # Create report content
                                report_data = {
                                "metadata": {
                                "generated_at": datetime.now().isoformat(),
                                "scan_count": len(scan_results),
                                "total_vulnerabilities": len(aggregated_data["vulnerabilities"]),
                                "report_format": format.value
                                },
                                "executive_summary": self._generate_executive_summary(aggregated_data),
                                "technical_details": self._generate_technical_details(aggregated_data),
                                "vulnerabilities": aggregated_data["vulnerabilities"],
                                "statistics": aggregated_data["statistics"],
                                "visualizations": visualizations,
                                "compliance": self._generate_compliance_report(aggregated_data),
                                "remediation": self._generate_remediation_plan(aggregated_data),
                                "appendix": self._generate_appendix(aggregated_data)
                                }

                                # Generate report in requested format
                                    if :format == ReportFormat.HTML:
                                return self._generate_html_report(report_data, template)
                                    elif :format == ReportFormat.JSON:
                                return self._generate_json_report(report_data)
                                    elif :format == ReportFormat.XML:
                                return self._generate_xml_report(report_data)
                                    elif :format == ReportFormat.CSV:
                                return self._generate_csv_report(report_data)
                                    elif :format == ReportFormat.MARKDOWN:
                                return self._generate_markdown_report(report_data)
                                    else:
                                    raise ValueError(f"Unsupported report format: {format}")

                                        def :_aggregate_scan_data(self, scan_results: List[ScanResult]) -> Dict[str, Any]:
                                        """Aggregate data from multiple scan results"""
                                        all_vulnerabilities = []
                                        total_duration = timedelta()
                                        scan_types = set()
                                        targets = set()

                                            for :result in scan_results:
                                            all_vulnerabilities.extend(result.vulnerabilities)
                                            total_duration += result.duration
                                            scan_types.add(result.scan_type)
                                            targets.add(result.target)

                                            # Calculate statistics
                                            severity_counts = {}
                                                for :vuln in all_vulnerabilities:
                                                severity_counts[vuln.severity] = severity_counts.get(vuln.severity, 0) + 1

                                                # Calculate risk scores
                                                risk_scores = self._calculate_risk_scores(all_vulnerabilities)

                                            return {
                                            "vulnerabilities": all_vulnerabilities,
                                            "statistics": {
                                            "total_vulnerabilities": len(all_vulnerabilities),
                                            "severity_distribution": severity_counts,
                                            "total_scan_duration": total_duration,
                                            "scan_types": list(scan_types),
                                            "targets": list(targets),
                                            "risk_scores": risk_scores,
                                            "exploited_count": len([v for :v in all_vulnerabilities if :v.exploited]),
                                            "false_positive_count": len([v for :v in all_vulnerabilities if :v.false_positive])
                                            }
                                            }

                                                def :_calculate_risk_scores(self, vulnerabilities: List[Vulnerability]) -> Dict[str, float]:
                                                """Calculate various risk scores"""
                                                    if :not vulnerabilities:
                                                return {"overall_risk": 0.0, "technical_risk": 0.0, "business_risk": 0.0}

                                                # CVSS-based risk calculation
                                                cvss_scores = [v.cvss_score for :v in vulnerabilities if :v.cvss_score > 0]
                                                avg_cvss = sum(cvss_scores) / len(cvss_scores) if :cvss_scores else :0

                                                # Severity-based risk calculation
                                                severity_weights = {
                                                SeverityLevel.CRITICAL: 1.0,
                                                SeverityLevel.HIGH: 0.8,
                                                SeverityLevel.MEDIUM: 0.5,
                                                SeverityLevel.LOW: 0.2,
                                                SeverityLevel.INFO: 0.1
                                                }

                                                weighted_risk = sum(severity_weights[v.severity] for :v in vulnerabilities) / len(vulnerabilities)

                                                # Exploitation risk
                                                exploited_risk = len([v for :v in vulnerabilities if :v.exploited]) / len(vulnerabilities)

                                            return {
                                            "overall_risk": (avg_cvss + weighted_risk + exploited_risk) / 3,
                                            "technical_risk": avg_cvss,
                                            "business_risk": weighted_risk,
                                            "exploitation_risk": exploited_risk
                                            }

                                                def :_generate_visualizations(self, data: Dict[str, Any]) -> Dict[str, str]:
                                                """Generate various visualizations"""
                                                visualizations = {}

                                                # Severity distribution pie chart
                                                severity_data = data["statistics"]["severity_distribution"]
                                                    if :severity_data:
                                                    fig = go.Figure(data=[go.Pie(
                                                    labels=[s.value for :s in severity_data.keys()],
                                                    values=list(severity_data.values()),
                                                    marker_colors=[self.colors[s] for :s in severity_data.keys()]
                                                    )])
                                                    fig.update_layout(title="Vulnerability Severity Distribution")
                                                    visualizations["severity_pie"] = fig.to_html(full_html=False)

                                                    # Risk score radar chart
                                                    risk_scores = data["statistics"]["risk_scores"]
                                                        if :risk_scores:
                                                        fig = go.Figure()
                                                        fig.add_trace(go.Scatterpolar(
                                                        r=list(risk_scores.values()),
                                                        theta=list(risk_scores.keys()),
                                                        fill='toself',
                                                        name='Risk Scores'
                                                        ))
                                                        fig.update_layout(
                                                        polar=dict(radialaxis=dict(visible=True, range=[0, 1])),
                                                        showlegend=False,
                                                        title="Risk Assessment Radar Chart"
                                                        )
                                                        visualizations["risk_radar"] = fig.to_html(full_html=False)

                                                        # Timeline of vulnerabilities
                                                        vuln_dates = [v.discovery_date for :v in data["vulnerabilities"]]
                                                            if :vuln_dates:
                                                            fig = go.Figure()
                                                            fig.add_trace(go.Histogram(x=vuln_dates, nbinsx=20))
                                                            fig.update_layout(
                                                            title="Vulnerability Discovery Timeline",
                                                            xaxis_title="Discovery Date",
                                                            yaxis_title="Number of Vulnerabilities"
                                                            )
                                                            visualizations["timeline"] = fig.to_html(full_html=False)

                                                        return visualizations

                                                            def :_generate_executive_summary(self, data: Dict[str, Any]) -> Dict[str, Any]:
                                                            """Generate executive summary"""
                                                            stats = data["statistics"]
                                                            risk_scores = stats["risk_scores"]

                                                            # Determine overall risk level
                                                            overall_risk = risk_scores["overall_risk"]
                                                                if :overall_risk >= 0.7:
                                                                risk_level = "Critical"
                                                                    elif :overall_risk >= 0.5:
                                                                    risk_level = "High"
                                                                        elif :overall_risk >= 0.3:
                                                                        risk_level = "Medium"
                                                                            else:
                                                                            risk_level = "Low"

                                                                            # Key findings
                                                                            key_findings = []
                                                                                for :vuln in data["vulnerabilities"]:
                                                                                    if :vuln.severity in [SeverityLevel.CRITICAL, SeverityLevel.HIGH]:
                                                                                    key_findings.append({
                                                                                    "title": vuln.title,
                                                                                    "severity": vuln.severity.value,
                                                                                    "description": vuln.description[:100] + "..." if :len(vuln.description) > 100 else :vuln.description
                                                                                    })

                                                                                return {
                                                                                "risk_level": risk_level,
                                                                                "overall_risk_score": overall_risk,
                                                                                "total_vulnerabilities": stats["total_vulnerabilities"],
                                                                                "critical_high_count": sum(1 for :v in data["vulnerabilities"]
                                                                                    if :v.severity in [SeverityLevel.CRITICAL, SeverityLevel.HIGH]),
                                                                                    "key_findings": key_findings[:5],  # Top 5 findings
                                                                                    "recommendations": [
                                                                                    "Immediate remediation of critical and high-severity vulnerabilities",
                                                                                    "Implementation of security controls and monitoring",
                                                                                    "Regular security assessments and penetration testing",
                                                                                    "Security awareness training for :staff",
                                                                                    "Incident response plan development"
                                                                                    ]
                                                                                    }

                                                                                        def :_generate_technical_details(self, data: Dict[str, Any]) -> Dict[str, Any]:
                                                                                        """Generate technical details section"""
                                                                                    return {
                                                                                    "scan_coverage": {
                                                                                    "targets": data["statistics"]["targets"],
                                                                                    "scan_types": data["statistics"]["scan_types"],
                                                                                    "total_duration": str(data["statistics"]["total_scan_duration"])
                                                                                    },
                                                                                    "vulnerability_analysis": {
                                                                                    "by_severity": data["statistics"]["severity_distribution"],
                                                                                    "by_type": self._group_vulnerabilities_by_type(data["vulnerabilities"]),
                                                                                    "exploited_vulnerabilities": [v for :v in data["vulnerabilities"] if :v.exploited],
                                                                                    "false_positives": [v for :v in data["vulnerabilities"] if :v.false_positive]
                                                                                    },
                                                                                    "risk_assessment": data["statistics"]["risk_scores"]
                                                                                    }

                                                                                        def :_group_vulnerabilities_by_type(self, vulnerabilities: List[Vulnerability]) -> Dict[str, int]:
                                                                                        """Group vulnerabilities by type"""
                                                                                        type_counts = {}
                                                                                            for :vuln in vulnerabilities:
                                                                                            # Extract type from title or tags
                                                                                            vuln_type = "Other"
                                                                                                if :vuln.tags:
                                                                                                vuln_type = vuln.tags[0]
                                                                                                    elif :"SQL" in vuln.title or "injection" in vuln.title.lower():
                                                                                                    vuln_type = "SQL Injection"
                                                                                                        elif :"XSS" in vuln.title or "cross-site" in vuln.title.lower():
                                                                                                        vuln_type = "Cross-Site Scripting"
                                                                                                            elif :"authentication" in vuln.title.lower() or "auth" in vuln.title.lower():
                                                                                                            vuln_type = "Authentication"
                                                                                                                elif :"authorization" in vuln.title.lower():
                                                                                                                vuln_type = "Authorization"

                                                                                                                type_counts[vuln_type] = type_counts.get(vuln_type, 0) + 1

                                                                                                            return type_counts

                                                                                                                def :_generate_compliance_report(self, data: Dict[str, Any]) -> Dict[str, Any]:
                                                                                                                """Generate compliance report"""
                                                                                                                compliance_results = {}

                                                                                                                    for :framework_name, framework in self.compliance_frameworks.items():
                                                                                                                    # Map vulnerabilities to compliance requirements
                                                                                                                    requirement_coverage = {}
                                                                                                                        for :requirement in framework.requirements:
                                                                                                                        requirement_coverage[requirement] = []

                                                                                                                        # Simple mapping based on vulnerability titles and descriptions
                                                                                                                            for :vuln in data["vulnerabilities"]:
                                                                                                                            vuln_text = f"{vuln.title} {vuln.description}".lower()

                                                                                                                                for :requirement in framework.requirements:
                                                                                                                                req_keywords = requirement.lower().split()
                                                                                                                                    if :any(keyword in vuln_text for :keyword in req_keywords):
                                                                                                                                    requirement_coverage[requirement].append(vuln.id)

                                                                                                                                    # Calculate compliance percentage
                                                                                                                                    total_requirements = len(framework.requirements)
                                                                                                                                    covered_requirements = sum(1 for :reqs in requirement_coverage.values() if :reqs)
                                                                                                                                    compliance_percentage = (covered_requirements / total_requirements) * 100

                                                                                                                                    compliance_results[framework_name] = {
                                                                                                                                    "framework": framework.name,
                                                                                                                                    "version": framework.version,
                                                                                                                                    "compliance_percentage": compliance_percentage,
                                                                                                                                    "covered_requirements": covered_requirements,
                                                                                                                                    "total_requirements": total_requirements,
                                                                                                                                    "requirement_coverage": requirement_coverage
                                                                                                                                    }

                                                                                                                                return compliance_results

                                                                                                                                    def :_generate_remediation_plan(self, data: Dict[str, Any]) -> Dict[str, Any]:
                                                                                                                                    """Generate remediation plan"""
                                                                                                                                    # Group vulnerabilities by affected systems
                                                                                                                                    system_vulnerabilities = {}
                                                                                                                                        for :vuln in data["vulnerabilities"]:
                                                                                                                                            for :system in vuln.affected_systems:
                                                                                                                                                if :system not in system_vulnerabilities:
                                                                                                                                                system_vulnerabilities[system] = []
                                                                                                                                                system_vulnerabilities[system].append(vuln)

                                                                                                                                                # Create remediation timeline
                                                                                                                                                remediation_timeline = {
                                                                                                                                                "immediate": [],  # Critical vulnerabilities
                                                                                                                                                "short_term": [],  # High severity
                                                                                                                                                "medium_term": [],  # Medium severity
                                                                                                                                                "long_term": []   # Low severity
                                                                                                                                                }

                                                                                                                                                    for :vuln in data["vulnerabilities"]:
                                                                                                                                                        if :vuln.severity == SeverityLevel.CRITICAL:
                                                                                                                                                        remediation_timeline["immediate"].append(vuln)
                                                                                                                                                            elif :vuln.severity == SeverityLevel.HIGH:
                                                                                                                                                            remediation_timeline["short_term"].append(vuln)
                                                                                                                                                                elif :vuln.severity == SeverityLevel.MEDIUM:
                                                                                                                                                                remediation_timeline["medium_term"].append(vuln)
                                                                                                                                                                    else:
                                                                                                                                                                    remediation_timeline["long_term"].append(vuln)

                                                                                                                                                                return {
                                                                                                                                                                "system_vulnerabilities": system_vulnerabilities,
                                                                                                                                                                "remediation_timeline": remediation_timeline,
                                                                                                                                                                "estimated_effort": {
                                                                                                                                                                "immediate": len(remediation_timeline["immediate"]) * 2,  # hours
                                                                                                                                                                "short_term": len(remediation_timeline["short_term"]) * 4,
                                                                                                                                                                "medium_term": len(remediation_timeline["medium_term"]) * 8,
                                                                                                                                                                "long_term": len(remediation_timeline["long_term"]) * 16
                                                                                                                                                                }
                                                                                                                                                                }

                                                                                                                                                                    def :_generate_appendix(self, data: Dict[str, Any]) -> Dict[str, Any]:
                                                                                                                                                                    """Generate appendix with additional information"""
                                                                                                                                                                return {
                                                                                                                                                                "methodology": {
                                                                                                                                                                "scanning_approach": "Comprehensive penetration testing using industry-standard tools",
                                                                                                                                                                "tools_used": ["Nmap", "Metasploit", "Burp Suite", "OWASP ZAP", "Custom scripts"],
                                                                                                                                                                "testing_phases": ["Reconnaissance", "Scanning", "Exploitation", "Post-exploitation", "Reporting"]
                                                                                                                                                                },
                                                                                                                                                                "glossary": {
                                                                                                                                                                "CVSS": "Common Vulnerability Scoring System",
                                                                                                                                                                "CVE": "Common Vulnerabilities and Exposures",
                                                                                                                                                                "OWASP": "Open Web Application Security Project",
                                                                                                                                                                "NIST": "National Institute of Standards and Technology"
                                                                                                                                                                },
                                                                                                                                                                "references": [
                                                                                                                                                                "OWASP Testing Guide v4.0",
                                                                                                                                                                "NIST Cybersecurity Framework",
                                                                                                                                                                "ISO 27001 Information Security Management",
                                                                                                                                                                "MITRE ATT&CK Framework"
                                                                                                                                                                ]
                                                                                                                                                                }

                                                                                                                                                                    def :_generate_html_report(self, data: Dict[str, Any], template: str) -> str:
                                                                                                                                                                    """Generate HTML report"""
                                                                                                                                                                    html_template = """
                                                                                                                                                                    <!DOCTYPE html>
                                                                                                                                                                    <html lang="en">
                                                                                                                                                                    <head>
                                                                                                                                                                    <meta charset="UTF-8">
                                                                                                                                                                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                                                                                                                                                    <title>Penetration Testing Report</title>
                                                                                                                                                                    <style>
                                                                                                                                                                    body { font-family: Arial, sans-serif; margin: 40px; }
                                                                                                                                                                    .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; }
                                                                                                                                                                    .section { margin: 30px 0; }
                                                                                                                                                                    .vulnerability { border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 5px; }
                                                                                                                                                                    .critical { border-left: 5px solid #FF0000; }
                                                                                                                                                                    .high { border-left: 5px solid #FF6600; }
                                                                                                                                                                    .medium { border-left: 5px solid #FFCC00; }
                                                                                                                                                                    .low { border-left: 5px solid #00CC00; }
                                                                                                                                                                    .info { border-left: 5px solid #0066CC; }
                                                                                                                                                                    .visualization { margin: 20px 0; text-align: center; }
                                                                                                                                                                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                                                                                                                                                                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                                                                                                                                                                    th { background-color: #f2f2f2; }
                                                                                                                                                                    </style>
                                                                                                                                                                    </head>
                                                                                                                                                                    <body>
                                                                                                                                                                    <div class="header">
                                                                                                                                                                    <h1>Penetration Testing Report</h1>
                                                                                                                                                                    <p>Generated on {{ metadata.generated_at }}</p>
                                                                                                                                                                    </div>

                                                                                                                                                                    <div class="section">
                                                                                                                                                                    <h2>Executive Summary</h2>
                                                                                                                                                                    <p><strong>Overall Risk Level:</strong> {{ executive_summary.risk_level }}</p>
                                                                                                                                                                    <p><strong>Risk Score:</strong> {{ "%.2f"|format(executive_summary.overall_risk_score) }}</p>
                                                                                                                                                                    <p><strong>Total Vulnerabilities:</strong> {{ executive_summary.total_vulnerabilities }}</p>
                                                                                                                                                                    <p><strong>Critical/High Vulnerabilities:</strong> {{ executive_summary.critical_high_count }}</p>
                                                                                                                                                                    </div>

                                                                                                                                                                    <div class="section">
                                                                                                                                                                    <h2>Key Findings</h2>
                                                                                                                                                                    {% for :finding in executive_summary.key_findings %}
                                                                                                                                                                    <div class="vulnerability {{ finding.severity.lower() }}">
                                                                                                                                                                    <h3>{{ finding.title }}</h3>
                                                                                                                                                                    <p><strong>Severity:</strong> {{ finding.severity }}</p>
                                                                                                                                                                    <p>{{ finding.description }}</p>
                                                                                                                                                                    </div>
                                                                                                                                                                    {% endfor %}
                                                                                                                                                                    </div>

                                                                                                                                                                    <div class="section">
                                                                                                                                                                    <h2>Visualizations</h2>
                                                                                                                                                                    {% for :viz_name, viz_html in visualizations.items() %}
                                                                                                                                                                    <div class="visualization">
                                                                                                                                                                    {{ viz_html | safe }}
                                                                                                                                                                    </div>
                                                                                                                                                                    {% endfor %}
                                                                                                                                                                    </div>

                                                                                                                                                                    <div class="section">
                                                                                                                                                                    <h2>Vulnerabilities</h2>
                                                                                                                                                                    {% for :vuln in vulnerabilities %}
                                                                                                                                                                    <div class="vulnerability {{ vuln.severity.value.lower() }}">
                                                                                                                                                                    <h3>{{ vuln.title }}</h3>
                                                                                                                                                                    <p><strong>Severity:</strong> {{ vuln.severity.value }}</p>
                                                                                                                                                                    <p><strong>CVSS Score:</strong> {{ vuln.cvss_score }}</p>
                                                                                                                                                                    <p><strong>Description:</strong> {{ vuln.description }}</p>
                                                                                                                                                                    <p><strong>Remediation:</strong> {{ vuln.remediation }}</p>
                                                                                                                                                                    </div>
                                                                                                                                                                    {% endfor %}
                                                                                                                                                                    </div>
                                                                                                                                                                    </body>
                                                                                                                                                                    </html>
                                                                                                                                                                    """

                                                                                                                                                                    template_obj = Template(html_template)
                                                                                                                                                                return template_obj.render(**data)

                                                                                                                                                                    def :_generate_json_report(self, data: Dict[str, Any]) -> str:
                                                                                                                                                                    """Generate JSON report"""
                                                                                                                                                                return json.dumps(data, indent=2, default=str)

                                                                                                                                                                    def :_generate_xml_report(self, data: Dict[str, Any]) -> str:
                                                                                                                                                                    """Generate XML report"""
                                                                                                                                                                    root = ET.Element("penetration_test_report")

                                                                                                                                                                    # Add metadata
                                                                                                                                                                    metadata = ET.SubElement(root, "metadata")
                                                                                                                                                                        for :key, value in data["metadata"].items():
                                                                                                                                                                        elem = ET.SubElement(metadata, key)
                                                                                                                                                                        elem.text = str(value)

                                                                                                                                                                        # Add executive summary
                                                                                                                                                                        exec_summary = ET.SubElement(root, "executive_summary")
                                                                                                                                                                            for :key, value in data["executive_summary"].items():
                                                                                                                                                                                if :isinstance(value, list):
                                                                                                                                                                                elem = ET.SubElement(exec_summary, key)
                                                                                                                                                                                    for :item in value:
                                                                                                                                                                                        if :isinstance(item, dict):
                                                                                                                                                                                        item_elem = ET.SubElement(elem, "item")
                                                                                                                                                                                            for :k, v in item.items():
                                                                                                                                                                                            sub_elem = ET.SubElement(item_elem, k)
                                                                                                                                                                                            sub_elem.text = str(v)
                                                                                                                                                                                                else:
                                                                                                                                                                                                item_elem = ET.SubElement(elem, "item")
                                                                                                                                                                                                item_elem.text = str(item)
                                                                                                                                                                                                    else:
                                                                                                                                                                                                    elem = ET.SubElement(exec_summary, key)
                                                                                                                                                                                                    elem.text = str(value)

                                                                                                                                                                                                    # Add vulnerabilities
                                                                                                                                                                                                    vulns = ET.SubElement(root, "vulnerabilities")
                                                                                                                                                                                                        for :vuln in data["vulnerabilities"]:
                                                                                                                                                                                                        vuln_elem = ET.SubElement(vulns, "vulnerability")
                                                                                                                                                                                                            for :key, value in asdict(vuln).items():
                                                                                                                                                                                                            elem = ET.SubElement(vuln_elem, key)
                                                                                                                                                                                                            elem.text = str(value)

                                                                                                                                                                                                        return ET.tostring(root, encoding='unicode')

                                                                                                                                                                                                            def :_generate_csv_report(self, data: Dict[str, Any]) -> str:
                                                                                                                                                                                                            """Generate CSV report"""
                                                                                                                                                                                                            output = []

                                                                                                                                                                                                            # Add vulnerabilities
                                                                                                                                                                                                            output.append("ID,Title,Severity,CVSS Score,Description,Remediation")
                                                                                                                                                                                                                for :vuln in data["vulnerabilities"]:
                                                                                                                                                                                                                output.append(f'"{vuln.id}","{vuln.title}","{vuln.severity.value}",{vuln.cvss_score},"{vuln.description}","{vuln.remediation}"')

                                                                                                                                                                                                            return "\n".join(output)

                                                                                                                                                                                                                def :_generate_markdown_report(self, data: Dict[str, Any]) -> str:
                                                                                                                                                                                                                """Generate Markdown report"""
                                                                                                                                                                                                                md_lines = []

                                                                                                                                                                                                                # Header
                                                                                                                                                                                                                md_lines.append("# Penetration Testing Report")
                                                                                                                                                                                                                md_lines.append(f"Generated on {data['metadata']['generated_at']}")
                                                                                                                                                                                                                md_lines.append("")

                                                                                                                                                                                                                # Executive Summary
                                                                                                                                                                                                                md_lines.append("## Executive Summary")
                                                                                                                                                                                                                summary = data["executive_summary"]
                                                                                                                                                                                                                md_lines.append(f"- **Risk Level:** {summary['risk_level']}")
                                                                                                                                                                                                                md_lines.append(f"- **Risk Score:** {summary['overall_risk_score']:.2f}")
                                                                                                                                                                                                                md_lines.append(f"- **Total Vulnerabilities:** {summary['total_vulnerabilities']}")
                                                                                                                                                                                                                md_lines.append(f"- **Critical/High Vulnerabilities:** {summary['critical_high_count']}")
                                                                                                                                                                                                                md_lines.append("")

                                                                                                                                                                                                                # Key Findings
                                                                                                                                                                                                                md_lines.append("## Key Findings")
                                                                                                                                                                                                                    for :finding in summary["key_findings"]:
                                                                                                                                                                                                                    md_lines.append(f"### {finding['title']}")
                                                                                                                                                                                                                    md_lines.append(f"**Severity:** {finding['severity']}")
                                                                                                                                                                                                                    md_lines.append(f"**Description:** {finding['description']}")
                                                                                                                                                                                                                    md_lines.append("")

                                                                                                                                                                                                                    # Vulnerabilities
                                                                                                                                                                                                                    md_lines.append("## Vulnerabilities")
                                                                                                                                                                                                                        for :vuln in data["vulnerabilities"]:
                                                                                                                                                                                                                        md_lines.append(f"### {vuln.title}")
                                                                                                                                                                                                                        md_lines.append(f"**Severity:** {vuln.severity.value}")
                                                                                                                                                                                                                        md_lines.append(f"**CVSS Score:** {vuln.cvss_score}")
                                                                                                                                                                                                                        md_lines.append(f"**Description:** {vuln.description}")
                                                                                                                                                                                                                        md_lines.append(f"**Remediation:** {vuln.remediation}")
                                                                                                                                                                                                                        md_lines.append("")

                                                                                                                                                                                                                    return "\n".join(md_lines)

                                                                                                                                                                                                                        def :save_report(self, report_content: str, filename: str, format: ReportFormat):
                                                                                                                                                                                                                        """Save report to file"""
                                                                                                                                                                                                                        file_path = self.output_dir / f"{filename}.{format.value}"

                                                                                                                                                                                                                        with open(file_path, 'w', encoding='utf-8') as f:
                                                                                                                                                                                                                        f.write(report_content)

                                                                                                                                                                                                                        logger.info(f"Report saved to: {file_path}")
                                                                                                                                                                                                                    return str(file_path)

                                                                                                                                                                                                                        def :generate_dashboard_data(self, scan_results: List[ScanResult]) -> Dict[str, Any]:
                                                                                                                                                                                                                        """Generate data for :real-time dashboard"""
                                                                                                                                                                                                                        aggregated_data = self._aggregate_scan_data(scan_results)

                                                                                                                                                                                                                    return {
                                                                                                                                                                                                                    "summary": {
                                                                                                                                                                                                                    "total_vulnerabilities": aggregated_data["statistics"]["total_vulnerabilities"],
                                                                                                                                                                                                                    "risk_score": aggregated_data["statistics"]["risk_scores"]["overall_risk"],
                                                                                                                                                                                                                    "critical_count": aggregated_data["statistics"]["severity_distribution"].get(SeverityLevel.CRITICAL, 0),
                                                                                                                                                                                                                    "high_count": aggregated_data["statistics"]["severity_distribution"].get(SeverityLevel.HIGH, 0)
                                                                                                                                                                                                                    },
                                                                                                                                                                                                                    "trends": {
                                                                                                                                                                                                                    "vulnerabilities_over_time": self._calculate_trends(scan_results),
                                                                                                                                                                                                                    "risk_score_trend": self._calculate_risk_trends(scan_results)
                                                                                                                                                                                                                    },
                                                                                                                                                                                                                    "top_vulnerabilities": sorted(
                                                                                                                                                                                                                    aggregated_data["vulnerabilities"],
                                                                                                                                                                                                                    key=lambda x: x.cvss_score,
                                                                                                                                                                                                                    reverse=True
                                                                                                                                                                                                                    )[:10]
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                        def :_calculate_trends(self, scan_results: List[ScanResult]) -> List[Dict[str, Any]]:
                                                                                                                                                                                                                        """Calculate vulnerability trends over time"""
                                                                                                                                                                                                                        trends = []
                                                                                                                                                                                                                            for :result in scan_results:
                                                                                                                                                                                                                            trends.append({
                                                                                                                                                                                                                            "date": result.start_time.isoformat(),
                                                                                                                                                                                                                            "vulnerability_count": len(result.vulnerabilities),
                                                                                                                                                                                                                            "scan_type": result.scan_type
                                                                                                                                                                                                                            })
                                                                                                                                                                                                                        return trends

                                                                                                                                                                                                                            def :_calculate_risk_trends(self, scan_results: List[ScanResult]) -> List[Dict[str, Any]]:
                                                                                                                                                                                                                            """Calculate risk score trends over time"""
                                                                                                                                                                                                                            trends = []
                                                                                                                                                                                                                                for :result in scan_results:
                                                                                                                                                                                                                                    if :result.vulnerabilities:
                                                                                                                                                                                                                                    avg_cvss = sum(v.cvss_score for :v in result.vulnerabilities) / len(result.vulnerabilities)
                                                                                                                                                                                                                                    trends.append({
                                                                                                                                                                                                                                    "date": result.start_time.isoformat(),
                                                                                                                                                                                                                                    "risk_score": avg_cvss,
                                                                                                                                                                                                                                    "scan_type": result.scan_type
                                                                                                                                                                                                                                    })
                                                                                                                                                                                                                                return trends


                                                                                                                                                                                                                                # Example usage
                                                                                                                                                                                                                                    if :__name__ == "__main__":
                                                                                                                                                                                                                                    # Create sample scan results
                                                                                                                                                                                                                                    sample_vulns = [
                                                                                                                                                                                                                                    Vulnerability(
                                                                                                                                                                                                                                    id="VULN-001",
                                                                                                                                                                                                                                    title="SQL Injection in Login Form",
                                                                                                                                                                                                                                    description="The login form is vulnerable to SQL injection attacks",
                                                                                                                                                                                                                                    severity=SeverityLevel.CRITICAL,
                                                                                                                                                                                                                                    cvss_score=9.8,
                                                                                                                                                                                                                                    cvss_vector="CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
                                                                                                                                                                                                                                    affected_systems=["web-application"],
                                                                                                                                                                                                                                    discovery_date=datetime.now(),
                                                                                                                                                                                                                                    remediation="Use parameterized queries and input validation",
                                                                                                                                                                                                                                    references=["https://owasp.org/www-community/attacks/SQL_Injection"],
                                                                                                                                                                                                                                    tags=["sql-injection", "authentication"]
                                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                                    Vulnerability(
                                                                                                                                                                                                                                    id="VULN-002",
                                                                                                                                                                                                                                    title="Cross-Site Scripting (XSS)",
                                                                                                                                                                                                                                    description="Reflected XSS vulnerability in search functionality",
                                                                                                                                                                                                                                    severity=SeverityLevel.HIGH,
                                                                                                                                                                                                                                    cvss_score=7.2,
                                                                                                                                                                                                                                    cvss_vector="CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:L/A:N",
                                                                                                                                                                                                                                    affected_systems=["web-application"],
                                                                                                                                                                                                                                    discovery_date=datetime.now(),
                                                                                                                                                                                                                                    remediation="Implement proper output encoding",
                                                                                                                                                                                                                                    references=["https://owasp.org/www-community/attacks/xss/"],
                                                                                                                                                                                                                                    tags=["xss", "input-validation"]
                                                                                                                                                                                                                                    )
                                                                                                                                                                                                                                    ]

                                                                                                                                                                                                                                    sample_results = [
                                                                                                                                                                                                                                    ScanResult(
                                                                                                                                                                                                                                    scan_id="SCAN-001",
                                                                                                                                                                                                                                    scan_type="Web Application",
                                                                                                                                                                                                                                    target="https://example.com",
                                                                                                                                                                                                                                    start_time=datetime.now() - timedelta(hours=2),
                                                                                                                                                                                                                                    end_time=datetime.now() - timedelta(hours=1),
                                                                                                                                                                                                                                    duration=timedelta(hours=1),
                                                                                                                                                                                                                                    vulnerabilities=sample_vulns,
                                                                                                                                                                                                                                    statistics={"total_requests": 1000, "vulnerabilities_found": 2},
                                                                                                                                                                                                                                    raw_data={}
                                                                                                                                                                                                                                    )
                                                                                                                                                                                                                                    ]

                                                                                                                                                                                                                                    # Generate report
                                                                                                                                                                                                                                    reporter = AdvancedReporting()
                                                                                                                                                                                                                                    report_content = reporter.generate_report(sample_results, ReportFormat.HTML)

                                                                                                                                                                                                                                    # Save report
                                                                                                                                                                                                                                    reporter.save_report(report_content, "penetration_test_report", ReportFormat.HTML)

                                                                                                                                                                                                                                    print("Report generated successfully!")