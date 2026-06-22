# WeatherGuard Admin

Minimal invitation-based weather alert system built with NestJS, React, Tailwind, and TanStack Query.

## Apps

- `api`: NestJS REST API with JWT auth, role guards, invite approval, SQLite persistence, and scheduled weather checks.
- `admin`: React admin panel with invite request, admin login, user approval, and alert display.

## Run locally

```bash
npm install
npm run dev
```

API: `http://localhost:3000`
Admin panel: `http://localhost:5173`

Seeded admin credentials:

```text
email: admin@weatherguard.local
password: admin12345
```

## Demo flow

1. Open the admin panel and submit the request invite form for a user email.
2. Log in as the seeded admin.
3. Approve the pending user from the dashboard.
4. Click `Run weather check` to trigger the same alert logic used by the scheduled job.
5. Confirm the new alert appears in the alerts list.

## Architecture

The API is split by feature module instead of by technical layer only:

- `auth`: login, JWT strategy, password hashing, role decorator, and guards.
- `users`: user entity, invite request, admin status decisions, and user queries.
- `weather`: scheduled alert generation and a demo trigger endpoint.

Controllers stay thin and only translate HTTP concerns. Services own business rules, such as preventing duplicate invite requests, validating status transitions, and generating alerts only for approved users. DTOs keep request validation explicit and avoid passing raw request bodies into services.

The database schema is intentionally small. `User` stores identity, role, and approval status. `WeatherAlert` stores generated alerts and links them back to approved users. SQLite keeps local review setup friction low while TypeORM keeps the persistence layer replaceable for Postgres in a deployed version.

The React app mirrors the API boundaries:

- `lib/api.ts`: typed fetch client and auth token handling.
- `hooks/*`: TanStack Query hooks for server state.
- `components/*`: focused UI pieces for invite request, login, dashboard tables, and alerts.

TanStack Query owns fetching, cache invalidation, and mutation state. After approving or rejecting a user, the relevant query caches are invalidated so the dashboard updates from server state instead of local optimistic bookkeeping.

## Deployment notes

For production, set these environment variables on the API host:

```text
JWT_SECRET=replace-me
PORT=3000
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=change-this
DATABASE_PATH=/data/weatherguard.sqlite
```

For the frontend, set:

```text
VITE_API_URL=https://your-api-host.example.com
```

Render or Railway can host the Nest API. Vercel can host the React app.
