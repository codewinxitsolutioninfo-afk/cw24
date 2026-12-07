"use client";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  FaChevronDown,
  FaEye,
  FaTooth,
} from "react-icons/fa6";

import { clinic } from "@/config/clinic";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const [servicesOpen, setServicesOpen] = useState(false);

  const links = [
    { href: "#main", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#doctors", label: "Doctors" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">

        {/* Logo */}
        <a href="#main" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo-mark.png"
            alt={clinic.name}
            width={48}
            height={48}
            className="h-11 w-auto mix-blend-multiply"
            priority
          />

          <span className="font-display text-lg font-semibold leading-tight text-navy">
            {clinic.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-6 text-sm font-medium text-navy lg:flex"
          aria-label="Primary Navigation"
        >
          {/* Home */}
          <a
            href="#main"
            className="relative py-2 transition-colors hover:text-gold
            after:absolute after:bottom-0 after:left-0 after:h-[2px]
            after:w-full after:origin-left after:scale-x-0
            after:bg-gold after:transition-transform hover:after:scale-x-100"
          >
            Home
          </a>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setServicesOpen(false);
              }}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className="flex items-center gap-2 py-2 transition-colors hover:text-gold"
            >
              Services

              <FaChevronDown
                className={`text-[10px] transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Panel */}
            <div
              className={`absolute left-0 top-full z-50 w-60 pt-3 transition-all duration-200 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-2 shadow-xl shadow-navy/10">

                {/* Eye Care */}
                <a
                  href="#eye"
                  onClick={() => setServicesOpen(false)}
                  className="group flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-sand"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-lg text-gold-deep transition-colors group-hover:bg-navy group-hover:text-gold">
                    <FaEye />
                  </span>

                  <span>
                    <span className="block font-semibold text-navy">
                      Eye Care
                    </span>
                    <span className="mt-1 block text-xs text-ink/60">
                      Expert Eye Treatment
                    </span>
                  </span>
                </a>

                {/* Dental Care */}
                <a
                  href="#dental"
                  onClick={() => setServicesOpen(false)}
                  className="group flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-sand"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-lg text-gold-deep transition-colors group-hover:bg-navy group-hover:text-gold">
                    <FaTooth />
                  </span>

                  <span>
                    <span className="block font-semibold text-navy">
                      Dental Care
                    </span>
                    <span className="mt-1 block text-xs text-ink/60">
                      Advanced Dental Treatment
                    </span>
                  </span>
                </a>

              </div>
            </div>
          </div>

          {/* Other Navigation Links */}
          {links.slice(1).map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="relative py-2 transition-colors hover:text-gold
              after:absolute after:bottom-0 after:left-0 after:h-[2px]
              after:w-full after:origin-left after:scale-x-0
              after:bg-gold after:transition-transform hover:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-3">

          <LanguageSwitcher />

          {/* Appointment Button */}
          <a
            href="#contact"
            className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-all duration-300 hover:bg-gold hover:text-navy sm:inline-flex"
          >
            Book Appointment
          </a>

          {/* Mobile Menu */}
          <details className="group relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-navy/15 px-4 py-2 text-sm font-medium text-navy transition hover:bg-sand">
              Menu
              <FaChevronDown className="ml-2 inline text-[10px] transition-transform group-open:rotate-180" />
            </summary>

            <nav
              className="absolute right-0 mt-3 max-h-[75vh] w-64 overflow-y-auto rounded-2xl border border-navy/10 bg-white p-3 shadow-xl"
              aria-label="Mobile Navigation"
            >
              <a
                href="#main"
                className="block rounded-xl px-4 py-3 text-sm font-medium text-navy hover:bg-sand"
              >
                Home
              </a>

              {/* Mobile Services */}
              <details className="group/services">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-navy hover:bg-sand">
                  Services

                  <FaChevronDown className="text-xs transition-transform group-open/services:rotate-180" />
                </summary>

                <div className="ml-3 border-l-2 border-gold/40 py-1 pl-3">

                  <a
                    href="#eye"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-navy hover:bg-sand"
                  >
                    <FaEye className="text-gold-deep" />
                    Eye Care
                  </a>

                  <a
                    href="#dental"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-navy hover:bg-sand"
                  >
                    <FaTooth className="text-gold-deep" />
                    Dental Care
                  </a>

                </div>
              </details>

              {links.slice(1).map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-navy transition-colors hover:bg-sand hover:text-gold"
                >
                  {label}
                </a>
              ))}

              <a
                href="#contact"
                className="mt-2 block rounded-xl bg-navy px-4 py-3 text-center text-sm font-semibold text-ivory transition hover:bg-gold hover:text-navy"
              >
                Book Appointment
              </a>
            </nav>
          </details>

        </div>
      </div>
    </header>
  );
}
