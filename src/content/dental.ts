import { Activity, Baby, Bone, Crown, Gem, Layers, MoveVertical, ShieldAlert, Smile, Sparkles, Syringe, Wind, Wrench, Hand, Scissors } from "lucide-react";
import type { L } from "@/lib/site";
import type { Service } from "./eye";

export type DentalCategory = "restore" | "replace" | "align" | "surgery" | "care";

export const dentalCategories: { id: DentalCategory; label: L; color: string }[] = [
  { id: "restore", label: { en: "Restore", mr: "दुरुस्ती" }, color: "#C9971C" },
  { id: "replace", label: { en: "Replace", mr: "दात बसवणे" }, color: "#1E3A8A" },
  { id: "align", label: { en: "Align & Brighten", mr: "सरळ व उजळ" }, color: "#0E7490" },
  { id: "surgery", label: { en: "Surgical", mr: "शस्त्रक्रिया" }, color: "#7C2D12" },
  { id: "care", label: { en: "Prevent & Protect", mr: "प्रतिबंध व संरक्षण" }, color: "#166534" },
];

export type DentalService = Service & { category: DentalCategory };

export const dentalServices: DentalService[] = [
  {
    id: "fillings",
    category: "restore",
    icon: Layers,
    title: { en: "Tooth-coloured & Conventional Fillings", mr: "दाताच्या रंगाचे व इतर फिलिंग" },
    short: { en: "Cement, silver and imported tooth-coloured composite fillings.", mr: "सिमेंट, चांदी व दाताच्या रंगाचे इम्पोर्टेड कॉम्पोझीट भरणे." },
    about: {
      en: "Decayed teeth are cleaned and filled to stop the decay from spreading. Depending on the tooth and your preference, the filling may be cement, silver (amalgam) or a tooth-coloured imported composite that blends with natural teeth.",
      mr: "किडलेल्या दाताची कीड काढून तो भरला जातो, ज्यामुळे कीड पसरत नाही. दाताच्या स्थितीनुसार व तुमच्या पसंतीनुसार सिमेंट, चांदी किंवा नैसर्गिक दातांशी जुळणारे दाताच्या रंगाचे इम्पोर्टेड कॉम्पोझीट वापरले जाते.",
    },
    notice: [
      { en: "Sensitivity to sweet, hot or cold", mr: "गोड, गरम किंवा थंडाने दात शिवशिवणे" },
      { en: "Visible black spot or cavity", mr: "दातावर काळा डाग किंवा खड्डा" },
      { en: "Food getting stuck in a tooth", mr: "दातात अन्न अडकणे" },
    ],
    expect: [
      { en: "Examination and X-ray if needed", mr: "तपासणी व आवश्यक असल्यास एक्स-रे" },
      { en: "Decay removal", mr: "कीड काढणे" },
      { en: "Filling and polishing", mr: "फिलिंग व पॉलिशिंग" },
    ],
  },
  {
    id: "gap-closure",
    category: "align",
    icon: Sparkles,
    title: { en: "Front Teeth Gap Closure", mr: "समोरील दातांमधील फटी भरणे" },
    short: { en: "Closing small gaps between front teeth with composite.", mr: "समोरील दातांमधील लहान फटी कॉम्पोझीटने भरणे." },
    about: {
      en: "Small gaps between front teeth can often be closed by bonding an imported tooth-coloured composite to the sides of the teeth. Suitability depends on the gap size and bite, which the dentist will assess.",
      mr: "समोरील दातांमधील लहान फटी दाताच्या रंगाचे इम्पोर्टेड कॉम्पोझीट लावून भरता येतात. फटीचा आकार व दातांची जुळणी पाहून हा पर्याय योग्य आहे का हे डॉक्टर ठरवतात.",
    },
    notice: [
      { en: "Visible space between front teeth", mr: "समोरील दातांमध्ये दिसणारी फट" },
      { en: "Food lodging between front teeth", mr: "समोरील दातांमध्ये अन्न अडकणे" },
    ],
    expect: [
      { en: "Smile and bite assessment", mr: "हास्य व दातांच्या जुळणीची तपासणी" },
      { en: "Shade matching", mr: "रंग जुळवणे" },
      { en: "Bonding and finishing", mr: "बाँडिंग व फिनिशिंग" },
    ],
  },
  {
    id: "crowns",
    category: "replace",
    icon: Crown,
    title: { en: "Fixed Teeth & Crowns", mr: "फिक्स दात बसविणे (कॅप)" },
    short: { en: "Metal, ceramic, zirconia and E-Max crowns and bridges.", mr: "मेटल, सिरॅमिक, झिरकोनिया व E-Max कॅप व ब्रिज." },
    about: {
      en: "A crown (cap) covers a weakened or root-canal treated tooth, and a bridge replaces a missing tooth using neighbouring teeth for support. Material choices include metal, ceramic (porcelain-fused-to-metal), zirconia and E-Max, each with different looks and uses.",
      mr: "कमकुवत किंवा रूट कॅनल केलेल्या दातावर कॅप बसवली जाते, तर शेजारच्या दातांच्या आधाराने ब्रिजद्वारे गेलेला दात बसवला जातो. मेटल, सिरॅमिक, झिरकोनिया व E-Max असे पर्याय आहेत, ज्यांचे दिसणे व उपयोग वेगवेगळे आहेत.",
    },
    notice: [
      { en: "Tooth weakened after root canal", mr: "रूट कॅनलनंतर दात कमकुवत होणे" },
      { en: "Broken or heavily filled tooth", mr: "तुटलेला किंवा मोठे फिलिंग असलेला दात" },
      { en: "A missing tooth to replace", mr: "गेलेला दात बसवायचा असल्यास" },
    ],
    expect: [
      { en: "Tooth preparation", mr: "दाताची तयारी" },
      { en: "Impression and shade selection", mr: "माप व रंगाची निवड" },
      { en: "Fitting the final crown", mr: "अंतिम कॅप बसवणे" },
    ],
  },
  {
    id: "dentures",
    category: "replace",
    icon: Smile,
    title: { en: "Removable & Fixed Dentures", mr: "काढघालीची व फिक्स कवळी" },
    short: { en: "Replacing several or all missing teeth.", mr: "अनेक किंवा सर्व गेलेले दात बसवणे." },
    about: {
      en: "Dentures replace multiple missing teeth to help with chewing, speech and appearance. Removable dentures can be taken out for cleaning, while fixed options are attached to teeth or implants. The dentist will suggest what suits your mouth.",
      mr: "चावणे, बोलणे व चेहऱ्याच्या ठेवणीसाठी कवळीद्वारे अनेक गेलेले दात बसवले जातात. काढघालीची कवळी स्वच्छतेसाठी काढता येते, तर फिक्स कवळी दातांवर किंवा इम्प्लांटवर बसवली जाते. तुमच्यासाठी योग्य पर्याय डॉक्टर सुचवतील.",
    },
    notice: [
      { en: "Several missing teeth", mr: "अनेक दात गेलेले असणे" },
      { en: "Difficulty chewing", mr: "चावायला त्रास" },
      { en: "Loose or old dentures", mr: "सैल किंवा जुनी कवळी" },
    ],
    expect: [
      { en: "Measurements and impressions", mr: "मोजमाप व ठसे" },
      { en: "Trial fitting", mr: "ट्रायल फिटिंग" },
      { en: "Delivery and adjustment", mr: "कवळी देणे व आवश्यक बदल" },
    ],
  },
  {
    id: "root-canal",
    category: "restore",
    icon: Activity,
    title: { en: "Rotary Root Canal Treatment", mr: "अत्याधुनिक रूट कॅनल ट्रिटमेंट" },
    short: { en: "Rotary endodontics with an apex locator.", mr: "रोटरी पद्धत व अॅपेक्स लोकेटरच्या साहाय्याने." },
    about: {
      en: "When infection reaches the nerve of a tooth, root canal treatment cleans and seals the inner canals so the tooth can be kept. The clinic uses a rotary system (X-Smart) with an electronic apex locator to help measure canal length.",
      mr: "दाताच्या नसेपर्यंत जंतुसंसर्ग पोहोचल्यास रूट कॅनल उपचाराने आतील नलिका स्वच्छ करून बंद केल्या जातात, जेणेकरून दात वाचवता येतो. क्लिनिकमध्ये नलिकेची लांबी मोजण्यासाठी इलेक्ट्रॉनिक अॅपेक्स लोकेटरसह रोटरी (X-Smart) प्रणाली वापरली जाते.",
    },
    notice: [
      { en: "Lingering pain with hot or cold", mr: "गरम-थंडाने बराच वेळ टिकणारी वेदना" },
      { en: "Night-time toothache", mr: "रात्री दातदुखी" },
      { en: "Swelling or pus near a tooth", mr: "दाताजवळ सूज किंवा पू" },
    ],
    expect: [
      { en: "Diagnosis with X-ray", mr: "एक्स-रेसह निदान" },
      { en: "Canal cleaning and shaping", mr: "नलिकांची स्वच्छता व आकार देणे" },
      { en: "Sealing, then crown advice", mr: "नलिका बंद करणे व कॅपचा सल्ला" },
    ],
  },
  {
    id: "post-core",
    category: "restore",
    icon: Wrench,
    title: { en: "Post & Core", mr: "तुटलेल्या दातांनाही वाचवणे (पोस्ट व कोर)" },
    short: { en: "Rebuilding broken teeth after root canal.", mr: "रूट कॅनलनंतर तुटलेला दात पुन्हा उभा करणे." },
    about: {
      en: "When a large part of a tooth is broken, a post placed in the treated root and a core build-up can provide support for a crown, helping retain the natural root.",
      mr: "दाताचा मोठा भाग तुटल्यास उपचार केलेल्या मुळात पोस्ट बसवून आणि कोर बांधून कॅपसाठी आधार तयार केला जातो, ज्यामुळे नैसर्गिक मूळ टिकवता येते.",
    },
    notice: [
      { en: "Broken tooth with healthy root", mr: "मूळ चांगले पण दात तुटलेला" },
      { en: "Little tooth structure left after RCT", mr: "रूट कॅनलनंतर दाताचा थोडाच भाग शिल्लक" },
    ],
    expect: [
      { en: "Root assessment", mr: "मुळाची तपासणी" },
      { en: "Post and core build-up", mr: "पोस्ट व कोर बांधणी" },
      { en: "Crown placement", mr: "कॅप बसवणे" },
    ],
  },
  {
    id: "cleaning",
    category: "care",
    icon: Wind,
    title: { en: "Teeth Cleaning (Scaling)", mr: "दात स्वच्छ करणे (स्केलिंग)" },
    short: { en: "Ultrasonic scaling and polishing (PS-Booster).", mr: "अल्ट्रासोनिक स्केलिंग व पॉलिशिंग (PS-Booster)." },
    about: {
      en: "Professional cleaning removes plaque and hardened tartar that brushing cannot. The clinic uses an ultrasonic scaler (PS-Booster), followed by polishing. Regular cleaning supports healthy gums.",
      mr: "ब्रशने न निघणारे प्लाक व कडक झालेली कीट व्यावसायिक स्वच्छतेने काढली जाते. क्लिनिकमध्ये अल्ट्रासोनिक स्केलर (PS-Booster) वापरून स्वच्छता व नंतर पॉलिशिंग केले जाते. नियमित स्वच्छतेमुळे हिरड्या निरोगी राहण्यास मदत होते.",
    },
    notice: [
      { en: "Yellow or brown deposits", mr: "पिवळे किंवा तपकिरी थर" },
      { en: "Bleeding gums while brushing", mr: "ब्रश करताना हिरड्यांतून रक्त" },
      { en: "Bad breath", mr: "तोंडाला दुर्गंधी" },
    ],
    expect: [
      { en: "Gum check", mr: "हिरड्यांची तपासणी" },
      { en: "Ultrasonic scaling", mr: "अल्ट्रासोनिक स्केलिंग" },
      { en: "Polishing and home-care tips", mr: "पॉलिशिंग व घरगुती काळजीच्या टिप्स" },
    ],
  },
  {
    id: "bleaching",
    category: "align",
    icon: Gem,
    title: { en: "Teeth Bleaching", mr: "दात पांढरे करणे (ब्लीचिंग)" },
    short: { en: "Lightening the shade of discoloured teeth.", mr: "पिवळसर दातांचा रंग उजळ करणे." },
    about: {
      en: "Bleaching uses a whitening agent to lighten the natural shade of teeth. Results vary from person to person and depend on the cause of discolouration. A check-up and cleaning usually come first.",
      mr: "ब्लीचिंगमध्ये विशिष्ट द्रावणाने दातांचा नैसर्गिक रंग उजळ केला जातो. परिणाम व्यक्तीनुसार व रंग बदलण्याच्या कारणानुसार वेगवेगळे असतात. आधी तपासणी व स्वच्छता केली जाते.",
    },
    notice: [
      { en: "Yellowish teeth", mr: "पिवळसर दात" },
      { en: "Stains from tea, coffee or tobacco", mr: "चहा, कॉफी किंवा तंबाखूचे डाग" },
    ],
    expect: [
      { en: "Shade recording", mr: "सध्याचा रंग नोंदवणे" },
      { en: "Gum protection and bleaching", mr: "हिरड्यांचे संरक्षण व ब्लीचिंग" },
      { en: "Sensitivity care advice", mr: "शिवशिवण्याबाबत सल्ला" },
    ],
  },
  {
    id: "implants",
    category: "replace",
    icon: Bone,
    title: { en: "Dental Implants", mr: "इम्प्लांटद्वारे दात फिक्स करणे" },
    short: { en: "Fixed replacement anchored in the jawbone.", mr: "जबड्याच्या हाडात आधार घेऊन फिक्स दात." },
    about: {
      en: "An implant is a small post placed in the jawbone to act as an artificial root, onto which a crown or denture is fixed. Suitability depends on bone, gum health and general health, assessed before planning.",
      mr: "इम्प्लांट म्हणजे जबड्याच्या हाडात बसवलेले कृत्रिम मूळ, ज्यावर कॅप किंवा कवळी बसवली जाते. हाड, हिरड्या व सर्वसाधारण आरोग्य तपासून हा पर्याय योग्य आहे का हे ठरवले जाते.",
    },
    notice: [
      { en: "One or more missing teeth", mr: "एक किंवा अधिक दात गेलेले" },
      { en: "Prefer not to grind neighbouring teeth", mr: "शेजारचे दात घासायचे नसल्यास" },
      { en: "Loose lower denture", mr: "खालची कवळी सैल" },
    ],
    expect: [
      { en: "Bone and health evaluation", mr: "हाड व आरोग्याची तपासणी" },
      { en: "Implant placement", mr: "इम्प्लांट बसवणे" },
      { en: "Healing, then crown fixing", mr: "बरे झाल्यावर कॅप बसवणे" },
    ],
  },
  {
    id: "braces",
    category: "align",
    icon: MoveVertical,
    title: { en: "Braces (Orthodontics)", mr: "वेडेवाकडे दात सरळ करणे (ब्रेसेस)" },
    short: { en: "Straightening crooked or crowded teeth.", mr: "वेडेवाकडे किंवा गर्दीचे दात सरळ करणे." },
    about: {
      en: "Braces apply gentle, controlled pressure to move teeth into better alignment over months. Treatment length varies with each case. Regular adjustment visits and good oral hygiene are part of the process.",
      mr: "ब्रेसेसमुळे हलका व नियंत्रित दाब देऊन काही महिन्यांत दात योग्य जागी आणले जातात. उपचाराचा कालावधी प्रत्येक केसनुसार बदलतो. नियमित तपासण्या व तोंडाची स्वच्छता आवश्यक असते.",
    },
    notice: [
      { en: "Crowded or overlapping teeth", mr: "दात एकमेकांवर आलेले" },
      { en: "Forwardly placed front teeth", mr: "पुढे आलेले दात" },
      { en: "Bite problems", mr: "दात नीट न जुळणे" },
    ],
    expect: [
      { en: "Records and treatment plan", mr: "नोंदी व उपचार योजना" },
      { en: "Braces placement", mr: "ब्रेसेस लावणे" },
      { en: "Monthly adjustments", mr: "मासिक तपासणी" },
    ],
  },
  {
    id: "impacted-tooth",
    category: "surgery",
    icon: Scissors,
    title: { en: "Impacted Tooth Surgery", mr: "हाडात अडकलेली दाढ काढणे" },
    short: { en: "Surgical removal of teeth stuck in the bone.", mr: "शस्त्रक्रिया करून हाडात अडकलेले दात काढणे." },
    about: {
      en: "Teeth such as wisdom teeth may remain stuck (impacted) in the jawbone and cause pain, swelling or damage to nearby teeth. Removal is planned after an X-ray assessment and done under local anaesthesia.",
      mr: "अक्कलदाढीसारखे दात जबड्याच्या हाडात अडकून राहू शकतात आणि वेदना, सूज किंवा शेजारच्या दातांना नुकसान करू शकतात. एक्स-रे तपासणीनंतर नियोजन करून स्थानिक भूल देऊन दात काढला जातो.",
    },
    notice: [
      { en: "Pain at the back of the jaw", mr: "जबड्याच्या मागील भागात वेदना" },
      { en: "Swollen gum over a back tooth", mr: "मागच्या दाताजवळ हिरडी सुजणे" },
      { en: "Difficulty opening the mouth", mr: "तोंड उघडायला त्रास" },
    ],
    expect: [
      { en: "X-ray evaluation", mr: "एक्स-रे तपासणी" },
      { en: "Procedure under local anaesthesia", mr: "स्थानिक भूल देऊन शस्त्रक्रिया" },
      { en: "After-care instructions", mr: "नंतरच्या काळजीच्या सूचना" },
    ],
  },
  {
    id: "kids-dentistry",
    category: "care",
    icon: Baby,
    title: { en: "Children's Dentistry", mr: "लहान मुलांचे दंतरोग निदान व उपचार" },
    short: { en: "Gentle dental care for growing smiles.", mr: "वाढत्या वयातील दातांसाठी सौम्य उपचार." },
    about: {
      en: "Milk teeth matter for chewing, speech and guiding permanent teeth. Children's dentistry covers check-ups, fillings, treatment of decayed milk teeth and habit counselling, with an approach suited to young patients.",
      mr: "दुधाचे दात चावणे, बोलणे व पक्क्या दातांच्या योग्य वाढीसाठी महत्त्वाचे असतात. मुलांच्या दंतोपचारात तपासणी, फिलिंग, किडलेल्या दुधाच्या दातांवर उपचार व सवयींबाबत समुपदेशन यांचा समावेश असतो.",
    },
    notice: [
      { en: "Cavities in milk teeth", mr: "दुधाच्या दातांना कीड" },
      { en: "Thumb sucking habit", mr: "अंगठा चोखण्याची सवय" },
      { en: "Pain or swelling in a child", mr: "मुलाला दातदुखी किंवा सूज" },
    ],
    expect: [
      { en: "Friendly examination", mr: "सौम्य तपासणी" },
      { en: "Treatment as needed", mr: "आवश्यकतेनुसार उपचार" },
      { en: "Brushing and diet guidance", mr: "ब्रशिंग व आहाराचे मार्गदर्शन" },
    ],
  },
  {
    id: "gum-care",
    category: "care",
    icon: Hand,
    title: { en: "Gum Disease Treatment", mr: "हिरडी रोगनिदान, शस्त्रक्रिया व उपचार" },
    short: { en: "Diagnosis, deep cleaning and gum surgery.", mr: "निदान, सखोल स्वच्छता व हिरड्यांची शस्त्रक्रिया." },
    about: {
      en: "Gum disease starts as bleeding and swelling and can progress to loosening of teeth. Care ranges from scaling and root planing to gum surgery for advanced cases, along with home-care guidance.",
      mr: "हिरड्यांचा आजार रक्त येणे व सूज यापासून सुरू होऊन दात हलण्यापर्यंत वाढू शकतो. स्केलिंग व रूट प्लानिंगपासून गंभीर स्थितीत हिरड्यांच्या शस्त्रक्रियेपर्यंत उपचार व घरगुती काळजीचे मार्गदर्शन दिले जाते.",
    },
    notice: [
      { en: "Bleeding or swollen gums", mr: "हिरड्यांतून रक्त किंवा सूज" },
      { en: "Loose teeth", mr: "दात हलणे" },
      { en: "Receding gums", mr: "हिरड्या खाली जाणे" },
    ],
    expect: [
      { en: "Gum pocket measurement", mr: "हिरड्यांच्या खोलीचे मोजमाप" },
      { en: "Deep cleaning", mr: "सखोल स्वच्छता" },
      { en: "Surgery if required", mr: "आवश्यक असल्यास शस्त्रक्रिया" },
    ],
  },
  {
    id: "oral-cancer",
    category: "surgery",
    icon: ShieldAlert,
    title: { en: "Oral Cancer Diagnosis & Care", mr: "तोंडाचे कॅन्सर निदान व उपचार" },
    short: { en: "Screening of suspicious patches and ulcers.", mr: "संशयास्पद डाग व जखमांची तपासणी." },
    about: {
      en: "Tobacco, gutkha and areca nut use raise the risk of oral cancer. An oral examination can identify suspicious white or red patches and non-healing ulcers. Further tests and specialist referral are arranged when needed.",
      mr: "तंबाखू, गुटखा व सुपारीमुळे तोंडाच्या कॅन्सरचा धोका वाढतो. तोंडाच्या तपासणीत संशयास्पद पांढरे किंवा लाल डाग आणि बरी न होणारी जखम ओळखता येते. आवश्यकतेनुसार पुढील चाचण्या व तज्ञांकडे संदर्भ दिला जातो.",
    },
    notice: [
      { en: "Ulcer not healing in two weeks", mr: "दोन आठवड्यांत बरी न होणारी जखम" },
      { en: "White or red patch in the mouth", mr: "तोंडात पांढरा किंवा लाल डाग" },
      { en: "Lump or thickening in the cheek", mr: "गालात गाठ किंवा जाडपणा" },
    ],
    expect: [
      { en: "Thorough oral examination", mr: "तोंडाची सखोल तपासणी" },
      { en: "Biopsy or tests if needed", mr: "आवश्यक असल्यास बायोप्सी किंवा चाचण्या" },
      { en: "Treatment plan or referral", mr: "उपचार योजना किंवा संदर्भ" },
    ],
  },
  {
    id: "limited-mouth-opening",
    category: "surgery",
    icon: Syringe,
    title: { en: "Limited Mouth Opening Treatment", mr: "आकडलेले तोंड रोग निदान व उपचार" },
    short: { en: "Care for stiffness that restricts mouth opening.", mr: "तोंड पूर्ण न उघडणे यावर निदान व उपचार." },
    about: {
      en: "Reduced mouth opening is often linked to oral submucous fibrosis from areca nut or gutkha use, and can also follow jaw joint problems or infection. Treatment depends on the cause and may include habit cessation, medicines, exercises and procedures.",
      mr: "तोंड कमी उघडणे हे बहुतेक वेळा सुपारी किंवा गुटख्यामुळे होणाऱ्या सबम्युकस फायब्रोसिसशी संबंधित असते; जबड्याच्या सांध्याचा त्रास किंवा जंतुसंसर्गामुळेही होऊ शकते. कारणानुसार सवय सोडणे, औषधे, व्यायाम व आवश्यक प्रक्रिया असे उपचार असतात.",
    },
    notice: [
      { en: "Cannot open mouth fully", mr: "तोंड पूर्ण उघडता न येणे" },
      { en: "Burning with spicy food", mr: "तिखट खाल्ल्यावर जळजळ" },
      { en: "Stiff, pale inner cheeks", mr: "गालाच्या आतील भाग कडक व पांढरट" },
    ],
    expect: [
      { en: "Measurement of mouth opening", mr: "तोंड उघडण्याचे मोजमाप" },
      { en: "Cause-based treatment", mr: "कारणानुसार उपचार" },
      { en: "Regular progress review", mr: "नियमित प्रगती तपासणी" },
    ],
  },
];

