const CACHE_NAME = "rms-menu-images-v1";
const MAX_CACHE_ENTRIES = 200;

const SIGNING_PARAM_EXACT = new Set([
  "signature",
  "sig",
  "expires",
  "token",
  "awsaccesskeyid",
  "googleaccessid",
  "policy",
  "key-pair-id",
  "se",
  "sp",
  "sv",
  "sr",
  "st",
  "spr",
  "skoid",
  "sktid",
  "skt",
  "ske",
  "sks",
  "skv",
]);

function isSigningParam(key) {
  const lower = key.toLowerCase();
  return (
    lower.startsWith("x-amz-") ||
    lower.startsWith("x-goog-") ||
    SIGNING_PARAM_EXACT.has(lower)
  );
}

function getNormalizedImageKey(rawUrl) {
  try {
    const url = new URL(rawUrl, self.location.origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    // Strip Oracle OCI PAR random token prefix if present
    const normalizedPath = url.pathname.replace(
      /^\/p\/[^/]+(\/n\/.+\/o\/.+)$/,
      "$1"
    );

    const keptParams = [];
    url.searchParams.forEach((value, key) => {
      if (!isSigningParam(key)) {
        keptParams.push([key, value]);
      }
    });
    keptParams.sort((a, b) =>
      a[0] === b[0] ? a[1].localeCompare(b[1]) : a[0].localeCompare(b[0])
    );

    const search =
      keptParams.length > 0
        ? "?" +
          keptParams
            .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
            .join("&")
        : "";

    return `${url.origin}${normalizedPath}${search}`;
  } catch {
    return null;
  }
}

function isLocalAppAsset(url) {
  if (url.origin !== self.location.origin) {
    return false;
  }
  const { pathname } = url;
  return (
    pathname.startsWith("/@") ||
    pathname.startsWith("/src/") ||
    pathname.startsWith("/node_modules/") ||
    pathname.startsWith("/assets/") ||
    pathname === "/favicon.svg" ||
    pathname === "/icons.svg"
  );
}

async function trimCache(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_CACHE_ENTRIES) {
    return;
  }
  const overflow = keys.length - MAX_CACHE_ENTRIES;
  for (let i = 0; i < overflow; i += 1) {
    await cache.delete(keys[i]);
  }
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) => key.startsWith("rms-menu-images-") && key !== CACHE_NAME
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || request.destination !== "image") {
    return;
  }

  let parsed;
  try {
    parsed = new URL(request.url, self.location.origin);
  } catch {
    return;
  }

  if (
    (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
    isLocalAppAsset(parsed)
  ) {
    return;
  }

  const normalizedKey = getNormalizedImageKey(request.url);
  if (!normalizedKey) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(normalizedKey);
      if (cached) {
        return cached;
      }

      const response = await fetch(request);
      const contentType = response.headers.get("content-type") || "";
      if (
        (response.ok && contentType.startsWith("image/")) ||
        response.type === "opaque"
      ) {
        const clone = response.clone();
        event.waitUntil(
          cache
            .put(normalizedKey, clone)
            .then(() => trimCache(cache))
            .catch(() => {})
        );
      }

      return response;
    })()
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") {
    return;
  }

  if (data.type === "EVICT_IMAGE" && typeof data.url === "string") {
    const key = getNormalizedImageKey(data.url);
    if (key) {
      event.waitUntil(
        caches
          .open(CACHE_NAME)
          .then((cache) => cache.delete(key))
          .catch(() => {})
      );
    }
    return;
  }

  if (data.type === "CLEAR_IMAGE_CACHE") {
    event.waitUntil(caches.delete(CACHE_NAME).catch(() => {}));
  }
});
