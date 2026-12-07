import { useTranslations } from "next-intl";
type Step = { title: string; desc: string };

export default function Journey() {
  const t = useTranslations("journey");
  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-4xl font-semibold text-navy">{t("title")}</h2>
      <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:before:absolute md:before:inset-x-0 md:before:top-5 md:before:h-px md:before:bg-gold/60">
        {(t.raw("steps") as Step[]).map((s, i) => (
          <li key={s.title} className="relative">
            <span className="relative mb-5 grid size-10 place-items-center rounded-full border border-gold bg-ivory font-display text-gold-deep">{i + 1}</span>
            <h3 className="font-semibold text-navy">{s.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
