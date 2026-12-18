<p align="center">
  <a href="https://fbmquant.com/agents">
    <img src="https://fbmquant.com/agents/opengraph-image" alt="FBMQuant Global — Hosted Remote MCP Server & Global Real Estate Quantitative Intelligence" width="100%" />
  </a>
</p>

<h1 align="center">FBMQuant Global MCP Server</h1>

<p align="center">
  <strong>The Independent Quantitative Referee for Global Real Estate AI Agents</strong><br/>
  100% Official Public Data · Deterministic Stamp-Duty &amp; Max-Offer Engine · US, Singapore &amp; UK (195 Live Markets)
</p>

<p align="center">
  <a href="https://fbmquant.com"><img src="https://img.shields.io/badge/Website-fbmquant.com-091b32?style=flat-square&labelColor=e4c078" alt="FBMQuant Global" /></a>&nbsp;
  <a href="https://chromewebstore.google.com/detail/ojaofahfmjodehpcibiapipahiekmfih"><img src="https://img.shields.io/badge/Chrome_Extension-Live_on_CWS-091b32?style=flat-square&labelColor=e4c078" alt="Chrome Web Store Extension" /></a>&nbsp;
  <a href="https://fbmquant.com/agents"><img src="https://img.shields.io/badge/Remote_MCP-Streamable_HTTP-091b32?style=flat-square&labelColor=e4c078" alt="Hosted Remote MCP" /></a>&nbsp;
  <a href="https://registry.modelcontextprotocol.io/v0.1/servers?search=fbmquant"><img src="https://img.shields.io/badge/MCP_Registry-com.fbmquant-091b32?style=flat-square&labelColor=e4c078" alt="Official MCP Registry" /></a>&nbsp;
  <a href="https://glama.ai/mcp/connectors/com.fbmquant/global-real-estate"><img src="https://glama.ai/mcp/connectors/com.fbmquant/global-real-estate/badges/score.svg" alt="Glama MCP Connector Score" /></a>&nbsp;
  <a href="https://fbmquant.com/api/v1/openapi.json"><img src="https://img.shields.io/badge/OpenAPI-3.1-091b32?style=flat-square&labelColor=e4c078" alt="OpenAPI 3.1" /></a>&nbsp;
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-091b32?style=flat-square&labelColor=e4c078" alt="MIT License" /></a>
</p>

---

## Why FBMQuant Global MCP?

Most real estate tools are locked to a single country, built for manual clicking, or rely on fragile listing scraping. **FBMQuant Global** gives AI Agents (**Claude**, **Cursor**, **Antigravity**, **Windsurf**, **ChatGPT MCP**) a **single cross-border schema** and a **zero-hallucination deterministic underwriting engine**:

- **Zero-Install Hosted Remote MCP**: Connect in 10 seconds via `https://fbmquant.com/api/mcp` (Streamable HTTP JSON-RPC 2.0) — or use the included zero-dependency Node 20+ `stdio` bridge.
- **Batch Market Screening in 1 Call**: Filter and rank all **195 live markets** (50 US Metros + 80 US ZIPs + 26 Singapore HDB Towns + 39 UK Cities & London Boroughs) by buyer leverage, YoY price change, Months of Supply, overvaluation %, and official gross rent yield.
- **Zero-Hallucination Tax & Bid Math**: LLMs routinely miscalculate progressive stamp duties and amortization. Our engine computes exact **US 30Y fixed / PMI / HOA**, **Singapore IRAS BSD & ABSD (0–60%) / MAS TDSR & MSR / 99-Year Lease Decay**, **England & Wales HMRC SDLT (+5%/+7%)**, and **Scotland LBTT (+8% ADS)** with binary-search walk-away pricing.
- **100% Official Public Data · Zero Listing Scraping**: Powered exclusively by Redfin AWS S3 open datasets, Federal Reserve FRED (`MORTGAGE30US`, `DGS10`, `DRSFRMACBS`, `CORSFRMACBS`), US Census SAIPE, US HUD FY 2026 SAFMR, Singapore `data.gov.sg` HDB Resale & Rentals, UK HM Land Registry UK HPI (OGL v3.0), UK ONS ASHE & PIPR (OGL v3.0), and UK Ministry of Justice Mortgage & Landlord Possession Statistics (OGL v3.0).

