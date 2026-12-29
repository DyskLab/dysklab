/* Top-bar links shared by the four site pages (home, open source, portfolio, demo). */
import content from "../data/content";
import { demos } from "../data/demos";
import { href, type Lang } from "../i18n";

export function siteLinks(lang: Lang) {
  const id = lang === "id";
  return [
    { href: href(lang, "/opensource/"), label: "Open source", n: content.apps.length },
    { href: href(lang, "/portfolio/"), label: id ? "Portofolio" : "Portfolio", n: content.cases.filter((c) => !c.draft).length },
    { href: href(lang, "/demo/"), label: "Demo", n: demos.length },
  ];
}
