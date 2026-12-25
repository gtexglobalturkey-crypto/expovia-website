// Analytics is opt-in and limited to the corporate public website.
import { newsPagePaths } from "../data/news.js";
const ID = "G-8T1N5W7MBZ";
export const CONSENT_KEY = "viafa-analytics-consent-v1";
export const CONSENT_OPEN = "viafa:analytics-consent-open";
const OPT_OUT = `ga-disable-${ID}`;
const SIX_MONTHS = 180 * 24 * 60 * 60;
const PUBLIC_ROUTES = new Set([
  ...newsPagePaths,
  "/", "/about", "/services", "/contact", "/exhibitions", "/industries", "/viamate",
  "/exhibition-detail/inapa-2027",
  "/exhibition-detail/transport-logistics-indonesia-2027",
  "/exhibition-detail/contech-vietnam-2027",
  "/exhibition-detail/securex-south-africa-2027",
  ...["otomotiv-ve-yan-sanayi", "madencilik", "insaat-ve-altyapi", "enerji", "gida-ve-tarim", "endustri-ve-imalat", "tasimacilik-ve-lojistik", "guvenlik-ve-is-guvenligi", "teknoloji", "is-hizmetleri"].map(slug => `/industries/${slug}`),
]);
const LEGAL_ROUTES = new Set(["/privacy-policy", "/cookie-policy", "/terms-of-use"]);
const normalize = path => path.replace(/\/+$/, "") || "/";
export const isAnalyticsPage = pathname => PUBLIC_ROUTES.has(normalize(pathname));
export const isCorporatePage = pathname => isAnalyticsPage(pathname) || LEGAL_ROUTES.has(normalize(pathname));

let currentPage = "";
let previousPage = "";
let initialized = false;

export function readConsent() {
  try {
    const entry = JSON.parse(localStorage.getItem(CONSENT_KEY));
    return entry && entry.expires > Date.now() && ["granted", "denied"].includes(entry.value) ? entry.value : null;
  } catch { return null; }
}

export function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ value, expires: Date.now() + SIX_MONTHS * 1000 }));
    return true;
  } catch { return false; }
}

export function stopAnalytics({ eraseCookies = false } = {}) {
  window[OPT_OUT] = true;
  currentPage = "";
  if (!eraseCookies) return;
  previousPage = "";
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && name !== "_ga_8T1N5W7MBZ") continue;
    for (const domain of ["", "; Domain=expoviafair.com", "; Domain=.expoviafair.com"]) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}; SameSite=Lax; Secure`;
    }
  }
}

function safePageUrl(pathname, search) {
  const url = new URL(normalize(pathname), window.location.origin);
  const query = new URLSearchParams(search);
  // Only fixed marketing channels and campaign identifiers; no free text,
  // forms, email addresses, contact prefill, or arbitrary query parameters.
  const accepted = {
    utm_source: /^(linkedin|youtube|instagram|facebook|mailing|mailrelay|newsletter|viafa)$/i,
    utm_medium: /^(social|organic|email|video|referral)$/i,
    utm_campaign: /^(?:inapa|contech|securex|transport|viafa)(?:[-_](?:2027|2026|card[0-9]?|video|short|newsletter|organic|dec[0-9]{1,2}|jan[0-9]{1,2}))*$/i,
  };
  for (const [key, pattern] of Object.entries(accepted)) {
    const value = query.get(key);
    if (value && pattern.test(value)) url.searchParams.set(key, value.toLowerCase());
  }
  return url.href;
}

function referrerOrigin() {
  try { return new URL(document.referrer).origin; } catch { return ""; }
}

export function trackPage(pathname, search) {
  if (readConsent() !== "granted" || !isAnalyticsPage(pathname)) {
    stopAnalytics();
    return;
  }
  window[OPT_OUT] = false;
  const page = safePageUrl(pathname, search);
  if (currentPage === page) return;
  const referrer = previousPage || referrerOrigin();
  if (!initialized) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", ID, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: SIX_MONTHS, cookie_update: false,
      page_location: page, page_referrer: referrer,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.appendChild(script);
    initialized = true;
  }
  window.gtag("set", { page_location: page, page_referrer: referrer });
  window.gtag("event", "page_view", { page_location: page, page_referrer: referrer, send_to: ID });
  currentPage = page;
  previousPage = page;
}

export function trackLead() {
  if (readConsent() !== "granted" || !initialized || window[OPT_OUT] || normalize(window.location.pathname) !== "/contact") return;
  // Only a confirmed successful form submission. Never pass form values.
  window.gtag("event", "generate_lead", { send_to: ID });
}
