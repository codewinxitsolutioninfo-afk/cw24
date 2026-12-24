import { Building2, Glasses, Pill, ScanEye, Snowflake, Activity, Wind, Layers, CircleDot } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { L } from "@/lib/site";

export const facilities: { icon: LucideIcon; title: L; text: L; dept: "eye" | "dental" | "both"; size: "lg" | "md" | "sm" }[] = [
  {
    icon: Snowflake,
    title: { en: "Air-conditioned Operation Theatre", mr: "सुसज्ज व वातानुकूलित ऑपरेशन थिएटर" },
    text: {
      en: "A dedicated, well-equipped and air-conditioned operation theatre for eye procedures such as cataract, pterygium and lacrimal sac surgery.",
      mr: "मोतीबिंदू, टेरिजियम व नासूर यांसारख्या नेत्र शस्त्रक्रियांसाठी स्वतंत्र, सुसज्ज व वातानुकूलित ऑपरेशन थिएटर.",
    },
    dept: "eye",
    size: "lg",
  },
  {
    icon: ScanEye,
    title: { en: "Computerised Eye Testing", mr: "कॉम्प्युटरद्वारे नेत्र तपासणी" },
    text: { en: "Digital auto-refraction for spectacle power.", mr: "चष्म्याच्या नंबरसाठी डिजिटल ऑटो-रिफ्रॅक्शन." },
    dept: "eye",
    size: "md",
  },
  {
    icon: CircleDot,
    title: { en: "Contact Lens Clinic", mr: "कॉन्टॅक्ट लेन्स क्लिनीक" },
    text: { en: "Lens trial, fitting and care guidance.", mr: "लेन्स ट्रायल, फिटिंग व काळजीचे मार्गदर्शन." },
    dept: "eye",
    size: "sm",
  },
  {
    icon: Glasses,
    title: { en: "Optical Shop", mr: "ऑप्टिकल शॉप" },
    text: { en: "Frames and lenses on the same premises.", mr: "त्याच ठिकाणी फ्रेम व लेन्स." },
    dept: "eye",
    size: "sm",
  },
  {
    icon: Pill,
    title: { en: "Medical Shop", mr: "मेडिकल शॉप" },
    text: { en: "Prescribed medicines available at the clinic.", mr: "लिहून दिलेली औषधे क्लिनिकमध्येच उपलब्ध." },
    dept: "both",
    size: "sm",
  },
  {
    icon: Activity,
    title: { en: "Rotary Endodontics with Apex Locator", mr: "अॅपेक्स लोकेटरसह रोटरी रूट कॅनल" },
    text: {
      en: "X-Smart rotary system with an electronic apex locator for root canal treatment.",
      mr: "रूट कॅनल उपचारासाठी इलेक्ट्रॉनिक अॅपेक्स लोकेटरसह X-Smart रोटरी प्रणाली.",
    },
    dept: "dental",
    size: "md",
  },
  {
    icon: Wind,
    title: { en: "Ultrasonic Scaling", mr: "अल्ट्रासोनिक स्केलिंग" },
    text: { en: "PS-Booster ultrasonic scaler for professional cleaning.", mr: "व्यावसायिक स्वच्छतेसाठी PS-Booster अल्ट्रासोनिक स्केलर." },
    dept: "dental",
    size: "sm",
  },
  {
    icon: Layers,
    title: { en: "Imported Composite Materials", mr: "इम्पोर्टेड कॉम्पोझीट साहित्य" },
    text: { en: "Tooth-coloured composite for fillings and gap closure.", mr: "फिलिंग व फटी भरण्यासाठी दाताच्या रंगाचे कॉम्पोझीट." },
    dept: "dental",
    size: "md",
  },
  {
    icon: Building2,
    title: { en: "Two Clinics, One Address", mr: "दोन दवाखाने, एकच पत्ता" },
    text: {
      en: "Eye and dental care at Gandhi Chauk, Latur, so families can plan visits together.",
      mr: "गांधी चौक, लातूर येथे डोळे व दात यांचे उपचार एकाच ठिकाणी, त्यामुळे कुटुंबाच्या भेटी एकत्र नियोजित करता येतात.",
    },
    dept: "both",
    size: "md",
  },
];

