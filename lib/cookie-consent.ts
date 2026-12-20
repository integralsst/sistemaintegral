export const CONSENT_STORAGE_KEY = "sis_cookie_consent_v1";
export const CONSENT_COOKIE_NAME = "sis_cookie_consent";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 días

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

type ConsentWindow = Window & {
  dataLayer?: Array<Record<string, unknown> | unknown[]>;
  gtag?: (...args: unknown[]) => void;
  fbq?: ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue?: unknown[];
    loaded?: boolean;
    version?: string;
    push?: (...args: unknown[]) => void;
  };
  _fbq?: unknown;
};

export function readStoredConsent(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics === "boolean" && typeof parsed.marketing === "boolean") {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConsent(prefs: CookiePreferences) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignorar en navegación privada restringida
  }
  const value = encodeURIComponent(
    JSON.stringify({ a: prefs.analytics ? 1 : 0, m: prefs.marketing ? 1 : 0 })
  );
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`;
  applyConsent(prefs);
  window.dispatchEvent(new CustomEvent("sis:cookie-consent-updated", { detail: prefs }));
}

function loadGoogleAnalytics(gaId: string) {
  const win = window as ConsentWindow;
  if (!document.getElementById("sis-ga4-script")) {
    const script = document.createElement("script");
    script.id = "sis-ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    win.dataLayer = win.dataLayer || [];
    win.gtag = function gtag(...args: unknown[]) {
      win.dataLayer?.push(args);
    };
    win.gtag("js", new Date());
    win.gtag("config", gaId, { anonymize_ip: true });
  }
}

function loadMetaPixel(pixelId: string) {
  const win = window as ConsentWindow;
  if (document.getElementById("sis-meta-pixel-script")) return;

  const fbqFn: NonNullable<ConsentWindow["fbq"]> = function (...args: unknown[]) {
    if (fbqFn.callMethod) {
      fbqFn.callMethod(...args);
    } else {
      fbqFn.queue?.push(args);
    }
  };
  fbqFn.push = fbqFn;
  fbqFn.loaded = true;
  fbqFn.version = "2.0";
  fbqFn.queue = [];
  win.fbq = fbqFn;
  win._fbq = fbqFn;

  const script = document.createElement("script");
  script.id = "sis-meta-pixel-script";
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  win.fbq("init", pixelId);
  win.fbq("track", "PageView");
}

function clearNonEssentialCookies(prefixes: string[]) {
  if (typeof document === "undefined") return;
  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const name = cookie.split("=")[0]?.trim();
    if (!name) continue;
    if (prefixes.some((p) => name.startsWith(p))) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    }
  }
}

/**
 * Aplica realmente las preferencias de cookies:
 * - Sincroniza Google Consent Mode v2 si gtag existe.
 * - Carga GA4 (NEXT_PUBLIC_GA_ID) únicamente si analytics === true.
 * - Carga Meta Pixel (NEXT_PUBLIC_META_PIXEL_ID) únicamente si marketing === true.
 * - Limpia cookies analíticas/publicitarias si el usuario las revoca.
 */
export function applyConsent(prefs: CookiePreferences) {
  if (typeof window === "undefined") return;
  const win = window as ConsentWindow;

  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

  if (prefs.analytics && gaId) {
    loadGoogleAnalytics(gaId);
  } else if (!prefs.analytics) {
    clearNonEssentialCookies(["_ga", "_gid", "_gat"]);
  }

  if (prefs.marketing && metaPixelId) {
    loadMetaPixel(metaPixelId);
  } else if (!prefs.marketing) {
    clearNonEssentialCookies(["_fbp", "_fbc"]);
  }

  if (typeof win.gtag === "function") {
    win.gtag("consent", "update", {
      analytics_storage: prefs.analytics ? "granted" : "denied",
      ad_storage: prefs.marketing ? "granted" : "denied",
      ad_user_data: prefs.marketing ? "granted" : "denied",
      ad_personalization: prefs.marketing ? "granted" : "denied",
    });
  }

  if (typeof win.fbq === "function") {
    win.fbq("consent", prefs.marketing ? "grant" : "revoke");
  }
}
