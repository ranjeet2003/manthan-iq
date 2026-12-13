import type { NavItem, NavLink } from "@/lib/types";

export const mainNav: NavItem[] = [
  { label: "होम", href: "/" },
  {
    label: "कोर्स",
    href: "/courses",
    children: [
      { label: "UPPCS", href: "/courses?exam=uppcs", description: "प्रारंभिक, मुख्य व साक्षात्कार" },
      { label: "RO/ARO", href: "/courses?exam=ro-aro", description: "सामान्य हिंदी व प्रारूपण सहित" },
      { label: "UPSSSC PET", href: "/courses?exam=upsssc-pet", description: "समूह ‘ग’ भर्तियों का प्रवेश द्वार" },
      { label: "BEO", href: "/courses?exam=beo", description: "खंड शिक्षा अधिकारी" },
      { label: "TGT / PGT", href: "/courses?exam=tgt-pgt", description: "विषयवार गहन तैयारी" },
      { label: "Super TET", href: "/courses?exam=super-tet", description: "प्राथमिक शिक्षक भर्ती" },
      { label: "HEO", href: "/courses?exam=heo", description: "UPPSC HEO परीक्षा" },
      { label: "सभी कोर्स देखें", href: "/courses", description: "पूरी कोर्स सूची और फ़िल्टर" },
    ],
  },
  { label: "टेस्ट सीरीज़", href: "/test-series" },
  {
    label: "करंट अफ़ेयर्स",
    href: "/current-affairs",
    children: [
      { label: "डेली करंट अफ़ेयर्स", href: "/current-affairs?category=daily", description: "रोज़ की परीक्षोपयोगी ख़बरें" },
      { label: "समाचार विश्लेषण", href: "/current-affairs?category=analysis", description: "महत्त्वपूर्ण मुद्दों की गहराई" },
      { label: "संपादकीय विश्लेषण", href: "/current-affairs?category=editorial", description: "मुख्य परीक्षा के दृष्टिकोण से" },
      { label: "मासिक संकलन", href: "/current-affairs?category=monthly", description: "रिवीज़न के लिए संकलित सामग्री" },
      { label: "UP विशेष", href: "/current-affairs?category=up-special", description: "उत्तर प्रदेश से जुड़े तथ्य" },
    ],
  },
  {
    label: "अध्ययन सामग्री",
    href: "/study-material",
    children: [
      { label: "NCERT नोट्स", href: "/study-material?category=ncert", description: "बुनियादी अवधारणाएँ" },
      { label: "पिछले वर्षों के प्रश्न", href: "/study-material?category=pyq", description: "विषयवार PYQ संग्रह" },
      { label: "सिलेबस", href: "/study-material?category=syllabus", description: "परीक्षावार पाठ्यक्रम" },
      { label: "टॉपिक-वाइज़ नोट्स", href: "/study-material?category=notes", description: "संक्षिप्त, परीक्षोपयोगी" },
      { label: "माइंड मैप्स", href: "/study-material?category=mind-maps", description: "तेज़ रिवीज़न के लिए" },
      { label: "मासिक PDF", href: "/study-material?category=monthly", description: "करंट अफ़ेयर्स संकलन" },
    ],
  },
  { label: "हमारे बारे में", href: "/about" },
  { label: "संपर्क", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "त्वरित लिंक",
    links: [
      { label: "सभी कोर्स", href: "/courses" },
      { label: "टेस्ट सीरीज़", href: "/test-series" },
      { label: "करंट अफ़ेयर्स", href: "/current-affairs" },
      { label: "हमारे बारे में", href: "/about" },
      { label: "संपर्क करें", href: "/contact" },
      { label: "छात्र पोर्टल", href: "/login" },
    ],
  },
  {
    title: "लोकप्रिय परीक्षाएँ",
    links: [
      { label: "UPPCS", href: "/courses?exam=uppcs" },
      { label: "RO/ARO", href: "/courses?exam=ro-aro" },
      { label: "UPSSSC PET", href: "/courses?exam=upsssc-pet" },
      { label: "BEO", href: "/courses?exam=beo" },
      { label: "TGT / PGT", href: "/courses?exam=tgt-pgt" },
      { label: "Super TET", href: "/courses?exam=super-tet" },
    ],
  },
  {
    title: "अध्ययन संसाधन",
    links: [
      { label: "NCERT नोट्स", href: "/study-material?category=ncert" },
      { label: "पिछले वर्षों के प्रश्न", href: "/study-material?category=pyq" },
      { label: "सिलेबस", href: "/study-material?category=syllabus" },
      { label: "माइंड मैप्स", href: "/study-material?category=mind-maps" },
      { label: "संपादकीय विश्लेषण", href: "/current-affairs?category=editorial" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "गोपनीयता नीति", href: "/privacy-policy" },
  { label: "नियम एवं शर्तें", href: "/terms-and-conditions" },
  { label: "रिफ़ंड नीति", href: "/refund-policy" },
];
