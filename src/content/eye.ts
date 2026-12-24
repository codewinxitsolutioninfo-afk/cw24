import type { LucideIcon } from "lucide-react";
import { Aperture, CircleDot, Crosshair, Droplets, Glasses, ScanEye, ShieldPlus, Focus, Siren, Snowflake } from "lucide-react";
import type { L } from "@/lib/site";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: L;
  short: L;
  about: L;
  notice: L[];
  expect: L[];
};

export const eyeServices: Service[] = [
  {
    id: "computerised-eye-testing",
    icon: ScanEye,
    title: { en: "Computerised Eye Testing", mr: "कॉम्प्युटरद्वारे नेत्र तपासणी" },
    short: { en: "Digital refraction to measure your spectacle power.", mr: "चष्म्याचा नंबर मोजण्यासाठी डिजिटल तपासणी." },
    about: {
      en: "A computerised eye test (auto-refraction) gives an objective first reading of your spectacle power. The doctor then refines it with a subjective test so that the final prescription suits your daily needs – reading, screen work or driving.",
      mr: "कॉम्प्युटरद्वारे नेत्र तपासणीमुळे (ऑटो-रिफ्रॅक्शन) चष्म्याच्या नंबरचे प्राथमिक मोजमाप मिळते. त्यानंतर डॉक्टर प्रत्यक्ष तपासणी करून तुमच्या वाचन, स्क्रीन वापर किंवा वाहन चालवण्याच्या गरजेनुसार अंतिम नंबर ठरवतात.",
    },
    notice: [
      { en: "Blurred distance or near vision", mr: "लांबचे किंवा जवळचे अंधुक दिसणे" },
      { en: "Frequent headaches or eye strain", mr: "वारंवार डोकेदुखी किंवा डोळ्यांवर ताण" },
      { en: "Squinting to read boards or screens", mr: "फलक किंवा स्क्रीन वाचताना डोळे बारीक करणे" },
    ],
    expect: [
      { en: "Auto-refraction reading", mr: "ऑटो-रिफ्रॅक्शन मोजमाप" },
      { en: "Vision chart and lens trial", mr: "दृष्टी चार्ट व लेन्स ट्रायल" },
      { en: "Prescription and advice", mr: "नंबर व सल्ला" },
    ],
  },
  {
    id: "contact-lens-clinic",
    icon: CircleDot,
    title: { en: "Contact Lens Clinic", mr: "कॉन्टॅक्ट लेन्स क्लिनीक" },
    short: { en: "Fitting, trial and care guidance for contact lenses.", mr: "कॉन्टॅक्ट लेन्सची निवड, ट्रायल व काळजीचे मार्गदर्शन." },
    about: {
      en: "Contact lenses need a proper eye assessment and fitting. We check the front surface of the eye, help you choose a suitable lens type and teach safe handling, cleaning and wearing schedules.",
      mr: "कॉन्टॅक्ट लेन्ससाठी डोळ्यांची योग्य तपासणी व फिटिंग आवश्यक असते. आम्ही डोळ्याच्या पुढील भागाची तपासणी करून योग्य लेन्स निवडण्यास मदत करतो आणि लेन्स हाताळणे, स्वच्छता व वापराचे वेळापत्रक शिकवतो.",
    },
    notice: [
      { en: "You want an alternative to spectacles", mr: "चष्म्याऐवजी पर्याय हवा असल्यास" },
      { en: "Discomfort or redness with current lenses", mr: "सध्याच्या लेन्सने त्रास किंवा लालसरपणा" },
      { en: "High or unequal power in two eyes", mr: "दोन्ही डोळ्यांचा नंबर जास्त किंवा वेगवेगळा" },
    ],
    expect: [
      { en: "Eye surface examination", mr: "डोळ्याच्या पृष्ठभागाची तपासणी" },
      { en: "Lens trial and fit check", mr: "लेन्स ट्रायल व फिटिंग तपासणी" },
      { en: "Hygiene and wear training", mr: "स्वच्छता व वापराचे प्रशिक्षण" },
    ],
  },
  {
    id: "cataract",
    icon: Aperture,
    title: { en: "Cataract Diagnosis & Surgery", mr: "मोतीबिंदू निदान, उपचार व शस्त्रक्रिया" },
    short: { en: "Evaluation and surgical care when the natural lens turns cloudy.", mr: "डोळ्यातील नैसर्गिक भिंग धूसर झाल्यास तपासणी व शस्त्रक्रिया." },
    about: {
      en: "A cataract is a clouding of the eye's natural lens, commonly seen with age. After a detailed examination the doctor explains whether surgery is advisable and what lens options are suitable. Surgery is performed in the clinic's air-conditioned operation theatre, followed by scheduled check-ups.",
      mr: "मोतीबिंदू म्हणजे डोळ्यातील नैसर्गिक भिंग धूसर होणे, जे सहसा वयानुसार दिसते. सविस्तर तपासणीनंतर शस्त्रक्रिया आवश्यक आहे का आणि कोणती लेन्स योग्य आहे हे डॉक्टर समजावून सांगतात. शस्त्रक्रिया क्लिनिकच्या वातानुकूलित ऑपरेशन थिएटरमध्ये होते, त्यानंतर ठरलेल्या तपासण्या होतात.",
    },
    notice: [
      { en: "Cloudy or dim vision", mr: "धूसर किंवा अंधुक दिसणे" },
      { en: "Glare from lights, especially at night", mr: "प्रकाशाचा त्रास, विशेषतः रात्री" },
      { en: "Frequent change in spectacle power", mr: "चष्म्याचा नंबर वारंवार बदलणे" },
    ],
    expect: [
      { en: "Detailed eye examination", mr: "डोळ्यांची सविस्तर तपासणी" },
      { en: "Pre-operative tests and counselling", mr: "शस्त्रक्रियेपूर्वीच्या चाचण्या व समुपदेशन" },
      { en: "Surgery and follow-up visits", mr: "शस्त्रक्रिया व पुढील तपासण्या" },
    ],
  },
  {
    id: "lacrimal-sac-nasur",
    icon: Droplets,
    title: { en: "Lacrimal Sac (Nasur) Treatment & Surgery", mr: "नासूरचे निदान, उपचार व शस्त्रक्रिया" },
    short: { en: "Care for blocked tear drainage, watering and discharge.", mr: "अश्रूनलिका बंद होणे, पाणी येणे व चिकट स्राव यावर उपचार." },
    about: {
      en: "Tears normally drain through a small duct into the nose. When this passage is blocked, the lacrimal sac can get infected – commonly called 'nasur'. Depending on the findings, care may include medicines, syringing or a surgical procedure to restore drainage.",
      mr: "अश्रू साधारणपणे एका लहान नलिकेतून नाकात जातात. ही वाट बंद झाल्यास अश्रूपिशवीत जंतुसंसर्ग होऊ शकतो, यालाच 'नासूर' म्हणतात. तपासणीनुसार औषधे, सिरिंजिंग किंवा अश्रूमार्ग मोकळा करण्यासाठी शस्त्रक्रिया असे उपचार असू शकतात.",
    },
    notice: [
      { en: "Constant watering from one eye", mr: "एका डोळ्यातून सतत पाणी येणे" },
      { en: "Sticky discharge near the inner corner", mr: "डोळ्याच्या आतील कोपऱ्याजवळ चिकट स्राव" },
      { en: "Swelling near the side of the nose", mr: "नाकाच्या बाजूला सूज" },
    ],
    expect: [
      { en: "Tear passage examination", mr: "अश्रूमार्गाची तपासणी" },
      { en: "Syringing test if needed", mr: "आवश्यक असल्यास सिरिंजिंग चाचणी" },
      { en: "Medical or surgical plan", mr: "औषधोपचार किंवा शस्त्रक्रियेचे नियोजन" },
    ],
  },
  {
    id: "pterygium",
    icon: Snowflake,
    title: { en: "Pterygium Surgery", mr: "डोळ्यावर वाढलेले मांस (टेरिजियम) शस्त्रक्रिया" },
    short: { en: "Removal of fleshy growth over the white of the eye.", mr: "डोळ्याच्या पांढऱ्या भागावर वाढलेले मांस काढणे." },
    about: {
      en: "A pterygium is a triangular, fleshy growth on the white of the eye that can extend towards the cornea. It is often linked with sun, dust and wind exposure. When it causes irritation or begins to affect vision, the doctor may advise surgical removal.",
      mr: "टेरिजियम म्हणजे डोळ्याच्या पांढऱ्या भागावर त्रिकोणी आकाराचे वाढलेले मांस, जे बुबुळाकडे वाढू शकते. ऊन, धूळ आणि वाऱ्याशी याचा संबंध असतो. त्रास होत असल्यास किंवा दृष्टीवर परिणाम होऊ लागल्यास डॉक्टर शस्त्रक्रियेचा सल्ला देऊ शकतात.",
    },
    notice: [
      { en: "Visible growth on the white of the eye", mr: "डोळ्याच्या पांढऱ्या भागावर दिसणारी वाढ" },
      { en: "Redness, itching or a gritty feeling", mr: "लालसरपणा, खाज किंवा खुपल्यासारखे वाटणे" },
      { en: "Blurring if it grows over the cornea", mr: "बुबुळावर वाढल्यास अंधुक दिसणे" },
    ],
    expect: [
      { en: "Slit-lamp examination", mr: "स्लिट-लॅम्प तपासणी" },
      { en: "Discussion of surgical need", mr: "शस्त्रक्रियेच्या गरजेबद्दल चर्चा" },
      { en: "Procedure and protective after-care", mr: "शस्त्रक्रिया व नंतरची काळजी" },
    ],
  },
  {
    id: "squint",
    icon: Crosshair,
    title: { en: "Squint Diagnosis & Treatment", mr: "तिरळेपणा निदान व उपचार" },
    short: { en: "Assessment of eye alignment in children and adults.", mr: "लहान मुले व प्रौढांमधील डोळ्यांच्या संरेखनाची तपासणी." },
    about: {
      en: "Squint (strabismus) is a misalignment of the eyes. In children, early assessment matters because the brain may start ignoring one eye. Treatment depends on the cause and may include spectacles, eye exercises, patching or further procedures.",
      mr: "तिरळेपणा म्हणजे दोन्ही डोळे एकाच दिशेला न बघणे. लहान मुलांमध्ये लवकर तपासणी महत्त्वाची असते कारण मेंदू एका डोळ्याकडे दुर्लक्ष करू लागू शकतो. कारणानुसार चष्मा, डोळ्यांचे व्यायाम, पॅचिंग किंवा पुढील उपचार केले जाऊ शकतात.",
    },
    notice: [
      { en: "One eye turning in, out, up or down", mr: "एक डोळा आत, बाहेर, वर किंवा खाली वळणे" },
      { en: "Child tilting head or closing one eye", mr: "मूल डोके तिरके करणे किंवा एक डोळा बंद करणे" },
      { en: "Double vision", mr: "दोन-दोन दिसणे" },
    ],
    expect: [
      { en: "Alignment and movement tests", mr: "डोळ्यांचे संरेखन व हालचाल चाचण्या" },
      { en: "Power check (refraction)", mr: "नंबर तपासणी" },
      { en: "Personalised treatment plan", mr: "वैयक्तिक उपचार योजना" },
    ],
  },
  {
    id: "eye-injury",
    icon: ShieldPlus,
    title: { en: "Eye Injury Care", mr: "डोळ्याच्या अपघातावर निदान व उपचार" },
    short: { en: "Evaluation and treatment after an eye injury.", mr: "डोळ्याला इजा झाल्यानंतर तपासणी व उपचार." },
    about: {
      en: "Injuries from dust, foreign bodies, chemicals or blunt trauma need prompt attention. Do not rub the eye. For chemical splashes, rinse with clean water and seek care immediately. The doctor examines the eye and advises treatment based on the injury.",
      mr: "धूळ, कचरा, रसायने किंवा मार लागल्याने झालेल्या इजेवर त्वरित लक्ष देणे आवश्यक आहे. डोळा चोळू नका. रसायन उडाल्यास स्वच्छ पाण्याने डोळा धुवा आणि लगेच डॉक्टरांकडे जा. डॉक्टर तपासणी करून इजेनुसार उपचारांचा सल्ला देतात.",
    },
    notice: [
      { en: "Something stuck in the eye", mr: "डोळ्यात काहीतरी अडकणे" },
      { en: "Pain, redness or bleeding after a hit", mr: "मार लागल्यानंतर वेदना, लालसरपणा किंवा रक्त" },
      { en: "Sudden drop in vision after injury", mr: "इजेनंतर अचानक दृष्टी कमी होणे" },
    ],
    expect: [
      { en: "Urgent examination", mr: "तातडीची तपासणी" },
      { en: "Foreign body removal if present", mr: "कचरा असल्यास तो काढणे" },
      { en: "Medicines and review", mr: "औषधे व पुन्हा तपासणी" },
    ],
  },
  {
    id: "retina-checkup",
    icon: Focus,
    title: { en: "Retina Check-up", mr: "डोळ्याच्या मागील पडद्याची तपासणी" },
    short: { en: "Examination of the light-sensitive layer at the back of the eye.", mr: "डोळ्याच्या मागील प्रकाशसंवेदी पडद्याची तपासणी." },
    about: {
      en: "The retina can be affected by diabetes, high blood pressure, ageing and other conditions, often without early symptoms. A dilated retina examination helps detect changes so that you can be guided on monitoring or further treatment.",
      mr: "मधुमेह, उच्च रक्तदाब, वाढते वय व इतर कारणांमुळे पडद्यावर परिणाम होऊ शकतो, ज्याची सुरुवातीला लक्षणे दिसत नाहीत. बाहुली मोठी करून केलेल्या तपासणीमुळे बदल लवकर लक्षात येतात आणि पुढील देखरेख किंवा उपचारांबाबत मार्गदर्शन मिळते.",
    },
    notice: [
      { en: "You have diabetes or high blood pressure", mr: "तुम्हाला मधुमेह किंवा उच्च रक्तदाब असल्यास" },
      { en: "Floaters or flashes of light", mr: "डोळ्यासमोर ठिपके किंवा प्रकाशाचे झोत" },
      { en: "Distorted or patchy vision", mr: "वाकडे किंवा तुटक दिसणे" },
    ],
    expect: [
      { en: "Dilating drops", mr: "बाहुली मोठी करण्याचे थेंब" },
      { en: "Detailed retina examination", mr: "पडद्याची सविस्तर तपासणी" },
      { en: "Report and next steps", mr: "निष्कर्ष व पुढील मार्गदर्शन" },
    ],
  },
];

