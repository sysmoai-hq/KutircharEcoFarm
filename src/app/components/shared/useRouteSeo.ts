import { useEffect } from "react";
import seo from "../../seo-routes.json";
import type { Locale } from "./i18n";

type Meta = { title: string; description: string };
type RouteSeo = { bn: Meta; en: Meta; noindex?: boolean };

const ROUTES = seo.routes as Record<string, RouteSeo>;

/** Finds or creates a <meta>/<link> tag in <head> and sets one attribute on it. */
function setHeadTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: "name" | "property", name: string) => () => {
  const m = document.createElement("meta");
  m.setAttribute(key, name);
  return m;
};

/**
 * Keeps <title>, description, canonical, robots and Open Graph tags in step
 * with the current route and language. The same data (src/app/seo-routes.json)
 * is written into static per-route HTML at build time by
 * scripts/seo-static-heads.mjs, so crawlers see the right head without JS.
 */
export function useRouteSeo(pathname: string, locale: Locale) {
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
    const route = ROUTES[path];
    const known = Boolean(route);
    const m: Meta = (route ?? seo.notFound)[locale];
    const url = `${seo.site}${path === "/" ? "/" : path}`;

    // The brand guide page manages its own document title.
    if (path !== "/brand-guide") document.title = m.title;
    setHeadTag('meta[name="description"]', meta("name", "description"), "content", m.description);
    setHeadTag(
      'meta[name="robots"]',
      meta("name", "robots"),
      "content",
      !known || route?.noindex ? "noindex, follow" : "index, follow",
    );
    setHeadTag('link[rel="canonical"]', () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    }, "href", url);
    setHeadTag('meta[property="og:title"]', meta("property", "og:title"), "content", m.title);
    setHeadTag('meta[property="og:description"]', meta("property", "og:description"), "content", m.description);
    setHeadTag('meta[property="og:url"]', meta("property", "og:url"), "content", url);
    setHeadTag('meta[name="twitter:title"]', meta("name", "twitter:title"), "content", m.title);
    setHeadTag('meta[name="twitter:description"]', meta("name", "twitter:description"), "content", m.description);
  }, [pathname, locale]);
}
