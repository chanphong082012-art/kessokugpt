"use strict";

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const { Pool } = require("pg");

const app = express();
const root = __dirname;
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "127.0.0.1";
const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const apiKey = [
  process.env.GEMINI_API_KEY,
  process.env.GEMINI_API_KEY_1,
  process.env.GEMINI_API_KEY_2
].map((value) => typeof value === "string" ? value.trim() : "").find(Boolean) || "";
const maxContextMessages = 15;
const maxJsonBytes = "16mb";
const database = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : false
    })
  : null;
if (database) {
  database.on("error", (error) => console.error("Unexpected PostgreSQL pool error:", error.message));
}

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(express.json({ limit: maxJsonBytes }));

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Tạm thời có quá nhiều yêu cầu. Hãy thử lại sau một phút." }
});

app.get("/api/health", async (req, res) => {
  let databaseStatus = "not_configured";
  if (database) {
    try {
      await database.query("SELECT 1");
      databaseStatus = "ready";
    } catch (error) {
      console.error("PostgreSQL health check failed:", error.message);
      databaseStatus = "unavailable";
    }
  }

  const aiStatus = apiKey ? "ready" : "not_configured";
  const healthy = databaseStatus === "ready" && aiStatus === "ready";
  res.status(healthy ? 200 : 503).json({
    status: healthy ? "ok" : "setup_required",
    database: databaseStatus,
    ai: aiStatus
  });
});

app.post("/api/chat", chatLimiter, async (req, res) => {
  if (!apiKey) {
    res.status(503).json({ error: "Gemini chưa được cấu hình trên máy chủ." });
    return;
  }
  if (!isValidChatRequest(req.body)) {
    res.status(400).json({ error: "Yêu cầu chat không hợp lệ hoặc vượt giới hạn ngữ cảnh." });
    return;
  }

  const controller = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) controller.abort();
  });

  let upstream;
  try {
    const url = new URL(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent`
    );
    url.searchParams.set("alt", "sse");
    const payload = {
      systemInstruction: req.body.systemInstruction,
      contents: req.body.contents,
      generationConfig: { thinkingConfig: { thinkingLevel: "low" } }
    };
    if (req.body.enableWebSearch === true) payload.tools = [{ googleSearch: {} }];

    upstream = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } catch (error) {
    if (controller.signal.aborted) return;
    console.error("Gemini request could not be started:", error.message);
    res.status(502).json({ error: "Không thể kết nối dịch vụ AI. Hãy thử lại sau." });
    return;
  }

  if (!upstream.ok) {
    let message = `Gemini trả về lỗi HTTP ${upstream.status}.`;
    try {
      const payload = await upstream.json();
      if (payload.error && typeof payload.error.message === "string") message = payload.error.message;
    } catch (error) {
      console.warn("Could not read Gemini error details:", error.message);
    }
    res.status(upstream.status).json({ error: message });
    return;
  }
  if (!upstream.body) {
    res.status(502).json({ error: "Gemini không trả về luồng dữ liệu." });
    return;
  }

  res.status(200);
  res.set({
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    "Connection": "keep-alive",
    "X-Accel-Buffering": "no"
  });
  res.flushHeaders();
  try {
    for await (const chunk of upstream.body) {
      if (res.destroyed) break;
      if (!res.write(chunk)) {
        await new Promise((resolve) => res.once("drain", resolve));
      }
    }
    if (!res.destroyed) res.end();
  } catch (error) {
    if (!controller.signal.aborted) {
      console.error("Gemini stream failed:", error.message);
      if (!res.destroyed) {
        res.write(`data: ${JSON.stringify({ error: { message: "Luồng trả lời AI bị gián đoạn." } })}\n\n`);
        res.end();
      }
    }
  }
});

app.use((req, res, next) => {
  if (["/server.js", "/package.json", "/package-lock.json", "/README.md", "/.gitignore"].includes(req.path)) {
    res.sendStatus(404);
    return;
  }
  next();
});
app.use(express.static(root, { dotfiles: "ignore", index: "index.html" }));

app.use((error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  if (error instanceof SyntaxError && Object.prototype.hasOwnProperty.call(error, "body")) {
    res.status(400).json({ error: "Dữ liệu JSON không hợp lệ." });
    return;
  }
  if (error && error.type === "entity.too.large") {
    res.status(413).json({ error: "Yêu cầu vượt quá dung lượng cho phép." });
    return;
  }
  console.error("Unhandled server error:", error);
  res.status(500).json({ error: "Máy chủ gặp lỗi không mong đợi." });
});

function isValidChatRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return false;
  const prompt = body.systemInstruction;
  if (!prompt || !Array.isArray(prompt.parts) || typeof prompt.parts[0]?.text !== "string") return false;
  if (prompt.parts[0].text.length > 30000) return false;
  if (!Array.isArray(body.contents) || body.contents.length < 1 || body.contents.length > maxContextMessages) return false;

  return body.contents.every((message) => {
    if (!message || !["user", "model"].includes(message.role) || !Array.isArray(message.parts)) return false;
    if (message.parts.length < 1 || message.parts.length > 8) return false;
    return message.parts.every((part) => {
      if (!part || typeof part !== "object") return false;
      if (typeof part.text === "string") return part.text.length <= 30000;
      if (!part.inlineData || typeof part.inlineData !== "object") return false;
      return /^image\/(jpeg|png|webp|gif)$/i.test(part.inlineData.mimeType || "")
        && typeof part.inlineData.data === "string"
        && part.inlineData.data.length <= 12 * 1024 * 1024;
    });
  });
}

const server = app.listen(port, host, () => {
  console.log(`Kessoku server listening at http://${host}:${port}`);
});

function shutdown() {
  server.close(async () => {
    if (database) await database.end();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
