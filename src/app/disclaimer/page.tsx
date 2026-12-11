import type { Metadata } from "next";
import { PageHero } from "@/components/ui/primitives";
import { LegalContent } from "@/components/pages/PageContent";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Medical Disclaimer",
  description: "Medical disclaimer for the Kendre's Eye & Dental Clinic website, prepared in line with ethical guidelines for medical practitioners in India.",
  path: "/disclaimer",
});

const sections = [
  {
    h: { en: "For information only", mr: "केवळ माहितीसाठी" },
    p: {
      en: "The content on this website is provided for general health awareness and to inform patients about the services available at the clinic. It does not constitute medical advice and is not a substitute for a consultation and examination by a registered medical or dental practitioner.",
      mr: "या वेबसाइटवरील माहिती सर्वसाधारण आरोग्य जनजागृतीसाठी व दवाखान्यातील उपलब्ध सेवांची माहिती देण्यासाठी आहे. हा वैद्यकीय सल्ला नाही आणि नोंदणीकृत डॉक्टर किंवा दंतवैद्याकडून केलेल्या तपासणी व सल्ल्याला पर्याय नाही.",
    },
  },
  {
    h: { en: "No guarantee of results", mr: "परिणामांची हमी नाही" },
    p: {
      en: "Every patient is different. The suitability, course and outcome of any treatment depend on individual clinical findings. The clinic does not promise or guarantee any particular result.",
      mr: "प्रत्येक रुग्ण वेगळा असतो. कोणत्याही उपचाराची योग्यता, कालावधी व परिणाम वैयक्तिक तपासणीवर अवलंबून असतात. दवाखाना कोणत्याही विशिष्ट परिणामाचे वचन किंवा हमी देत नाही.",
    },
  },
  {
    h: { en: "Ethical practice", mr: "नैतिक व्यवसाय" },
    p: {
      en: "This website is intended to provide factual information about the clinic, its doctors and services, in keeping with the ethical guidelines of the National Medical Commission and the Dental Council of India. It does not contain patient testimonials, before-and-after images, comparative claims or promotional offers.",
      mr: "ही वेबसाइट राष्ट्रीय वैद्यकीय आयोग (NMC) व भारतीय दंत परिषद यांच्या नैतिक मार्गदर्शक तत्त्वांनुसार दवाखाना, डॉक्टर व सेवांची वस्तुस्थितीदर्शक माहिती देण्यासाठी आहे. यात रुग्णांचे अभिप्राय, आधी-नंतरचे फोटो, तुलनात्मक दावे किंवा प्रचारात्मक ऑफर नाहीत.",
    },
  },
  {
    h: { en: "Emergencies", mr: "आपत्कालीन स्थिती" },
    p: {
      en: "Do not rely on this website in an emergency. For sudden loss of vision, serious eye injury, severe swelling or uncontrolled bleeding, contact the clinic by phone or go to the nearest emergency service immediately.",
      mr: "आपत्कालीन स्थितीत या वेबसाइटवर अवलंबून राहू नका. अचानक दृष्टी जाणे, डोळ्याला गंभीर इजा, तीव्र सूज किंवा न थांबणारा रक्तस्राव झाल्यास दवाखान्याला फोन करा किंवा लगेच जवळच्या आपत्कालीन सेवेकडे जा.",
    },
  },
  {
    h: { en: "Self-help tools", mr: "स्व-मदत साधने" },
    p: {
      en: "Interactive features such as the symptom guide, oral cancer awareness checklist and patient guide are educational aids. They do not diagnose any condition.",
      mr: "लक्षण मार्गदर्शक, तोंडाच्या कॅन्सरबाबत जागरूकता यादी व रुग्ण मार्गदर्शक ही शैक्षणिक साधने आहेत. त्याद्वारे कोणत्याही आजाराचे निदान होत नाही.",
    },
  },
  {
    h: { en: "External links", mr: "बाह्य दुवे" },
    p: {
      en: "Links to maps, WhatsApp or other third-party services are provided for convenience. The clinic is not responsible for the content or privacy practices of those services.",
      mr: "नकाशा, व्हॉट्सअॅप किंवा इतर सेवांचे दुवे सोयीसाठी दिले आहेत. त्या सेवांच्या माहिती किंवा गोपनीयता धोरणासाठी दवाखाना जबाबदार नाही.",
    },
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        crumb={{ en: "Disclaimer", mr: "अस्वीकरण" }}
        eyebrow={{ en: "Please read", mr: "कृपया वाचा" }}
        title={{ en: "Medical disclaimer", mr: "वैद्यकीय अस्वीकरण" }}
        subtitle={{ en: "How to use the information on this website responsibly.", mr: "या वेबसाइटवरील माहिती जबाबदारीने कशी वापरावी." }}
      />
      <LegalContent sections={sections} />
    </>
  );
}
