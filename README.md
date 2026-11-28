# Kessoku AI Study

## Run the Node.js backend

1. Install Node.js 20 or newer and PostgreSQL.
2. Copy `.env.example` to `.env`.
3. Set `DATABASE_URL` and `GEMINI_API_KEY` in `.env`. Set `ADMIN_PASSWORD` too if you want to unlock the admin panel. Existing `GEMINI_API_KEY_1` and `GEMINI_API_KEY_2` variables are accepted as fallback names. Keep real keys and passwords out of browser settings and source control.
4. Run `npm install`, then `npm start`.
5. Open `http://127.0.0.1:3000`.

The chat endpoint streams Gemini responses through the server, so the Gemini key is not sent to the browser. The password-gated admin panel only reports whether the shared key is configured; it never reveals the key. The optional web-search button uses Gemini Google Search grounding. `/api/health` reports whether PostgreSQL and Gemini are configured. The local `.env` file is ignored by Git; for hosted deployments, add secrets using the host's secret environment-variable settings instead of uploading `.env`.

Keep this initial server bound to localhost. Do not expose it publicly until authentication, per-user quotas, and database-backed account controls are implemented.

Voice input and read-aloud are not included. Account login, cloud sync, document ingestion, and external OAuth still need their own server routes, database migrations, and provider credentials.

## Deploy to Cloudflare Workers

The Worker serves only the generated `worker-assets/` frontend files and handles `/api/*`; it never deploys `.env` or `.dev.vars`.
Wrangler runs `npm run worker:build` automatically before local development or deployment, so the generated asset directory does not need to be committed.

1. Run `npm install` and `npx wrangler login`.
2. For local Worker development, copy `.dev.vars.example` to `.dev.vars` and add `GEMINI_API_KEY` and `ADMIN_PASSWORD` there. `.dev.vars` is ignored by Git; Wrangler loads it instead of `.env` when both files exist.
3. For the deployed Worker, set `GEMINI_API_KEY` with `npx wrangler secret put GEMINI_API_KEY`. To enable the password-gated admin panel, also run `npx wrangler secret put ADMIN_PASSWORD`. Enter values at Wrangler's prompt; do not put secrets in `wrangler.jsonc`, GitHub Actions, or chat messages.
4. Run `npm run worker:dev` to test locally or `npm run worker:deploy` to publish manually.
5. To deploy through GitHub Actions, add `CLOUDFLARE_API_TOKEN` as a repository secret and `CLOUDFLARE_ACCOUNT_ID` as a repository variable. The Gemini key remains a Cloudflare Worker secret; the workflow never receives it.

The Worker requires the Gemini secret to deploy. The admin password is optional for deployment, but required to unlock the admin panel. It applies an approximate 30-requests-per-minute per-IP chat limit and a separate five-attempt-per-minute admin-password limit. The admin panel reports only whether the shared Gemini key is configured; changing the key remains a Cloudflare secret-management task. These limits are not user authentication or per-account quotas; configure Cloudflare protections and billing alerts before sharing the public URL.
