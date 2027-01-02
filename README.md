# GitLore

**The living history of open source.**

GitLore explores the people, activity, patterns, and unfinished work behind GitHub repositories. Search for a repository, open its history, and use four connected views to understand how it has evolved.

## Explore a repository

- **Rewind** — browse releases, commits, issues, and pull requests on a chronological timeline. Filter the event types, adjust the time window, and play through the loaded history.
- **Ghosts** — surface possible unfinished work using repository signals such as unmerged pull requests, stale open issues, closed issues, and inactive branches. Each signal includes evidence and a confidence level; it is a lead to investigate, not proof that work was abandoned.
- **DNA** — build a visual fingerprint from the loaded commit history and inspect commit-message categories, contributor distribution, activity over time, and repository languages.
- **Connections** — explore contributor, review, and public-activity relationships as a network. Some relationship data requires GitHub sign-in or a configured token.

The repository overview brings key statistics, releases, contributors, activity, and links to the four views together.

## Stack

| Area | Technology |
| --- | --- |
| Frontend | React 18, Vite, React Router |
| Data and state | TanStack Query, Zustand |
| Visualisation and motion | D3, Motion |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| External data | GitHub REST API and GraphQL |

The frontend runs on port `5173`; the API runs on port `4000`. Vite proxies `/api` requests to the backend during local development.

## Requirements

- Node.js **20.6 or newer** (the server uses Node's `--env-file` option).
- npm.
- Docker with Docker Compose, or an existing PostgreSQL database.

## Local setup

### 1. Start PostgreSQL

From the repository root:

```bash
docker compose up -d
```

The development database is exposed on `127.0.0.1:5432`. The Compose file uses local-development credentials; change them before using this setup in any shared or production environment.

### 2. Configure the API

Install the server dependencies:

```bash
cd server
npm install
```

Create `server/.env` by copying the example file.

PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS / Linux:

```bash
cp .env.example .env
```

Generate a 32-byte key and put its 64-character hexadecimal output in `TOKEN_KEY`:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Fill in the remaining values in `server/.env`:

| Variable | Purpose |
| --- | --- |
| `PORT` | API port; defaults to `4000`. |
| `APP_URL` | Frontend origin; local default is `http://localhost:5173`. |
| `DATABASE_URL` | PostgreSQL connection string. |
| `TOKEN_KEY` | 64 hexadecimal characters used to encrypt stored GitHub tokens. |
| `GITHUB_CLIENT_ID` | GitHub App client ID. |
| `GITHUB_CLIENT_SECRET` | GitHub App client secret. |
| `GITHUB_WEBHOOK_SECRET` | Secret used to verify webhook signatures. |
| `GITHUB_TOKEN` | Optional read-only token for public-repository GraphQL data when a visitor is not signed in. |

Keep `server/.env` private. It is intentionally excluded from Git; only `server/.env.example` belongs in the repository.

### 3. Configure a GitHub App

Create a GitHub App under **GitHub → Settings → Developer settings → GitHub Apps**.

For local development, use:

- **Homepage URL:** `http://localhost:5173`
- **Callback URL:** `http://localhost:5173/api/auth/callback`
- **Repository permissions (read-only):** Contents, Issues, Pull requests, and Metadata.

Generate a client secret, then put the App's client ID and secret in `server/.env`. Install the App on the repositories you want to access. Private repositories are only available when the App is installed with access to them.

### 4. Start the API and frontend

In the `server` directory, start the API:

```bash
npm run dev
```

Open a second terminal at the repository root and start Vite:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### 5. Optional: enable webhook cache invalidation

For local webhook testing, create a development forwarding URL with [smee.io](https://smee.io/). Configure that URL as the GitHub App webhook URL, enable the webhook, set a webhook secret, and subscribe to Push, Pull request, Issues, and Release events.

Set the same secret as `GITHUB_WEBHOOK_SECRET` in `server/.env`, then run the forwarding client in another terminal:

```bash
npx smee-client --url YOUR_CHANNEL_URL --target http://127.0.0.1:4000/api/webhooks/github
```

Use a private development channel and do not commit its URL or secret.

## Checks

Run the frontend production build from the repository root:

```bash
npm ci
npm run build
```

Run the backend's Node.js test suite:

```bash
cd server
npm ci
npm test
```

The backend unit tests do not require a running database. The application itself does require PostgreSQL.

## Project layout

```text
src/
  app/             App shell, providers, and routes
  components/      Shared UI, repository components, visualisations
  hooks/           GitHub data, repository, session, and model hooks
  pages/           Landing, Explore, repository views, and account pages
  styles/          Design tokens, typography, layout, and animations
server/
  src/             Authentication, database, GitHub proxy, model, webhooks
  .env.example     Safe configuration template
docker-compose.yml Local PostgreSQL service
```

## Notes and limitations

- GitLore uses GitHub's API and permissions. Results can be affected by API rate limits, repository visibility, and the permissions granted to the GitHub App.
- The history and DNA views analyse the records currently loaded; use their load-more controls to include more history.
- Ghosts identifies possible signals from observable repository data. Its confidence labels are heuristics and should not be interpreted as a definitive judgement about maintainers or contributors.
- Connections uses contributor, review, and public activity data available to the configured GitHub identity. It is not a complete record of every collaboration.
- This repository is configured for local development. Production deployment requires production-grade secrets, database credentials, HTTPS, and a deployment-specific GitHub App configuration.

## Support

For questions, feedback, or help with GitLore, contact **mehroofsaba2@gmail.com**.

## License

No license has been added yet. Unless a license is added, the source remains under the default copyright terms; do not assume it is open for reuse.
