/**
 * Shared resilience utilities: exponential backoff retry, HTTP fetch wrapper,
 * structured UTC/Jakarta logging, and safe error formatting.
 */

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function nowIso() {
  return new Date().toISOString();
}

export function formatTimestampForFilename(date = new Date(), timeZone = "Asia/Jakarta") {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .formatToParts(date)
    .reduce((acc, p) => {
      acc[p.type] = p.value;
      return acc;
    }, {});

  const hh = parts.hour === "24" ? "00" : parts.hour;
  return `${parts.year}${parts.month}${parts.day}_${hh}${parts.minute}`;
}

export function sanitizeSlug(input, fallback = "topic") {
  const cleaned = String(input || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
  return cleaned || fallback;
}

export function log(scope, message, meta) {
  const prefix = `[${nowIso()}] [${scope}]`;
  if (meta !== undefined) {
    console.log(`${prefix} ${message}`, typeof meta === "string" ? meta : JSON.stringify(meta));
  } else {
    console.log(`${prefix} ${message}`);
  }
}

export function formatError(err) {
  if (!err) return "Unknown error";
  if (typeof err === "string") return err;
  const status = err.status || err.code || err.response?.status;
  const apiMsg =
    err.response?.data?.error?.message ||
    err.errors?.[0]?.message ||
    err.message ||
    String(err);
  return status ? `[${status}] ${apiMsg}` : apiMsg;
}

/**
 * Determine whether an error is likely transient (network glitch, rate limit 429, 5xx).
 */
export function isRetryableError(err) {
  if (!err) return false;
  if (err.nonRetryable === true) return false;

  const rawMsg = String(err.message || "");
  if (/limit:\s*0\b/i.test(rawMsg)) return false;

  const status = Number(err.status || err.code || err.response?.status || 0);
  if ([408, 425, 429, 500, 502, 503, 504].includes(status)) return true;

  const code = String(err.code || err.cause?.code || "").toUpperCase();
  if (
    [
      "ECONNRESET",
      "ECONNREFUSED",
      "ETIMEDOUT",
      "ENOTFOUND",
      "EAI_AGAIN",
      "EPIPE",
      "UND_ERR_CONNECT_TIMEOUT",
      "UND_ERR_SOCKET",
      "FETCH_ERROR",
    ].includes(code)
  ) {
    return true;
  }

  const msg = String(err.message || "").toLowerCase();
  if (
    msg.includes("rate limit") ||
    msg.includes("quota") === false && msg.includes("temporarily unavailable") ||
    msg.includes("timeout") ||
    msg.includes("socket hang up") ||
    msg.includes("network")
  ) {
    return true;
  }

  return false;
}

/**
 * Retry wrapper with exponential backoff + jitter.
 */
export async function withRetry(fn, options = {}) {
  const {
    label = "operation",
    maxAttempts = 4,
    baseDelayMs = 1500,
    maxDelayMs = 20000,
    shouldRetry = isRetryableError,
  } = options;

  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastErr = err;
      const canRetry = attempt < maxAttempts && shouldRetry(err);
      if (!canRetry) throw err;

      const jitter = Math.round(Math.random() * 500);
      let delay = Math.min(maxDelayMs, baseDelayMs * Math.pow(2, attempt - 1) + jitter);
      const retryHint = String(err?.message || "").match(/retry in\s+([\d.]+)s/i);
      if (retryHint) {
        const hintMs = Math.ceil(parseFloat(retryHint[1]) * 1000) + 1500;
        delay = Math.min(70000, Math.max(delay, hintMs));
      }
      log(
        "RETRY",
        `${label} gagal pada percobaan ${attempt}/${maxAttempts} (${formatError(err)}). Coba lagi dalam ${delay}ms...`
      );
      await sleep(delay);
    }
  }
  throw lastErr;
}

/**
 * Fetch JSON with automatic timeout + retry for transient HTTP errors.
 */
export async function fetchJsonWithRetry(url, fetchOptions = {}, retryOptions = {}) {
  const timeoutMs = retryOptions.timeoutMs || 45000;
  return withRetry(
    async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(url, { ...fetchOptions, signal: controller.signal });
        const rawText = await res.text();
        let data = null;
        try {
          data = rawText ? JSON.parse(rawText) : {};
        } catch {
          data = { raw: rawText };
        }
        if (!res.ok) {
          const err = new Error(
            data?.error?.message ||
              data?.error_description ||
              data?.message ||
              `HTTP ${res.status}: ${rawText.slice(0, 300)}`
          );
          err.status = res.status;
          err.body = data;
          throw err;
        }
        return data;
      } finally {
        clearTimeout(timer);
      }
    },
    { label: retryOptions.label || url, ...retryOptions }
  );
}