export const eyeExtras = [
  {
    icon: Glasses,
    title: { en: "Optical Shop", mr: "ऑप्टिकल शॉप" },
    text: {
      en: "Frames and lenses on the same premises, so your prescription can be made into spectacles without a second trip.",
      mr: "त्याच ठिकाणी फ्रेम व लेन्स उपलब्ध, त्यामुळे नंबरनुसार चष्मा बनवण्यासाठी वेगळी धावपळ नाही.",
    },
  },
];

/** Hotspots on the interactive eye diagram (coordinates are in the 600x360 SVG viewBox). */
export const eyeHotspots: { id: string; x: number; y: number; part: L; text: L; service: string }[] = [
  {
    id: "lens",
    x: 205,
    y: 180,
    part: { en: "Lens", mr: "भिंग" },
    text: { en: "Clouding of the natural lens is a cataract.", mr: "नैसर्गिक भिंग धूसर होणे म्हणजे मोतीबिंदू." },
    service: "cataract",
  },
  {
    id: "cornea",
    x: 160,
    y: 128,
    part: { en: "Cornea & Conjunctiva", mr: "बुबुळ व नेत्रश्लेष्मा" },
    text: { en: "A fleshy growth here can be a pterygium.", mr: "येथे वाढलेले मांस म्हणजे टेरिजियम असू शकते." },
    service: "pterygium",
  },
  {
    id: "retina",
    x: 437,
    y: 92,
    part: { en: "Retina", mr: "पडदा (रेटिना)" },
    text: { en: "The light-sensitive screen checked in a retina exam.", mr: "रेटिना तपासणीत तपासला जाणारा प्रकाशसंवेदी पडदा." },
    service: "retina-checkup",
  },
  {
    id: "muscle",
    x: 330,
    y: 22,
    part: { en: "Eye Muscles", mr: "डोळ्याचे स्नायू" },
    text: { en: "Muscle imbalance can lead to squint.", mr: "स्नायूंच्या असंतुलनामुळे तिरळेपणा होऊ शकतो." },
    service: "squint",
  },
  {
    id: "tear",
    x: 118,
    y: 306,
    part: { en: "Tear Drainage", mr: "अश्रूमार्ग" },
    text: { en: "A blocked tear sac is commonly called nasur.", mr: "अश्रूपिशवी बंद होणे म्हणजे नासूर." },
    service: "lacrimal-sac-nasur",
  },
  {
    id: "focus",
    x: 470,
    y: 180,
    part: { en: "Focus Point", mr: "केंद्रबिंदू" },
    text: { en: "Where light should focus; errors here need spectacle power.", mr: "प्रकाश येथे केंद्रित न झाल्यास चष्म्याचा नंबर लागतो." },
    service: "computerised-eye-testing",
  },
];