export const crownMaterials: { id: string; name: L; look: L; best: L; note: L; tone: string; shine: number }[] = [
  {
    id: "metal",
    name: { en: "Metal", mr: "मेटल" },
    look: { en: "Metallic colour", mr: "धातूचा रंग" },
    best: { en: "Back teeth where appearance matters less", mr: "मागचे दात, जिथे दिसणे कमी महत्त्वाचे" },
    note: { en: "Needs less tooth reduction in many cases.", mr: "अनेकदा दात कमी घासावा लागतो." },
    tone: "#A8A29E",
    shine: 0.2,
  },
  {
    id: "ceramic",
    name: { en: "Ceramic (PFM)", mr: "सिरॅमिक (PFM)" },
    look: { en: "Tooth-coloured over a metal base", mr: "आत धातू, बाहेर दाताचा रंग" },
    best: { en: "Front or back teeth on a budget", mr: "बजेटमध्ये पुढचे किंवा मागचे दात" },
    note: { en: "A thin metal line may show near the gum over time.", mr: "कालांतराने हिरडीजवळ धातूची रेषा दिसू शकते." },
    tone: "#F5F0E6",
    shine: 0.5,
  },
  {
    id: "zirconia",
    name: { en: "Zirconia", mr: "झिरकोनिया" },
    look: { en: "Metal-free, tooth-coloured", mr: "धातूविरहित, दाताचा रंग" },
    best: { en: "Back teeth and bridges needing strength", mr: "मजबुती लागणारे मागचे दात व ब्रिज" },
    note: { en: "Metal-free option suitable for many bites.", mr: "अनेक केसेससाठी योग्य धातूविरहित पर्याय." },
    tone: "#FFFDF8",
    shine: 0.7,
  },
  {
    id: "emax",
    name: { en: "E-Max", mr: "E-Max" },
    look: { en: "Translucent, natural-looking glass ceramic", mr: "पारदर्शकतेसह नैसर्गिक दिसणारे ग्लास सिरॅमिक" },
    best: { en: "Front teeth where aesthetics come first", mr: "पुढचे दात, जिथे सौंदर्य महत्त्वाचे" },
    note: { en: "Chosen mainly for appearance on visible teeth.", mr: "दिसणाऱ्या दातांसाठी प्रामुख्याने सौंदर्यासाठी निवडले जाते." },
    tone: "#FFFFFF",
    shine: 0.95,
  },
];

