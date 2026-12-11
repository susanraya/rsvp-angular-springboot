<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack. A unique (event_id, guest_email) constraint makes duplicate RSVPs impossible even concurrently, and a transaction keeps the confirmed count honest first-come. Simple relational model of organisers, events and RSVPs.

## Consequences

Relational constraints add schema rigidity, which is exactly what the capacity and no-duplicate rules need.
<!-- sdlc:auto:end adr -->