import assert from "node:assert/strict";
import test from "node:test";
import worker from "./worker.mjs";

function createEnv(overrides = {}) {
  return {
    GEMINI_API_KEY: "test-only-secret",
    ADMIN_PASSWORD: "test-admin-password",
    GEMINI_MODEL: "test-model",
    CHAT_LIMITER: { limit: async () => ({ success: true }) },
    ADMIN_LIMITER: { limit: async () => ({ success: true }) },
    ...overrides
  };
}

test("health reports AI readiness without exposing the secret", async () => {
  const response = await worker.fetch(new Request("https://worker.test/api/health"), createEnv());
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /"ai":"ready"/);
  assert.doesNotMatch(body, /test-only-secret/);
});

test("health reports missing Gemini secret", async () => {
  const response = await worker.fetch(new Request("https://worker.test/api/health"), createEnv({ GEMINI_API_KEY: "" }));
  const body = await response.json();

  assert.equal(response.status, 503);
  assert.equal(body.ai, "not_configured");
});

test("admin verification returns readiness without exposing secrets", async () => {
  const response = await worker.fetch(new Request("https://worker.test/api/admin/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: "test-admin-password" })
  }), createEnv());
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.equal(JSON.parse(body).apiKeyConfigured, true);
  assert.doesNotMatch(body, /test-only-secret|test-admin-password/);
});

test("admin verification rejects incorrect passwords", async () => {
  const response = await worker.fetch(new Request("https://worker.test/api/admin/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: "wrong-password" })
  }), createEnv());

  assert.equal(response.status, 401);
});

test("admin verification requires configured password and rate limiter", async () => {
  const request = new Request("https://worker.test/api/admin/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: "test-admin-password" })
  });
  const missingPassword = await worker.fetch(request, createEnv({ ADMIN_PASSWORD: "" }));
  assert.equal(missingPassword.status, 503);

  const missingLimiter = await worker.fetch(request.clone(), createEnv({ ADMIN_LIMITER: undefined }));
  assert.equal(missingLimiter.status, 503);
});

test("chat rejects invalid payloads before contacting Gemini", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("Gemini should not be called for invalid input.");
  };

  try {
    const response = await worker.fetch(new Request("https://worker.test/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [] })
    }), createEnv());

    assert.equal(response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat streams Gemini output and sends the key only in the upstream query", async () => {
  const originalFetch = globalThis.fetch;
  const streamBody = 'data: {"candidates":[]}\n\n';
  let upstreamUrl;
  let upstreamKey;

  globalThis.fetch = async (url, options) => {
    upstreamUrl = String(url);
    upstreamKey = new Headers(options.headers).get("x-goog-api-key");
    return new Response(streamBody, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" }
    });
  };

  try {
    const response = await worker.fetch(new Request("https://worker.test/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "Reply briefly." }] },
        contents: [{ role: "user", parts: [{ text: "Hello" }] }]
      })
    }), createEnv());

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "text/event-stream; charset=utf-8");
    assert.equal(await response.text(), streamBody);
    assert.equal(upstreamUrl.includes("test-only-secret"), true);
    assert.equal(upstreamUrl.includes("models/gemini-2.5-flash:"), true);
    assert.equal(upstreamUrl.includes("alt=sse"), true);
    assert.equal(upstreamKey, null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat falls back through Gemini models when a model returns 404", async () => {
  const originalFetch = globalThis.fetch;
  const attemptedUrls = [];

  globalThis.fetch = async (url) => {
    attemptedUrls.push(String(url));
    if (attemptedUrls.length === 1) {
      return new Response(JSON.stringify({ error: { message: "model not found" } }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response('data: {"candidates":[]}\n\n', {
      status: 200,
      headers: { "Content-Type": "text/event-stream" }
    });
  };

  try {
    const response = await worker.fetch(new Request("https://worker.test/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "Reply briefly." }] },
        contents: [{ role: "user", parts: [{ text: "Hello" }] }]
      })
    }), createEnv());

    assert.equal(response.status, 200);
    assert.equal(attemptedUrls.length, 2);
    assert.match(attemptedUrls[0], /models\/gemini-2\.5-flash:/);
    assert.match(attemptedUrls[1], /models\/gemini-2\.5-flash-lite:/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat enforces the configured per-IP rate limit", async () => {
  const response = await worker.fetch(new Request("https://worker.test/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.1" },
    body: "{}"
  }), createEnv({ CHAT_LIMITER: { limit: async ({ key }) => ({ success: key !== "203.0.113.1" }) } }));

  assert.equal(response.status, 429);
});
