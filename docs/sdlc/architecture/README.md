# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Lightweight RSVP app built on Angular 22 + Spring Boot 4.1 + PostgreSQL 16, hosted on AWS, with SendGrid for email. Organisers manage their own events; guests RSVP without an account.

Approved v1 architecture: Angular 22 responsive SPA (organiser dashboard + public guest pages) on S3/CloudFront; Spring Boot 4.1 REST API on a container/app runtime; PostgreSQL 16 on RDS. Sessions use server-side opaque Bearer tokens (not cookies) because SPA and API are on different origins. Organisers create/edit/delete their own events, each with a unique public RSVP link. Capacity is enforced via a transactional count check in Postgres; duplicates are blocked by a unique (event, email) constraint. SendGrid sends confirmation emails with a tokenised self-service cancellation link; the RSVP is persisted even if SendGrid is down. Organisers can view live counts, guest lists and export CSV. Guest PII is removed from the active list on event delete, guest removal or cancellation, described as baseline GDPR-style care.

### ARCH-COMP-SPA · approved · source: architecture:components:spa

Angular 22 single-page app serving both the organiser-facing dashboard/auth screens and the public, no-login RSVP and cancellation pages.

Component: Angular Web App (Angular 22). Serves organiser dashboard, auth screens, event management, guest list/CSV, plus the public RSVP and cancellation pages. Stores the opaque session token client-side and sends it as an Authorization: Bearer header on organiser calls.

### ARCH-COMP-API · approved · source: architecture:components:api

Spring Boot 4.1 service exposing auth, event, dashboard, guest-list, public RSVP and cancellation endpoints, enforcing ownership, capacity and duplicate rules transactionally.

Component: RSVP REST API (Spring Boot 4.1). Exposes auth, event, dashboard, guest-list, public RSVP and cancellation endpoints. Enforces organiser ownership, capacity limits and duplicate-email rules transactionally. Issues and revokes opaque session tokens. Triggers confirmation and password-reset emails via SendGrid.

### ARCH-COMP-DB · approved · source: architecture:components:db

PostgreSQL 16 is the durable store for organisers, events, RSVPs, sessions and reset tokens, and is where capacity and duplicate rules are physically enforced.

Component: PostgreSQL Database (PostgreSQL 16). Durable storage for organisers, events, RSVPs, sessions and reset tokens. Enforces the unique (event, email) constraint and supports first-come capacity transactions.

### ARCH-COMP-EMAIL · approved · source: architecture:components:email

SendGrid delivers transactional emails: RSVP confirmations with a cancellation link, and organiser password-reset emails.

Component: SendGrid Email Provider (SaaS). Sends RSVP confirmation emails (including the cancellation link) and organiser password-reset emails via API key. Called out-of-band from the RSVP transaction so SendGrid downtime never loses a guest's confirmed spot.

### ARCH-FLOW-RSVP · approved · source: architecture:critical_paths:public_rsvp

Public RSVP submission is handled in a single transaction that checks capacity and relies on a unique constraint to reject duplicates/races, with the confirmation email sent afterward.

Critical path: Public RSVP with capacity and duplicate enforcement. Guest submits name and email on the public link. API opens a transaction, locks/checks the event, counts confirmed RSVPs against max_guests, rejects if full, inserts the RSVP (the unique (event_id, guest_email) constraint catches duplicates and concurrent races), commits, then sends the confirmation email out-of-band so an email failure never loses the spot.

**Related:** ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-EMAIL

### ARCH-FLOW-LOGIN · approved · source: architecture:critical_paths:login

Organiser login verifies a BCrypt hash and issues a server-side opaque session token returned in the response body; logout and password reset revoke sessions.

Critical path: Organiser sign-in and token session. Organiser submits email and password. API verifies the BCrypt hash, creates a server-side session with an opaque token and expiry, and returns the token in the response body. The SPA stores it and sends it as a Bearer header. Sign-out and password reset revoke sessions.

**Related:** ARCH-COMP-API, ARCH-COMP-DB

### ARCH-FLOW-CANCEL · approved · source: architecture:critical_paths:cancellation

Guests can free their own spot via a tokenised cancellation link; the cancellation is transactional and idempotent against reuse.

Critical path: Guest self-service cancellation frees a spot. Guest opens the tokenised cancellation link. API finds the active RSVP by cancel token, marks it cancelled in a transaction (dropping the confirmed count), freeing the spot first-come. Reused or invalid tokens change nothing.

**Related:** ARCH-COMP-API, ARCH-COMP-DB

### ARCH-DATA-MODEL · approved · source: architecture:entities

Five tables model organisers, their events, guest RSVPs, login sessions and password-reset tokens.

