<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because Approved stack. S3/CloudFront hosts the Angular build, a small container runtime hosts the API, and RDS provides managed PostgreSQL with automated backups and encryption at rest for guest PII. Comfortable and cheap at the stated low volume (NFR-010).

## Consequences

Managed services add small fixed cost versus a single VM, but remove backup and patching effort for the regulated guest data.
<!-- sdlc:auto:end adr -->