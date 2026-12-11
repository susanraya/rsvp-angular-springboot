<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular 22 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular 22
- React
- Vue

## Decision Outcome

Chosen option: Angular 22, because Approved stack. Angular 22's component model, reactive forms and router cover the organiser dashboard, auth screens and the public RSVP/cancellation pages; CSS layout handles responsiveness (NFR-011). Reads the API base URL from an injected environment value since the SPA is a separate origin.

## Consequences

Angular is heavier than a minimal SPA, but its built-in forms/validation and HttpClient remove the need for extra libraries for this small app.
<!-- sdlc:auto:end adr -->