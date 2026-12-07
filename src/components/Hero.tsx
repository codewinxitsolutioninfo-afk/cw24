
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  FaEye,
  FaTooth,
  FaPhone,
  FaLocationDot,
  FaArrowRight,
  FaUserDoctor,
  FaShieldHeart,
  FaAward,
  FaUsers,
} from "react-icons/fa6";
import { clinic } from "@/config/clinic";

type Item = {
  title: string;
  desc: string;
};

const groups = [
  {
    key: "eye",
    Icon: FaEye,
    image: "/images/hero-eye.jpg",
    label: "hero.eyeLabel",
    position: "object-center",
  },
  {
    key: "dental",
    Icon: FaTooth,
    image: "/images/hero-dental.jpg",
    label: "hero.dentalLabel",
    position: "object-center",
  },
] as const;

export default function Hero() {
  const t = useTranslations();

  const features = [
    { Icon: FaUserDoctor, label: "Experienced Doctors" },
    { Icon: FaAward, label: "Advanced Technology" },
    { Icon: FaShieldHeart, label: "Safe & Hygienic Care" },
    { Icon: FaUsers, label: "Family Friendly Clinic" },
  ];

  return (
    <section className="relative overflow-hidden bg-ivory">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:pb-20 lg:pt-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-deep sm:text-sm">
            <span className="h-px w-9 bg-gold" />
            {t("hero.eyebrow", { city: clinic.address.city })}
          </p>

          <h1 className="max-w-2xl font-display text-5xl font-semibold leading-[1.08] tracking-tight text-navy sm:text-6xl xl:text-7xl">
            {t("hero.title1")}
            <br />
            <span className="text-gold-deep">
              {t("hero.title2")}
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-ink/75 sm:text-lg">
            {t("hero.body")}
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-3">

            <a
              href={`tel:${clinic.phone}`}
              className="group inline-flex items-center gap-3 rounded-full bg-navy px-6 py-4 text-sm font-semibold text-ivory shadow-lg shadow-navy/15 transition-all duration-300 hover:-translate-y-1 hover:bg-navy-soft"
            >
              <FaPhone />
              {t("hero.call")}
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-3 rounded-full border border-navy/25 bg-white/70 px-6 py-4 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white"
            >
              {t("hero.more")}
              <FaArrowRight />
            </a>

          </div>

          {/* DIRECTIONS */}
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy/70 transition hover:text-gold-deep"
          >
            <FaLocationDot className="text-gold-deep" />
            {t("hero.directions")}
          </a>

          {/* TRUST FEATURES */}
          <div className="mt-12 grid grid-cols-2 gap-y-6 border-t border-navy/10 pt-7 sm:grid-cols-4">

            {features.map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 px-2 text-center sm:border-r sm:border-navy/10 last:border-0">
                <Icon className="text-2xl text-gold-deep" />
                <span className="text-xs font-semibold leading-5 text-navy sm:text-sm">
                  {label}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* RIGHT VISUAL SECTION */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Main Image Grid */}
          <div className="relative grid h-[540px] grid-cols-2 gap-3 sm:h-[600px]">

            {groups.map(({ key, Icon, image, label, position }) => {
              const items = t.raw(`services.${key}.items`) as Item[];

              return (
                <a
                  key={key}
                  href={`#${key}`}
                  className="group relative mt-0 overflow-hidden rounded-[2rem] border border-white shadow-xl transition-transform duration-500 hover:-translate-y-2"
                >
                  <Image
                    src={image}
                    alt={t(label)}
                    fill
                    priority
                    sizes="(max-width: 768px) 50vw, 300px"
                    className={`object-cover transition-transform duration-700 group-hover:scale-110 ${position}`}
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/10 to-transparent" />

                  {/* Specialty Content */}
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">

                    <div className="mb-3 flex size-11 items-center justify-center rounded-full border border-gold/60 bg-navy/80 text-xl text-gold backdrop-blur">
                      <Icon />
                    </div>

                    <h2 className="font-display text-xl font-semibold sm:text-2xl">
                      {t(label)}
                    </h2>

                    <div className="mt-3 space-y-2">
                      {items.slice(0, 3).map((item) => (
                        <p
                          key={item.title}
                          className="flex items-center gap-2 text-xs leading-5 text-white/90 sm:text-sm"
                        >
                          <span className="size-1.5 shrink-0 rounded-full bg-gold" />
                          {item.title}
                        </p>
                      ))}
                    </div>

                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-gold-light">
                      {t("hero.more")}
                      <FaArrowRight />
                    </span>

                  </div>
                </a>
              );
            })}

          </div>

          {/* Floating Eye Care Badge */}
          <div className="absolute -left-5 top-[36%] z-10 hidden size-28 flex-col items-center justify-center rounded-full border-[3px] border-gold bg-navy text-center text-white shadow-xl sm:flex lg:-left-10">
            <FaEye className="mb-1 text-3xl text-gold" />
            <span className="text-xs font-bold">EYE CARE</span>
            <span className="mt-1 text-[9px] text-white/80">
              Expert Treatment
            </span>
          </div>

          {/* Floating Dental Badge */}
          <div className="absolute -right-3 bottom-[20%] z-10 hidden size-28 flex-col items-center justify-center rounded-full border-[3px] border-gold bg-white text-center text-navy shadow-xl sm:flex lg:-right-8">
            <FaTooth className="mb-1 text-3xl text-gold-deep" />
            <span className="text-xs font-bold">DENTAL CARE</span>
            <span className="mt-1 text-[9px] text-navy/70">
              Complete Care
            </span>
          </div>

          {/* Bottom Decorative Shape */}
          <div className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-full bg-gold/15 blur-2xl" />

        </div>
      </div>

      {/* Bottom Gold Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-navy via-gold to-navy" />

    </section>
  );
}
