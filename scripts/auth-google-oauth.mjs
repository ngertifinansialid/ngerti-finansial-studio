/**
 * One-time local OAuth 2.0 helper to generate YT_REFRESH_TOKEN
 * covering Full YouTube Creator Studio + Analytics + Comments + Drive + Sheets scopes.
 *
 * Prerequisites:
 *   Set YT_CLIENT_ID and YT_CLIENT_SECRET in .env
 *   Add http://localhost:3456/oauth2callback to Authorized Redirect URIs in Google Cloud Console.
 *
 * Usage:
 *   npm run auth:google
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { google } from "googleapis";
import dotenv from "dotenv";

dotenv.config();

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

const clientId = process.env.YT_CLIENT_ID;
const clientSecret = process.env.YT_CLIENT_SECRET;
const redirectUri = "http://localhost:3456/oauth2callback";

if (!clientId || !clientSecret) {
  console.error("Isi YT_CLIENT_ID dan YT_CLIENT_SECRET di file .env terlebih dahulu.");
  process.exit(1);
}

const oauth2 = new google.auth.OAuth2(clientId, clientSecret, redirectUri);
const scopes = [
  "https://www.googleapis.com/auth/youtube",
  "https://www.googleapis.com/auth/youtube.force-ssl",
  "https://www.googleapis.com/auth/yt-analytics.readonly",
  "https://www.googleapis.com/auth/drive",
  "https://www.googleapis.com/auth/spreadsheets",
];

const authUrl = oauth2.generateAuthUrl({
  access_type: "offline",
  prompt: "consent",
  scope: scopes,
});

console.log("\n=== GOOGLE OAUTH 2.0 HELPER (YouTube Full + Analytics + Comments + Drive + Sheets) ===");
console.log("Buka URL berikut di browser lalu login dengan akun Google channel Anda:\n");
console.log(authUrl);
console.log("\nMenunggu callback di http://localhost:3456/oauth2callback ...");

const server = http.createServer(async (req, res) => {
  if (!req.url?.startsWith("/oauth2callback")) {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }

  const u = new URL(req.url, redirectUri);
  const code = u.searchParams.get("code");
  const error = u.searchParams.get("error");

  if (error || !code) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end(`OAuth dibatalkan atau gagal: ${error || "missing code"}`);
    server.close();
    process.exit(1);
  }

  try {
    const { tokens } = await oauth2.getToken(code);
    if (tokens.refresh_token) {
      upsertEnvKey("YT_REFRESH_TOKEN", tokens.refresh_token);
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      "<h2>OAuth Google Berhasil!</h2><p>YT_REFRESH_TOKEN sudah otomatis tersimpan ke file <b>.env</b>. Anda bisa menutup tab ini dan kembali ke chat.</p>"
    );

    console.log("\n=== BERHASIL! ===");
    console.log(
      tokens.refresh_token
        ? "YT_REFRESH_TOKEN berhasil disimpan otomatis ke .env!"
        : "PERINGATAN: refresh_token tidak dikembalikan — coba revoke akses app di myaccount.google.com/permissions lalu ulangi."
    );
    server.close();
  } catch (err) {
    res.writeHead(500);
    res.end("Token exchange gagal: " + err.message);
    console.error(err);
    server.close();
    process.exit(1);
  }
});

server.listen(3456);