export const rctSteps: L[] = [
  { en: "Numbing the area", mr: "भाग बधिर करणे" },
  { en: "Opening the tooth", mr: "दात उघडणे" },
  { en: "Measuring with apex locator", mr: "अॅपेक्स लोकेटरने मोजमाप" },
  { en: "Rotary cleaning & shaping", mr: "रोटरीने स्वच्छता व आकार" },
  { en: "Sealing the canals", mr: "नलिका बंद करणे" },
  { en: "Crown to protect", mr: "संरक्षणासाठी कॅप" },
];

export const oralCancerSigns: L[] = [
  { en: "A mouth ulcer that does not heal in 2 weeks", mr: "२ आठवड्यांत बरी न होणारी तोंडातील जखम" },
  { en: "White or red patches on gums, tongue or cheeks", mr: "हिरड्या, जीभ किंवा गालावर पांढरे/लाल डाग" },
  { en: "A lump or thickening in the cheek or neck", mr: "गालात किंवा मानेत गाठ किंवा जाडपणा" },
  { en: "Difficulty chewing, swallowing or moving the tongue", mr: "चावणे, गिळणे किंवा जीभ हलवण्यास त्रास" },
  { en: "Reduced mouth opening with burning sensation", mr: "जळजळीसह तोंड कमी उघडणे" },
];

