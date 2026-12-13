import type { Feature, PracticeQuestion } from "@/lib/types";

/** Homepage copy shared by "/" and "/v1". */
export const reasons: Feature[] = [
  {
    icon: "route",
    title: "संरचित तैयारी",
    detail: "हर कोर्स एक स्पष्ट रोडमैप पर चलता है — बुनियादी अवधारणा से परीक्षा स्तर तक, बिना भटके।",
  },
  {
    icon: "users",
    title: "अनुभवी फ़ैकल्टी",
    detail: "विषय की गहरी समझ रखने वाले शिक्षक, जो सरल भाषा में कठिन टॉपिक समझाने पर ध्यान देते हैं।",
  },
  {
    icon: "target",
    title: "परीक्षा-केंद्रित सामग्री",
    detail: "पिछले वर्षों के प्रश्नों और नवीनतम पैटर्न के आधार पर तय प्राथमिकताएँ — जो पूछा जाता है, वही पढ़ें।",
  },
  {
    icon: "languages",
    title: "हिंदी माध्यम संसाधन",
    detail: "कक्षाएँ, नोट्स, टेस्ट और करंट अफ़ेयर्स — सब कुछ शुद्ध, सरल और प्रवाहपूर्ण हिंदी में।",
  },
  {
    icon: "repeat",
    title: "नियमित अभ्यास",
    detail: "डेली क्विज़, साप्ताहिक टेस्ट और उत्तर लेखन से पढ़ा हुआ हर टॉपिक पक्का होता है।",
  },
  {
    icon: "sprout",
    title: "विद्यार्थी-केंद्रित शिक्षण",
    detail: "रिकॉर्डिंग, डाउट सपोर्ट और लचीली समय-सारिणी — ताकि नौकरी या गाँव में रहकर भी तैयारी चलती रहे।",
  },
];

export const steps = [
  {
    title: "अपनी परीक्षा चुनें",
    detail: "UPPCS, RO/ARO, PET, TGT/PGT या Super TET — अपने लक्ष्य के अनुसार परीक्षा श्रेणी चुनें और उसका पाठ्यक्रम समझें।",
    link: { label: "परीक्षाएँ देखें", href: "/#exams" },
  },
  {
    title: "सही कोर्स में नामांकन करें",
    detail: "अपनी तैयारी के स्तर और समय के अनुसार लाइव बैच या रिकॉर्डेड कोर्स चुनें — ज़रूरत हो तो हमारी टीम से सलाह लें।",
    link: { label: "कोर्स देखें", href: "/courses" },
  },
  {
    title: "सीखें, अभ्यास करें, सुधार करें",
    detail: "नियमित कक्षाएँ, डेली क्विज़ और टेस्ट सीरीज़ के विश्लेषण से अपनी कमज़ोरियाँ पहचानें और लगातार बेहतर बनें।",
    link: { label: "टेस्ट सीरीज़ देखें", href: "/test-series" },
  },
];

/**
 * Mini quiz on the hero's phone. Keep questions and options short so they fit
 * the small screen; every fact here comes from an article in current-affairs.ts.
 */
export const heroQuiz: Omit<PracticeQuestion, "explanation">[] = [
  {
    question: "पंचायती राज को संवैधानिक दर्जा किस संशोधन से मिला?",
    options: ["42वाँ संशोधन", "44वाँ संशोधन", "73वाँ संशोधन"],
    answerIndex: 2,
  },
  {
    question: "उत्तर प्रदेश में कुल कितने ज़िले हैं?",
    options: ["70", "75", "80"],
    answerIndex: 1,
  },
  {
    question: "GST परिषद का प्रावधान किस अनुच्छेद में है?",
    options: ["अनुच्छेद 279A", "अनुच्छेद 246A", "अनुच्छेद 243A"],
    answerIndex: 0,
  },
  {
    question: "चंद्रयान-3 चंद्रमा पर किसके निकट उतरा?",
    options: ["उत्तरी ध्रुव", "भूमध्य रेखा", "दक्षिणी ध्रुव"],
    answerIndex: 2,
  },
];
