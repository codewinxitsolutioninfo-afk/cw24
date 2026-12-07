import { useTranslations } from "next-intl";
import { FaPhone } from "react-icons/fa6";
import { SiWhatsapp, SiGooglemaps } from "react-icons/si";
import { clinic } from "@/config/clinic";

export default function FloatingActions() {
  const t = useTranslations("float");
  const base = "relative grid size-14 place-items-center rounded-full text-white shadow-lg shadow-navy/25 transition-transform hover:scale-110 focus-visible:scale-110";
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-6">
      <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={t("map")} title={t("map")} className={`${base} bg-white`}>
        <SiGooglemaps className="size-7 text-[#EA4335]" aria-hidden />
      </a>
      <a href={`tel:${clinic.phone}`} aria-label={t("call")} title={t("call")} className={`${base} bg-navy`}>
        <FaPhone className="size-6" aria-hidden />
      </a>
      <a href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(t("whatsappText"))}`} target="_blank" rel="noopener noreferrer" aria-label={t("whatsapp")} title={t("whatsapp")} className={`${base} ring-pulse bg-[#25D366]`}>
        <SiWhatsapp className="size-8" aria-hidden />
      </a>
    </div>
  );
}
