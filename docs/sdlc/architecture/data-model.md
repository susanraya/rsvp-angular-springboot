# Data Model

<!-- sdlc:auto:start entities -->
### organisers

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | varchar(320) | False | — | False |
| password_hash | varchar(100) | False | — | False |
| created_at | timestamptz | False | — | False |

### events

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| name | varchar(200) | False | — | False |
| event_date | date | False | — | False |
| place | varchar(300) | False | — | False |
| max_guests | integer | False | — | False |
| public_token | varchar(64) | False | — | False |
| created_at | timestamptz | False | — | False |

### rsvps

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| event_id | uuid | False | events.id | False |
| guest_name | varchar(200) | False | — | False |
| guest_email | varchar(320) | False | — | False |
| status | varchar(20) | False | — | False |
| cancel_token | varchar(64) | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | varchar(64) | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| expires_at | timestamptz | False | — | False |
| last_active_at | timestamptz | False | — | False |
| created_at | timestamptz | False | — | False |

### password_reset_tokens

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | varchar(64) | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| organisers | events | one-to-many |
| events | rsvps | one-to-many |
| organisers | sessions | one-to-many |
| organisers | password_reset_tokens | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  organisers {
    uuid id PK
    varchar_320_ email
    varchar_100_ password_hash
    timestamptz created_at
  }
  events {
    uuid id PK
    uuid organiser_id FK
    varchar_200_ name
    date event_date
    varchar_300_ place
    integer max_guests
    varchar_64_ public_token
    timestamptz created_at
  }
  rsvps {
    uuid id PK
    uuid event_id FK
    varchar_200_ guest_name
    varchar_320_ guest_email
    varchar_20_ status
    varchar_64_ cancel_token
    timestamptz created_at
  }
  sessions {
    varchar_64_ token PK
    uuid organiser_id FK
    timestamptz expires_at
    timestamptz last_active_at
    timestamptz created_at
  }
  password_reset_tokens {
    varchar_64_ token PK
    uuid organiser_id FK
    timestamptz expires_at
    timestamptz used_at
    timestamptz created_at
  }
  organisers ||--o{ events : "one-to-many"
  events ||--o{ rsvps : "one-to-many"
  organisers ||--o{ sessions : "one-to-many"
  organisers ||--o{ password_reset_tokens : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
