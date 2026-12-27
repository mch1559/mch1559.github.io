import { zh } from "./zh";
import { en } from "./en";

export type Locale = "zh" | "en";

export function getDict(locale: Locale) {
  return locale === "en" ? en : zh;
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "zh") {
    return clean;
  }
  return clean === "/" ? "/en/" : `/en${clean}`;
}

export function getAlternateUrl(pathname: string, currentLocale: Locale): string {
  const trimmed = pathname.replace(/\/$/, "");
  if (trimmed === "/404" || trimmed === "/404.html") {
    return "/en/";
  }
  if (currentLocale === "zh") {
    const clean = pathname === "/" ? "" : pathname.replace(/\/$/, "");
    return `/en${clean || "/"}`;
  }
  const stripped = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return stripped;
}

export function formatDate(date: Date, locale: Locale): string {
  if (locale === "zh") {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function estimateReadingMinutes(body: string): number {
  const cjk = (body.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = body
    .replace(/[\u4e00-\u9fff]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.ceil(cjk / 380 + latinWords / 220);
  return Math.max(1, minutes);
}