export const symptomNavigator: { symptom: L; services: string[] }[] = [
  { symptom: { en: "Blurry vision", mr: "अंधुक दिसणे" }, services: ["computerised-eye-testing", "cataract", "retina-checkup"] },
  { symptom: { en: "Watering eye", mr: "डोळ्यातून पाणी" }, services: ["lacrimal-sac-nasur"] },
  { symptom: { en: "Glare at night", mr: "रात्री प्रकाशाचा त्रास" }, services: ["cataract"] },
  { symptom: { en: "Growth on the eye", mr: "डोळ्यावर मांस" }, services: ["pterygium"] },
  { symptom: { en: "Eyes not aligned", mr: "डोळे तिरळे" }, services: ["squint"] },
  { symptom: { en: "Injury or dust", mr: "इजा किंवा कचरा" }, services: ["eye-injury"] },
  { symptom: { en: "Diabetes", mr: "मधुमेह" }, services: ["retina-checkup"] },
  { symptom: { en: "Want lenses", mr: "लेन्स हवी" }, services: ["contact-lens-clinic"] },
  { symptom: { en: "Headache / strain", mr: "डोकेदुखी / ताण" }, services: ["computerised-eye-testing"] },
];

export type EyeFaqTopic = "checkups" | "cataract" | "conditions" | "urgent";

