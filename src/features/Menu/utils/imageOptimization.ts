const MENU_IMAGE_CACHE_NAME = "rms-menu-images-v1";
const preconnectedOrigins = new Set<string>();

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

function isSigningParam(key: string): boolean {
  const lower = key.toLowerCase();
  return (
    lower.startsWith("x-amz-") ||
    lower.startsWith("x-goog-") ||
    SIGNING_PARAM_EXACT.has(lower)
  );
}

/**
 * Normalizes presigned image URLs (OCI PAR, S3, R2, GCS, Azure SAS) so the
 * cache key stays stable even when temporary signatures rotate.
 */
export function getNormalizedImageKey(rawUrl: string): string | null {
  try {
    const base =
      typeof window !== "undefined" ? window.location.origin : "http://localhost";
    const url = new URL(rawUrl, base);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    // Strip Oracle OCI PAR random token prefix if present
    const normalizedPath = url.pathname.replace(
      /^\/p\/[^/]+(\/n\/.+\/o\/.+)$/,
      "$1"
    );

    const keptParams: Array<[string, string]> = [];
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

export function registerMenuImageServiceWorker(): void {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return;
  }

  navigator.serviceWorker
    .register("/menu-image-sw.js", { scope: "/" })
    .catch(() => {});
}

export function evictCachedImage(url: string): void {
  if (typeof navigator !== "undefined" && navigator.serviceWorker?.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: "EVICT_IMAGE",
      url,
    });
  }

  if (typeof window !== "undefined" && "caches" in window) {
    const key = getNormalizedImageKey(url);
    if (key) {
      window.caches
        .open(MENU_IMAGE_CACHE_NAME)
        .then((cache) => cache.delete(key))
        .catch(() => {});
    }
  }
}

export function clearCachedImages(): void {
  if (typeof navigator !== "undefined" && navigator.serviceWorker?.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: "CLEAR_IMAGE_CACHE",
    });
  }

  if (typeof window !== "undefined" && "caches" in window) {
    window.caches.delete(MENU_IMAGE_CACHE_NAME).catch(() => {});
  }
}

/**
 * Adds preconnect + dns-prefetch resource hints for external image origins
 * so TLS/DNS handshakes begin before the browser starts downloading images.
 */
export function preconnectImageOrigins(
  urls: Array<string | null | undefined>
): void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }

  for (const rawUrl of urls) {
    if (!rawUrl) continue;

    let parsed: URL;
    try {
      parsed = new URL(rawUrl, window.location.href);
    } catch {
      continue;
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") continue;
    if (parsed.origin === window.location.origin) continue;
    if (preconnectedOrigins.has(parsed.origin)) continue;

    preconnectedOrigins.add(parsed.origin);

    if (
      !document.head.querySelector(
        `link[rel="preconnect"][href="${parsed.origin}"]`
      )
    ) {
      const preconnect = document.createElement("link");
      preconnect.rel = "preconnect";
      preconnect.href = parsed.origin;
      preconnect.crossOrigin = "anonymous";
      document.head.appendChild(preconnect);
    }

    if (
      !document.head.querySelector(
        `link[rel="dns-prefetch"][href="${parsed.origin}"]`
      )
    ) {
      const dnsPrefetch = document.createElement("link");
      dnsPrefetch.rel = "dns-prefetch";
      dnsPrefetch.href = parsed.origin;
      document.head.appendChild(dnsPrefetch);
    }
  }
}

interface ImageDimensionsSource {
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
}

async function decodeImage(file: File): Promise<ImageDimensionsSource> {
  if (typeof createImageBitmap === "function") {
    const bitmap = await createImageBitmap(file);
    return {
      source: bitmap,
      width: bitmap.width,
      height: bitmap.height,
      cleanup: () => bitmap.close(),
    };
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Failed to decode image."));
      el.src = objectUrl;
    });

    return {
      source: img,
      width: img.naturalWidth,
      height: img.naturalHeight,
      cleanup: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

function replaceExtension(filename: string, mimeType: string): string {
  const ext =
    mimeType === "image/webp"
      ? ".webp"
      : mimeType === "image/png"
      ? ".png"
      : ".jpg";

  const dotIndex = filename.lastIndexOf(".");
  const baseName = dotIndex > 0 ? filename.slice(0, dotIndex) : filename;
  return `${baseName}${ext}`;
}

/**
 * Resizes oversized dish photos and re-encodes them as WebP (with JPEG/PNG fallback)
 * before upload so future menu renders download significantly fewer bytes.
 * Returns the original file whenever compression isn't beneficial or fails.
 */
export async function optimizeImageForUpload(
  file: File,
  options?: { maxDimension?: number; quality?: number }
): Promise<File> {
  const maxDimension = options?.maxDimension ?? 960;
  const quality = options?.quality ?? 0.8;

  try {
    const decoded = await decodeImage(file);
    try {
      const { source, width, height } = decoded;
      if (width <= 0 || height <= 0) return file;

      const longestSide = Math.max(width, height);
      const scale = longestSide > maxDimension ? maxDimension / longestSide : 1;
      const targetWidth = Math.max(1, Math.round(width * scale));
      const targetHeight = Math.max(1, Math.round(height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) return file;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

      let blob = await canvasToBlob(canvas, "image/webp", quality);
      if (!blob || blob.type !== "image/webp") {
        const fallbackType =
          file.type === "image/png" ? "image/png" : "image/jpeg";
        blob = await canvasToBlob(canvas, fallbackType, quality);
      }

      if (!blob || blob.size === 0 || blob.size >= file.size) {
        return file;
      }

      return new File([blob], replaceExtension(file.name, blob.type), {
        type: blob.type,
        lastModified: file.lastModified,
      });
    } finally {
      decoded.cleanup();
    }
  } catch {
    return file;
  }
}
