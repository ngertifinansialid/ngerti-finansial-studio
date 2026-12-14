import { google } from "googleapis";

const DRIVE_SHEETS_SCOPES = [
  "https://www.googleapis.com/auth/drive",
  "https://www.googleapis.com/auth/spreadsheets",
];

/**
 * Creates Google Auth client for Drive & Sheets.
 * Supports:
 * - "oauth": OAuth 2.0 refresh token (works seamlessly with personal Gmail Google Drive quota)
 * - "service_account": Service Account JWT (recommended for Google Workspace Shared Drives)
 */
export function createGoogleWorkspaceAuth(cfg) {
  if (cfg.google.authMode === "service_account") {
    let email = cfg.google.serviceAccountEmail;
    let privateKey = cfg.google.serviceAccountPrivateKey;

    if (cfg.google.serviceAccountJsonB64) {
      const parsed = JSON.parse(
        Buffer.from(cfg.google.serviceAccountJsonB64, "base64").toString("utf8")
      );
      email = parsed.client_email;
      privateKey = parsed.private_key;
    }

    if (!email || !privateKey) {
      throw new Error(
        "GOOGLE_AUTH_MODE=service_account memerlukan GOOGLE_SERVICE_ACCOUNT_JSON_B64 atau EMAIL + PRIVATE_KEY."
      );
    }

    return new google.auth.JWT({
      email,
      key: privateKey,
      scopes: DRIVE_SHEETS_SCOPES,
    });
  }

  // Default: OAuth 2.0 auto-refresh client (shared client credentials with YouTube)
  if (!cfg.youtube.clientId || !cfg.youtube.clientSecret || !cfg.youtube.refreshToken) {
    throw new Error(
      "GOOGLE_AUTH_MODE=oauth memerlukan YT_CLIENT_ID, YT_CLIENT_SECRET, dan YT_REFRESH_TOKEN."
    );
  }

  const oauth2 = new google.auth.OAuth2(cfg.youtube.clientId, cfg.youtube.clientSecret);
  oauth2.setCredentials({ refresh_token: cfg.youtube.refreshToken });
  return oauth2;
}

/**
 * Creates YouTube Data API v3 OAuth 2.0 client with automatic access token refresh.
 */
export function createYouTubeOAuthClient(cfg) {
  if (!cfg.youtube.clientId || !cfg.youtube.clientSecret || !cfg.youtube.refreshToken) {
    throw new Error("Kredensial YouTube OAuth belum lengkap (YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN).");
  }
  const oauth2 = new google.auth.OAuth2(cfg.youtube.clientId, cfg.youtube.clientSecret);
  oauth2.setCredentials({ refresh_token: cfg.youtube.refreshToken });
  return oauth2;
}

export function createDriveClient(cfg) {
  return google.drive({ version: "v3", auth: createGoogleWorkspaceAuth(cfg) });
}

export function createSheetsClient(cfg) {
  return google.sheets({ version: "v4", auth: createGoogleWorkspaceAuth(cfg) });
}

export function createYouTubeClient(cfg) {
  return google.youtube({ version: "v3", auth: createYouTubeOAuthClient(cfg) });
}

export function createYouTubeAnalyticsClient(cfg) {
  return google.youtubeAnalytics({ version: "v2", auth: createYouTubeOAuthClient(cfg) });
}
