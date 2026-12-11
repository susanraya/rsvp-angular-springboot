# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Organiser signup, login, and session foundations

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Organiser sign-up with email and password | 8 | backend-agent | — |
| ↳ US-001-T1 | Task | Add organisers table migration | — | backend-agent | — |
| ↳ US-001-T2 | Task | Implement signup endpoint | — | backend-agent | — |
| ↳ US-001-T3 | Task | Build signup form | — | frontend-agent | — |
| US-002 | Story | Organiser sign-in | 5 | backend-agent | US-001 |
| US-003 | Story | Session expiry and sign-out | 5 | backend-agent | US-002 |

## Sprint 2: Sprint 2

Password reset and core event create/edit

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-004 | Story | Password reset | 8 | backend-agent | US-001, US-002 |
| ↳ US-004-T1 | Task | Add password_reset_tokens table and token generation | — | backend-agent | — |
| ↳ US-004-T2 | Task | Implement password-reset request and confirm endpoints | — | backend-agent | — |
| ↳ US-004-T3 | Task | Build reset-request and reset-confirm pages | — | frontend-agent | — |
| US-005 | Story | Create an event | 5 | backend-agent | US-002 |
| US-006 | Story | Edit an event | 5 | backend-agent | US-005 |

## Sprint 3: Sprint 3

Event deletion and public RSVP with capacity and duplicate enforcement

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-007 | Story | Delete an event | 3 | backend-agent | US-005 |
| US-012 | Story | Guest submits an RSVP via the public link | 8 | backend-agent | US-005 |
| ↳ US-012-T1 | Task | Add rsvps table with unique (event, email) constraint | — | backend-agent | — |
| ↳ US-012-T2 | Task | Implement public event lookup and RSVP submission endpoints | — | backend-agent | — |
| ↳ US-012-T3 | Task | Build public RSVP page | — | frontend-agent | — |
| US-013 | Story | Capacity enforcement when an event is full | 5 | backend-agent | US-012 |
| US-014 | Story | Duplicate RSVP prevention | 3 | backend-agent | US-012 |

## Sprint 4: Sprint 4

Confirmation emails, organiser dashboard, guest list, removal and export

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-008 | Story | View own events with live RSVP count | 5 | frontend-agent | US-005, US-012 |
| US-009 | Story | View an event's guest list | 3 | backend-agent | US-012 |
| US-010 | Story | Remove a guest from an event | 3 | backend-agent | US-009 |
| US-011 | Story | Export the guest list as CSV | 3 | backend-agent | US-009 |
| US-015 | Story | Confirmation email after a successful RSVP | 5 | integration-agent | US-012 |

## Sprint 5: Sprint 5

Guest cancellation, responsive polish and privacy cleanup

Capacity: 20 points · Committed: 10

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-016 | Story | Guest cancels their RSVP from the confirmation email | 5 | backend-agent | US-012, US-015 |
| US-017 | Story | Responsive web experience with no payments | 3 | frontend-agent | — |
| US-018 | Story | Baseline privacy care for guest data | 2 | security-agent | US-007, US-010, US-016 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
