# radar-alpha-loop

Zero-dependency 24/7 autonomous poller CLI for **Solana SPL RugCheck**, **Polymarket vs Kalshi Arbitrage**, **Crypto Fear & Greed Regime**, and **Bulk B2B Email Auth/KYB** — backed by [RadarBG](https://radarbg.com/static/reports/radar-alpha-loop/index.html).

## 1-Command Quickstart (Auto-Mints Free 100-Call Trial Key)

```bash
# Polymarket vs Kalshi live arbitrage spreads
npx radar-alpha-loop --mode arb --once

# Solana SPL token RugCheck & liquidity safety (24/7 every 5 min + Discord/Slack webhook)
npx radar-alpha-loop --mode rugcheck --mint So11111111111111111111111111111111111111112 --interval 300 --webhook https://discord.com/api/webhooks/...

# Crypto Fear & Greed market regime (JSON lines for piping)
npx radar-alpha-loop --mode regime --json --once

# Bulk B2B email deliverability & SPF/DMARC/DKIM audit
npx radar-alpha-loop --mode email --domains stripe.com,cloudflare.com --once
```

## Scaling to 24/7 Production Loops

When your free 100 trial calls finish, keep the exact same command running with:
- **Prepaid Pass (Card/Stripe or USDC — no monthly lock-in):** `$5` (2,500 calls) · `$19` (25,000 calls) · `$49` (100,000 calls) → [radarbg.com/pay-usdc](https://radarbg.com/pay-usdc?ref=npm-radar-alpha-loop) or [radarbg.com/pass](https://radarbg.com/pass)
- **Direct x402 / MPP Pay-Per-Call (5-Chain USDC: Base, Solana, Arbitrum, Polygon, Avalanche):** `https://radarbg.com/x402/<slug>` (0% charge on errors)
- **Using Claude / Cursor / Apify Credits?** Connect directly to our Pay-Per-Event Standby MCP servers on Apify Store:
  - [Crypto & Polymarket Alpha MCP](https://apify.com/Martin10291/radar-crypto-polymarket-mcp)
  - [KYB & Sanctions Compliance MCP](https://apify.com/Martin10291/radar-kyb-compliance-mcp)
  - [E-Commerce & FDA Recalls MCP](https://apify.com/Martin10291/radar-ecommerce-fda-mcp)
  - [Cybersecurity & DevSecOps MCP](https://apify.com/Martin10291/radar-cyber-devsecops-mcp)
