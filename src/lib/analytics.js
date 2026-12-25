// Analytics is opt-in and limited to the corporate public website.
import { newsPagePaths, newsArticles, articlePath } from "../data/news.js";
const ID = "G-8T1N5W7MBZ";
export const CONSENT_KEY = "viafa-analytics-consent-v1";
export const CONSENT_OPEN = "viafa:analytics-consent-open";
const OPT_OUT = `ga-disable-${ID}`;
const SIX_MONTHS = 180 * 24 * 60 * 60;
const SALES_CONTEXT = "viafa-sales-context-v1";
const ATTRIBUTION_WINDOW = 30 * 60 * 1000;
const FAIR_NAMES = {
  "inapa-2027": ["inapa 2027", "inapa-2027"],
  "contech-vietnam-2027": ["contech vietnam 2027", "contech-vietnam-2027"],
  "securex-south-africa-2027": ["securex south africa 2027", "securex-south-africa-2027"],
  "transport-logistics-indonesia-2027": ["transport & logistics indonesia 2027", "transport and logistics indonesia 2027", "transport-logistics-indonesia-2027"],
};
const METHODS = new Set(["whatsapp", "email", "phone", "form"]);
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
  try { sessionStorage.removeItem(SALES_CONTEXT); } catch { /* no storage available */ }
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
  updateSalesContext(pathname, search);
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

function fairFromName(value) {
  const name = String(value || "").trim().toLowerCase();
  return Object.entries(FAIR_NAMES).find(([, aliases]) => aliases.includes(name))?.[0] || null;
}

function routeContext(pathname, search) {
  const path = normalize(pathname);
  const article = newsArticles.find(a => ["tr", "en"].some(lang => articlePath(a, lang) === path));
  if (article && Object.hasOwn(FAIR_NAMES, article.fair.slug)) return { article: article.id, fair: article.fair.slug };
  if (path.startsWith("/exhibition-detail/")) {
    const candidate = path.split("/").at(-1);
    if (Object.hasOwn(FAIR_NAMES, candidate)) return { fair: candidate };
  }
  if (path === "/contact") {
    const fair = fairFromName(new URLSearchParams(search).get("fair"));
    if (fair) return { fair };
  }
  return {};
}

function recentSalesContext() {
  try {
    const item = JSON.parse(sessionStorage.getItem(SALES_CONTEXT));
    if (!item || !Number.isFinite(item.time) || Date.now() - item.time > ATTRIBUTION_WINDOW || Date.now() < item.time) return {};
    const fair = Object.hasOwn(FAIR_NAMES, item.fair) ? item.fair : undefined;
    const article = newsArticles.some(a => a.id === item.article && a.fair.slug === fair) ? item.article : undefined;
    return { fair, article };
  } catch { return {}; }
}

function updateSalesContext(pathname, search) {
  if (readConsent() !== "granted") return;
  const direct = routeContext(pathname, search);
  if (!direct.fair) return;
  const recent = recentSalesContext();
  const article = direct.article || (recent.fair === direct.fair ? recent.article : undefined);
  try { sessionStorage.setItem(SALES_CONTEXT, JSON.stringify({ fair: direct.fair, article, time: Date.now() })); } catch { /* no storage available */ }
}

function eventContext(fairHint) {
  const direct = routeContext(window.location.pathname, window.location.search);
  const recent = recentSalesContext();
  const hint = Object.hasOwn(FAIR_NAMES, fairHint) ? fairHint : undefined;
  const fair = hint || direct.fair || (normalize(window.location.pathname) === "/contact" ? recent.fair : undefined);
  const article = (direct.article && direct.fair === fair ? direct.article : undefined) || (recent.fair === fair ? recent.article : undefined);
  return { ...(fair ? { fair_id: fair } : {}), ...(article ? { content_id: article } : {}) };
}

function canTrack() {
  return readConsent() === "granted" && initialized && !window[OPT_OUT] && isAnalyticsPage(window.location.pathname) && typeof window.gtag === "function";
}

export function trackContactIntent(method, fairHint) {
  if (!METHODS.has(method) || !canTrack()) return;
  // Intention is not a message or lead. Never send destination URLs, phone numbers, email addresses or link text.
  window.gtag("event", "contact_intent", { contact_method: method, ...eventContext(fairHint), send_to: ID });
}

export function handleContactLink(event) {
  if (event.button !== 0 || !canTrack()) return;
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!link) return;
  const href = link.getAttribute("href") || "";
  if (/^mailto:[^?]*@expoviafair\.com(?:\?|$)/i.test(href)) { trackContactIntent("email"); return; }
  if (/^tel:\+90542789559[13](?:$|[?;])/i.test(href)) { trackContactIntent("phone"); return; }
  let url; try { url = new URL(href, window.location.origin); } catch { return; }
  if (url.protocol === "https:" && url.hostname === "wa.me" && url.pathname === "/905427895593") { trackContactIntent("whatsapp"); return; }
  if ((url.origin === window.location.origin || (url.protocol === "https:" && ["expoviafair.com", "www.expoviafair.com"].includes(url.hostname))) && normalize(url.pathname) === "/contact" && normalize(window.location.pathname) !== "/contact") {
    trackContactIntent("form", fairFromName(url.searchParams.get("fair")));
  }
}

export function trackLead() {
  if (!canTrack() || normalize(window.location.pathname) !== "/contact") return;
  // Only a confirmed successful form submission. Never pass form values.
  window.gtag("event", "generate_lead", { contact_method: "form", ...eventContext(), send_to: ID });
}
