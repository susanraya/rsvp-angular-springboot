# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECHSTACK · approved · source: requirements:technology stack

Product owner approved an exact technology stack: Spring Boot backend, Angular frontend, PostgreSQL database, deployed on AWS. No substitutions permitted.

- Backend: Spring Boot 4.1.
- Frontend: Angular 22.
- Database: PostgreSQL 16 -- chosen because capacity and no-duplicate-RSVP enforcement are core to the app; a unique constraint on (event, email) prevents duplicate RSVPs even under simultaneous submissions, and transactions keep the guest count honest when a freed spot is claimed first-come. Data model (organisers, events, guests) is inherently relational.
- Cloud: AWS -- the only cloud target this platform builds for; a single small web app plus one low-volume PostgreSQL database runs cheaply and comfortably on it, and managed Postgres (RDS) gives automated backups protecting guest data handled under GDPR-style care.

### REQ-SERVICES · approved · source: requirements:services

One external runtime service is approved: SendGrid for transactional email.

- Email: SendGrid (SaaS), configured via env var SENDGRID_API_KEY -- placeholder value: <SENDGRID_API_KEY>.
- Rationale: every successful RSVP must trigger a confirmation email carrying the guest's cancellation link, plus organiser password-reset emails; SendGrid delivers these transactional messages reliably via an API key.
- API keys required by the app: SENDGRID_API_KEY.

### REQ-SCOPE · approved · source: requirements:scope

Defines what the lightweight-delivery MVP includes and explicitly excludes.

In scope: organiser sign-up/login, event creation (name, date, place, max guests), organiser dashboard showing only own events, public RSVP page for guest name/email, capacity enforcement, duplicate-RSVP prevention per event, live RSVP count, guest list view, edit/delete events, remove a guest, responsive web app (no native mobile app), free to use (no payments/ticketing fees).
Out of scope: sending broadcast/update emails to all guests of an event from within the app.
Delivery scope: lightweight. Requirements version: 1.

### REQ-FEAT-SIGNIN · approved · source: requirements:Sign-in & accounts

Covers organiser account creation, sign-in, sign-out/session expiry, and forgotten-password reset.

- Create organiser account: email + password meeting stated rules; duplicate email blocked with a message; invalid entries show which field to fix.
- Organiser sign-in: correct email/password reaches dashboard; mismatched credentials show a generic failure message (no detail on which part was wrong).
- Sign-out and session expiry: signing out ends the session; inactivity also ends it automatically; either way, re-authentication is required for organiser pages.
- Reset forgotten password: request sends a time-limited reset link by email; using it sets a new password; expired or already-used links are rejected with an invitation to request a new one.

### REQ-FEAT-EVENTS · approved · source: requirements:Events

Covers creating, editing, and deleting events owned by the signed-in organiser.

- Create an event: name, date, place, max guest count (>=1) required; produces a unique public RSVP link; missing fields or invalid max block creation with field-level feedback.
- Edit an event: owner can change name/date/place/max guests; public link keeps working; lowering max below current confirmed count warns that existing guests are kept but no further RSVPs accepted until count drops below new max.
- Delete an event: owner can delete after confirmation; removes the event, its guest list, and its public link (link stops accepting RSVPs).

### REQ-FEAT-DASHBOARD · approved · source: requirements:Dashboard & guest list

Covers the organiser dashboard, per-event guest list, guest removal, and CSV export.

- Dashboard with live counts: shows only the signed-in organiser's own events, each with confirmed-count-vs-max, reflecting latest RSVPs/cancellations on view or refresh.
- View guest list: owner sees each confirmed guest's name, email, and total count.
- Remove a guest: owner can remove a guest, dropping the confirmed count by one and freeing the spot first-come to the next RSVP.
- Export guest list as CSV: owner can download confirmed guests' name/email as CSV; with zero guests, file has header row only.

### REQ-FEAT-PUBLICRSVP · approved · source: requirements:Public RSVP

Covers the no-login public RSVP flow including capacity enforcement, duplicate prevention, and confirmation email.

