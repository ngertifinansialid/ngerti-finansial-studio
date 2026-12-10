/**
 * One-time local OAuth 2.0 helper to generate TT_REFRESH_TOKEN
 * for TikTok Content Posting API v2 (video.publish, video.upload).
 *
 * Prerequisites:
 *   Set TT_CLIENT_KEY and TT_CLIENT_SECRET in .env
 *   Add http://localhost:3457/tiktok/callback to Redirect URI in TikTok Developer Portal.
 *
 * Usage:
 *   npm run auth:tiktok
 */
import http from "node:http";
import crypto from "node:crypto";
import dotenv from "dotenv";

dotenv.config();

const clientKey = process.env.TT_CLIENT_KEY;
const clientSecret = process.env.TT_CLIENT_SECRET;
const redirectUri = "http://localhost:3457/tiktok/callback";

if (!clientKey || !clientSecret) {
  console.error("Isi TT_CLIENT_KEY dan TT_CLIENT_SECRET di file .env terlebih dahulu.");
  process.exit(1);
}

const csrfState = crypto.randomBytes(16).toString("hex");
const authParams = new URLSearchParams({
  client_key: clientKey,
  scope: "user.info.basic,video.publish,video.upload",
  response_type: "code",
  redirect_uri: redirectUri,
  state: csrfState,
});

const authUrl = `https://www.tiktok.com/v2/auth/authorize/?${authParams.toString()}`;

console.log("\n=== TIKTOK OAUTH 2.0 HELPER (Content Posting API v2) ===");
console.log("Buka URL berikut di browser lalu login akun TikTok Anda:\n");
console.log(authUrl);
console.log("\nMenunggu callback di http://localhost:3457/tiktok/callback ...");

const server = http.createServer(async (req, res) => {
  if (!req.url?.startsWith("/tiktok/callback")) {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }

  const u = new URL(req.url, redirectUri);
  const code = u.searchParams.get("code");
  const state = u.searchParams.get("state");

  if (!code || state !== csrfState) {
    res.writeHead(400);
    res.end("OAuth TikTok gagal atau state tidak cocok.");
    server.close();
    process.exit(1);
  }

  try {
    const tokenParams = new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    });

    const resp = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: tokenParams.toString(),
    });
    const data = await resp.json();

    if (!data.refresh_token) {
      throw new Error("TikTok tidak mengembalikan refresh_token: " + JSON.stringify(data));
    }

    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("OAuth TikTok berhasil! Kembali ke terminal untuk menyalin TT_REFRESH_TOKEN.");

    console.log("\n=== BERHASIL! Salin ke file .env / GitHub Secrets Anda ===");
    console.log(`TT_REFRESH_TOKEN=${data.refresh_token}`);
    server.close();
  } catch (err) {
    res.writeHead(500);
    res.end("Token exchange gagal: " + err.message);
    console.error(err);
    server.close();
    process.exit(1);
  }
});

server.listen(3457);
