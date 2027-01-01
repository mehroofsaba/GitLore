# GitLore (Part 5A)
Needs Node.js 20.6+ and Docker (or your own PostgreSQL).

## GitHub App
GitHub > Settings > Developer settings > GitHub Apps > New GitHub App
- Homepage URL: http://localhost:5173
- Callback URL: http://localhost:5173/api/auth/callback
- Webhook: untick Active (added in 5B)
- Repository permissions, read-only: Contents, Issues, Pull requests, Metadata
Copy the Client ID and generate a client secret.

## Run
    docker compose up -d
    cd server
    npm install
    cp .env.example .env     # fill in values
    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"   # TOKEN_KEY
    npm run dev
In a second terminal, from the project folder:
    npm install
    npm run dev              # http://localhost:5173

Private repositories are visible only where you have installed the App.

## Part 5B: webhooks and GraphQL
1. Create a channel at https://smee.io (development only).
2. In the GitHub App: tick Active under Webhook, set the channel as URL, add a secret, subscribe to Push, Pull request, Issues and Release, then install the App on a repository.
3. Put the secret in server/.env as GITHUB_WEBHOOK_SECRET and restart.
4. Run: npx smee-client --url YOUR_CHANNEL --target http://127.0.0.1:4000/api/webhooks/github
GraphQL data needs a sign-in (or GITHUB_TOKEN). Test the model logic: cd server && npm test