- Guest submits an RSVP: enters name/email without an account; valid submission is recorded, raises confirmed count by one, shows on-screen confirmation; missing name or invalid email shows field-level feedback; a link for a deleted event tells the guest it's no longer available.
- Refuse RSVPs when full: once at max, further RSVPs are refused (no waitlist), guest told event is full, no confirmation email sent.
- Prevent duplicate RSVPs: an email with an existing confirmed RSVP for an event cannot RSVP again for that same event (second attempt records nothing, count unchanged, guest told already RSVP'd); same email can RSVP to different events.
- Send confirmation email: on successful RSVP, email sent via the email provider with event details and a self-service cancellation link.

### REQ-FEAT-CANCELLATION · approved · source: requirements:Guest cancellation

Covers guest self-service RSVP cancellation via the emailed link.

- Guest cancels their RSVP using the link in their confirmation email, no login required; confirming removes the RSVP, drops confirmed count by one, and frees the spot first-come to the next RSVP. If already cancelled/removed, guest is told it's no longer active.

### REQ-FEAT-PLATFORM · approved · source: requirements:Platform & privacy

Covers the free, responsive, web-only delivery model and baseline handling of guest data.

- Free responsive web app: usable from desktop or mobile browsers at no cost; no payment, ticketing fee, or charge anywhere; responsive web app only, no native mobile app.
- Remove guest data on deletion: a guest's name/email, used only for their RSVP, is removed from the active guest list when the organiser deletes the event, removes the guest, or the guest cancels.

### NFR-001 · approved · source: requirements:NFR-001

[security] Organiser passwords are stored only as hashes, never in readable form.

Applies at account creation and whenever a password is reset.

### NFR-002 · approved · source: requirements:NFR-002

[security] Sessions end on sign-out, after inactivity timeout, or on password reset.

Setting a new password via reset ends any existing sessions. After sign-out, inactivity expiry, or reset, the organiser must sign in again to reach organiser pages.

### NFR-003 · approved · source: requirements:NFR-003

[security] Sign-in and password-reset flows avoid revealing which emails are registered.

A failed sign-in shows a generic message that does not disclose whether the email is registered. A password-reset request confirms an email was sent only if the account exists, without revealing registration status otherwise.

### NFR-004 · approved · source: requirements:NFR-004

[security] Organisers can access only their own events and guest data.

Dashboard shows only the signed-in organiser's own events. Any attempt to view, edit, delete, or remove a guest from an event the organiser does not own is refused and makes no change.

### NFR-005 · approved · source: requirements:NFR-005

[security] Password reset links are time-limited and single-use.

Expired or already-used reset links are rejected, with the organiser invited to request a new one.

### NFR-006 · approved · source: requirements:NFR-006

[security] Cancellation links are tokenised to one specific, still-active RSVP.

A malformed, unmatched, or already-used cancellation link cancels nothing and tells the guest the link is not valid.

### NFR-007 · approved · source: requirements:NFR-007

[privacy] Guest personal data is used only for the RSVP and shared only with the email provider.

When the organiser deletes the event, removes the guest, or the guest cancels, that guest's name and email are removed from the active guest list.

### NFR-008 · approved · source: requirements:NFR-008

[availability] An RSVP remains recorded and the spot held even if the email provider is down.

The failed confirmation email is handled without losing the guest's place or exceeding capacity.

### NFR-009 · approved · source: requirements:NFR-009

[scalability] Capacity limits and duplicate-email prevention hold under concurrent RSVP submissions.

Even with near-simultaneous submissions, confirmed count never exceeds the event's maximum, and the same email can never take two spots on the same event.

### NFR-010 · approved · source: requirements:NFR-010

[scalability] Sized for low-volume usage.

Target: tens to low-hundreds of organisers and events, with up to a few hundred guests per event.

### NFR-011 · approved · source: requirements:NFR-011

[usability] Organiser dashboard and public RSVP page are responsive on small and large screens.

Layout adapts so key actions are usable without horizontal scrolling.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Organiser sign-up and login with email and password, Event creation with name, date, place and maximum guests, Organiser dashboard showing only that organiser's own events, Public RSVP page where a guest submits name and email, Capacity enforcement that refuses RSVPs once an event is full, Duplicate-RSVP prevention for the same email on the same event, Live RSVP count per event, Guest list view for each event, Edit and delete events, Remove a guest from an event's list, Responsive web app, no native mobile app, Free to use, no payments or ticketing fees

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Spring Boot | — |
| cloud | AWS | A single small web app plus one PostgreSQL database at low volume runs comfortably and cheaply on AWS, and it is the only cloud target this platform builds for. It gives you managed Postgres (RDS) with automated backups so the guest data you are responsible for under GDPR-style handling is protected without manual effort. |
| database | PostgreSQL | Capacity and no-duplicates are the heart of your app, and PostgreSQL enforces them at the data level: a unique constraint on (event, email) makes a duplicate RSVP impossible even under simultaneous submissions, and a transaction keeps the count honest when a spot frees up and the next person claims it first-come. Your data is simply organisers, events and guests with clear relationships, which is exactly what a relational database stores well. |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Organiser Account and Authentication

Organisers sign up and sign in with email and password to access their own events. Covers account creation, sign-in, session security as checkable outcomes, sign-out, and standard account emails such as password reset. Guests never create accounts. Passwords are stored hashed, sessions expire, and signing out ends the session.

### US-001: Organiser sign-up with email and password

**Priority:** critical

> As a prospective organiser, I want to create an account with my email and a password, so that I can start creating and managing my own events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up page and no account exists for my email | I submit a valid email and a password that meets the stated requirements | an account is created, my password is stored only in hashed form, and I am signed in or directed to sign in |
| AC-002 | I am on the sign-up page | I submit an email that already has an account | the account is not duplicated and I see a message that the email is already registered |
| AC-003 | I am on the sign-up page | I submit an invalid email or a password that does not meet the stated requirements | the account is not created and I see which field needs correcting |

### US-002: Organiser sign-in

**Priority:** critical

> As a registered organiser, I want to sign in with my email and password, so that I can reach my dashboard and manage my events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a registered account | I submit my correct email and password | I am signed in and taken to my dashboard |
| AC-005 | I am on the sign-in page | I submit an email and password that do not match an account | I am not signed in and I see a generic failure message that does not reveal whether the email exists |

### US-003: Session expiry and sign-out

**Priority:** high

> As a signed-in organiser, I want my session to expire and to be able to sign out, so that my account stays protected on shared or unattended devices.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose to sign out | my session ends and I must sign in again to reach any organiser page |
| AC-007 | I am signed in | my session has been inactive beyond the configured expiry period | the session is no longer valid and I am required to sign in again before accessing organiser pages |

### US-004: Password reset

**Priority:** medium

> As a organiser who has forgotten my password, I want to request a password reset by email, so that I can regain access to my account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am on the password reset request page | I submit the email of a registered account | a password reset email containing a time-limited link is sent via the third-party email provider and I see a confirmation that an email has been sent if the account exists |
| AC-009 | I have a valid, unexpired reset link | I open it and set a new password that meets the requirements | my password is updated, stored hashed, and I can sign in with the new password while any existing sessions are ended |
| AC-010 | I have a reset link that has expired or already been used | I open it | I am told the link is no longer valid and invited to request a new one |

## EPIC-002: Event Creation and Management

Organisers create events with a name, date, place and maximum number of guests, and can later edit or delete them. Each event has an associated public RSVP link. Only the owning organiser can edit or delete an event.

### US-005: Create an event

**Priority:** critical

> As a signed-in organiser, I want to create an event with a name, date, place and maximum number of guests, so that I can start collecting RSVPs for it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I am signed in and on the create-event form | I submit a valid name, date, place and a maximum guest count of at least one | the event is created, owned by me, and a unique public RSVP link is generated for it |
| AC-012 | I am on the create-event form | I leave a required field empty or enter a maximum guest count below one | the event is not created and I see which field needs correcting |

### US-006: Edit an event

**Priority:** high

> As a organiser who owns an event, I want to edit the event's name, date, place and maximum guests, so that I can keep the details accurate as plans change.

| ID | Given | When | Then |
|---|---|---|---|
| AC-013 | I own an event with existing RSVPs | I change its details and save | the updated details are stored and the public RSVP link continues to work |
| AC-014 | I own an event with more confirmed guests than a new lower maximum | I reduce the maximum guest count below the current confirmed count | I am warned that existing guests are kept but no further RSVPs will be accepted until the count is below the new maximum |
| AC-015 | I am a signed-in organiser | I attempt to edit an event I do not own | the action is refused and the event is not changed |

### US-007: Delete an event

**Priority:** medium

> As a organiser who owns an event, I want to delete an event, so that I can remove events that are cancelled or no longer needed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I own an event | I delete it and confirm | the event, its guest list and its public RSVP link are removed and the link no longer accepts RSVPs |
| AC-017 | I am a signed-in organiser | I attempt to delete an event I do not own | the action is refused and the event remains |

## EPIC-003: Organiser Dashboard, Guest List and Export

A responsive organiser dashboard shows only the signed-in organiser's own events, each with a live RSVP count. For any event the organiser can view the guest list (names and emails), remove a guest, and export the list as a CSV file. Organisers are not emailed on each new RSVP; they check the dashboard.

### US-008: View own events with live RSVP count

**Priority:** critical

> As a signed-in organiser, I want to see a dashboard of only my own events with the current RSVP count for each, so that I can track how many guests have responded without being emailed on every RSVP.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I am signed in and own several events | I open my dashboard | I see my events and no events belonging to other organisers, each showing its current confirmed guest count against its maximum |
| AC-019 | a guest has just RSVP'd or cancelled for one of my events | I view or refresh the dashboard | the count shown reflects the current number of confirmed guests |

### US-009: View an event's guest list

**Priority:** high

> As a organiser who owns an event, I want to view the list of guests who have RSVP'd, with their names and emails, so that I can see who is attending.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I own an event with confirmed RSVPs | I open the event's guest list | I see each confirmed guest's name and email and the total count |
| AC-021 | I am a signed-in organiser | I attempt to view the guest list of an event I do not own | access is refused |

### US-010: Remove a guest from an event

**Priority:** medium

> As a organiser who owns an event, I want to remove a guest from the guest list, so that I can correct mistakes or withdraw an attendee.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I own a full event with a confirmed guest list | I remove a guest | the guest is removed, the confirmed count drops by one, and the freed spot becomes available first-come to the next RSVP |
| AC-023 | I am a signed-in organiser | I attempt to remove a guest from an event I do not own | the action is refused |

### US-011: Export the guest list as CSV

**Priority:** medium

> As a organiser who owns an event, I want to export the event's guest list as a CSV file, so that I can use the attendee details outside the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I own an event with confirmed guests | I choose to export the guest list | a CSV file is downloaded containing each confirmed guest's name and email |
| AC-025 | I own an event with no confirmed guests | I choose to export the guest list | a CSV file is produced with the header row and no guest rows |

## EPIC-004: Public RSVP with Capacity and Duplicate Enforcement

Each event has a public link where a guest, without logging in, submits their name and email to RSVP. The server enforces capacity and refuses RSVPs once the event is full (no waitlist), and refuses a duplicate RSVP using the same email for the same event. A successful RSVP sends a confirmation email containing a self-service cancellation link.

### US-012: Guest submits an RSVP via the public link

**Priority:** critical

> As a guest who has received an event's public link, I want to enter my name and email to RSVP without creating an account, so that I can confirm I am attending.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | an event is not full and I have not already RSVP'd with my email | I open the public link and submit a valid name and email | my RSVP is recorded, the event's confirmed count increases by one, and I see a confirmation on screen |
| AC-027 | I am on the public RSVP page | I submit without a name or with an invalid email | my RSVP is not recorded and I see which field needs correcting |
| AC-028 | I open a public link for an event that has been deleted | the page loads | I am told the event is no longer available and cannot RSVP |

### US-013: Capacity enforcement when an event is full

**Priority:** critical

> As a server enforcing event capacity, I want to refuse RSVPs once the maximum number of guests is reached, so that events never exceed their stated capacity and there is no waitlist.

| ID | Given | When | Then |
|---|---|---|---|
| AC-029 | an event has reached its maximum guest count | a new guest submits an RSVP | the RSVP is refused, no confirmation email is sent, and the guest sees that the event is full |
| AC-030 | an event is full and two guests submit at nearly the same moment for a single remaining spot | the server processes the requests | only enough RSVPs to reach the maximum are accepted and the rest are refused, so the confirmed count never exceeds the maximum |

### US-014: Duplicate RSVP prevention

**Priority:** high

> As a server recording RSVPs, I want to refuse a second RSVP with the same email for the same event, so that a guest cannot take more than one spot per event.

| ID | Given | When | Then |
|---|---|---|---|
| AC-031 | an email already has a confirmed RSVP for an event | the same email is submitted again for that event | no additional RSVP is recorded, the count does not change, and the guest is told they have already RSVP'd |
| AC-032 | the same email RSVPs to two different events | each RSVP is submitted | both are accepted because duplicate prevention applies per event |

### US-015: Confirmation email after a successful RSVP

**Priority:** high

> As a guest who has successfully RSVP'd, I want to receive a confirmation email with the event details and a way to cancel, so that I have a record of my RSVP and can change my mind.

| ID | Given | When | Then |
|---|---|---|---|
| AC-033 | my RSVP has just been recorded | the server completes the RSVP | a confirmation email is sent to my address via the third-party email provider, including the event details and a self-service cancellation link. Assumption: transactional email is sent through a third-party provider (e.g. SendGrid/Resend/SES) configured with an API key placeholder such as <email-provider-api-key>; there is no SMS or other channel |
| AC-034 | the email provider is unavailable when my RSVP is recorded | the confirmation email cannot be sent | my RSVP remains recorded and the failure is handled without losing my spot or exceeding capacity |

## EPIC-005: Guest Self-Service Cancellation

Guests cancel their own RSVP through a tokenised self-service link in their confirmation email, without logging in. Cancelling frees the spot, which becomes available first-come to the next RSVP since there is no waitlist.

### US-016: Guest cancels their RSVP from the confirmation email

**Priority:** high

> As a guest who has RSVP'd, I want to cancel my RSVP using the link in my confirmation email, so that I can release my spot if I can no longer attend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-035 | I have a valid cancellation link for my RSVP | I open it and confirm the cancellation | my RSVP is removed, the event's confirmed count drops by one, and the freed spot becomes available first-come to the next RSVP with no waitlist |
| AC-036 | my RSVP has already been cancelled or removed | I open the cancellation link again | I am told the RSVP is no longer active and no further change is made |
| AC-037 | a cancellation link is malformed or does not match any RSVP | I open it | no RSVP is cancelled and I see that the link is not valid |

## EPIC-006: Platform, Privacy and Scope Boundaries

The product is delivered as a responsive web application (organiser dashboard plus public RSVP page) with no native mobile app, is free to use with no payments, and handles guest personal data with baseline GDPR-style care. Broadcast emailing of all guests is out of scope.

### US-017: Responsive web experience with no payments

**Priority:** medium

> As a organiser or guest, I want to use the app from desktop or mobile browsers at no cost, so that I can organise or respond to events on any device without paying.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I open the organiser dashboard or the public RSVP page on a small or large screen | the page loads | the layout adapts to the screen so the key actions are usable without horizontal scrolling. Assumption: delivered as a responsive web app only, with no native mobile app |
| AC-039 | I use any part of the app | I complete sign-up, event management or RSVP actions | I am never asked for payment and no paid plan, ticketing fee or charge appears. Assumption: the app is free with no payments |

### US-018: Baseline privacy care for guest data

**Priority:** medium

> As a guest whose name and email are collected, I want my personal data to be used only for this RSVP and deletable by the organiser, so that my information is handled with baseline privacy care.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I have RSVP'd to an event | the organiser deletes the event or removes me, or I cancel my RSVP | my name and email for that RSVP are removed from the active guest list. Assumption: guest PII is used only for the RSVP, shared only with the email provider, and no specific regulatory region is named |
| AC-041 | an organiser is viewing the app | they look for a feature to email all guests of an event at once | no such broadcast-email feature exists, because mass-emailing guests from within the app is out of scope |
<!-- sdlc:auto:end epics -->
