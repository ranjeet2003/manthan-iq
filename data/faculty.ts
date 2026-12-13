import type { Faculty } from "@/lib/types";

/**
 * SAMPLE faculty profiles with fictional names. They intentionally contain
 * no qualifications, years of experience or results. Replace with verified
 * details supplied by Manthan IQ before launch.
 */
export const faculty: Faculty[] = [
  {
    id: "vinay-prakash",
    name: "विनय प्रकाश",
    role: "इतिहास एवं संस्कृति",
    subjects: ["प्राचीन भारत", "आधुनिक भारत", "कला व संस्कृति"],
    bio: "घटनाओं को कालक्रम और कारण-परिणाम की कड़ी में जोड़कर पढ़ाने की शैली, ताकि तथ्य रटने के बजाय याद रहें।",
    isSample: true,
  },
  {
    id: "medha-saxena",
    name: "मेधा सक्सेना",
    role: "भारतीय राजव्यवस्था एवं शासन",
    subjects: ["संविधान", "पंचायती राज", "शासन व्यवस्था"],
    bio: "संवैधानिक अनुच्छेदों को वास्तविक उदाहरणों और पिछले वर्षों के प्रश्नों से जोड़कर समझाने पर ज़ोर।",
    isSample: true,
  },
  {
    id: "anurag-trivedi",
    name: "अनुराग त्रिवेदी",
    role: "भूगोल एवं पर्यावरण",
    subjects: ["भारत का भूगोल", "उत्तर प्रदेश का भूगोल", "पर्यावरण"],
    bio: "मानचित्र-आधारित अध्ययन और दृश्य नोट्स के माध्यम से भूगोल को सरल व रोचक बनाने का प्रयास।",
    isSample: true,
  },
  {
    id: "rashmi-chauhan",
    name: "रश्मि चौहान",
    role: "सामान्य हिंदी एवं प्रारूपण",
    subjects: ["व्याकरण", "निबंध लेखन", "पत्र व प्रारूपण"],
    bio: "नियमित लेखन अभ्यास और त्वरित प्रतिक्रिया से भाषा की शुद्धता और अभिव्यक्ति दोनों निखारने पर फ़ोकस।",
    isSample: true,
  },
  {
    id: "prakhar-mishra",
    name: "प्रखर मिश्र",
    role: "अर्थव्यवस्था एवं करंट अफ़ेयर्स",
    subjects: ["भारतीय अर्थव्यवस्था", "बजट व योजनाएँ", "करंट अफ़ेयर्स"],
    bio: "आर्थिक अवधारणाओं को रोज़मर्रा के उदाहरणों से जोड़कर समाचारों को परीक्षा के नज़रिए से पढ़ना सिखाते हैं।",
    isSample: true,
  },
  {
    id: "saurabh-yadav",
    name: "सौरभ यादव",
    role: "बाल विकास, शिक्षण विधियाँ व गणित",
    subjects: ["बाल विकास व शिक्षाशास्त्र", "गणित", "तर्कशक्ति"],
    bio: "शिक्षक भर्ती परीक्षाओं के लिए अवधारणा-आधारित शिक्षण और शॉर्ट-ट्रिक के संतुलित उपयोग पर बल।",
    isSample: true,
  },
];

export function getFaculty(ids: string[]): Faculty[] {
  return ids
    .map((id) => faculty.find((f) => f.id === id))
    .filter((f): f is Faculty => Boolean(f));
}
