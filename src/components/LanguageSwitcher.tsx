import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing, localeNames } from "@/i18n/routing";

/** Plain crawlable links (not a JS dropdown) so every language version is indexable. */
export default function LanguageSwitcher() {
  const current = useLocale();
  return (
    <ul className="flex items-center gap-1 rounded-full border border-navy/15 bg-white/70 p-1 text-sm" aria-label="Language">
      {routing.locales.map((l) => (
        <li key={l}>
          <Link
            href="/" locale={l} hrefLang={l} lang={l}
            aria-current={l === current ? "true" : undefined}
            className={`block rounded-full px-3 py-1 transition-colors ${l === current ? "bg-navy text-ivory" : "text-navy hover:bg-sand"}`}
          >
            {localeNames[l]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