export const journey: { title: L; text: L }[] = [
  {
    title: { en: "Reach out", mr: "संपर्क करा" },
    text: { en: "Call or WhatsApp the eye or dental clinic to plan your visit.", mr: "भेटीसाठी डोळ्यांच्या किंवा दातांच्या दवाखान्याला फोन किंवा व्हॉट्सअॅप करा." },
  },
  {
    title: { en: "Consultation", mr: "सल्लामसलत" },
    text: { en: "Share your concerns and medical history with the doctor.", mr: "तुमच्या तक्रारी व वैद्यकीय इतिहास डॉक्टरांना सांगा." },
  },
  {
    title: { en: "Examination", mr: "तपासणी" },
    text: { en: "Clinical examination and tests as needed.", mr: "आवश्यकतेनुसार तपासणी व चाचण्या." },
  },
  {
    title: { en: "Clear plan", mr: "स्पष्ट योजना" },
    text: { en: "Options, procedure and costs explained before you decide.", mr: "निर्णयापूर्वी पर्याय, प्रक्रिया व खर्च समजावून सांगितले जातात." },
  },
  {
    title: { en: "Follow-up", mr: "पुढील तपासणी" },
    text: { en: "Review visits and after-care guidance.", mr: "पुन्हा तपासणी व नंतरच्या काळजीचे मार्गदर्शन." },
  },
];

export const homeFaqs: { q: L; a: L }[] = [
  {
    q: { en: "Are the eye and dental clinics at the same place?", mr: "डोळ्यांचा व दातांचा दवाखाना एकाच ठिकाणी आहे का?" },
    a: {
      en: "Yes. Tejal Netralaya (eye clinic) and the multispeciality dental clinic are both at Gandhi Chauk, Latur.",
      mr: "हो. तेजल नेत्रालय (डोळ्यांचा दवाखाना) व मल्टिस्पेशालिटी डेंटल क्लिनिक दोन्ही गांधी चौक, लातूर येथे आहेत.",
    },
  },
  {
    q: { en: "How do I book an appointment?", mr: "अपॉइंटमेंट कशी घ्यावी?" },
    a: {
      en: "Call or WhatsApp the respective clinic using the buttons on this website. For the eye clinic call 02382-242477 or 9404597240; for the dental clinic call 9404597239.",
      mr: "या वेबसाइटवरील बटणांद्वारे संबंधित दवाखान्याला फोन किंवा व्हॉट्सअॅप करा. डोळ्यांसाठी ०२३८२-२४२४७७ किंवा ९४०४५९७२४०; दातांसाठी ९४०४५९७२३९.",
    },
  },
  {
    q: { en: "Can I buy spectacles and medicines at the clinic?", mr: "चष्मा व औषधे क्लिनिकमध्ये मिळतात का?" },
    a: {
      en: "Yes, there is an optical shop and a medical shop on the premises.",
      mr: "हो, क्लिनिकमध्ये ऑप्टिकल शॉप व मेडिकल शॉप आहे.",
    },
  },
  {
    q: { en: "What are the clinic timings?", mr: "दवाखान्याच्या वेळा काय आहेत?" },
    a: {
      en: "Please call the clinic to confirm the current consultation timings before your visit.",
      mr: "भेटीपूर्वी कृपया सध्याच्या वेळा फोन करून निश्चित करा.",
    },
  },
];

