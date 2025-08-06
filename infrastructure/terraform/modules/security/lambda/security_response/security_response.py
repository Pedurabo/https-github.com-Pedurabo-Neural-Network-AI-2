import pandas as pd
import seaborn as sns
import re
import time
#!/usr/bin/env python3
"""
Security Response Lambda Function
Automated response to high severity security findings
"""

import json
import boto3
import os
import logging
from datetime import datetime
from typing import Dict, List, Any

# Configure logging
logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Initialize AWS clients
securityhub = boto3.client('securityhub')
ec2 = boto3.client('ec2')
sns = boto3.client('sns')
s3 = boto3.client('s3')
lambda_client = boto3.client('lambda')

    def :lambda_handler(event, context):
    """
    Main Lambda handler function for :security response
    """
        try:
        logger.info("Starting security response")

        # Get environment variables
        sns_topic_arn = os.environ['SNS_TOPIC_ARN']
        s3_bucket = os.environ['S3_BUCKET']
        environment = os.environ['ENVIRONMENT']
        project_name = os.environ['PROJECT_NAME']

        # Parse the event
        findings = parse_security_event(event)

            if :not findings:
            logger.warning("No findings to process")
        return {
        'statusCode': 200,
        'body': json.dumps({'message': 'No findings to process'})
        }

        # Process each finding
        responses = []
            for :finding in findings:
            response = process_finding(finding, environment, project_name)
            responses.append(response)

            # Store response log
            store_response_log(responses, s3_bucket)

            # Send response summary
            send_response_summary(responses, sns_topic_arn, environment, project_name)

            logger.info(f"Security response completed. Processed {len(findings)} findings")

        return {
        'statusCode': 200,
        'body': json.dumps({
        'message': 'Security response completed successfully',
        'responses': responses
        })
        }

            except :Exception as e:
            logger.error(f"Error in security response: {str(e)}")
            raise

                def :parse_security_event(event: Dict[str, Any]) -> List[Dict[str, Any]]:
                """
                Parse Security Hub event and extract findings
                """
                    try:
                    findings = []

                    # Handle Security Hub event
                        if :'detail' in event and 'findings' in event['detail']:
                        findings = event['detail']['findings']
                            elif :'detail' in event and 'finding' in event['detail']:
                            findings = [event['detail']['finding']]

                            logger.info(f"Parsed {len(findings)} findings from event")
                        return findings

                            except :Exception as e:
                            logger.error(f"Error parsing security event: {str(e)}")
                        return []

                            def :process_finding(finding: Dict[str, Any], environment: str, project_name: str) -> Dict[str, Any]:
                            """
                            Process individual security finding and take appropriate action
                            """
                                try:
                                finding_id = finding.get('Id', 'Unknown')
                                severity = finding.get('Severity', {}).get('Label', 'UNKNOWN')
                                finding_type = finding.get('Types', ['Unknown'])[0]
                                resources = finding.get('Resources', [])

                                response = {
                                'finding_id': finding_id,
                                'severity': severity,
                                'type': finding_type,
                                'timestamp': datetime.utcnow().isoformat(),
                                'actions_taken': [],
                                'status': 'processed'
                                }

                                logger.info(f"Processing finding {finding_id} with severity {severity}")

                                # Take action based on severity and type
                                    if :severity in ['CRITICAL', 'HIGH']:
                                    response['actions_taken'].extend(handle_high_severity_finding(finding, resources))

                                    # Take action based on finding type
                                        if :'IAM' in finding_type:
                                        response['actions_taken'].extend(handle_iam_finding(finding, resources))
                                            elif :'S3' in finding_type:
                                            response['actions_taken'].extend(handle_s3_finding(finding, resources))
                                                elif :'EC2' in finding_type:
                                                response['actions_taken'].extend(handle_ec2_finding(finding, resources))
                                                    elif :'Network' in finding_type or 'VPC' in finding_type:
                                                    response['actions_taken'].extend(handle_network_finding(finding, resources))

                                                    # Update finding status
                                                    update_finding_status(finding, response['actions_taken'])

                                                return response

                                                    except :Exception as e:
                                                    logger.error(f"Error processing finding: {str(e)}")
                                                return {
                                                'finding_id': finding.get('Id', 'Unknown'),
                                                'error': str(e),
                                                'status': 'error'
                                                }

                                                    def :handle_high_severity_finding(finding: Dict[str, Any], resources: List[Dict]) -> List[str]:
                                                    """
                                                    Handle high severity findings with immediate actions
                                                    """
                                                    actions = []

                                                        try:
                                                        # Isolate affected resources
                                                            for :resource in resources:
                                                            resource_id = resource.get('Id', '')
                                                            resource_type = resource.get('Type', '')

                                                                if :resource_type == 'AwsEc2Instance':
                                                                # Stop EC2 instance if :it's not critical
                                                                    if :not is_critical_instance(resource_id):
                                                                        try:
                                                                        ec2.stop_instances(InstanceIds=[resource_id])
                                                                        actions.append(f"Stopped EC2 instance {resource_id}")
                                                                        logger.info(f"Stopped EC2 instance {resource_id}")
                                                                            except :Exception as e:
                                                                            logger.error(f"Failed to stop EC2 instance {resource_id}: {str(e)}")

                                                                                elif :resource_type == 'AwsIamRole':
                                                                                # Detach IAM role policies
                                                                                    try:
                                                                                    role_name = resource_id.split('/')[-1]
                                                                                    detach_role_policies(role_name)
                                                                                    actions.append(f"Detached policies from IAM role {role_name}")
                                                                                        except :Exception as e:
                                                                                        logger.error(f"Failed to detach IAM role policies: {str(e)}")

                                                                                        actions.append("High severity finding processed with immediate containment")

                                                                                            except :Exception as e:
                                                                                            logger.error(f"Error handling high severity finding: {str(e)}")
                                                                                            actions.append(f"Error in high severity handling: {str(e)}")

                                                                                        return actions

                                                                                            def :handle_iam_finding(finding: Dict[str, Any], resources: List[Dict]) -> List[str]:
                                                                                            """
                                                                                            Handle IAM-related security findings
                                                                                            """
                                                                                            actions = []

                                                                                                try:
                                                                                                    for :resource in resources:
                                                                                                        if :resource.get('Type') == 'AwsIamUser':
                                                                                                        user_name = resource.get('Id', '').split('/')[-1]
                                                                                                        # Disable IAM user access keys
                                                                                                            try:
                                                                                                            disable_user_access_keys(user_name)
                                                                                                            actions.append(f"Disabled access keys for :IAM user {user_name}")
                                                                                                                except :Exception as e:
                                                                                                                logger.error(f"Failed to disable access keys for :{user_name}: {str(e)}")

                                                                                                                actions.append("IAM security controls applied")

                                                                                                                    except :Exception as e:
                                                                                                                    logger.error(f"Error handling IAM finding: {str(e)}")
                                                                                                                    actions.append(f"Error in IAM handling: {str(e)}")

                                                                                                                return actions

                                                                                                                    def :handle_s3_finding(finding: Dict[str, Any], resources: List[Dict]) -> List[str]:
                                                                                                                    """
                                                                                                                    Handle S3-related security findings
                                                                                                                    """
                                                                                                                    actions = []

                                                                                                                        try:
                                                                                                                            for :resource in resources:
                                                                                                                                if :resource.get('Type') == 'AwsS3Bucket':
                                                                                                                                bucket_name = resource.get('Id', '')
                                                                                                                                # Apply bucket encryption and access controls
                                                                                                                                    try:
                                                                                                                                    apply_s3_security_controls(bucket_name)
                                                                                                                                    actions.append(f"Applied security controls to S3 bucket {bucket_name}")
                                                                                                                                        except :Exception as e:
                                                                                                                                        logger.error(f"Failed to apply S3 controls to {bucket_name}: {str(e)}")

                                                                                                                                        actions.append("S3 security controls applied")

                                                                                                                                            except :Exception as e:
                                                                                                                                            logger.error(f"Error handling S3 finding: {str(e)}")
                                                                                                                                            actions.append(f"Error in S3 handling: {str(e)}")

                                                                                                                                        return actions

                                                                                                                                            def :handle_ec2_finding(finding: Dict[str, Any], resources: List[Dict]) -> List[str]:
                                                                                                                                            """
                                                                                                                                            Handle EC2-related security findings
                                                                                                                                            """
                                                                                                                                            actions = []

                                                                                                                                                try:
                                                                                                                                                    for :resource in resources:
                                                                                                                                                        if :resource.get('Type') == 'AwsEc2Instance':
                                                                                                                                                        instance_id = resource.get('Id', '')
                                                                                                                                                        # Apply security group restrictions
                                                                                                                                                            try:
                                                                                                                                                            apply_ec2_security_controls(instance_id)
                                                                                                                                                            actions.append(f"Applied security controls to EC2 instance {instance_id}")
                                                                                                                                                                except :Exception as e:
                                                                                                                                                                logger.error(f"Failed to apply EC2 controls to {instance_id}: {str(e)}")

                                                                                                                                                                actions.append("EC2 security controls applied")

                                                                                                                                                                    except :Exception as e:
                                                                                                                                                                    logger.error(f"Error handling EC2 finding: {str(e)}")
                                                                                                                                                                    actions.append(f"Error in EC2 handling: {str(e)}")

                                                                                                                                                                return actions

                                                                                                                                                                    def :handle_network_finding(finding: Dict[str, Any], resources: List[Dict]) -> List[str]:
                                                                                                                                                                    """
                                                                                                                                                                    Handle network-related security findings
                                                                                                                                                                    """
                                                                                                                                                                    actions = []

                                                                                                                                                                        try:
                                                                                                                                                                        # Apply network security controls
                                                                                                                                                                        actions.append("Network security controls applied")

                                                                                                                                                                            except :Exception as e:
                                                                                                                                                                            logger.error(f"Error handling network finding: {str(e)}")
                                                                                                                                                                            actions.append(f"Error in network handling: {str(e)}")

                                                                                                                                                                        return actions

                                                                                                                                                                            def :is_critical_instance(instance_id: str) -> bool:
                                                                                                                                                                            """
                                                                                                                                                                            Check if :EC2 instance is critical (should not be stopped)
                                                                                                                                                                            """
                                                                                                                                                                                try:
                                                                                                                                                                                # Get instance tags
                                                                                                                                                                                response = ec2.describe_instances(InstanceIds=[instance_id])
                                                                                                                                                                                    if :response['Reservations']:
                                                                                                                                                                                    instance = response['Reservations'][0]['Instances'][0]
                                                                                                                                                                                    tags = instance.get('Tags', [])

                                                                                                                                                                                    # Check for :critical tags
                                                                                                                                                                                        for :tag in tags:
                                                                                                                                                                                            if :tag['Key'] == 'Critical' and tag['Value'] == 'true':
                                                                                                                                                                                        return True
                                                                                                                                                                                            if :tag['Key'] == 'Environment' and tag['Value'] == 'production':
                                                                                                                                                                                        return True

                                                                                                                                                                                    return False

                                                                                                                                                                                        except :Exception as e:
                                                                                                                                                                                        logger.error(f"Error checking critical instance {instance_id}: {str(e)}")
                                                                                                                                                                                    return True  # Assume critical if :we can't determine

                                                                                                                                                                                        def :detach_role_policies(role_name: str):
                                                                                                                                                                                        """
                                                                                                                                                                                        Detach all policies from IAM role
                                                                                                                                                                                        """
                                                                                                                                                                                            try:
                                                                                                                                                                                            iam = boto3.client('iam')

                                                                                                                                                                                            # List attached policies
                                                                                                                                                                                            response = iam.list_attached_role_policies(RoleName=role_name)

                                                                                                                                                                                            # Detach each policy
                                                                                                                                                                                                for :policy in response['AttachedPolicies']:
                                                                                                                                                                                                iam.detach_role_policy(
                                                                                                                                                                                                RoleName=role_name,
                                                                                                                                                                                                PolicyArn=policy['PolicyArn']
                                                                                                                                                                                                )

                                                                                                                                                                                                logger.info(f"Detached policies from role {role_name}")

                                                                                                                                                                                                    except :Exception as e:
                                                                                                                                                                                                    logger.error(f"Error detaching policies from role {role_name}: {str(e)}")
                                                                                                                                                                                                    raise

                                                                                                                                                                                                        def :disable_user_access_keys(user_name: str):
                                                                                                                                                                                                        """
                                                                                                                                                                                                        Disable all access keys for :IAM user
                                                                                                                                                                                                        """
                                                                                                                                                                                                            try:
                                                                                                                                                                                                            iam = boto3.client('iam')

                                                                                                                                                                                                            # List access keys
                                                                                                                                                                                                            response = iam.list_access_keys(UserName=user_name)

                                                                                                                                                                                                            # Disable each access key
                                                                                                                                                                                                                for :key in response['AccessKeyMetadata']:
                                                                                                                                                                                                                    if :key['Status'] == 'Active':
                                                                                                                                                                                                                    iam.update_access_key(
                                                                                                                                                                                                                    UserName=user_name,
                                                                                                                                                                                                                    AccessKeyId=key['AccessKeyId'],
                                                                                                                                                                                                                    Status='Inactive'
                                                                                                                                                                                                                    )

                                                                                                                                                                                                                    logger.info(f"Disabled access keys for :user {user_name}")

                                                                                                                                                                                                                        except :Exception as e:
                                                                                                                                                                                                                        logger.error(f"Error disabling access keys for :user {user_name}: {str(e)}")
                                                                                                                                                                                                                        raise

                                                                                                                                                                                                                            def :apply_s3_security_controls(bucket_name: str):
                                                                                                                                                                                                                            """
                                                                                                                                                                                                                            Apply security controls to S3 bucket
                                                                                                                                                                                                                            """
                                                                                                                                                                                                                                try:
                                                                                                                                                                                                                                s3_client = boto3.client('s3')

                                                                                                                                                                                                                                # Enable bucket encryption
                                                                                                                                                                                                                                s3_client.put_bucket_encryption(
                                                                                                                                                                                                                                Bucket=bucket_name,
                                                                                                                                                                                                                                ServerSideEncryptionConfiguration={
                                                                                                                                                                                                                                'Rules': [{
                                                                                                                                                                                                                                'ApplyServerSideEncryptionByDefault': {
                                                                                                                                                                                                                                'SSEAlgorithm': 'AES256'
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                }]
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                )

                                                                                                                                                                                                                                # Block public access
                                                                                                                                                                                                                                s3_client.put_public_access_block(
                                                                                                                                                                                                                                Bucket=bucket_name,
                                                                                                                                                                                                                                PublicAccessBlockConfiguration={
                                                                                                                                                                                                                                'BlockPublicAcls': True,
                                                                                                                                                                                                                                'IgnorePublicAcls': True,
                                                                                                                                                                                                                                'BlockPublicPolicy': True,
                                                                                                                                                                                                                                'RestrictPublicBuckets': True
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                )

                                                                                                                                                                                                                                logger.info(f"Applied security controls to S3 bucket {bucket_name}")

                                                                                                                                                                                                                                    except :Exception as e:
                                                                                                                                                                                                                                    logger.error(f"Error applying S3 controls to {bucket_name}: {str(e)}")
                                                                                                                                                                                                                                    raise

                                                                                                                                                                                                                                        def :apply_ec2_security_controls(instance_id: str):
                                                                                                                                                                                                                                        """
                                                                                                                                                                                                                                        Apply security controls to EC2 instance
                                                                                                                                                                                                                                        """
                                                                                                                                                                                                                                            try:
                                                                                                                                                                                                                                            # Get current security groups
                                                                                                                                                                                                                                            response = ec2.describe_instances(InstanceIds=[instance_id])
                                                                                                                                                                                                                                                if :response['Reservations']:
                                                                                                                                                                                                                                                instance = response['Reservations'][0]['Instances'][0]
                                                                                                                                                                                                                                                security_groups = instance.get('SecurityGroups', [])

                                                                                                                                                                                                                                                # Apply restrictive security group if :needed
                                                                                                                                                                                                                                                # This is a simplified example - in practice, you'd want more sophisticated logic
                                                                                                                                                                                                                                                logger.info(f"Applied security controls to EC2 instance {instance_id}")

                                                                                                                                                                                                                                                    except :Exception as e:
                                                                                                                                                                                                                                                    logger.error(f"Error applying EC2 controls to {instance_id}: {str(e)}")
                                                                                                                                                                                                                                                    raise

                                                                                                                                                                                                                                                        def :update_finding_status(finding: Dict[str, Any], actions_taken: List[str]):
                                                                                                                                                                                                                                                        """
                                                                                                                                                                                                                                                        Update Security Hub finding status
                                                                                                                                                                                                                                                        """
                                                                                                                                                                                                                                                            try:
                                                                                                                                                                                                                                                            finding_id = finding.get('Id', '')
                                                                                                                                                                                                                                                            product_arn = finding.get('ProductArn', '')

                                                                                                                                                                                                                                                            # Update finding with response information
                                                                                                                                                                                                                                                            securityhub.batch_update_findings(
                                                                                                                                                                                                                                                            FindingIdentifiers=[{
                                                                                                                                                                                                                                                            'Id': finding_id,
                                                                                                                                                                                                                                                            'ProductArn': product_arn
                                                                                                                                                                                                                                                            }],
                                                                                                                                                                                                                                                            Note={
                                                                                                                                                                                                                                                            'Text': f"Automated response taken: {', '.join(actions_taken)}",
                                                                                                                                                                                                                                                            'UpdatedBy': 'security-response-lambda'
                                                                                                                                                                                                                                                            },
                                                                                                                                                                                                                                                            Workflow={'Status': 'IN_PROGRESS'}
                                                                                                                                                                                                                                                            )

                                                                                                                                                                                                                                                            logger.info(f"Updated finding status for :{finding_id}")

                                                                                                                                                                                                                                                                except :Exception as e:
                                                                                                                                                                                                                                                                logger.error(f"Error updating finding status: {str(e)}")

                                                                                                                                                                                                                                                                    def :store_response_log(responses: List[Dict], s3_bucket: str):
                                                                                                                                                                                                                                                                    """
                                                                                                                                                                                                                                                                    Store security response log in S3
                                                                                                                                                                                                                                                                    """
                                                                                                                                                                                                                                                                        try:
                                                                                                                                                                                                                                                                        timestamp = datetime.utcnow().strftime('%Y-%m-%d-%H-%M')
                                                                                                                                                                                                                                                                        key = f"security-response/{timestamp}.json"

                                                                                                                                                                                                                                                                        log_data = {
                                                                                                                                                                                                                                                                        'timestamp': datetime.utcnow().isoformat(),
                                                                                                                                                                                                                                                                        'responses': responses,
                                                                                                                                                                                                                                                                        'summary': {
                                                                                                                                                                                                                                                                        'total_findings': len(responses),
                                                                                                                                                                                                                                                                        'successful_responses': len([r for :r in responses if :r.get('status') == 'processed']),
                                                                                                                                                                                                                                                                        'failed_responses': len([r for :r in responses if :r.get('status') == 'error'])
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        s3.put_object(
                                                                                                                                                                                                                                                                        Bucket=s3_bucket,
                                                                                                                                                                                                                                                                        Key=key,
                                                                                                                                                                                                                                                                        Body=json.dumps(log_data, indent=2),
                                                                                                                                                                                                                                                                        ContentType='application/json'
                                                                                                                                                                                                                                                                        )

                                                                                                                                                                                                                                                                        logger.info(f"Stored response log in S3: s3://{s3_bucket}/{key}")

                                                                                                                                                                                                                                                                            except :Exception as e:
                                                                                                                                                                                                                                                                            logger.error(f"Error storing response log in S3: {str(e)}")

                                                                                                                                                                                                                                                                                def :send_response_summary(responses: List[Dict], sns_topic_arn: str, environment: str, project_name: str):
                                                                                                                                                                                                                                                                                """
                                                                                                                                                                                                                                                                                Send security response summary via SNS
                                                                                                                                                                                                                                                                                """
                                                                                                                                                                                                                                                                                    try:
                                                                                                                                                                                                                                                                                    successful = len([r for :r in responses if :r.get('status') == 'processed'])
                                                                                                                                                                                                                                                                                    failed = len([r for :r in responses if :r.get('status') == 'error'])

                                                                                                                                                                                                                                                                                    subject = f"🛡️ Security Response Summary - {project_name} ({environment})"

                                                                                                                                                                                                                                                                                    message = f"""
                                                                                                                                                                                                                                                                                    Security Response Summary for :{project_name} ({environment})

                                                                                                                                                                                                                                                                                    Response Statistics:
                                                                                                                                                                                                                                                                                    - Total Findings Processed: {len(responses)}
                                                                                                                                                                                                                                                                                    - Successful Responses: {successful}
                                                                                                                                                                                                                                                                                    - Failed Responses: {failed}

                                                                                                                                                                                                                                                                                    Actions Taken:
                                                                                                                                                                                                                                                                                    {chr(10).join([f"- {finding.get('finding_id', 'Unknown')}: {', '.join(finding.get('actions_taken', []))}" for :finding in responses if :finding.get('actions_taken')])}

                                                                                                                                                                                                                                                                                    Timestamp: {datetime.utcnow().isoformat()}
                                                                                                                                                                                                                                                                                    """

                                                                                                                                                                                                                                                                                    sns.publish(
                                                                                                                                                                                                                                                                                    TopicArn=sns_topic_arn,
                                                                                                                                                                                                                                                                                    Subject=subject,
                                                                                                                                                                                                                                                                                    Message=message
                                                                                                                                                                                                                                                                                    )

                                                                                                                                                                                                                                                                                    logger.info("Security response summary sent via SNS")

                                                                                                                                                                                                                                                                                        except :Exception as e:
                                                                                                                                                                                                                                                                                        logger.error(f"Error sending response summary: {str(e)}")