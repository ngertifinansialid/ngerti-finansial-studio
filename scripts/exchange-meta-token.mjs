/**
 * Exchanges a Meta short-lived User Access Token for:
 *  1) Long-Lived User Token (60 days)
 *  2) Never-Expiring Page Access Token + FB_PAGE_ID + linked IG_USER_ID
 * And automatically saves them into .env.
 *
 * Usage:
 *   node scripts/exchange-meta-token.mjs <APP_ID> <APP_SECRET> <SHORT_LIVED_TOKEN> [PAGE_INDEX]
 */
import fs from "node:fs";
import path from "node:path";

const [, , appId, appSecret, shortToken, pageIndexArg] = process.argv;
if (!appId || !appSecret || !shortToken) {
  console.error("Usage: node scripts/exchange-meta-token.mjs <APP_ID> <APP_SECRET> <SHORT_TOKEN> [PAGE_INDEX]");
  process.exit(1);
}

const graphVer = "v21.0";
const base = `https://graph.facebook.com/${graphVer}`;

function upsertEnvKey(key, value) {
  const envPath = path.resolve(process.cwd(), ".env");
  let content = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
  const regex = new RegExp(`^${key}=.*$`, "m");
  if (regex.test(content)) {
    content = content.replace(regex, `${key}=${value}`);
  } else {
    content += `${content.endsWith("\n") || !content ? "" : "\n"}${key}=${value}\n`;
  }
  fs.writeFileSync(envPath, content, "utf8");
}

// Step 1: Exchange short-lived user token -> long-lived user token
const exUrl = new URL(`${base}/oauth/access_token`);
exUrl.searchParams.set("grant_type", "fb_exchange_token");
exUrl.searchParams.set("client_id", appId);
exUrl.searchParams.set("client_secret", appSecret);
exUrl.searchParams.set("fb_exchange_token", shortToken);

const exRes = await fetch(exUrl);
const exData = await exRes.json();
if (!exRes.ok || !exData.access_token) {
  console.error("Gagal menukar ke Long-Lived User Token:", JSON.stringify(exData, null, 2));
  process.exit(1);
}
const longLivedUserToken = exData.access_token;
console.log("Long-Lived User Token OK (expires_in:", exData.expires_in || "unknown", "sec)");

// Step 2: Query /me/accounts to get Never-Expiring Page Access Token + linked Instagram Business Account
const accUrl = new URL(`${base}/me/accounts`);
accUrl.searchParams.set("fields", "id,name,access_token,instagram_business_account{id,username,name}");
accUrl.searchParams.set("access_token", longLivedUserToken);

const accRes = await fetch(accUrl);
const accData = await accRes.json();
if (!accRes.ok) {
  console.error("Gagal membaca /me/accounts:", JSON.stringify(accData, null, 2));
  process.exit(1);
}

const pages = accData.data || [];
if (pages.length === 0) {
  console.log("PERINGATAN: /me/accounts kosong! Pastikan Page dipilih di popup OAuth & permission pages_show_list + business_management aktif.");
  process.exit(2);
}

console.log(`Ditemukan ${pages.length} Facebook Page:`);
pages.forEach((p, idx) => {
  const ig = p.instagram_business_account;
  console.log(
    `  [${idx}] FB Page: "${p.name}" (id=${p.id}) | IG: ${ig ? `@${ig.username || ig.name} (id=${ig.id})` : "BELUM TERHUBUNG"}`
  );
});

const chosenIdx = pageIndexArg !== undefined ? parseInt(pageIndexArg, 10) : 0;
const chosen = pages[chosenIdx] || pages[0];
const igAcc = chosen.instagram_business_account;

upsertEnvKey("FB_PAGE_ID", chosen.id);
upsertEnvKey("FB_PAGE_ACCESS_TOKEN", chosen.access_token);
upsertEnvKey("ENABLE_FB_POST", "true");

if (igAcc?.id) {
  upsertEnvKey("IG_USER_ID", igAcc.id);
  // Page token derived from long-lived user token works for IG Graph API too
  upsertEnvKey("IG_ACCESS_TOKEN", chosen.access_token);
  upsertEnvKey("ENABLE_IG_POST", "true");
}

console.log("\n=== SAVED TO .env ===");
console.log(`FB_PAGE_ID=${chosen.id} (${chosen.name})`);
console.log(`ENABLE_FB_POST=true`);
if (igAcc?.id) {
  console.log(`IG_USER_ID=${igAcc.id} (@${igAcc.username || igAcc.name})`);
  console.log(`ENABLE_IG_POST=true`);
} else {
  console.log("IG_USER_ID=(kosong — Facebook Page ini belum terhubung ke akun Instagram Business)");
}