Entities: organisers(id, email, password_hash, created_at); events(id, organiser_id, name, event_date, place, max_guests, public_token, created_at); rsvps(id, event_id, guest_name, guest_email, status, cancel_token, created_at); sessions(token, organiser_id, expires_at, last_active_at, created_at); password_reset_tokens(token, organiser_id, expires_at, used_at, created_at).

### ARCH-API-SURFACE · approved · source: architecture:endpoints

The API exposes organiser auth, owned-event CRUD/guest-management endpoints, and public (no-login) RSVP and cancellation endpoints.

Auth: POST /auth/signup (BCrypt hash, rejects duplicate email/invalid fields); POST /auth/login (returns opaque session token, generic failure message); POST /auth/logout (revokes current session); POST /auth/password-reset/request (always same response, no email enumeration); POST /auth/password-reset/confirm (valid/unused/unexpired token only, revokes existing sessions). Events: POST /events (create, generates unique public link); GET /events (list own events with confirmed count/max); PUT /events/{id} (edit own, warns if new max below current confirmed count, refuses non-owners); DELETE /events/{id} (deletes event + guest list + public link, refuses non-owners). Guests: GET /events/{id}/guests (owned guest list with names/emails/count, refuses non-owners); DELETE /events/{id}/guests/{rsvpId} (remove guest, frees spot, refuses non-owners); GET /events/{id}/guests/export (CSV export, header-only when empty, refuses non-owners). Public: GET /public/events/{token} (public summary, 404/gone if deleted); POST /public/events/{token}/rsvps (records RSVP, enforces capacity/duplicate, sends confirmation+cancel link); POST /public/rsvps/cancel/{cancelToken} (cancels active RSVP, frees spot, no-op if already cancelled/invalid).

**Related:** ARCH-DATA-MODEL

### ARCH-DEPLOYMENT-TOPOLOGY · approved · source: architecture:deployment_nodes

Four deployment nodes on AWS plus SendGrid SaaS: static SPA hosting, a containerised API runtime, managed Postgres, and the email provider.

Deployment nodes: spa-hosting (S3 + CloudFront, static Angular 22 build); api-service (AWS App Runner / ECS Fargate, Spring Boot 4.1 on JDK 21); database (Amazon RDS for PostgreSQL, PostgreSQL 16); email-provider (SendGrid, SaaS API).

**Related:** ARCH-COMP-SPA, ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-EMAIL

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions:frontend

Angular 22 chosen over React/Vue for its component model, reactive forms and router, with CSS handling responsiveness.

Frontend: Angular 22 (alternatives considered: React, Vue). Approved stack. Angular 22's component model, reactive forms and router cover the organiser dashboard, auth screens and public RSVP/cancellation pages; CSS layout handles responsiveness (NFR-011). Reads the API base URL from an injected environment value since the SPA is a separate origin from the API.

**Related:** NFR-011

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions:backend

Spring Boot 4.1 chosen over Express/FastAPI for Spring Data JPA transactional support and bean validation.

Backend: Spring Boot 4.1 (alternatives considered: Express, FastAPI). Approved stack. Spring Data JPA with @Transactional gives the transactional capacity check, and bean validation covers field errors. Issues and revokes opaque session tokens and calls SendGrid. Runs as a single small container.

### ARCH-TECH-DATABASE · approved · source: architecture:technology_decisions:database

PostgreSQL 16 chosen over MySQL/SQLite because its unique constraint and transactions make duplicate RSVPs impossible even under concurrency.

Database: PostgreSQL 16 (alternatives considered: MySQL, SQLite). Approved stack. A unique (event_id, guest_email) constraint makes duplicate RSVPs impossible even concurrently, and a transaction keeps the confirmed count honest first-come. Simple relational model of organisers, events and RSVPs.

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:cloud

AWS chosen over Azure/GCP: S3/CloudFront for the SPA, a small container runtime for the API, and RDS for managed, encrypted-at-rest Postgres, at low cost for the stated volume.

Cloud: AWS (alternatives considered: Azure, GCP). Approved stack. S3/CloudFront hosts the Angular build, a small container runtime hosts the API, and RDS provides managed PostgreSQL with automated backups and encryption at rest for guest PII. Comfortable and cheap at the stated low volume (NFR-010).

**Related:** NFR-010
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Angular Web App | Angular 22 | Responsive SPA serving the organiser dashboard, auth screens, event management, guest list/CSV, and the public RSVP and cancellation pages. Stores the opaque session token and sends it as Authorization: Bearer on organiser calls. | api |
| api | RSVP REST API | Spring Boot 4.1 | Spring Boot service exposing auth, event, dashboard, guest-list, public RSVP and cancellation endpoints; enforces ownership, capacity and duplicate rules transactionally; issues and revokes opaque session tokens; triggers confirmation and reset emails. | db, email |
| db | PostgreSQL Database | PostgreSQL 16 | Durable storage for organisers, events, RSVPs, sessions and reset tokens; enforces the unique (event, email) constraint and supports first-come capacity transactions. | — |
| email | SendGrid Email Provider | SendGrid | Transactional email delivery for RSVP confirmations (with cancellation link) and organiser password-reset emails via API key. | — |

