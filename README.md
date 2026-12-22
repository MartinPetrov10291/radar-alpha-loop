# radar-alpha-loop (v1.1.0)

Zero-dependency 24/7 autonomous poller & **Competitor-Killer CLI** — **40–95% cheaper** than Firecrawl, Birdeye, Hunter, ComplyAdvantage, and Zonos, with **0% charge on errors**.

| Mode | Replaces | Competitor Price | RadarBG Price |
|---|---|---|---|
| `--mode crawl` | Firecrawl / Jina | `$0.01–$0.05/page` | `$0.04` for 10 URLs |
| `--mode rugcheck` | Birdeye / Nansen | `$99–$299/mo` | `$0.004/call` |
| `--mode arb` | Manual / Paid Scanners | `$49+/mo` | `$0.015/call` |
| `--mode email` | Hunter / ZeroBounce | `$49–$149/mo` | `$0.05` bulk batch |
| `--mode kyb` | ComplyAdvantage / Dow Jones | `$1.00–$5.00/check` | `$0.095/dossier` |
| `--mode landed` | Zonos / Avalara | `$0.15–$0.50/call` | `$0.004/call` |

## 1-Command Quickstart (Auto-Mints Free 100-Call Trial Key)

```bash
# Bulk Web-to-Markdown (Firecrawl Killer)
npx radar-alpha-loop --mode crawl --urls https://example.com,https://stripe.com --once

# Polymarket vs Kalshi live arbitrage spreads
npx radar-alpha-loop --mode arb --once

# Solana SPL token RugCheck (24/7 every 5 min -> Discord/Slack webhook)
npx radar-alpha-loop --mode rugcheck --mint So11111111111111111111111111111111111111112 --interval 300 --webhook https://discord.com/api/webhooks/...

# Sanctions + GLEIF LEI KYB Dossier (ComplyAdvantage Killer)
npx radar-alpha-loop --mode kyb --name "Stripe Inc" --domain stripe.com --once

# 45-Country Duty & VAT Landed Cost (Zonos Killer)
npx radar-alpha-loop --mode landed --origin CN --dest DE --value 120 --once
```

## Scale to 24/7 Production (Pick Your Rail)
- **Prepaid Pass (Card/Stripe or USDC):** `$5` (2,500 calls) · `$19` (25,000 calls) · `$49` (100,000 calls) → [radarbg.com/pay-usdc](https://radarbg.com/pay-usdc?ref=npm-radar-alpha-loop-110) | [radarbg.com/pass](https://radarbg.com/pass)
- **x402 & MPP Pay-Per-Call (5-Chain USDC):** `https://radarbg.com/x402/<slug>`
- **Apify Standby MCP (Apify Credits):**
  - [Crypto & Polymarket Alpha MCP](https://apify.com/Martin10291/radar-crypto-polymarket-mcp)
  - [KYB & Sanctions Compliance MCP](https://apify.com/Martin10291/radar-kyb-compliance-mcp)
  - [E-Commerce & FDA Recalls MCP](https://apify.com/Martin10291/radar-ecommerce-fda-mcp)
  - [Cybersecurity & DevSecOps MCP](https://apify.com/Martin10291/radar-cyber-devsecops-mcp)
