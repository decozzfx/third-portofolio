// Usage: CF_ACCOUNT_ID=... CF_API_TOKEN=... npm run wa-stats -- [days]
const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env;
if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
  console.error(
    "Missing CF_ACCOUNT_ID or CF_API_TOKEN (token needs Account Analytics Read).",
  );
  process.exit(1);
}

const days = Number(process.argv[2] ?? 30);
if (!Number.isInteger(days) || days < 1 || days > 365) {
  console.error("days must be an integer between 1 and 365.");
  process.exit(1);
}

const sql = `SELECT index1 AS location, SUM(_sample_interval) AS clicks FROM decoz_wa_clicks WHERE timestamp > NOW() - INTERVAL '${days}' DAY GROUP BY location ORDER BY clicks DESC`;

const res = await fetch(
  `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/analytics_engine/sql`,
  {
    method: "POST",
    headers: { Authorization: `Bearer ${CF_API_TOKEN}` },
    body: sql,
    signal: AbortSignal.timeout(30_000),
  },
);
if (!res.ok) {
  console.error(`Query failed: ${res.status} ${await res.text()}`);
  process.exit(1);
}

const { data } = await res.json();
console.log(`WhatsApp clicks, last ${days} days`);
console.table(data.map((r) => ({ location: r.location, clicks: Number(r.clicks) })));
console.log("total:", data.reduce((n, r) => n + Number(r.clicks), 0));
