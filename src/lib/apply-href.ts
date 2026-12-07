import { APPLY_URL, type Modality } from "@/content/course";
import { APPLY_FORM_PREFILL } from "@/content/tracking";
import { readAttribution } from "@/lib/analytics";

type Prefill = Record<Modality, { base: string; originEntry: string }>;

/** Origem da visita em uma linha só. Nunca inclui nome, e-mail ou telefone. */
export function originLine(): string {
  const a = readAttribution();
  if (!a) return "direto";
  return [
    a.utm_source || "-",
    a.utm_campaign || "-",
    a.utm_content || "-",
    a.utm_term || "-",
    `src:${a.src || "-"}`,
    `gclid:${a.gclid || "-"}`,
  ].join(" | ");
}

/** Link do formulário de aplicação. Com originEntry preenchido, já leva a origem da visita. */
export function applyHref(mod: Modality, prefill: Prefill = APPLY_FORM_PREFILL): string {
  const { base, originEntry } = prefill[mod];
  if (!originEntry) return APPLY_URL[mod];
  return `${base}?usp=pp_url&entry.${originEntry}=${encodeURIComponent(originLine())}`;
}