export const dentalFaqs: { q: L; a: L }[] = [
  {
    q: { en: "Is root canal treatment painful?", mr: "रूट कॅनल उपचार वेदनादायक असतो का?" },
    a: {
      en: "The tooth is numbed with local anaesthesia, so most patients feel pressure rather than pain during the procedure. Some tenderness afterwards is common and is managed with the dentist's advice.",
      mr: "स्थानिक भूल दिल्यामुळे बहुतेक रुग्णांना उपचारादरम्यान वेदनेऐवजी फक्त दाब जाणवतो. नंतर थोडा त्रास होणे सामान्य आहे, ज्यासाठी डॉक्टर सल्ला देतात.",
    },
  },
  {
    q: { en: "Which crown material is right for me?", mr: "माझ्यासाठी कोणती कॅप योग्य आहे?" },
    a: {
      en: "It depends on the tooth's position, your bite, appearance needs and budget. The dentist will explain the options after examining the tooth.",
      mr: "दाताची जागा, दातांची जुळणी, दिसण्याची गरज व बजेट यावर हे ठरते. दाताची तपासणी केल्यानंतर डॉक्टर पर्याय समजावून सांगतील.",
    },
  },
  {
    q: { en: "At what age should a child first visit the dentist?", mr: "मुलाला पहिल्यांदा दंतवैद्याकडे केव्हा न्यावे?" },
    a: {
      en: "A first visit is generally advised around the time the first teeth appear, or by the first birthday, and then at regular intervals.",
      mr: "पहिले दात आल्यावर किंवा पहिल्या वाढदिवसापर्यंत पहिली भेट आणि नंतर ठराविक अंतराने तपासणी करावी असा सर्वसाधारण सल्ला आहे.",
    },
  },
  {
    q: { en: "How often should I get my teeth cleaned?", mr: "दात किती वेळा स्वच्छ करून घ्यावेत?" },
    a: {
      en: "Many people benefit from a check-up and cleaning every six months, but the dentist may suggest a different interval depending on your gum health.",
      mr: "बहुतेकांना दर सहा महिन्यांनी तपासणी व स्वच्छता उपयुक्त ठरते, पण हिरड्यांच्या आरोग्यानुसार डॉक्टर वेगळा कालावधी सुचवू शकतात.",
    },
  },
];