```mermaid
graph TD
  c_spa["Angular Web App"]
  c_api["RSVP REST API"]
  c_db["PostgreSQL Database"]
  c_email["SendGrid Email Provider"]
  c_spa --> c_api
  c_api --> c_db
  c_api --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Public RSVP with capacity and duplicate enforcement

A guest submits name and email on the public link. The API opens a transaction, locks/checks the event, counts confirmed RSVPs against max_guests, rejects if full, inserts the RSVP (the unique (event_id, guest_email) constraint catches duplicates and concurrent races), commits, then sends the confirmation email out-of-band so email failure never loses the spot.

- **Components:** spa, api, db, email
- **Modules:** RsvpController, RsvpService, EventRepository, RsvpRepository, EmailService
- **Key functions:** createRsvp(publicToken, name, email), assertNotFullAndInsert(eventId, guest), sendConfirmation(rsvp)

```mermaid
sequenceDiagram
  participant G as Guest
  participant S as Angular SPA
  participant A as API
  participant D as PostgreSQL
  participant E as SendGrid
  G->>S: Submit name and email
  S->>A: POST /public/events/{token}/rsvps
  A->>D: BEGIN - lock event, count confirmed
  alt Full
    A-->>S: 409 event is full
  else Has space
    A->>D: INSERT rsvp (unique event+email)
    alt Duplicate email
      D-->>A: unique violation
      A-->>S: 409 already RSVPd
    else Inserted
      A->>D: COMMIT
      A-->>S: 201 confirmed
      A->>E: Send confirmation with cancel link
      alt Email fails
        E-->>A: error - log, RSVP kept
      end
    end
  end
```

### Organiser sign-in and token session

Organiser submits email and password. The API verifies the BCrypt hash, creates a server-side session with an opaque token and expiry, and returns the token in the response body. The SPA stores it and sends it as a Bearer header; sign-out and password reset revoke sessions.

- **Components:** spa, api, db
- **Modules:** AuthController, AuthService, SessionService, OrganiserRepository, SessionRepository
- **Key functions:** login(email, password), verifyPassword(hash, raw), issueSession(organiserId), revokeSession(token)

```mermaid
sequenceDiagram
  participant O as Organiser
  participant S as Angular SPA
  participant A as API
  participant D as PostgreSQL
  O->>S: Enter email and password
  S->>A: POST /auth/login
  A->>D: Load organiser by email
  A->>A: Verify BCrypt hash
  alt Match
    A->>D: INSERT session (opaque token, expiry)
    A-->>S: 200 token in body
    S->>S: Store token, send as Bearer
  else No match
    A-->>S: 401 generic failure
  end
```

### Guest self-service cancellation frees a spot

A guest opens the tokenised cancellation link. The API finds the active RSVP by cancel token, marks it cancelled in a transaction (dropping the confirmed count), freeing the spot first-come. Reused or invalid tokens change nothing.

- **Components:** spa, api, db
- **Modules:** CancellationController, RsvpService, RsvpRepository
- **Key functions:** cancelByToken(cancelToken), deactivateRsvp(rsvpId)

```mermaid
sequenceDiagram
  participant G as Guest
  participant S as Angular SPA
  participant A as API
  participant D as PostgreSQL
  G->>S: Open cancellation link
  S->>A: POST /public/rsvps/cancel/{token}
  A->>D: Find active rsvp by cancel token
  alt Found and active
    A->>D: Mark cancelled - count drops
    A-->>S: 200 cancelled
  else Missing or already cancelled
    A-->>S: 410 link no longer valid
  end
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| spa-hosting | S3 + CloudFront | Static Angular 22 build | CDN edge cache, serverless | dev |
| api-service | AWS App Runner / ECS Fargate | Spring Boot 4.1 on JDK 21 | 1 small instance, low volume (NFR-010) | dev |
| database | Amazon RDS for PostgreSQL | PostgreSQL 16 | Single small instance with automated backups and encryption at rest | dev |
| email-provider | SendGrid | SaaS API | Managed by provider | dev |

| Source | Target | Protocol |
|---|---|---|
| spa-hosting | api-service | HTTPS |
| api-service | database | TLS (PostgreSQL) |
| api-service | email-provider | HTTPS |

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
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular 22 | [ADR-0001](adr/frontend.md) |
| Backend | Spring Boot 4.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
