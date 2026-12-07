import { TRACKING } from "@/content/tracking";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

/** Chave do sessionStorage com a origem da visita (UTMs, src e gclid). */
export const ATTR_KEY = "fcs_attr";
export const ATTR_PARAMS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "gclid",
] as const;
export type Attribution = Partial<Record<(typeof ATTR_PARAMS)[number], string>>;

/** Salva a origem da URL atual. Sem parâmetros na URL, mantém o que já estava salvo. */
export function captureAttribution() {
  try {
    const qs = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const key of ATTR_PARAMS) {
      const value = qs.get(key);
      if (value) found[key] = value;
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem(ATTR_KEY, JSON.stringify(found));
    }
  } catch {
    /* rastreio nunca deve quebrar a página */
  }
}

/** Origem salva na sessão, ou null quando não há nada. */
export function readAttribution(): Attribution | null {
  try {
    const raw = window.sessionStorage.getItem(ATTR_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === "object" && Object.keys(data).length > 0 ? data : null;
  } catch {
    return null;
  }
}

function initGtag() {
  const ids = [TRACKING.ga4Id, TRACKING.googleAdsId].filter(Boolean);
  if (ids.length === 0) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ids[0]}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- o gtag.js exige o objeto Arguments
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  for (const id of ids) window.gtag("config", id);
}

function initMetaPixel() {
  if (!TRACKING.metaPixelId) return;

  if (!window.fbq) {
    /* eslint-disable @typescript-eslint/no-explicit-any, prefer-rest-params, prefer-spread -- código base padrão do Meta Pixel */
    const n: any = function () {
      if (n.callMethod) n.callMethod.apply(n, arguments);
      else n.queue.push(arguments);
    };
    /* eslint-enable @typescript-eslint/no-explicit-any, prefer-rest-params, prefer-spread */
    window.fbq = n;
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq!("init", TRACKING.metaPixelId);
  window.fbq!("track", "PageView");
}

/** Carrega as ferramentas configuradas em TRACKING e guarda a origem da visita. Chamar uma vez, antes do render. */
export function initTracking() {
  captureAttribution();
  try {
    initGtag();
  } catch {
    /* rastreio nunca deve quebrar a página */
  }
  try {
    initMetaPixel();
  } catch {
    /* rastreio nunca deve quebrar a página */
  }
}

/** Envia um evento para o GA4. Silencioso se o gtag não estiver disponível. */
export function track(event: string, params: Record<string, unknown> = {}) {
  try {
    window.gtag?.("event", event, params);
  } catch {
    /* analytics nunca deve quebrar a página */
  }

  if (event !== "apply_click") return;

  try {
    if (TRACKING.googleAdsId && TRACKING.googleAdsApplyLabel) {
      window.gtag?.("event", "conversion", {
        send_to: `${TRACKING.googleAdsId}/${TRACKING.googleAdsApplyLabel}`,
      });
    }
  } catch {
    /* analytics nunca deve quebrar a página */
  }

  try {
    if (TRACKING.metaPixelId) {
      window.fbq?.("trackCustom", "AplicacaoClique", { modality: params.modality });
    }
  } catch {
    /* analytics nunca deve quebrar a página */
  }
}
