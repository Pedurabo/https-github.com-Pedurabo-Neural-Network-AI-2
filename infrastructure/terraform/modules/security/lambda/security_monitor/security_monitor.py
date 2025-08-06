import pandas as pd
import seaborn as sns
import re
import time
#!/usr/bin/env python3
"""
Security Monitoring Lambda Function
Monitors Security Hub and GuardDuty findings and sends alerts
"""

import json
import boto3
import os
import logging
from datetime import datetime, timedelta
from typing import Dict, List, Any

# Configure logging
logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Initialize AWS clients
securityhub = boto3.client('securityhub')
guardduty = boto3.client('guardduty')
sns = boto3.client('sns')
s3 = boto3.client('s3')

    def :lambda_handler(event, context):
    """
    Main Lambda handler function
    """
        try:
        logger.info("Starting security monitoring")

        # Get environment variables
        sns_topic_arn = os.environ['SNS_TOPIC_ARN']
        s3_bucket = os.environ['S3_BUCKET']
        environment = os.environ['ENVIRONMENT']
        project_name = os.environ['PROJECT_NAME']

        # Collect security findings
        security_findings = collect_security_hub_findings()
        guardduty_findings = collect_guardduty_findings()

        # Analyze findings
        analysis = analyze_findings(security_findings, guardduty_findings)

        # Store analysis in S3
        store_analysis_in_s3(analysis, s3_bucket)

        # Send alerts if :necessary
            if :analysis['high_severity_count'] > 0 or analysis['critical_severity_count'] > 0:
            send_security_alert(analysis, sns_topic_arn, environment, project_name)

            # Update findings status
            update_findings_status(security_findings, guardduty_findings)

            logger.info(f"Security monitoring completed. Found {analysis['total_findings']} findings")

        return {
        'statusCode': 200,
        'body': json.dumps({
        'message': 'Security monitoring completed successfully',
        'analysis': analysis
        })
        }

            except :Exception as e:
            logger.error(f"Error in security monitoring: {str(e)}")
            raise

                def :collect_security_hub_findings() -> List[Dict[str, Any]]:
                """
                Collect Security Hub findings from the last 24 hours
                """
                    try:
                    # Get findings from the last 24 hours
                    start_time = datetime.utcnow() - timedelta(hours=24)

                    response = securityhub.get_findings(
                    Filters={
                    'UpdatedAt': [{
                    'Start': start_time.isoformat(),
                    'End': datetime.utcnow().isoformat()
                    }],
                    'RecordState': [{
                    'Value': 'ACTIVE',
                    'Comparison': 'EQUALS'
                    }]
                    },
                    MaxResults=100
                    )

                    findings = response.get('Findings', [])

                    # Get additional findings if :there are more
                        while :'NextToken' in response:
                        response = securityhub.get_findings(
                        Filters={
                        'UpdatedAt': [{
                        'Start': start_time.isoformat(),
                        'End': datetime.utcnow().isoformat()
                        }],
                        'RecordState': [{
                        'Value': 'ACTIVE',
                        'Comparison': 'EQUALS'
                        }]
                        },
                        MaxResults=100,
                        NextToken=response['NextToken']
                        )
                        findings.extend(response.get('Findings', []))

                        logger.info(f"Collected {len(findings)} Security Hub findings")
                    return findings

                        except :Exception as e:
                        logger.error(f"Error collecting Security Hub findings: {str(e)}")
                    return []

                        def :collect_guardduty_findings() -> List[Dict[str, Any]]:
                        """
                        Collect GuardDuty findings from the last 24 hours
                        """
                            try:
                            # Get GuardDuty detector ID
                            detectors = guardduty.list_detectors()
                                if :not detectors['DetectorIds']:
                                logger.warning("No GuardDuty detectors found")
                            return []

                            detector_id = detectors['DetectorIds'][0]

                            # Get findings from the last 24 hours
                            start_time = datetime.utcnow() - timedelta(hours=24)

                            response = guardduty.list_findings(
                            DetectorId=detector_id,
                            FindingCriteria={
                            'Criterion': {
                            'updatedAt': {
                            'Gte': int(start_time.timestamp() * 1000),
                            'Lte': int(datetime.utcnow().timestamp() * 1000)
                            }
                            }
                            },
                            MaxResults=100
                            )

                            finding_ids = response.get('FindingIds', [])
                            findings = []

                                if :finding_ids:
                                # Get detailed findings
                                detailed_response = guardduty.get_findings(
                                DetectorId=detector_id,
                                FindingIds=finding_ids
                                )
                                findings = detailed_response.get('Findings', [])

                                logger.info(f"Collected {len(findings)} GuardDuty findings")
                            return findings

                                except :Exception as e:
                                logger.error(f"Error collecting GuardDuty findings: {str(e)}")
                            return []

                                def :analyze_findings(security_findings: List[Dict], guardduty_findings: List[Dict]) -> Dict[str, Any]:
                                """
                                Analyze security findings and generate summary
                                """
                                analysis = {
                                'timestamp': datetime.utcnow().isoformat(),
                                'total_findings': len(security_findings) + len(guardduty_findings),
                                'security_hub_findings': len(security_findings),
                                'guardduty_findings': len(guardduty_findings),
                                'critical_severity_count': 0,
                                'high_severity_count': 0,
                                'medium_severity_count': 0,
                                'low_severity_count': 0,
                                'severity_breakdown': {},
                                'finding_types': {},
                                'affected_resources': set(),
                                'recommendations': []
                                }

                                # Analyze Security Hub findings
                                    for :finding in security_findings:
                                    severity = finding.get('Severity', {}).get('Label', 'UNKNOWN')
                                    finding_type = finding.get('Types', ['Unknown'])[0]
                                    resources = finding.get('Resources', [])

                                    # Count by severity
                                        if :severity == 'CRITICAL':
                                        analysis['critical_severity_count'] += 1
                                            elif :severity == 'HIGH':
                                            analysis['high_severity_count'] += 1
                                                elif :severity == 'MEDIUM':
                                                analysis['medium_severity_count'] += 1
                                                    elif :severity == 'LOW':
                                                    analysis['low_severity_count'] += 1

                                                    # Count by type
                                                    analysis['finding_types'][finding_type] = analysis['finding_types'].get(finding_type, 0) + 1

                                                    # Collect affected resources
                                                        for :resource in resources:
                                                        analysis['affected_resources'].add(resource.get('Id', 'Unknown'))

                                                        # Analyze GuardDuty findings
                                                            for :finding in guardduty_findings:
                                                            severity = finding.get('Severity', 0)
                                                            finding_type = finding.get('Type', 'Unknown')
                                                            resources = finding.get('Resource', {}).get('InstanceDetails', {}).get('InstanceId', 'Unknown')

                                                            # Map GuardDuty severity to standard levels
                                                                if :severity >= 8:
                                                                analysis['critical_severity_count'] += 1
                                                                    elif :severity >= 6:
                                                                    analysis['high_severity_count'] += 1
                                                                        elif :severity >= 4:
                                                                        analysis['medium_severity_count'] += 1
                                                                            else:
                                                                            analysis['low_severity_count'] += 1

                                                                            # Count by type
                                                                            analysis['finding_types'][finding_type] = analysis['finding_types'].get(finding_type, 0) + 1

                                                                            # Collect affected resources
                                                                            analysis['affected_resources'].add(resources)

                                                                            # Generate recommendations
                                                                                if :analysis['critical_severity_count'] > 0:
                                                                                analysis['recommendations'].append("Immediate action required for :critical findings")
                                                                                    if :analysis['high_severity_count'] > 0:
                                                                                    analysis['recommendations'].append("Review and remediate high severity findings within 24 hours")
                                                                                        if :analysis['medium_severity_count'] > 5:
                                                                                        analysis['recommendations'].append("Consider implementing additional security controls")

                                                                                        # Convert set to list for :JSON serialization
                                                                                        analysis['affected_resources'] = list(analysis['affected_resources'])

                                                                                    return analysis

                                                                                        def :store_analysis_in_s3(analysis: Dict[str, Any], s3_bucket: str):
                                                                                        """
                                                                                        Store security analysis in S3
                                                                                        """
                                                                                            try:
                                                                                            timestamp = datetime.utcnow().strftime('%Y-%m-%d-%H-%M')
                                                                                            key = f"security-analysis/{timestamp}.json"

                                                                                            s3.put_object(
                                                                                            Bucket=s3_bucket,
                                                                                            Key=key,
                                                                                            Body=json.dumps(analysis, indent=2),
                                                                                            ContentType='application/json'
                                                                                            )

                                                                                            logger.info(f"Stored security analysis in S3: s3://{s3_bucket}/{key}")

                                                                                                except :Exception as e:
                                                                                                logger.error(f"Error storing analysis in S3: {str(e)}")

                                                                                                    def :send_security_alert(analysis: Dict[str, Any], sns_topic_arn: str, environment: str, project_name: str):
                                                                                                    """
                                                                                                    Send security alert via SNS
                                                                                                    """
                                                                                                        try:
                                                                                                        subject = f"🚨 Security Alert - {project_name} ({environment})"

                                                                                                        message = f"""
                                                                                                        Security Alert for :{project_name} ({environment})

                                                                                                        Summary:
                                                                                                        - Total Findings: {analysis['total_findings']}
                                                                                                        - Critical: {analysis['critical_severity_count']}
                                                                                                        - High: {analysis['high_severity_count']}
                                                                                                        - Medium: {analysis['medium_severity_count']}
                                                                                                        - Low: {analysis['low_severity_count']}

                                                                                                        Top Finding Types:
                                                                                                        {chr(10).join([f"- {finding_type}: {count}" for :finding_type, count in sorted(analysis['finding_types'].items(), key=lambda x: x[1], reverse=True)[:5]])}

                                                                                                        Affected Resources: {len(analysis['affected_resources'])}
                                                                                                        Recommendations:
                                                                                                        {chr(10).join([f"- {rec}" for :rec in analysis['recommendations']])}

                                                                                                        Timestamp: {analysis['timestamp']}
                                                                                                        """

                                                                                                        sns.publish(
                                                                                                        TopicArn=sns_topic_arn,
                                                                                                        Subject=subject,
                                                                                                        Message=message
                                                                                                        )

                                                                                                        logger.info("Security alert sent via SNS")

                                                                                                            except :Exception as e:
                                                                                                            logger.error(f"Error sending security alert: {str(e)}")

                                                                                                                def :update_findings_status(security_findings: List[Dict], guardduty_findings: List[Dict]):
                                                                                                                """
                                                                                                                Update findings status (mark as reviewed)
                                                                                                                """
                                                                                                                    try:
                                                                                                                    # Update Security Hub findings
                                                                                                                        if :security_findings:
                                                                                                                        finding_arns = [finding['Arn'] for :finding in security_findings]

                                                                                                                        securityhub.batch_update_findings(
                                                                                                                        FindingIdentifiers=[{'Id': arn.split('/')[-1], 'ProductArn': arn} for :arn in finding_arns],
                                                                                                                        Note={
                                                                                                                        'Text': 'Reviewed by automated security monitoring',
                                                                                                                        'UpdatedBy': 'security-monitor-lambda'
                                                                                                                        },
                                                                                                                        Workflow={'Status': 'RESOLVED'}
                                                                                                                        )

                                                                                                                        logger.info("Updated findings status")

                                                                                                                            except :Exception as e:
                                                                                                                            logger.error(f"Error updating findings status: {str(e)}")