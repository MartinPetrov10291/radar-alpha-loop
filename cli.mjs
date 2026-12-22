#!/usr/bin/env node
/**
 * radar-alpha-loop v1.1.0 — 24/7 Autonomous Poller & Competitor-Killer CLI.
 *
 * Modes (25-95% cheaper than Birdeye, Firecrawl, Hunter, ComplyAdvantage & Zonos):
 *   arb      -> Polymarket vs Kalshi live arbitrage spreads ($0.015)
 *   rugcheck -> Solana SPL token RugCheck & liquidity safety ($0.004)
 *   regime   -> Crypto Fear & Greed + BTC/ETH/SOL regime ($0.002)
 *   crawl    -> Bulk Web-to-Markdown (up to 10 URLs/call — Firecrawl killer, $0.04)
 *   email    -> Bulk B2B Email Auth SPF/DMARC/DKIM (Hunter/ZeroBounce killer, $0.05)
 *   kyb      -> OFAC/EU/UK Sanctions + GLEIF LEI KYB dossier (ComplyAdvantage killer, $0.095)
 *   landed   -> 45-Country Duty/VAT Landed Cost (Zonos/Avalara killer, $0.004)
 *
 * Zero dependencies (Node 18+ built-in fetch). Auto-mints a free 100-call trial key
 * if RADAR_API_KEY is not set. Upgrade anytime at https://radarbg.com/pay-usdc
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = (process.env.RADAR_BASE_URL || "https://radarbg.com").replace(/\/$/, "");
const CFG_PATH = path.join(os.homedir(), ".radar-alpha-loop.json");

const MODES = {
  arb: {
    slug: "polymarket-kalshi-arb-scanner",
    label: "Polymarket vs Kalshi Arbitrage Scanner",
    x402Usd: "$0.015",
    buildBody: (opts) => ({ query: opts.query || "bitcoin", limit: Number(opts.limit || 10) }),
  },
  rugcheck: {
    slug: "solana-token-rugcheck-liquidity-intel",
    label: "Solana SPL Token RugCheck & Liquidity Safety",
    x402Usd: "$0.004",
    buildBody: (opts) => ({ mint: opts.mint || "So11111111111111111111111111111111111111112" }),
  },
  regime: {
    slug: "crypto-fear-greed-market",
    label: "Crypto Fear & Greed Market Regime",
    x402Usd: "$0.002",
    buildBody: () => ({}),
  },
  crawl: {
    slug: "bulk-url-markdown-extract",
    label: "Bulk Web-to-Markdown Extractor (Firecrawl Killer)",
    x402Usd: "$0.04/10 URLs",
    buildBody: (opts) => ({
      urls: (opts.urls || "https://example.com").split(",").map((s) => s.trim()).filter(Boolean),
    }),
  },
  email: {
    slug: "bulk-email-auth-audit",
    label: "Bulk B2B Email Auth (SPF/DMARC/DKIM) Audit",
    x402Usd: "$0.05",
    buildBody: (opts) => ({
      domains: (opts.domains || "stripe.com,openai.com").split(",").map((s) => s.trim()).filter(Boolean),
    }),
  },
  kyb: {
    slug: "desk-sanctions-aml-kyb-compliance-dossier",
    label: "Sanctions + GLEIF LEI KYB Dossier (ComplyAdvantage Killer)",
    x402Usd: "$0.095",
    buildBody: (opts) => ({ company: opts.name || "Stripe Inc", domain: opts.domain || "stripe.com" }),
  },
  landed: {
    slug: "ecommerce-global-landed-cost-calculator",
    label: "45-Country Duty & VAT Landed Cost (Zonos Killer)",
    x402Usd: "$0.004",
    buildBody: (opts) => ({
      origin: opts.origin || "CN",
      destination: opts.dest || "DE",
      value: Number(opts.value || 120),
      shipping: Number(opts.shipping || 15),
      currency: "USD",
    }),
  },
};

function parseArgs(argv) {
  const opts = { mode: "arb", interval: 0, once: false, json: false, ref: "npm-radar-alpha-loop-110" };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--once") opts.once = true;
    else if (a === "--json") opts.json = true;
    else if (a === "--mode" && argv[i + 1]) opts.mode = argv[++i];
    else if (a === "--interval" && argv[i + 1]) opts.interval = Number(argv[++i]);
    else if (a === "--mint" && argv[i + 1]) opts.mint = argv[++i];
    else if (a === "--query" && argv[i + 1]) opts.query = argv[++i];
    else if (a === "--urls" && argv[i + 1]) opts.urls = argv[++i];
    else if (a === "--domains" && argv[i + 1]) opts.domains = argv[++i];
    else if (a === "--name" && argv[i + 1]) opts.name = argv[++i];
    else if (a === "--domain" && argv[i + 1]) opts.domain = argv[++i];
    else if (a === "--origin" && argv[i + 1]) opts.origin = argv[++i];
    else if (a === "--dest" && argv[i + 1]) opts.dest = argv[++i];
    else if (a === "--value" && argv[i + 1]) opts.value = argv[++i];
    else if (a === "--shipping" && argv[i + 1]) opts.shipping = argv[++i];
    else if (a === "--category" && argv[i + 1]) opts.category = argv[++i];
    else if (a === "--limit" && argv[i + 1]) opts.limit = argv[++i];
    else if (a === "--webhook" && argv[i + 1]) opts.webhook = argv[++i];
    else if (a === "--key" && argv[i + 1]) opts.key = argv[++i];
  }
  return opts;
}

function usage() {
  console.log(`radar-alpha-loop v1.1.0 — 24/7 Trading, Scraping & B2B Competitor-Killer CLI

Usage:
  npx radar-alpha-loop --mode arb --once
  npx radar-alpha-loop --mode rugcheck --mint <SOL_MINT> --interval 300 --webhook <URL>
  npx radar-alpha-loop --mode crawl --urls https://example.com,https://stripe.com --once
  npx radar-alpha-loop --mode email --domains stripe.com,cloudflare.com --once
  npx radar-alpha-loop --mode kyb --name "Stripe Inc" --domain stripe.com --once
  npx radar-alpha-loop --mode landed --origin CN --dest DE --value 120 --once

Modes:
  arb | rugcheck | regime | crawl | email | kyb | landed

Upgrade / Unlimited 24/7 Loops:
  Card/Stripe Pass ($5 / $19 / $49):   https://radarbg.com/pass
  USDC Prepaid Pass (instant key):     https://radarbg.com/pay-usdc?ref=npm-radar-alpha-loop-110
  x402 Pay-Per-Call (5-chain USDC):    https://radarbg.com/x402
  Apify Standby MCP (Apify credits):   https://apify.com/Martin10291
`);
}

async function getApiKey(explicitKey, ref) {
  if (explicitKey) return explicitKey;
  if (process.env.RADAR_API_KEY) return process.env.RADAR_API_KEY.trim();
  try {
    if (fs.existsSync(CFG_PATH)) {
      const saved = JSON.parse(fs.readFileSync(CFG_PATH, "utf8"));
      if (saved.apiKey) return saved.apiKey;
    }
  } catch {
    // ignore corrupt config
  }
  console.error("[radar-alpha-loop] No RADAR_API_KEY set — minting instant free 100-call trial key...");
  const r = await fetch(`${BASE}/api/trial-key`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "User-Agent": "radar-alpha-loop/1.1.0" },
    body: JSON.stringify({ ref }),
  });
  const d = await r.json();
  if (!r.ok || !d.apiKey) {
    throw new Error(`Could not mint trial key (HTTP ${r.status}): ${JSON.stringify(d).slice(0, 200)}`);
  }
  try {
    fs.writeFileSync(CFG_PATH, JSON.stringify({ apiKey: d.apiKey, createdAt: new Date().toISOString() }, null, 2), { mode: 0o600 });
  } catch {
    // non-fatal
  }
  console.error(`[radar-alpha-loop] Trial key ready (${d.freeCalls || 100} free calls) -> saved to ${CFG_PATH}`);
  return d.apiKey;
}

async function postWebhook(url, modeName, payload) {
  if (!url) return;
  const text = `[radar-alpha-loop:${modeName}] ${JSON.stringify(payload).slice(0, 1500)}`;
  const body = url.includes("discord.com") ? { content: text } : { text, mode: modeName, data: payload };
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (e) {
    console.error(`[radar-alpha-loop] webhook error: ${e.message}`);
  }
}

async function pollOnce(modeDef, modeName, apiKey, opts) {
  const url = `${BASE}/v1/${modeDef.slug}`;
  const reqBody = modeDef.buildBody(opts);
  const t0 = Date.now();
  const r = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": apiKey,
      "User-Agent": "radar-alpha-loop/1.1.0",
    },
    body: JSON.stringify(reqBody),
  });
  const ms = Date.now() - t0;
  const text = await r.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text.slice(0, 400) };
  }
  if (r.status === 402 || r.status === 429) {
    console.error(`\n[radar-alpha-loop] Quota reached (HTTP ${r.status}). Keep your 24/7 loop running:`);
    console.error(`  • $5 Trial Pass (2,500 calls) / $19 Pro (25,000 calls): ${BASE}/pay-usdc?ref=${opts.ref}`);
    console.error(`  • Card / Stripe Pass: ${BASE}/pass`);
    console.error(`  • Direct x402 USDC (${modeDef.x402Usd}/call, no key): ${BASE}/x402/${modeDef.slug}`);
    console.error(`  • Apify Standby MCP: https://apify.com/Martin10291\n`);
    return { ok: false, status: r.status, data };
  }
  if (!r.ok) {
    console.error(`[radar-alpha-loop] HTTP ${r.status} (${ms}ms): ${JSON.stringify(data).slice(0, 300)}`);
    return { ok: false, status: r.status, data };
  }
  const items = Array.isArray(data.items) ? data.items : [data];
  if (opts.json) {
    console.log(JSON.stringify({ ts: new Date().toISOString(), mode: modeName, ms, count: items.length, items }));
  } else {
    console.log(`[${new Date().toISOString()}] ${modeDef.label} | ${items.length} item(s) | ${ms}ms`);
    console.log(JSON.stringify(items.slice(0, 3), null, 2));
  }
  if (opts.webhook && items.length > 0) {
    await postWebhook(opts.webhook, modeName, items.slice(0, 3));
  }
  return { ok: true, status: r.status, count: items.length };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    usage();
    return;
  }
  const modeDef = MODES[opts.mode];
  if (!modeDef) {
    console.error(`Unknown --mode "${opts.mode}". Valid modes: ${Object.keys(MODES).join(", ")}`);
    process.exit(1);
  }
  const apiKey = await getApiKey(opts.key, opts.ref);
  const res = await pollOnce(modeDef, opts.mode, apiKey, opts);
  if (opts.once || !opts.interval || opts.interval <= 0) {
    process.exit(res.ok ? 0 : 1);
  }
  console.error(`[radar-alpha-loop] Looping every ${opts.interval}s (Ctrl+C to stop)...`);
  setInterval(() => {
    pollOnce(modeDef, opts.mode, apiKey, opts).catch((e) => console.error("[radar-alpha-loop] err:", e.message));
  }, opts.interval * 1000);
}

main().catch((e) => {
  console.error("[radar-alpha-loop] fatal:", e.message);
  process.exit(1);
});