/** Topic dropdowns in the FAQ, in display order. Each question below picks its topic. */
export const eyeFaqTopics: { id: EyeFaqTopic; icon: LucideIcon; title: L }[] = [
  { id: "checkups", icon: ScanEye, title: { en: "Eye check-ups & lenses", mr: "डोळ्यांची तपासणी व लेन्स" } },
  { id: "cataract", icon: Aperture, title: { en: "Cataract surgery", mr: "मोतीबिंदू शस्त्रक्रिया" } },
  { id: "conditions", icon: Focus, title: { en: "Common eye conditions", mr: "डोळ्यांच्या सामान्य समस्या" } },
  { id: "urgent", icon: Siren, title: { en: "Urgent eye problems", mr: "डोळ्यांच्या तातडीच्या समस्या" } },
];

export const eyeFaqs: { topic: EyeFaqTopic; q: L; a: L }[] = [
  {
    topic: "checkups",
    q: { en: "How long does a routine eye check take?", mr: "नियमित डोळे तपासणीला किती वेळ लागतो?" },
    a: {
      en: "A basic check usually takes a short while. If dilating drops are needed for a retina examination, plan for extra time and avoid driving immediately afterwards, as vision may be blurry for a few hours.",
      mr: "साधी तपासणी कमी वेळात होते. रेटिना तपासणीसाठी बाहुली मोठी करण्याचे थेंब लागल्यास जास्त वेळ लागतो आणि काही तास अंधुक दिसू शकते, त्यामुळे लगेच वाहन चालवू नका.",
    },
  },
  {
    topic: "cataract",
    q: { en: "When should cataract surgery be done?", mr: "मोतीबिंदूची शस्त्रक्रिया केव्हा करावी?" },
    a: {
      en: "The timing depends on how much the cataract affects your daily activities and on the examination findings. The doctor will discuss this with you after a full assessment.",
      mr: "मोतीबिंदूमुळे दैनंदिन कामांवर किती परिणाम होतो आणि तपासणीत काय आढळते यावर हे ठरते. संपूर्ण तपासणीनंतर डॉक्टर तुमच्याशी चर्चा करतील.",
    },
  },
  {
    topic: "conditions",
    q: { en: "Can children have squint treated?", mr: "लहान मुलांच्या तिरळेपणावर उपचार होऊ शकतात का?" },
    a: {
      en: "Yes. Children with a visible eye turn should be examined early, because timely management helps the developing visual system.",
      mr: "हो. डोळा तिरळा दिसत असल्यास मुलांची लवकर तपासणी करावी, कारण वेळेवर उपचारांमुळे विकसित होत असलेल्या दृष्टीला मदत होते.",
    },
  },
  {
    topic: "urgent",
    q: { en: "What should I do if a chemical splashes in my eye?", mr: "डोळ्यात रसायन उडाल्यास काय करावे?" },
    a: {
      en: "Rinse the eye with plenty of clean running water for several minutes, do not rub it, and come to the clinic or the nearest emergency service immediately.",
      mr: "भरपूर स्वच्छ वाहत्या पाण्याने काही मिनिटे डोळा धुवा, चोळू नका आणि लगेच क्लिनिक किंवा जवळच्या आपत्कालीन सेवेकडे जा.",
    },
  },
  {
    topic: "checkups",
    q: { en: "How often should I get my eyes checked?", mr: "डोळ्यांची तपासणी किती वेळा करावी?" },
    a: {
      en: "It depends on your age, health and spectacle power, so ask the doctor how often you should come. Regular checks matter more after the age of 40, or if you have diabetes, high blood pressure or a family history of glaucoma. If your vision changes, do not wait for the next routine check.",
      mr: "हे तुमचे वय, आरोग्य व चष्म्याच्या नंबरवर अवलंबून असते, त्यामुळे तपासणी किती वेळा करावी हे डॉक्टरांना विचारा. चाळिशीनंतर, तसेच मधुमेह, उच्च रक्तदाब किंवा कुटुंबात काचबिंदूचा इतिहास असल्यास नियमित तपासणी अधिक महत्त्वाची असते. दृष्टीत बदल जाणवल्यास पुढच्या नियमित तपासणीची वाट पाहू नका.",
    },
  },
  {
    topic: "conditions",
    q: { en: "I have diabetes but see clearly. Do I still need a retina check-up?", mr: "मला मधुमेह आहे पण स्पष्ट दिसते. तरीही रेटिना तपासणी आवश्यक आहे का?" },
    a: {
      en: "Yes. Diabetes can affect the retina before you notice any change in vision. A retina check-up is usually advised at least once a year, or more often if the doctor finds changes. Keeping your blood sugar and blood pressure under control also helps protect your eyes.",
      mr: "हो. दृष्टीत बदल जाणवण्यापूर्वीच मधुमेहामुळे डोळ्याच्या पडद्यावर परिणाम होऊ शकतो. साधारणपणे वर्षातून किमान एकदा रेटिना तपासणीचा सल्ला दिला जातो आणि बदल आढळल्यास ती अधिक वेळा करावी लागू शकते. रक्तातील साखर व रक्तदाब नियंत्रणात ठेवल्यानेही डोळ्यांचे संरक्षण होण्यास मदत होते.",
    },
  },
  {
    topic: "cataract",
    q: { en: "Is cataract surgery painful?", mr: "मोतीबिंदूची शस्त्रक्रिया वेदनादायक असते का?" },
    a: {
      en: "The eye is usually numbed with drops or an injection, so most people feel little or no pain, though you may notice some pressure or bright light. Mild irritation for a few days afterwards is common. If you have increasing pain, redness or a drop in vision after surgery, contact the doctor immediately.",
      mr: "सहसा थेंब किंवा इंजेक्शनने डोळा बधिर केला जातो, त्यामुळे बहुतेकांना वेदना होत नाहीत किंवा अगदी कमी होतात; थोडा दाब किंवा तीव्र प्रकाश जाणवू शकतो. नंतर काही दिवस थोडे खुपल्यासारखे वाटणे सामान्य आहे. शस्त्रक्रियेनंतर वेदना किंवा लालसरपणा वाढल्यास किंवा दृष्टी कमी झाल्यास लगेच डॉक्टरांशी संपर्क साधा.",
    },
  },
  {
    topic: "cataract",
    q: { en: "Will I need spectacles after cataract surgery?", mr: "मोतीबिंदूच्या शस्त्रक्रियेनंतर चष्मा लागतो का?" },
    a: {
      en: "Many people still need spectacles for some tasks, most often reading. It depends on the type of lens placed in the eye, your eye's measurements and the health of the retina. The doctor will explain what to expect before surgery.",
      mr: "अनेकांना काही कामांसाठी, विशेषतः वाचनासाठी, चष्मा लागू शकतो. डोळ्यात बसवलेल्या लेन्सचा प्रकार, डोळ्याची मोजमापे व पडद्याचे आरोग्य यावर हे अवलंबून असते. काय अपेक्षा ठेवावी हे डॉक्टर शस्त्रक्रियेपूर्वी समजावून सांगतील.",
    },
  },
  {
    topic: "conditions",
    q: { en: "Does a pterygium (fleshy growth on the eye) always need surgery?", mr: "डोळ्यावर वाढलेल्या मांसासाठी (टेरिजियम) नेहमी शस्त्रक्रिया करावी लागते का?" },
    a: {
      en: "No. A small growth that causes no trouble may only need observation, lubricating drops and protection from sun and dust. Surgery may be advised if it keeps causing irritation, grows towards the centre of the cornea or affects vision. It can sometimes grow back, so follow-up visits are important.",
      mr: "नाही. वाढ लहान असेल व त्रास नसेल तर फक्त देखरेख, डोळे ओलसर ठेवणारे थेंब आणि ऊन व धुळीपासून संरक्षण पुरेसे असू शकते. सतत त्रास होत असल्यास, वाढ बुबुळाच्या मध्यभागाकडे जात असल्यास किंवा दृष्टीवर परिणाम होत असल्यास शस्त्रक्रियेचा सल्ला दिला जाऊ शकतो. काही वेळा मांस पुन्हा वाढू शकते, त्यामुळे पुढील तपासण्या महत्त्वाच्या आहेत.",
    },
  },
  {
    topic: "conditions",
    q: { en: "Why does my eye keep watering?", mr: "माझ्या डोळ्यातून सतत पाणी का येते?" },
    a: {
      en: "Common causes include allergy, dryness, infection, something stuck in the eye or a blocked tear passage (nasur). The treatment depends on the cause, so have it examined if it continues. Come promptly if there is pain, sticky discharge or swelling near the side of the nose.",
      mr: "अॅलर्जी, डोळ्यांचा कोरडेपणा, जंतुसंसर्ग, डोळ्यात कचरा अडकणे किंवा अश्रूमार्ग बंद होणे (नासूर) ही सामान्य कारणे आहेत. उपचार कारणानुसार ठरतात, त्यामुळे त्रास सुरू राहिल्यास तपासणी करून घ्या. वेदना, चिकट स्राव किंवा नाकाच्या बाजूला सूज असल्यास लवकर या.",
    },
  },
  {
    topic: "checkups",
    q: { en: "Can I sleep or swim with contact lenses on?", mr: "कॉन्टॅक्ट लेन्स घालून झोपता किंवा पोहता येते का?" },
    a: {
      en: "It is best not to. Sleeping in lenses or letting water touch them raises the risk of a serious eye infection. Wash and dry your hands before handling lenses, and never rinse them with tap water. If your eye becomes red, painful or blurred, remove the lens and see the doctor immediately.",
      mr: "शक्यतो नाही. लेन्स घालून झोपल्यास किंवा लेन्सला पाणी लागल्यास डोळ्याला गंभीर जंतुसंसर्ग होण्याचा धोका वाढतो. लेन्स हाताळण्यापूर्वी हात धुवून कोरडे करा आणि लेन्स कधीही नळाच्या पाण्याने धुवू नका. डोळा लाल झाल्यास, दुखल्यास किंवा अंधुक दिसल्यास लेन्स काढा आणि लगेच डॉक्टरांना दाखवा.",
    },
  },
  {
    topic: "urgent",
    q: { en: "I suddenly see floating spots or flashes of light. Is it serious?", mr: "अचानक डोळ्यासमोर ठिपके किंवा प्रकाशाचे झोत दिसतात. हे गंभीर आहे का?" },
    a: {
      en: "It can be. A few long-standing floaters are often harmless, but a sudden increase in spots, flashes of light or a dark curtain across your vision can be a sign of a retinal tear or detachment. Have your eyes examined the same day.",
      mr: "असू शकते. बऱ्याच काळापासून दिसणारे थोडे ठिपके अनेकदा निरुपद्रवी असतात. पण अचानक ठिपके वाढणे, प्रकाशाचे झोत दिसणे किंवा दृष्टीसमोर काळा पडदा आल्यासारखे वाटणे हे डोळ्याचा पडदा फाटल्याचे किंवा सरकल्याचे लक्षण असू शकते. त्याच दिवशी डोळ्यांची तपासणी करून घ्या.",
    },
  },
];