---

## 10-Second Quickstart (Hosted Remote MCP — Recommended)

Paste into **Claude.ai / Claude Desktop (Connectors)**, **Cursor** (`.cursor/mcp.json`), **Antigravity** (`mcp_config.json`), or any Streamable HTTP MCP client:

```json
{
  "mcpServers": {
    "fbmquant-global": {
      "url": "https://fbmquant.com/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_PERSONAL_MCP_TOKEN_OPTIONAL"
      }
    }
  }
}
```

> **Works immediately with no token** on the Public Evaluation tier (4 latest pulse periods, top 10 screener rows, 20 req/min).
> Sign in free with Google at **[fbmquant.com/agents](https://fbmquant.com/agents)** to generate a signed, zero-PII 90-day **Personal MCP Token** unlocking full pulse history, 30 screener rows/call, full annual wealth curves, and `120 req/min`.

### Alternative: Zero-Dependency Local `stdio` Bridge (Node 20+)

For legacy `stdio`-only clients, run directly from GitHub with `npx` (no manual clone needed) or clone this repo and invoke `index.mjs` locally — requests are forwarded sequentially in strict FIFO order to `https://fbmquant.com/api/mcp`:

```json
{
  "mcpServers": {
    "fbmquant-global": {
      "command": "npx",
      "args": ["-y", "github:Towndistill/fbmquant-global-mcp"],
      "env": {
        "FBMQUANT_MCP_URL": "https://fbmquant.com/api/mcp",
        "FBMQUANT_API_KEY": "YOUR_PERSONAL_MCP_TOKEN_OPTIONAL"
      }
    }
  }
}
```

See [`examples/`](./examples/) for ready-to-paste client configs and real-world underwriting prompts.

---

## 10 Registered MCP Tools & 4 Native Prompts

| Tool | Category | What It Does |
| :--- | :--- | :--- |
| `screen_markets` | **Batch Screener** | Filter & rank all 195 US, Singapore, and UK markets in 1 call by buyer leverage score, YoY change, Months of Supply, price drops, overvaluation %, and official gross rent yield. |
| `analyze_listing_url` | **Negotiation Memo** | Parse a Zillow, Redfin, Rightmove, Zoopla, PropertyGuru, or 99.co listing URL **strictly locally** (zero scraping, zero outbound fetch), auto-match the official market, and return an opening bid, target close, walk-away ceiling, and talking points. |
| `run_deal_stress_test` | **Deterministic Referee** | Binary-search breakeven Max Offer and multi-year Buy-vs-Rent wealth comparison with exact local stamp duties, PMI, DTI/MAS TDSR/MSR, and 99Y lease-decay penalties. |
| `run_sensitivity_matrix` | **Negotiation Matrix** | Generate up to a 4×4 Interest Rate × Bid Discount negotiation grid in a single call with walk-away breakeven thresholds. |
| `run_family_decision_advisor` | **4-Role Household Model** | Panoramic household decision model for **prospective buyers**, **2022–23 peak underwater holders**, **low-rate equity-locked owners**, and **sell-old-buy-new trade-up families** — with Pure Finance vs. Family Stability dual lens, 5 hard safety redlines, monthly cashflow ledger, and prepayment vs. sovereign yield arbitrage. |
| `get_distress_radar` | **Leading Credit Radar** | Statutory cross-border Mortgage Distress & Foreclosure Leading Radar: Federal Reserve FRED single-family delinquency & charge-off trends, UK Ministry of Justice County Court mortgage & landlord possession claims (OGL v3.0), and Singapore HDB `<65Y` remaining-lease credit buffer. |
| `compare_markets` | **Cross-Border** | Side-by-side comparison of 2–3 markets on the public tier (or up to 4 markets with a free Personal MCP Token / Seat Key), e.g., Austin vs. Manchester vs. Singapore Tampines, across yields, supply regimes, overvaluation, and entry stamp-duty friction. |
| `get_liquidity_valuation` | **Market Anchors** | Valuation anchor (overvaluation %, official gross rent yield, net cap rate vs. 10Y sovereign yield), liquidity regime, and localized tax/financing rules. |
| `get_market_pulse` | **Official Calendar** | True native-frequency (`weekly` or `monthly`) transaction, price, and inventory pulse calendar with statutory attribution. |
| `list_markets` | **Directory** | Search and paginate across `us`, `us-zip`, `sg`, and `uk` markets. |

**Built-in MCP Prompts**: `listing_negotiation_memo`, `global_buyer_screen`, `sg_hdb_vs_condo_audit`, `uk_btl_yield_screen`.

---

## Example Prompts to Try Right Away

1. **Buyer Negotiation Memo**:
   > *"Use FBMQuant Global MCP to run `analyze_listing_url` on `https://www.redfin.com/TX/Austin/example-78704/home/123` with ask price \$750,000, then run a 3×4 `run_sensitivity_matrix` and draft a concise buyer-agent negotiation email."*
2. **US Buyer's Market Screen**:
   > *"Call `screen_markets(country='us', max_price=550000, min_months_of_supply=5.5, limit=10)`, then `compare_markets` on the top 3 results highlighting official gross rent yield and overvaluation."*
3. **UK Buy-to-Let England vs. Scotland Audit**:
   > *"Screen UK cities by `yield_desc`, then compare Manchester (`uk_btl_additional` SDLT +5%) vs. Edinburgh (`uk_btl_additional` Scottish LBTT +8% ADS) against the UK 10Y Gilt."*
4. **Singapore HDB Lease Decay vs. Condo ABSD**:
   > *"Compare a S\$820,000 Tampines HDB resale flat (54 yrs remaining lease) vs. a S\$1.65M private condo for `pr_1st` and `foreigner` profiles with S\$180k annual household income."*
5. **Underwater Owner & Cross-Border Credit Stress Check**:
   > *"Call `get_distress_radar(region='all')` to compare US bank delinquency vs. UK landlord possession trends, then run `run_family_decision_advisor` for an Austin `underwater_holder` who bought at \$620k, owes \$515k at 7.1%, and holds \$55k cash."*

---

## Authentication, Rate Limits & Security Guardrails

| Tier | Credential | Throughput | Scope |
| :--- | :--- | :--- | :--- |
| **Public Evaluation** | None | `20 MCP` / `30 REST` req/min | Latest 4 pulse periods · Top 10 screener rows · Compare up to 3 markets · Milestone wealth years |
| **Free Member Token** | Signed HMAC Bearer (`fbmq_u1.*`) via [fbmquant.com/agents](https://fbmquant.com/agents) | `120 MCP` / `180 REST` req/min | Full pulse history · 30 screener rows · Compare up to 4 markets · Full annual wealth trajectory |
| **Commercial API / MCP Seat** | Dedicated Seat Key (`$49–$199/mo`) | `240 req/min` | Full history · 50 screener rows · Compare up to 4 markets · Commercial attribution & team SLA |

- **Fail-Closed Auth**: Invalid, tampered, or expired Bearer / `X-API-Key` credentials immediately return `HTTP 401` (JSON-RPC `-32001`).
- **Zero-PII Signed Tokens**: Personal tokens carry only an opaque hashed subject ID and 90-day expiry — never email addresses or web session secrets.
- **Abuse & SSRF Protections**: Hard `32 KB` request payload cap (`HTTP 413`), bounded JSON-RPC batches (max 5), strictly local URL string parsing in `analyze_listing_url` (zero outbound server fetches), and strict `Cache-Control: private, no-store` isolation.

See [`SECURITY.md`](./SECURITY.md) for responsible disclosure.

---

## Live Official Data Coverage (195 Markets)

| Region | Coverage | Official Public Sources |
| :--- | :--- | :--- |
| **United States** | 50 Metros + 80 ZIPs | Redfin Public AWS S3 (`redfin_data_center`), Federal Reserve FRED (`MORTGAGE30US`, `DGS10`, `DRSFRMACBS`, `CORSFRMACBS`), US Census SAIPE 2025, US HUD FY 2026 SAFMR |
| **Singapore** | 26 HDB Towns | `data.gov.sg` Official HDB Resale Flat Prices & HDB Rental Approvals, HDB/MAS Rate Benchmarks & Remaining-Lease Credit Monitor |
| **United Kingdom** | 39 Cities & London Boroughs | HM Land Registry & ONS UK HPI (OGL v3.0), UK Ministry of Justice Mortgage & Landlord Possessions (OGL v3.0), Bank of England SONIA & UK 10Y Gilt, ONS ASHE & PIPR (OGL v3.0) |

---

## Quick Verification (`curl`)

```bash
# Discover server capabilities & 10 registered tools
curl -s https://fbmquant.com/api/mcp | jq '{name, version, tools: [.tools[].name]}'

# Call tools/list via Streamable HTTP JSON-RPC 2.0
curl -s -X POST https://fbmquant.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | jq '.result.tools[].name'

# Query cross-border mortgage distress & foreclosure radar (REST)
curl -s "https://fbmquant.com/api/v1/distress" | jq '{us: .us.delinquency_rate_pct, uk_landlord_yoy: .uk.landlord_claims_yoy_pct}'

# Query REST multi-factor screener
curl -s "https://fbmquant.com/api/v1/screen?country=uk&sort_by=yield_desc&limit=5" | jq '.results'
```

---

## Try Online via Glama MCP Directory

You can browse all 10 tools, inspect live health & uptime telemetry, and test `https://fbmquant.com/api/mcp` directly in your browser using Glama's [MCP Inspector](https://glama.ai/mcp/inspector):

[![FBMQuant Global Real Estate Quant MCP connector](https://glama.ai/mcp/connectors/com.fbmquant/global-real-estate/badges/score.svg)](https://glama.ai/mcp/connectors/com.fbmquant/global-real-estate)

- Live Glama Connector: [glama.ai/mcp/connectors/com.fbmquant/global-real-estate](https://glama.ai/mcp/connectors/com.fbmquant/global-real-estate)
- Glama Server Listing: [glama.ai/mcp/servers/@Towndistill/fbmquant-global-mcp](https://glama.ai/mcp/servers/@Towndistill/fbmquant-global-mcp)

---

## Ecosystem & Related Links

- 🌐 **FBMQuant Global Web Platform**: [https://fbmquant.com](https://fbmquant.com)
- 🧩 **Official Chrome Extension (Live on CWS)**: [Install FBMQuant Real Estate Quant Referee](https://chromewebstore.google.com/detail/ojaofahfmjodehpcibiapipahiekmfih)
- 🤖 **Agent Portal & Free Token Issuer**: [https://fbmquant.com/agents](https://fbmquant.com/agents)
- 🔌 **OpenAPI 3.1 Specification**: [https://fbmquant.com/api/v1/openapi.json](https://fbmquant.com/api/v1/openapi.json)
- 🇨🇳 **China Market Edition (中文楼市量化)**: [https://www.fbmquant.cn](https://www.fbmquant.cn) · [`Towndistill/fbmquant-cli`](https://github.com/Towndistill/fbmquant-cli)

---

## Disclaimer & License

- Client bridge code in this repository is open-sourced under the **[MIT License](./LICENSE)**.
- Benchmark datasets returned by `https://fbmquant.com/api/mcp` and `/api/v1/*` are governed by [FBMQuant Global Terms of Use](https://fbmquant.com/terms). Quantitative outputs are for analytical and educational decision support only — not licensed financial, tax, legal, or mortgage advice.
- UK benchmarks contain HM Land Registry, Office for National Statistics, and Ministry of Justice data © Crown copyright and database right 2026 (Open Government Licence v3.0).
