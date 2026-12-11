# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password to access their own events, with session security and password-reset email support.

Covers account creation, sign-in, session expiry/sign-out, and password-reset emails. Guests never create accounts. Passwords stored hashed; sessions expire; signing out ends the session.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name, date, place and max guests, and can edit or delete them later.

Each event has an associated public RSVP link. Only the owning organiser can edit or delete an event.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

A responsive organiser dashboard shows only the organiser's own events with live RSVP counts, plus per-event guest list viewing, removal, and CSV export.

Organisers are not emailed on each new RSVP; they check the dashboard instead.

**Related:** US-008, US-009, US-010, US-011

### EPIC-004 · approved · source: planning:EPIC-004

Guests RSVP via a public link without logging in, with server-enforced capacity and per-event duplicate-email prevention.

No waitlist once full. A successful RSVP sends a confirmation email containing a self-service cancellation link.

**Related:** US-012, US-013, US-014, US-015

### EPIC-005 · approved · source: planning:EPIC-005

Guests cancel their own RSVP via a tokenised self-service link in their confirmation email, without logging in.

Cancelling frees the spot, which becomes available first-come to the next RSVP since there is no waitlist.

**Related:** US-016

### EPIC-006 · approved · source: planning:EPIC-006

The product is a free, responsive web app (no native mobile app, no payments) with baseline GDPR-style care for guest personal data.

Broadcast emailing of all guests is explicitly out of scope.

**Related:** US-017, US-018
<!-- sdlc:auto:end narrative -->
