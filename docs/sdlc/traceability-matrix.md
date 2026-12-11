# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Organiser sign-up with email and password | US-001, US-001-T1, US-001-T2, US-001-T3 | 1 | POST /auth/signup, api, db, organisers, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Organiser sign-in | US-002 | 1 | POST /auth/login, api, db, organisers, sessions, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-003 | EPIC-001 | Session expiry and sign-out | US-003 | 1 | POST /auth/logout, api, db, sessions, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-004 | EPIC-001 | Password reset | US-004, US-004-T1, US-004-T2, US-004-T3 | 2 | POST /auth/password-reset/confirm, POST /auth/password-reset/request, api, db, email, organisers, password_reset_tokens, sessions, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-005 | EPIC-002 | Create an event | US-005 | 2 | POST /events, api, db, events, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Edit an event | US-006 | 2 | PUT /events/{id}, api, db, events, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-007 | EPIC-002 | Delete an event | US-007 | 3 | DELETE /events/{id}, api, db, events, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-003 | View own events with live RSVP count | US-008 | 4 | GET /events, api, db, events, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-009 | EPIC-003 | View an event's guest list | US-009 | 4 | GET /events/{id}/guests, api, db, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-003 | Remove a guest from an event | US-010 | 4 | DELETE /events/{id}/guests/{rsvpId}, api, db, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-003 | Export the guest list as CSV | US-011 | 4 | GET /events/{id}/guests/export, api, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-004 | Guest submits an RSVP via the public link | US-012, US-012-T1, US-012-T2, US-012-T3 | 3 | GET /public/events/{token}, POST /public/events/{token}/rsvps, api, db, events, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-013 | EPIC-004 | Capacity enforcement when an event is full | US-013 | 3 | POST /public/events/{token}/rsvps, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-004 | Duplicate RSVP prevention | US-014 | 3 | POST /public/events/{token}/rsvps, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-004 | Confirmation email after a successful RSVP | US-015 | 4 | POST /public/events/{token}/rsvps, api, db, email, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-005 | Guest cancels their RSVP from the confirmation email | US-016 | 5 | POST /public/rsvps/cancel/{cancelToken}, api, db, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-017 | EPIC-006 | Responsive web experience with no payments | US-017 | 5 | spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-006 | Baseline privacy care for guest data | US-018 | 5 | DELETE /events/{id}, DELETE /events/{id}/guests/{rsvpId}, POST /public/rsvps/cancel/{cancelToken}, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
