# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password to reach and manage only their own events.

Covers account creation, sign-in, session security (expiry and sign-out), and standard account emails such as password reset. Guests never create accounts; passwords are stored hashed and sessions expire on inactivity or explicit sign-out.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create, edit and delete events with a name, date, place and max-guest count; each event gets a public RSVP link.

Only the owning organiser can edit or delete an event; non-owner attempts are refused and the event is unchanged. Deleting an event also removes its guest list and disables its public link.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

A responsive organiser dashboard lists only the organiser's own events with a live RSVP count, plus per-event guest list viewing, guest removal and CSV export.

Organisers are not emailed on each new RSVP and instead check the dashboard. Removing a guest frees the spot first-come to the next RSVP (no waitlist). CSV export still produces a header-only file when there are no confirmed guests.

**Related:** US-008, US-009, US-010, US-011

### EPIC-004 · approved · source: planning:EPIC-004

Guests RSVP via a public link without logging in; the server enforces capacity (no waitlist) and rejects duplicate RSVPs by email per event, then sends a confirmation email.

Capacity enforcement must hold even under near-simultaneous submissions for the last spot. Duplicate prevention is scoped per event (same email can RSVP to different events). Confirmation email is sent via a third-party provider configured with a placeholder API key (<email-provider-api-key>); if the provider is unavailable, the RSVP itself is still retained without exceeding capacity.

**Related:** US-012, US-013, US-014, US-015

### EPIC-005 · approved · source: planning:EPIC-005

Guests cancel their own RSVP via a tokenised self-service link from their confirmation email, without logging in.

Cancelling removes the RSVP and frees the spot first-come to the next RSVP (no waitlist). Already-cancelled or invalid/malformed links are handled without side effects.

**Related:** US-016

### EPIC-006 · approved · source: planning:EPIC-006

The product is a free, responsive web app (no native mobile app, no payments) with baseline GDPR-style care for guest personal data.

Broadcast emailing of all guests from within the app is explicitly out of scope. Guest PII is used only for the RSVP and shared only with the email provider; no specific regulatory region is named in this input.

**Related:** US-017, US-018

### SPRINT-1 · approved · source: planning:Sprint 1

Sprint 1 goal: organiser signup, login, and session foundations.

Capacity 20 points. Related story keys inferred from goal wording matching story titles (sign-up, sign-in, session expiry/sign-out); plan input does not explicitly list item-to-sprint assignments.

**Related:** EPIC-001, US-001, US-002, US-003

### SPRINT-2 · approved · source: planning:Sprint 2

Sprint 2 goal: password reset and core event create/edit.

Capacity 20 points. Related story keys inferred from goal wording matching story titles (password reset, create/edit event); plan input does not explicitly list item-to-sprint assignments.

**Related:** US-004, US-005, US-006

### SPRINT-3 · approved · source: planning:Sprint 3

Sprint 3 goal: event deletion and public RSVP with capacity and duplicate enforcement.

Capacity 20 points. Related story keys inferred from goal wording matching story titles (delete event, public RSVP, capacity, duplicate prevention); plan input does not explicitly list item-to-sprint assignments.

**Related:** US-007, US-012, US-013, US-014

### SPRINT-4 · approved · source: planning:Sprint 4

Sprint 4 goal: confirmation emails, organiser dashboard, guest list, removal and export.

Capacity 20 points. Related story keys inferred from goal wording matching story titles (confirmation email, dashboard, guest list, remove guest, CSV export); plan input does not explicitly list item-to-sprint assignments.

**Related:** US-015, US-008, US-009, US-010, US-011

### SPRINT-5 · approved · source: planning:Sprint 5

Sprint 5 goal: guest cancellation, responsive polish and privacy cleanup.

Capacity 20 points. Related story keys inferred from goal wording matching story titles (guest cancellation, responsive, privacy); plan input does not explicitly list item-to-sprint assignments.

**Related:** US-016, US-017, US-018
<!-- sdlc:auto:end narrative -->
