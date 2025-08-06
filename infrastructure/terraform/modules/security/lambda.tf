# Lambda Functions for Security Monitoring and Response

# Security Monitoring Lambda Function
resource "aws_lambda_function" "security_monitor" {
  filename         = data.archive_file.security_monitor_zip.output_path
  function_name    = "${var.project_name}-security-monitor-${var.environment}"
  role            = aws_iam_role.security_monitoring_role.arn
  handler         = "security_monitor.lambda_handler"
  runtime         = "python3.9"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      SECURITY_TEAM_EMAIL = var.security_team_email
      SNS_TOPIC_ARN       = aws_sns_topic.security_alerts.arn
      S3_BUCKET           = aws_s3_bucket.security_artifacts.bucket
      ENVIRONMENT         = var.environment
      PROJECT_NAME        = var.project_name
    }
  }

  tags = var.tags
}

# Security Response Lambda Function
resource "aws_lambda_function" "security_response" {
  filename         = data.archive_file.security_response_zip.output_path
  function_name    = "${var.project_name}-security-response-${var.environment}"
  role            = aws_iam_role.security_monitoring_role.arn
  handler         = "security_response.lambda_handler"
  runtime         = "python3.9"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      SECURITY_TEAM_EMAIL = var.security_team_email
      SNS_TOPIC_ARN       = aws_sns_topic.security_alerts.arn
      S3_BUCKET           = aws_s3_bucket.security_artifacts.bucket
      ENVIRONMENT         = var.environment
      PROJECT_NAME        = var.project_name
    }
  }

  tags = var.tags
}

# Archive files for Lambda functions
data "archive_file" "security_monitor_zip" {
  type        = "zip"
  output_path = "${path.module}/lambda/security_monitor.zip"
  source_dir  = "${path.module}/lambda/security_monitor"
}

data "archive_file" "security_response_zip" {
  type        = "zip"
  output_path = "${path.module}/lambda/security_response.zip"
  source_dir  = "${path.module}/lambda/security_response"
}

# CloudWatch Event Rule for Security Monitoring
resource "aws_cloudwatch_event_rule" "security_monitoring" {
  name                = "${var.project_name}-security-monitoring-${var.environment}"
  description         = "Trigger security monitoring every 5 minutes"
  schedule_expression = "rate(5 minutes)"

  tags = var.tags
}

# CloudWatch Event Target for Security Monitoring
resource "aws_cloudwatch_event_target" "security_monitoring" {
  rule      = aws_cloudwatch_event_rule.security_monitoring.name
  target_id = "SecurityMonitoringTarget"
  arn       = aws_lambda_function.security_monitor.arn
}

# Lambda Permission for CloudWatch Events
resource "aws_lambda_permission" "security_monitoring" {
  statement_id  = "AllowExecutionFromCloudWatch"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.security_monitor.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.security_monitoring.arn
}

# CloudWatch Event Rule for Security Response
resource "aws_cloudwatch_event_rule" "security_response" {
  name                = "${var.project_name}-security-response-${var.environment}"
  description         = "Trigger security response on high severity findings"
  event_pattern       = jsonencode({
    source      = ["aws.securityhub"]
    detail-type = ["Security Hub Findings - Imported"]
    detail = {
      findings = {
        severity = {
          label = ["HIGH", "CRITICAL"]
        }
      }
    }
  })

  tags = var.tags
}

# CloudWatch Event Target for Security Response
resource "aws_cloudwatch_event_target" "security_response" {
  rule      = aws_cloudwatch_event_rule.security_response.name
  target_id = "SecurityResponseTarget"
  arn       = aws_lambda_function.security_response.arn
}

# Lambda Permission for Security Response
resource "aws_lambda_permission" "security_response" {
  statement_id  = "AllowExecutionFromSecurityHub"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.security_response.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.security_response.arn
}

# CloudWatch Log Group for Security Monitor Lambda
resource "aws_cloudwatch_log_group" "security_monitor_lambda" {
  name              = "/aws/lambda/${aws_lambda_function.security_monitor.function_name}"
  retention_in_days = 30

  tags = var.tags
}

# CloudWatch Log Group for Security Response Lambda
resource "aws_cloudwatch_log_group" "security_response_lambda" {
  name              = "/aws/lambda/${aws_lambda_function.security_response.function_name}"
  retention_in_days = 30

  tags = var.tags
} 