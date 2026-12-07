import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({ locales: ["en", "mr", "hi"], defaultLocale: "en" });
export const localeNames: Record<string, string> = { en: "English", mr: "मराठी", hi: "हिन्दी" };
