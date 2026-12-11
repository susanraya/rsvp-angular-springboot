# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| spa-hosting | S3 + CloudFront | Static Angular 22 build | CDN edge cache, serverless | dev |
| api-service | AWS App Runner / ECS Fargate | Spring Boot 4.1 on JDK 21 | 1 small instance, low volume (NFR-010) | dev |
| database | Amazon RDS for PostgreSQL | PostgreSQL 16 | Single small instance with automated backups and encryption at rest | dev |
| email-provider | SendGrid | SaaS API | Managed by provider | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p63b0d8894d13.dshared.amplifyapp.local

**Backend URL:** https://63b0d8894d13.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_63b0d8894d13

**Version:** 27bb61067a00

**Commit:** `27bb610`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_spa_hosting["spa-hosting<br/>S3 + CloudFront"]
  n_api_service["api-service<br/>AWS App Runner / ECS Fargate"]
  n_database["database<br/>Amazon RDS for PostgreSQL"]
  n_email_provider["email-provider<br/>SendGrid"]
  n_spa_hosting -->|"HTTPS"| n_api_service
  n_api_service -->|"TLS (PostgreSQL)"| n_database
  n_api_service -->|"HTTPS"| n_email_provider
```
<!-- sdlc:auto:end topology -->
