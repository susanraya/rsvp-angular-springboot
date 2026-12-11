<!-- sdlc:auto:start adr -->
# ADR-0002: Use Spring Boot 4.1 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Spring Boot 4.1
- Express
- FastAPI

## Decision Outcome

Chosen option: Spring Boot 4.1, because Approved stack. Spring Data JPA with @Transactional gives the transactional capacity check, and bean validation covers field errors; it issues and revokes opaque session tokens and calls SendGrid. Runs as a single small container.

## Consequences

A JVM service uses more baseline memory than a scripting runtime, but concurrency correctness and mature tooling suit the capacity/duplicate requirements (NFR-009).
<!-- sdlc:auto:end adr -->