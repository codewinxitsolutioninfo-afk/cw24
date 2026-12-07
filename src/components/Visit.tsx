import { useTranslations } from "next-intl";
import { FaPhone } from "react-icons/fa6";
import { SiWhatsapp, SiGooglemaps } from "react-icons/si";
import { clinic, days } from "@/config/clinic";

export default function Visit() {
  const t = useTranslations();
  const a = clinic.address;
  const q = encodeURIComponent(`${clinic.name}, ${a.locality}, ${a.city}`);
  return (
    <section id="contact" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-4xl font-semibold text-navy">{t("visit.title")}</h2>
        <address className="mt-8 not-italic">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-deep">{t("visit.address")}</h3>
          <p className="mt-2 text-lg text-navy">{a.street}, {a.locality}<br />{a.city}, {a.state} {a.postalCode}</p>
        </address>
        <h3 className="mt-8 text-sm font-semibold uppercase tracking-widest text-gold-deep">{t("visit.hours")}</h3>
        <dl className="mt-2 max-w-sm divide-y divide-navy/10">
          {days.map((d) => (
            <div key={d} className="flex justify-between py-2"><dt>{t(`visit.days.${d}`)}</dt><dd className="font-medium text-navy">{clinic.hours[d] ?? t("visit.closed")}</dd></div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`tel:${clinic.phone}`} className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-ivory"><FaPhone aria-hidden />{t("visit.call")}</a>
          <a href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(t("float.whatsappText"))}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy/25 px-5 py-2.5 text-navy"><SiWhatsapp aria-hidden className="text-[#25D366]" />{t("visit.whatsapp")}</a>
          <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy/25 px-5 py-2.5 text-navy"><SiGooglemaps aria-hidden className="text-[#EA4335]" />{t("visit.directions")}</a>
        </div>
      </div>
      <iframe title={clinic.name} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${q}&output=embed`} className="h-96 w-full rounded-[2rem] border border-navy/15 lg:h-full lg:min-h-[28rem]" />
    </section>
  );
}
