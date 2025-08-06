# CI/CD Module Variables

variable "project_name" {
  description = "Name of the project"
  type        = string
}

variable "environment" {
  description = "Environment name (dev, staging, prod)"
  type        = string
}

variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-west-2"
}

variable "vpc_id" {
  description = "VPC ID for CodeBuild VPC configuration"
  type        = string
}

variable "private_subnet_ids" {
  description = "Private subnet IDs for CodeBuild VPC configuration"
  type        = list(string)
}

variable "ecr_repository_uri" {
  description = "ECR repository URI for container images"
  type        = string
}

variable "codecommit_repository_name" {
  description = "CodeCommit repository name"
  type        = string
}

variable "source_branch" {
  description = "Source branch for the pipeline"
  type        = string
  default     = "main"
}

variable "ecs_cluster_name" {
  description = "ECS cluster name for deployment"
  type        = string
}

variable "ecs_service_name" {
  description = "ECS service name for deployment"
  type        = string
}

variable "tags" {
  description = "Tags to apply to resources"
  type        = map(string)
  default     = {}
}

variable "alb_security_group_id" {
  description = "Security group ID for the Application Load Balancer"
  type        = string
}

variable "vpc_cidr" {
  description = "VPC CIDR block"
  type        = string
} 