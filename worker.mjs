"use strict";

const GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash"
];
const MAX_CONTEXT_MESSAGES = 15;
const MAX_PROMPT_CHARS = 30000;
const MAX_REQUEST_BYTES = 16 * 1024 * 1024;
const MAX_ADMIN_REQUEST_BYTES = 2048;
const MAX_IMAGE_BYTES = 12 * 1024 * 1024;

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/health") {
      if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
      const aiStatus = getApiKeys(env).length ? "ready" : "not_configured";
      const healthy = aiStatus === "ready";
      return json({
        status: healthy ? "ok" : "setup_required",
        database: "not_required",
        ai: aiStatus
      }, healthy ? 200 : 503);
    }

    if (pathname === "/api/admin/verify") {
      if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
      if (typeof env.ADMIN_PASSWORD !== "string" || !env.ADMIN_PASSWORD.trim()) {
        return json({ error: "Quản trị viên chưa được cấu hình trên máy chủ." }, 503);
      }
      if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
        return json({ error: "Yêu cầu xác minh không hợp lệ." }, 400);
      }
      if (!env.ADMIN_LIMITER || typeof env.ADMIN_LIMITER.limit !== "function") {
        console.error("Cloudflare admin rate limiter binding is missing or invalid.");
        return json({ error: "Máy chủ chưa cấu hình giới hạn đăng nhập quản trị." }, 503);
      }
      try {
        const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
        const rateResult = await env.ADMIN_LIMITER.limit({ key: clientIp });
        if (!rateResult.success) {
          return json({ error: "Quá nhiều lần thử. Hãy đợi một phút rồi thử lại." }, 429);
        }
      } catch (error) {
        console.error("Cloudflare admin rate limiter failed:", error.message);
        return json({ error: "Không thể kiểm tra giới hạn đăng nhập." }, 503);
      }

      let body;
      try {
        body = await readJsonBody(request, MAX_ADMIN_REQUEST_BYTES);
      } catch (error) {
        const status = error instanceof RequestBodyError ? error.status : 400;
        return json({ error: "Yêu cầu xác minh không hợp lệ." }, status);
      }
      if (!body || typeof body !== "object" || Array.isArray(body)
        || typeof body.password !== "string" || body.password.length < 1 || body.password.length > 256) {
        return json({ error: "Yêu cầu xác minh không hợp lệ." }, 400);
      }
      if (!await matchesSecret(body.password, env.ADMIN_PASSWORD)) {
        return json({ error: "Mật khẩu quản trị không đúng." }, 401);
      }
      return json({ apiKeyConfigured: getApiKeys(env).length > 0 });
    }

    if (pathname !== "/api/chat" && pathname !== "/api/gemini") {
      if (env.ASSETS && typeof env.ASSETS.fetch === "function") return env.ASSETS.fetch(request);
      return json({ error: "Not found." }, 404);
    }
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

    const apiKeys = getApiKeys(env);
    if (!apiKeys.length) return json({ error: "Gemini chưa được cấu hình trên máy chủ." }, 503);

    if (env.CHAT_LIMITER) {
      if (typeof env.CHAT_LIMITER.limit !== "function") {
        console.error("Cloudflare rate limiter binding is invalid.");
        return json({ error: "Máy chủ chưa cấu hình giới hạn yêu cầu." }, 503);
      }
      try {
        const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
        const rateResult = await env.CHAT_LIMITER.limit({ key: clientIp });
        if (!rateResult.success) {
          return json({ error: "Tạm thời có quá nhiều yêu cầu. Hãy thử lại sau một phút." }, 429);
        }
      } catch (error) {
        console.error("Cloudflare rate limiter failed:", error.message);
        return json({ error: "Không thể kiểm tra giới hạn yêu cầu." }, 503);
      }
    }

    if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
      return json({ error: "Yêu cầu chat không hợp lệ hoặc vượt giới hạn ngữ cảnh." }, 400);
    }

    let body;
    try {
      body = await readJsonBody(request);
    } catch (error) {
      const status = error instanceof RequestBodyError ? error.status : 400;
      return json({
        error: status === 413
          ? "Yêu cầu vượt quá dung lượng cho phép."
          : "Dữ liệu JSON không hợp lệ."
      }, status);
    }

    if (!isValidChatRequest(body)) {
      return json({ error: "Yêu cầu chat không hợp lệ hoặc vượt giới hạn ngữ cảnh." }, 400);
    }

    const payload = {
      systemInstruction: body.systemInstruction,
      contents: body.contents
    };
    if (body.enableWebSearch === true) payload.tools = [{ googleSearch: {} }];

    let upstream;
    let lastStatus = 502;
    requests: for (const apiKey of apiKeys) {
      for (const model of GEMINI_MODELS) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;
        try {
          upstream = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(payload),
            signal: request.signal
          });
        } catch (error) {
          if (request.signal.aborted) return new Response(null, { status: 499 });
          console.error(`Gemini request for ${model} could not be started:`, error.message);
          return json({ error: "Không thể kết nối dịch vụ AI. Hãy thử lại sau." }, 502);
        }

        if (upstream.ok) break requests;
        lastStatus = upstream.status;
        if (upstream.status === 404) continue;
        if (upstream.status === 429) break;
        break requests;
      }
    }

    if (!upstream.ok) {
      let message = `Gemini trả về lỗi HTTP ${lastStatus}.`;
      try {
        const responseBody = await upstream.json();
        if (typeof responseBody.error?.message === "string") message = responseBody.error.message;
      } catch (error) {
        console.warn("Could not read Gemini error details:", error.message);
      }
      return json({ error: message }, upstream.status);
    }

    if (!upstream.body) return json({ error: "Gemini không trả về luồng dữ liệu." }, 502);

    return new Response(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
        "X-Content-Type-Options": "nosniff"
      }
    });
  }
};

