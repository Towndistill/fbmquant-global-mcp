# Security Policy

## Authentication & API Boundary Model
- **Fail-Closed Verification**: Any `Authorization: Bearer` or `X-API-Key` header presented to `https://fbmquant.com/api/mcp` or `/api/v1/*` is verified in constant time (`timingSafeEqual`). Invalid, tampered, or expired credentials are rejected with `HTTP 401` rather than silently falling back to public tier.
- **Zero-PII Personal Tokens**: Personal MCP Tokens (`fbmq_u1.*`) issued after Google Sign-In at [https://fbmquant.com/agents](https://fbmquant.com/agents) are domain-separated HMAC-SHA256 signed tokens containing only an opaque subject hash and 90-day expiry. Never commit tokens into public repositories.
- **Zero-SSRF & Zero-Scraping**: `analyze_listing_url` parses user-supplied listing URLs strictly locally as strings and never executes outbound server fetches against third-party listing portals.
- **Abuse Controls**: Hard 32 KB request size cap (`HTTP 413`), bounded JSON-RPC batching (max 5 calls), per-IP sliding-window rate limits, and strict `Cache-Control: private, no-store` separation on authenticated responses.

## Reporting a Vulnerability
If you discover a security issue in this MCP bridge or `https://fbmquant.com/api/mcp`, please report it privately to **support@fbmquant.com** rather than opening a public GitHub issue. We respond promptly and appreciate responsible disclosure.
