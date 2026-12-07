
import Image from "next/image";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";

export default function Doctors() {
  const t = useTranslations("doctors");

  return (
    <section id="doctors" className="bg-navy py-20 text-ivory">
      <div className="mx-auto max-w-6xl px-5">

        <h2 className="font-display text-4xl font-semibold">
          {t("title")}
        </h2>

        <p className="mt-3 max-w-xl text-ivory/75">
          {t("intro")}
        </p>

        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {clinic.doctors.map((d, i) => (
            <li
              key={i}
              className="overflow-hidden rounded-[1.75rem] border border-gold/40 bg-white/5"
            >

              {/* Doctor Image */}
              <div className="relative h-[420px] w-full bg-white/10">
                <Image
                  src={
                    i === 0
                      ? "/images/Dr. Vishwanath Kendre, Eye Surgeon.png"
                      : "/images/Dr. Meenakshi Kendre in Clinic Office.png"
                  }
                  alt={d.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Doctor Details */}
              <div className="p-7">

                <p className="text-sm uppercase tracking-widest text-gold-light">
                  {t(d.role)}
                </p>

                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {d.name}
                </h3>

                <p className="mt-1 text-ivory/85">
                  {d.qualifications}
                </p>

                <p className="mt-4 text-sm text-ivory/70">
                  {t("reg")}: {d.registrationNo} · {d.council}
                </p>

              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
