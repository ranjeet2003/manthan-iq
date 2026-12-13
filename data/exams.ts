import type { Exam, ExamId } from "@/lib/types";

/**
 * Examination categories. Stages/conducting bodies follow publicly known
 * patterns; always confirm against the latest official notification.
 */
export const exams: Exam[] = [
  {
    id: "uppcs",
    shortName: "UPPCS",
    name: "सम्मिलित राज्य / प्रवर अधीनस्थ सेवा परीक्षा",
    conductingBody: "उत्तर प्रदेश लोक सेवा आयोग (UPPSC)",
    description:
      "SDM, DSP जैसे प्रशासनिक पदों की प्रतिष्ठित परीक्षा — प्रारंभिक से साक्षात्कार तक समग्र और क्रमबद्ध तैयारी।",
    stages: ["प्रारंभिक परीक्षा", "मुख्य परीक्षा", "साक्षात्कार"],
    icon: "landmark",
    theme: "navy",
  },
  {
    id: "ro-aro",
    shortName: "RO/ARO",
    name: "समीक्षा अधिकारी / सहायक समीक्षा अधिकारी",
    conductingBody: "उत्तर प्रदेश लोक सेवा आयोग (UPPSC)",
    description:
      "सामान्य अध्ययन के साथ सामान्य हिंदी, प्रारूपण और निबंध पर विशेष फ़ोकस वाली लक्षित तैयारी।",
    stages: ["प्रारंभिक परीक्षा", "मुख्य परीक्षा", "पद अनुसार कौशल परीक्षण"],
    icon: "scroll-text",
    theme: "teal",
  },
  {
    id: "upsssc-pet",
    shortName: "UPSSSC PET",
    name: "प्रारंभिक अर्हता परीक्षा (समूह ‘ग’)",
    conductingBody: "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग (UPSSSC)",
    description:
      "VDO, लेखपाल, जूनियर असिस्टेंट जैसी भर्तियों का प्रवेश द्वार — PET स्कोर बढ़ाने की व्यावहारिक रणनीति।",
    stages: ["PET स्कोरकार्ड", "पद अनुसार मुख्य परीक्षा"],
    icon: "clipboard-check",
    theme: "ochre",
  },
  {
    id: "beo",
    shortName: "BEO",
    name: "खंड शिक्षा अधिकारी",
    conductingBody: "उत्तर प्रदेश लोक सेवा आयोग (UPPSC)",
    description:
      "सामान्य अध्ययन, शिक्षा-शास्त्र और प्रशासनिक समझ — शिक्षा विभाग में अधिकारी बनने की संतुलित तैयारी।",
    stages: ["प्रारंभिक परीक्षा", "मुख्य परीक्षा", "साक्षात्कार"],
    icon: "building",
    theme: "slate",
  },
  {
    id: "tgt-pgt",
    shortName: "TGT / PGT",
    name: "प्रशिक्षित स्नातक व प्रवक्ता शिक्षक भर्ती",
    conductingBody: "उत्तर प्रदेश शिक्षा सेवा चयन आयोग",
    description:
      "विषय-विशेषज्ञता, शिक्षण अभिक्षमता और पिछले वर्षों के प्रश्नों पर आधारित गहन विषयवार तैयारी।",
    stages: ["लिखित परीक्षा", "दस्तावेज़ सत्यापन"],
    icon: "graduation-cap",
    theme: "plum",
  },
  {
    id: "super-tet",
    shortName: "Super TET",
    name: "सहायक अध्यापक भर्ती परीक्षा (परिषदीय विद्यालय)",
    conductingBody: "अधिसूचना के अनुसार भर्ती संस्था",
    description:
      "बाल विकास, शिक्षण विधियाँ, गणित, भाषा और सामान्य ज्ञान — प्राथमिक शिक्षक बनने की सम्पूर्ण तैयारी।",
    stages: ["लिखित परीक्षा", "मेरिट व काउंसलिंग"],
    icon: "school",
    theme: "indigo",
  },
  {
    id: "heo",
    shortName: "HEO",
    name: "HEO भर्ती परीक्षा",
    conductingBody: "उत्तर प्रदेश लोक सेवा आयोग (UPPSC)",
    description:
      "आयोग के नवीनतम पाठ्यक्रम के अनुरूप सामान्य अध्ययन और विषय-आधारित प्रश्नों का केंद्रित अभ्यास।",
    stages: ["लिखित परीक्षा", "साक्षात्कार (पद अनुसार)"],
    icon: "badge-check",
    theme: "forest",
  },
  {
    id: "other-state",
    shortName: "अन्य राज्य परीक्षाएँ",
    name: "अन्य राज्य स्तरीय एवं एकदिवसीय परीक्षाएँ",
    conductingBody: "विभिन्न राज्य भर्ती संस्थाएँ",
    description:
      "UPSSSC मुख्य परीक्षाएँ, लोअर PCS और अन्य एकदिवसीय परीक्षाओं के लिए UP GK व सामान्य अध्ययन।",
    stages: ["परीक्षा अधिसूचना अनुसार"],
    icon: "flag",
    theme: "maroon",
  },
];

export function getExam(id: ExamId): Exam {
  const exam = exams.find((e) => e.id === id);
  if (!exam) throw new Error(`Unknown exam: ${id}`);
  return exam;
}

export function isExamId(value: string | null | undefined): value is ExamId {
  return !!value && exams.some((e) => e.id === value);
}
