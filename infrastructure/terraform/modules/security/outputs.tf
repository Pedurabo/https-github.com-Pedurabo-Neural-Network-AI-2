# Security Module Outputs

output "waf_web_acl_arn" {
  description = "ARN of the WAF Web ACL"
  value       = aws_wafv2_web_acl.main.arn
}

output "waf_web_acl_id" {
  description = "ID of the WAF Web ACL"
  value       = aws_wafv2_web_acl.main.id
}

output "guardduty_detector_id" {
  description = "ID of the GuardDuty detector"
  value       = aws_guardduty_detector.main.id
}

output "security_hub_arn" {
  description = "ARN of the Security Hub"
  value       = aws_securityhub_account.main.arn
}

output "cloudtrail_arn" {
  description = "ARN of the CloudTrail"
  value       = aws_cloudtrail.main.arn
}

output "security_artifacts_bucket" {
  description = "Name of the S3 bucket for security artifacts"
  value       = aws_s3_bucket.security_artifacts.bucket
}

output "security_artifacts_bucket_arn" {
  description = "ARN of the S3 bucket for security artifacts"
  value       = aws_s3_bucket.security_artifacts.arn
}

output "security_key_arn" {
  description = "ARN of the KMS key for security encryption"
  value       = aws_kms_key.security_key.arn
}

output "security_alerts_topic_arn" {
  description = "ARN of the SNS topic for security alerts"
  value       = aws_sns_topic.security_alerts.arn
}

output "security_logs_log_group" {
  description = "Name of the CloudWatch log group for security logs"
  value       = aws_cloudwatch_log_group.security_logs.name
}

output "config_recorder_name" {
  description = "Name of the AWS Config recorder"
  value       = aws_config_configuration_recorder.main.name
}

output "vpc_flow_log_id" {
  description = "ID of the VPC Flow Log"
  value       = aws_flow_log.vpc_flow_log.id
} 