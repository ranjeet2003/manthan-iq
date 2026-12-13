/**
 * Global site configuration.
 * Values marked PLACEHOLDER must be replaced with verified details before launch.
 */
export const siteConfig = {
  name: "Manthan IQ",
  nameHi: "मंथन IQ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manthaniq.in",
  locale: "hi_IN",
  tagline: "आपकी सफलता, हमारा संकल्प",
  description:
    "UPPCS, RO/ARO, UPSSSC PET, BEO, TGT/PGT, Super TET और अन्य राज्य स्तरीय परीक्षाओं के लिए हिंदी माध्यम में संरचित तैयारी — लाइव व रिकॉर्डेड कोर्स, टेस्ट सीरीज़, करंट अफ़ेयर्स और अध्ययन सामग्री।",
  shortDescription:
    "उत्तर प्रदेश की प्रतियोगी परीक्षाओं के लिए हिंदी माध्यम की विश्वसनीय तैयारी।",
  mission:
    "गाँव-देहात के प्रतिभाशाली विद्यार्थियों तक अनुभवी शिक्षकों का गुणवत्तापूर्ण मार्गदर्शन पहुँचाना।",

  /** PLACEHOLDER contact details — intentionally not real. */
  contact: {
    phone: "+91 XXXXX XXXXX",
    phoneHref: null as string | null,
    email: "support@example.com",
    address: "कार्यालय का पता यहाँ जोड़ें",
    hours: "कार्य समय यहाँ जोड़ें",
  },

  /** Public channels listed on the current manthaniq.in website. Verify before launch. */
  social: {
    youtube: "https://www.youtube.com/@manthaniq",
    youtubeSecondary:
      "https://www.youtube.com/channel/UC47ZXBG0_zCPQt0CTYjaScQ",
    telegram: "https://t.me/manthaniq",
    facebook: "https://www.facebook.com/profile.php?id=100027306459495",
  },

  /** Existing learning platform links (from the current website). */
  app: {
    playStore:
      "https://play.google.com/store/apps/details?id=co.groot.swljx",
    studentPortal: "https://manthaniq.akamai.net.in/",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Rotating announcement bar messages */
export const announcements = [
  {
    id: "batch-uppcs-2027",
    label: "नया बैच",
    text: "UPPCS प्रारंभिक परीक्षा 2027 फ़ाउंडेशन बैच — पंजीकरण शुरू",
    href: "/courses/uppcs-prelims-mains-foundation-2027",
  },
  {
    id: "test-series-ro",
    label: "टेस्ट सीरीज़",
    text: "RO/ARO प्रीलिम्स टेस्ट सीरीज़ का नया शेड्यूल जारी",
    href: "/test-series",
  },
  {
    id: "current-affairs",
    label: "रोज़ाना",
    text: "आज का करंट अफ़ेयर्स और डेली क्विज़ अब उपलब्ध",
    href: "/current-affairs",
  },
] as const;

/**
 * Platform highlights shown on the homepage.
 * Editable placeholders — the brief supplied "1.69 lakh+". Do not add
 * statistics here unless they are verified.
 */
export const platformHighlights = [
  {
    value: "1.69 लाख+",
    label: "YouTube लर्निंग कम्युनिटी",
    detail: "निःशुल्क वीडियो कक्षाओं से जुड़े विद्यार्थी",
    icon: "users",
  },
  {
    value: "8+",
    label: "परीक्षा श्रेणियाँ",
    detail: "UPPCS से Super TET तक, एक ही मंच पर",
    icon: "layers",
  },
  {
    value: "100%",
    label: "हिंदी माध्यम",
    detail: "सरल भाषा में नोट्स, कक्षाएँ और टेस्ट",
    icon: "languages",
  },
  {
    value: "लाइव + रिकॉर्डेड",
    label: "लचीली पढ़ाई",
    detail: "लाइव कक्षा छूटे तो रिकॉर्डिंग से दोहराएँ",
    icon: "monitor-play",
  },
] as const;
