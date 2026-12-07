import Image from "next/image";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-navy/10 bg-white pb-28 pt-12">
      <div className="mx-auto max-w-6xl px-5">
        <Image src="/logo.png" alt={clinic.name} width={220} height={165} className="h-auto w-44 mix-blend-multiply" />
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink/70">{t("disclaimer")}</p>
        <p className="mt-4 text-sm text-ink/60">© {new Date().getFullYear()} {clinic.name}. {t("rights")}</p>
      </div>
    </footer>
  );
}
