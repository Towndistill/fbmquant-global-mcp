#!/usr/bin/env node
/**
 * FBMQuant Global MCP Server — Zero-Dependency Stdio-to-Streamable-HTTP Bridge (v2.0.0)
 *
 * Bridges stdio-only MCP clients (Claude Desktop, Cursor, Antigravity, Windsurf)
 * directly to FBMQuant Global's Hosted Remote MCP server (https://fbmquant.com/api/mcp),
 * exposing all 8 deterministic quant underwriting & screening tools + 4 native prompts.
 *
 * Environment variables:
 *   FBMQUANT_MCP_URL   Override remote MCP URL (default: https://fbmquant.com/api/mcp)
 *   FBMQUANT_API_BASE  Legacy base URL override (auto-appends /api/mcp)
 *   FBMQUANT_API_KEY   Optional Personal MCP Token (fbmq_u1.*) or API Seat key
 */

import readline from "node:readline";

const DEFAULT_BASE = (process.env.FBMQUANT_API_BASE || "https://fbmquant.com").replace(/\/$/, "");
const REMOTE_MCP_URL = (process.env.FBMQUANT_MCP_URL || `${DEFAULT_BASE}/api/mcp`).trim();
const API_KEY = (process.env.FBMQUANT_API_KEY || "").trim();
const REQUEST_TIMEOUT_MS = 20_000;

function writeLine(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function sendError(id, code, message) {
  writeLine({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
}

async function forwardToRemoteMcp(msg) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": "fbmquant-global-mcp-bridge/2.0.0",
  };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(REMOTE_MCP_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
      signal: controller.signal,
    });

    if (res.status === 202 || res.status === 204) {
      return null;
    }

    const text = await res.text();
    let parsed = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch {
      parsed = null;
    }

    if (!res.ok) {
      if (parsed && parsed.jsonrpc === "2.0" && parsed.error) {
        return { jsonrpc: "2.0", id: msg.id ?? null, error: parsed.error };
      }
      const errMsg =
        (parsed && (parsed.error?.message || parsed.error)) ||
        `Remote MCP HTTP ${res.status}`;
      return {
        jsonrpc: "2.0",
        id: msg.id ?? null,
        error: { code: res.status === 401 ? -32001 : -32000, message: String(errMsg) },
      };
    }

    return parsed;
  } finally {
    clearTimeout(timer);
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    sendError(null, -32700, "Parse error");
    return;
  }

  // Notifications without an id require no stdout response
  if (typeof msg.method === "string" && msg.method.startsWith("notifications/")) {
    return;
  }

  try {
    const response = await forwardToRemoteMcp(msg);
    if (response !== null && response !== undefined) {
      writeLine(response);
    }
  } catch (err) {
    const reason =
      err && err.name === "AbortError"
        ? "Timed out connecting to FBMQuant Global MCP endpoint."
        : "Failed to reach FBMQuant Global MCP endpoint.";
    sendError(msg.id ?? null, -32000, reason);
  }
});
