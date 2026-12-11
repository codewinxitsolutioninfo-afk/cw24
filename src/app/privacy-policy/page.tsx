import type { Metadata } from "next";
import { PageHero } from "@/components/ui/primitives";
import { LegalContent } from "@/components/pages/PageContent";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "Privacy policy for the Kendre's Eye & Dental Clinic website.",
  path: "/privacy-policy",
});

const sections = [
  {
    h: { en: "Information we collect", mr: "आम्ही गोळा करत असलेली माहिती" },
    p: {
      en: "This website does not store personal data on its servers. The appointment form prepares a WhatsApp message on your device; the details are shared only when you choose to send that message to the clinic.",
      mr: "ही वेबसाइट वैयक्तिक माहिती सर्व्हरवर साठवत नाही. अपॉइंटमेंट फॉर्म तुमच्या डिव्हाइसवर व्हॉट्सअॅप संदेश तयार करतो; तुम्ही तो संदेश दवाखान्याला पाठवल्यावरच माहिती शेअर होते.",
    },
  },
  {
    h: { en: "Language preference", mr: "भाषेची पसंती" },
    p: {
      en: "Your choice of English or Marathi is saved in your browser's local storage so the site remembers it on your next visit. You can clear it at any time from your browser settings.",
      mr: "इंग्रजी किंवा मराठी भाषेची तुमची निवड पुढच्या भेटीसाठी तुमच्या ब्राउझरच्या लोकल स्टोरेजमध्ये जतन केली जाते. ब्राउझर सेटिंग्जमधून ती कधीही काढता येते.",
    },
  },
  {
    h: { en: "Third-party services", mr: "तृतीय-पक्ष सेवा" },
    p: {
      en: "Embedded Google Maps and WhatsApp links are governed by the privacy policies of Google and WhatsApp respectively.",
      mr: "गूगल मॅप्स व व्हॉट्सअॅपचे दुवे अनुक्रमे गूगल व व्हॉट्सअॅप यांच्या गोपनीयता धोरणांनुसार चालतात.",
    },
  },
  {
    h: { en: "Patient confidentiality", mr: "रुग्णांची गोपनीयता" },
    p: {
      en: "Medical information shared with the clinic during consultation is kept confidential in line with professional obligations and applicable law.",
      mr: "सल्लामसलतीदरम्यान दवाखान्याला दिलेली वैद्यकीय माहिती व्यावसायिक जबाबदारी व लागू कायद्यानुसार गोपनीय ठेवली जाते.",
    },
  },
  {
    h: { en: "Contact", mr: "संपर्क" },
    p: {
      en: "For any privacy question, please contact the clinic on 02382-242477.",
      mr: "गोपनीयतेबाबत कोणताही प्रश्न असल्यास कृपया ०२३८२-२४२४७७ वर संपर्क साधा.",
    },
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumb={{ en: "Privacy Policy", mr: "गोपनीयता धोरण" }}
        eyebrow={{ en: "Your data", mr: "तुमची माहिती" }}
        title={{ en: "Privacy policy", mr: "गोपनीयता धोरण" }}
        subtitle={{ en: "Short and simple: we don't collect your data on this website.", mr: "थोडक्यात: ही वेबसाइट तुमची माहिती गोळा करत नाही." }}
      />
      <LegalContent sections={sections} />
    </>
  );
}
