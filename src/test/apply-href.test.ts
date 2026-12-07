import { beforeEach, describe, expect, it } from "vitest";
import { APPLY_URL } from "@/content/course";
import { ATTR_KEY, captureAttribution } from "@/lib/analytics";
import { applyHref } from "@/lib/apply-href";

const base = "https://docs.google.com/forms/d/e/ABC/viewform";
const filled = {
  hibrida: { base, originEntry: "111" },
  presencial: { base, originEntry: "222" },
};
const empty = {
  hibrida: { base, originEntry: "" },
  presencial: { base, originEntry: "" },
};

describe("applyHref", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("sem originEntry devolve o link curto de APPLY_URL", () => {
    expect(applyHref("hibrida", empty)).toBe(APPLY_URL.hibrida);
    expect(applyHref("presencial", empty)).toBe(APPLY_URL.presencial);
  });

  it("com originEntry e sem origem salva usa 'direto'", () => {
    expect(applyHref("presencial", filled)).toBe(`${base}?usp=pp_url&entry.222=direto`);
  });

  it("com originEntry leva a origem salva, com '-' no que faltar", () => {
    window.sessionStorage.setItem(
      ATTR_KEY,
      JSON.stringify({ utm_source: "google", utm_campaign: "fcs 2027", gclid: "abc" }),
    );
    expect(applyHref("hibrida", filled)).toBe(
      `${base}?usp=pp_url&entry.111=${encodeURIComponent("google | fcs 2027 | - | - | src:- | gclid:abc")}`,
    );
  });
});

describe("captureAttribution", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("salva os parâmetros da URL e mantém o salvo quando a URL não traz nenhum", () => {
    window.history.replaceState({}, "", "/?utm_source=meta&src=bio&outro=x");
    captureAttribution();
    expect(JSON.parse(window.sessionStorage.getItem(ATTR_KEY)!)).toEqual({ utm_source: "meta", src: "bio" });

    window.history.replaceState({}, "", "/hibrida");
    captureAttribution();
    expect(JSON.parse(window.sessionStorage.getItem(ATTR_KEY)!)).toEqual({ utm_source: "meta", src: "bio" });
  });
});
