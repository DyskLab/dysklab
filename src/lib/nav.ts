/* Top-bar links shared by the four site pages (home, open source, portfolio, demo). */
import { href, type Lang } from "../i18n";

export function siteLinks(lang: Lang) {
  const id = lang === "id";
  return [
    { href: href(lang, "/opensource/"), label: "Open source" },
    { href: `${href(lang, "/")}#layanan`, label: id ? "Layanan" : "Services" },
    { href: href(lang, "/portfolio/"), label: id ? "Portofolio" : "Portfolio" },
    { href: href(lang, "/demo/"), label: "Demo" },
    { href: `${href(lang, "/")}#faq`, label: "FAQ" },
  ];
}
