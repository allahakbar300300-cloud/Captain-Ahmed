# AY Nutrition — client portal: data model + backend requirements

This is the model the preview screens are built on. `demo/data.js` holds the same shape in
memory so the screens can be built and reviewed, and `demo/data-supabase.js` implements the
same interface against a real Supabase project (see "The backend" below). The screens only
ever talk to `window.AYData`, so they do not know which of the two is answering.

The page still says it is a preview, in both languages, and still says so when it is
connected to the database.

## Records

### Client
| field | type | required | notes |
|---|---|---|---|
| id | string | yes | stable id |
| name | string | yes | shown to the coach |
| email | string | yes | unique, the sign-in identity |
| phone | string | no | WhatsApp number |
| age | int | no | |
| heightCm | number | no | |
| goal | enum(lose, gain, recomp, performance) | no | |
| planId | string | yes | → Plan |
| coachId | string | yes | the owner coach |
| status | enum(active, paused, archived) | yes | default active |
| createdAt | timestamp | yes | |

### Checkin (one per client per day)
| field | type | required | notes |
|---|---|---|---|
| id | string | yes | |
| clientId | string | yes | → Client, enforced on every read |
| date | date | yes | unique per client (`clientId + date`) |
| weightKg | number | yes | |
| waterCups | int | no | 250 ml cups |
| sleepHours | number | no | 0–24 |
| note | text | no | |
| createdAt | timestamp | yes | |

### ProgressPhoto
| field | type | required | notes |
|---|---|---|---|
| id | string | yes | |
| clientId | string | yes | → Client |
| checkinId | string | no | set when uploaded with a check-in |
| takenAt | date | yes | |
| storagePath | string | yes | private object key, never a public URL |
| label | enum(before, week4, after, today, other) | yes | |
| contentType | string | yes | image/jpeg, image/png |
| byteSize | int | yes | for limits |
| uploadedAt | timestamp | yes | |

### Plan
| field | type | required | notes |
|---|---|---|---|
| id | string | yes | |
| clientId | string | yes | → Client |
| name | string | yes | e.g. "Full transformation — 3 months" |
| weeks | int | no | |
| items | array of strings | yes | training / follow-up points |
| meals | array of strings | no | |
| updatedAt | timestamp | yes | |

### Coach aggregates (computed, not stored)
- `totalClients` = count of clients where `coachId = me` and `status != archived`
- `checkinsToday` = count of check-ins with `date = today` for those clients
- `clientSummary` = { id, name, age, heightCm, currentWeightKg, startWeightKg, lastCheckinDate, weights[] }

## Access rules (must be enforced by the server, not the page)
1. A signed-in client can read and write only rows where `clientId` is his own.
2. A coach can read all rows of the clients where `coachId` is his own, and nothing else.
3. Every request is authorised on the server from the session, never from an id sent by the page.
4. Photos are served through short-lived signed links after the same ownership check.

## What the backend must provide, per screen
| screen | needs |
|---|---|
| Sign in | accounts with email + password, a session that survives refresh, password reset |
| Client home | read own Client row, own last check-ins, own plan name |
| Daily log | write one Checkin per day per client (upsert on `clientId + date`), accept a photo upload |
| Progress photos | list own ProgressPhoto rows, serve each through a private expiring link, size/type limits |
| Plan | read the Plan assigned to this client only |
| Coach list | read all clients of this coach + aggregates (total, today's check-ins, last check-in, current weight) |
| Client file | coach reads one client's Client, Checkin and ProgressPhoto rows |

## The backend

`demo/sql/ay-portal.sql` is the whole database: the four tables above plus a `coaches`
allowlist, the row-level security policies, a trigger that creates a `clients` row when
someone signs up, and the private `progress-photos` bucket with its policies.

- **Who can read what** is decided in the database, not in the page: a signed-in client
  matches only rows where `client_id = auth.uid()`; a signed-in user whose confirmed email
  is in `coaches` matches every row. The page cannot ask for anyone else's data, because
  the database answers from the session, not from anything the page sends.
- **Photos** are uploaded to `progress-photos/<user-id>/<file>` and shown through signed
  links that expire after an hour. The bucket is private; there is no public photo URL.
- **Keys**: the browser only ever holds the publishable key. The secret/service key is not
  in this repository and is not needed by any screen.
- **Fallback**: if the tables are missing or the project cannot be reached, the page opens
  on the in-memory sample data and says so, instead of breaking.

### What still needs a human, not a key
- The coach's email has to be added to the `coaches` table once (one line of SQL).
- Writing a plan for a client: there is no screen for it yet, so plans are inserted from
  the dashboard or the SQL editor.
- Managing accounts (deleting a user, resetting a password for someone else, raising email
  limits, backups) needs the project dashboard. The publishable key cannot do any of it.

## Not done, and not promised here
- No cost, quota or limit is stated anywhere.
- No real client data exists in this repository; every name and number in the sample data is an example.
