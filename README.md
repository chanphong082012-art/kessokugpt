# Kessoku AI Study

## Run the Node.js backend

1. Install Node.js 20 or newer and PostgreSQL.
2. Copy `.env.example` to `.env`.
3. Set `DATABASE_URL` and `GEMINI_API_KEY` in `.env`. Existing `GEMINI_API_KEY_1` and `GEMINI_API_KEY_2` variables are accepted as fallback names. Keep real keys out of browser settings and source control.
4. Run `npm install`, then `npm start`.
5. Open `http://127.0.0.1:3000`.

The chat endpoint streams Gemini responses through the server, so the Gemini key is not sent to the browser. The optional web-search button uses Gemini Google Search grounding. `/api/health` reports whether PostgreSQL and Gemini are configured. The local `.env` file is ignored by Git; for hosted deployments, add the key using the host's secret environment-variable settings instead of uploading `.env`.

Keep this initial server bound to localhost. Do not expose it publicly until authentication, per-user quotas, and database-backed account controls are implemented.

Voice input and read-aloud are not included. Account login, cloud sync, document ingestion, and external OAuth still need their own server routes, database migrations, and provider credentials.