function getApiKeys(env) {
  return [env.GEMINI_API_KEY, env.GEMINI_KEY_1, env.GEMINI_KEY_2]
    .filter((value) => typeof value === "string")
    .map((value) => value.trim())
    .filter(Boolean);
}

class RequestBodyError extends Error {
  constructor(status) {
    super("Invalid request body.");
    this.status = status;
  }
}

async function readJsonBody(request, maxBytes = MAX_REQUEST_BYTES) {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    throw new RequestBodyError(413);
  }

  if (!request.body) throw new RequestBodyError(400);

  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      throw new RequestBodyError(413);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new RequestBodyError(400);
  }
}

async function matchesSecret(candidate, expected) {
  const encoder = new TextEncoder();
  const [candidateDigest, expectedDigest] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(candidate)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected))
  ]);
  const candidateBytes = new Uint8Array(candidateDigest);
  const expectedBytes = new Uint8Array(expectedDigest);
  let difference = 0;
  for (let index = 0; index < candidateBytes.length; index += 1) {
    difference |= candidateBytes[index] ^ expectedBytes[index];
  }
  return difference === 0;
}

function isValidChatRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return false;
  const prompt = body.systemInstruction;
  if (!prompt || !Array.isArray(prompt.parts) || typeof prompt.parts[0]?.text !== "string") return false;
  if (prompt.parts[0].text.length > MAX_PROMPT_CHARS) return false;
  if (!Array.isArray(body.contents) || body.contents.length < 1 || body.contents.length > MAX_CONTEXT_MESSAGES) return false;

  return body.contents.every((message) => {
    if (!message || !["user", "model"].includes(message.role) || !Array.isArray(message.parts)) return false;
    if (message.parts.length < 1 || message.parts.length > 8) return false;
    return message.parts.every((part) => {
      if (!part || typeof part !== "object") return false;
      if (typeof part.text === "string") return part.text.length <= MAX_PROMPT_CHARS;
      if (!part.inlineData || typeof part.inlineData !== "object") return false;
      return /^image\/(jpeg|png|webp|gif)$/i.test(part.inlineData.mimeType || "")
        && typeof part.inlineData.data === "string"
        && part.inlineData.data.length <= MAX_IMAGE_BYTES;
    });
  });
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
