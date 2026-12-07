
import type { Metadata } from "next";

import {
  Fraunces,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

import { routing } from "@/i18n/routing";
import { clinic } from "@/config/clinic";
import FloatingActions from "@/components/FloatingActions";

import "../globals.css";

/* Fonts */

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-deva",
  display: "swap",
});

/* Static Locale Parameters */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

/* SEO Metadata */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "meta",
  });

  const values = {
    city: clinic.address.city,
  };

  const title = t("title", values);
  const description = t("description", values);

  return {
    metadataBase: new URL(clinic.url),
    title,
    description,

    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        mr: "/mr",
        hi: "/hi",
        "x-default": "/en",
      },
    },

    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: clinic.name,
      locale,
      type: "website",
      images: ["/og.png"],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

/* Locale Layout */

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  // Load translations for the current locale
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${display.variable} ${sans.variable} ${deva.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
          <FloatingActions />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
