# High-Signal Agent Prompt Workflows for FBMQuant Global MCP

Copy any prompt below into **Claude**, **Cursor**, **Antigravity**, or **ChatGPT MCP** after connecting `https://fbmquant.com/api/mcp`.

---

## 1. Zillow / Redfin Listing Negotiation Memo (`analyze_listing_url` + `run_sensitivity_matrix`)

```text
Use FBMQuant Global MCP to underwrite this listing:
URL: https://www.redfin.com/TX/Austin/example-home-78704/home/123456
Asking Price: $645,000 | Holding Horizon: 7 years | Down Payment: 20%

1) Run analyze_listing_url to benchmark ask price vs official ZIP 78704 median, Months of Supply, and buyer leverage.
2) Run run_sensitivity_matrix across mortgage rates [5.75, 6.25, 6.75] and price cuts [0, 5, 10, 15].
3) Output my opening bid anchor, target close price, walk-away ceiling, and a concise email my buyer agent can send to the listing agent.
```

## 2. Batch Screen US Buyer's Markets Under $550k (`screen_markets` + `compare_markets`)

```text
Call FBMQuant Global's screen_markets tool for country="us" with max_price=550000, min_months_of_supply=5.5, sort_by="buyer_leverage_desc", limit=10.
Then run compare_markets on the top 3 results and build an investment committee summary comparing Months of Supply, price-drop share, official gross rent yield, overvaluation %, and 7-year buy-vs-rent verdict.
```

## 3. Singapore HDB 99-Year Lease Decay vs. Private Condo ABSD Audit

```text
Using FBMQuant Global MCP, compare buying a S$820,000 HDB resale flat in Tampines (slug="tampines", buyer_profile="pr_1st") with 54 years remaining lease versus a S$1,650,000 private condo (property_type="private", buyer_profile="pr_1st" and also test buyer_profile="foreigner").
Check MAS TDSR/MSR with annual_household_income=180000 and highlight exact IRAS BSD/ABSD cash required and lease-decay drag.
```

## 4. UK Buy-to-Let Yield Screen: England SDLT (+5%) vs. Scotland LBTT (+8% ADS)

```text
Call FBMQuant Global's screen_markets(country="uk", sort_by="yield_desc", limit=10) to find the highest-yielding UK cities vs the 10Y Gilt.
Then compare Manchester vs Edinburgh using compare_markets and run_deal_stress_test with buyer_profile="uk_btl_additional" at each city's median price. Show exact SDLT vs Scottish LBTT (+8% ADS) upfront friction and net cap rate spread.
```
