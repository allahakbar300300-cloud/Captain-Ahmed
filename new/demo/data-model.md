# AY Nutrition — client portal: data model + backend requirements

This is the model the preview screens are built on. Nothing here is live: the site is
static, there is no server, no accounts and no database. `demo/data.js` holds the same
shape in memory so the screens can be built and reviewed.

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

## Not done, and not promised here
- No vendor chosen, no service signed up, no credentials created.
- No cost, quota or limit is stated anywhere.
- No real client data exists in this repository; every name and number in the preview is sample data.