export const patientGuide = {
  before: [
    { en: "Carry previous prescriptions, spectacles and reports", mr: "जुनी प्रिस्क्रिप्शन, चष्मा व रिपोर्ट सोबत आणा" },
    { en: "Bring a list of current medicines (BP, diabetes, blood thinners)", mr: "सध्या चालू असलेल्या औषधांची यादी आणा (बीपी, मधुमेह, रक्त पातळ करणारी)" },
    { en: "Tell the doctor about allergies or pregnancy", mr: "अॅलर्जी किंवा गर्भधारणेबद्दल डॉक्टरांना सांगा" },
    { en: "For eye dilation, bring someone to accompany you", mr: "डोळ्यांची बाहुली मोठी करायची असल्यास सोबत कोणाला तरी आणा" },
    { en: "Call ahead to confirm timings", mr: "वेळ निश्चित करण्यासाठी आधी फोन करा" },
  ] as L[],
  eyeCare: [
    { en: "Use eye drops exactly as prescribed, with clean hands", mr: "स्वच्छ हातांनी, सांगितल्याप्रमाणेच डोळ्यांत थेंब टाका" },
    { en: "Avoid rubbing the eyes", mr: "डोळे चोळू नका" },
    { en: "Wear protective glasses in dust and sun", mr: "धूळ व उन्हात संरक्षक चष्मा वापरा" },
    { en: "Follow the 20-20-20 rule during screen use", mr: "स्क्रीन वापरताना २०-२०-२० नियम पाळा" },
    { en: "Get a yearly retina check if you have diabetes", mr: "मधुमेह असल्यास दरवर्षी रेटिना तपासणी करा" },
  ] as L[],
  dentalCare: [
    { en: "Brush twice daily with fluoride toothpaste", mr: "दिवसातून दोनदा फ्लोराइड टूथपेस्टने ब्रश करा" },
    { en: "Clean between teeth with floss or interdental brush", mr: "फ्लॉस किंवा इंटरडेंटल ब्रशने दातांमधील भाग स्वच्छ करा" },
    { en: "Limit sugary snacks between meals", mr: "जेवणांदरम्यान गोड खाणे कमी करा" },
    { en: "Avoid tobacco, gutkha and areca nut", mr: "तंबाखू, गुटखा व सुपारी टाळा" },
    { en: "Visit for a check-up every six months", mr: "दर सहा महिन्यांनी तपासणी करा" },
  ] as L[],
  afterExtraction: [
    { en: "Bite on the gauze for the advised time", mr: "सांगितलेल्या वेळेपर्यंत कापसाचा बोळा दाबून ठेवा" },
    { en: "Do not spit or rinse forcefully for 24 hours", mr: "२४ तास जोराने थुंकू किंवा चुळा भरू नका" },
    { en: "Prefer soft, cool food on the first day", mr: "पहिल्या दिवशी मऊ व थंड अन्न घ्या" },
    { en: "Avoid smoking and using a straw", mr: "धूम्रपान व स्ट्रॉ वापर टाळा" },
  ] as L[],
  afterEyeSurgery: [
    { en: "Use the protective shield or glasses as advised", mr: "सांगितल्याप्रमाणे संरक्षक कवच किंवा चष्मा वापरा" },
    { en: "Keep water and soap away from the eye", mr: "डोळ्यात पाणी व साबण जाऊ देऊ नका" },
    { en: "Avoid heavy lifting and bending as advised", mr: "सांगितल्याप्रमाणे जड वजन उचलणे व वाकणे टाळा" },
    { en: "Do not miss follow-up visits", mr: "पुढील तपासणी चुकवू नका" },
  ] as L[],
  urgent: [
    { en: "Sudden loss or drop in vision", mr: "अचानक दृष्टी जाणे किंवा कमी होणे" },
    { en: "Chemical splash or penetrating eye injury", mr: "डोळ्यात रसायन उडणे किंवा खोल इजा" },
    { en: "Severe facial swelling with fever", mr: "तापासह चेहऱ्यावर तीव्र सूज" },
    { en: "Bleeding that does not stop after extraction", mr: "दात काढल्यानंतर न थांबणारा रक्तस्राव" },
  ] as L[],
};
