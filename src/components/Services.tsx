import { useTranslations } from "next-intl";
import { FaEye, FaTooth } from "react-icons/fa6";

type Item = { title: string; desc: string };

export default function Services() {
  const t = useTranslations("services");
  const groups = [{ key: "eye", Icon: FaEye }, { key: "dental", Icon: FaTooth }] as const;
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-4xl font-semibold text-navy">{t("title")}</h2>
        <p className="mt-3 max-w-xl text-ink/75">{t("intro")}</p>
        {groups.map(({ key, Icon }) => (
          <div key={key} id={key} className="mt-14 grid gap-6 lg:grid-cols-[16rem_1fr]">
            <h3 className="flex items-center gap-3 font-display text-2xl font-semibold text-navy lg:sticky lg:top-24 lg:self-start">
              <Icon aria-hidden className="text-gold" />{t(`${key}.title`)}
            </h3>
            <ol>
              {(t.raw(`${key}.items`) as Item[]).map((it, i) => (
                <li key={it.title} className="group grid grid-cols-[3rem_1fr] gap-x-4 border-t border-navy/15 px-2 py-5 transition-colors last:border-b hover:bg-gold/5 md:grid-cols-[3.5rem_1fr_1.3fr]">
                  <span className="font-display text-2xl text-gold-deep transition-transform group-hover:translate-x-1">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="font-semibold text-navy">{it.title}</h4>
                  <p className="col-start-2 mt-1 text-sm leading-relaxed text-ink/75 md:col-start-3 md:mt-0">{it.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
