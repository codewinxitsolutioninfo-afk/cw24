"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import AnimatedLogo from "@/components/ui/AnimatedLogo";
import LanguageToggle from "./LanguageToggle";
import { clinics, navLinks, site, telHref } from "@/lib/site";
import { useLang } from "@/lib/i18n";

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* thin top ribbon */}
      <div
        className={`hidden overflow-hidden bg-navy-950 text-[11px] text-white/70 transition-all duration-500 md:block ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <span>{t(site.address.full)}</span>
          <span className="flex gap-5">
            <a href={telHref(clinics.eye.landline)} className="hover:text-gold-300">
              {t({ en: "Eye", mr: "डोळे" })}: {clinics.eye.landline}
            </a>
            <a href={telHref(clinics.dental.mobile)} className="hover:text-gold-300">
              {t({ en: "Dental", mr: "दात" })}: {clinics.dental.mobile}
            </a>
          </span>
        </div>
      </div>

      <nav
        aria-label="Main"
        className={`transition-all duration-500 ${
          solid ? "glass-light shadow-[0_10px_40px_-20px_rgba(10,26,63,0.45)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <Link href="/" className="group flex items-center gap-3" aria-label="Kendre's Eye & Dental Clinic home">
            <span className={`rounded-2xl p-1.5 transition-colors ${solid ? "bg-white" : "bg-white/95"} shadow-sm`}>
              <AnimatedLogo size={44} priority />
            </span>
            <span className="leading-tight">
              <span className={`block font-display text-lg font-bold tracking-tight ${solid ? "text-navy-900" : "text-white"}`}>
                Kendre&apos;s
              </span>
              <span className={`block text-[11px] font-semibold uppercase tracking-[0.18em] ${solid ? "text-gold-600" : "text-gold-300"}`}>
                {t({ en: "Eye & Dental Clinic", mr: "नेत्र व दंत चिकित्सालय" })}
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? solid
                          ? "text-navy-950"
                          : "text-navy-950"
                        : solid
                          ? "text-navy-900/75 hover:text-navy-900"
                          : "text-white/80 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 shadow-[0_4px_14px_-4px_rgba(201,151,28,0.7)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {t(l.label)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageToggle dark={!solid} />
            </div>
            <Link
              href="/contact"
              className="group hidden items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-lg ring-1 ring-gold-400/40 transition hover:bg-navy-800 md:inline-flex"
            >
              {t({ en: "Book a Visit", mr: "भेट ठरवा" })}
              <ArrowUpRight className="h-4 w-4 text-gold-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${
                solid ? "bg-navy-900 text-white" : "bg-white/10 text-white ring-1 ring-white/25"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 0%)" }}
            animate={{ clipPath: "circle(150% at 95% 0%)" }}
            exit={{ clipPath: "circle(0% at 95% 0%)" }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 top-[64px] z-40 overflow-y-auto bg-navy-950 bg-grid px-6 pb-10 pt-6 lg:hidden"
          >
            <div className="mb-6 sm:hidden">
              <LanguageToggle dark />
            </div>
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05 }}
                >
                  <Link
                    href={l.href}
                    className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl ${
                      pathname === l.href ? "text-gold-300" : "text-white"
                    }`}
                  >
                    {t(l.label)}
                    <ArrowUpRight className="h-5 w-5 text-gold-400" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <a href={telHref(clinics.eye.mobile)} className="flex items-center gap-3 rounded-2xl glass p-4 text-white">
                <Phone className="h-5 w-5 text-gold-300" />
                <span>
                  <span className="block text-xs text-white/60">{t(clinics.eye.name)}</span>
                  {clinics.eye.mobile}
                </span>
              </a>
              <a href={telHref(clinics.dental.mobile)} className="flex items-center gap-3 rounded-2xl glass p-4 text-white">
                <Phone className="h-5 w-5 text-gold-300" />
                <span>
                  <span className="block text-xs text-white/60">{t(clinics.dental.name)}</span>
                  {clinics.dental.mobile}
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
