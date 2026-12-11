"use client";

import { Faq, SectionHeading } from "@/components/ui/primitives";
import { homeFaqs } from "@/content/common";

export function HomeFaq() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={{ en: "FAQ", mr: "नेहमीचे प्रश्न" }} title={{ en: "Good to know before you visit", mr: "भेटीपूर्वी जाणून घ्या" }} />
        <Faq items={homeFaqs} />
      </div>
    </section>
  );
}
