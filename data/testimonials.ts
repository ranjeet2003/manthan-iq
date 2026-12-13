import type { Testimonial } from "@/lib/types";

/**
 * DEMO testimonials with fictional names. These are NOT real student
 * reviews and must be replaced with verified, consented testimonials
 * before launch. The UI labels them as demo content.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "आकांक्षा वर्मा",
    exam: "UPPCS अभ्यर्थी",
    district: "बस्ती",
    quote:
      "हिंदी माध्यम में इतनी व्यवस्थित सामग्री मिलना आसान नहीं था। हर टॉपिक के बाद छोटे टेस्ट से पता चल जाता है कि कहाँ और मेहनत करनी है।",
    isDemo: true,
  },
  {
    id: "t2",
    name: "रोहित पाल",
    exam: "RO/ARO अभ्यर्थी",
    district: "जालौन",
    quote:
      "प्रारूपण और निबंध पर मिली लिखित प्रतिक्रिया से मेरी लेखन शैली में साफ़ बदलाव आया। अब उत्तर कम समय में और व्यवस्थित ढंग से लिख पाता हूँ।",
    isDemo: true,
  },
  {
    id: "t3",
    name: "नेहा कुशवाहा",
    exam: "Super TET अभ्यर्थी",
    district: "देवरिया",
    quote:
      "गाँव में रहकर तैयारी करते हुए रिकॉर्डेड कक्षाएँ सबसे बड़ा सहारा बनीं। बाल विकास के अध्याय उदाहरणों के साथ बहुत सरल लगे।",
    isDemo: true,
  },
  {
    id: "t4",
    name: "अंकित सिंह",
    exam: "UPSSSC PET अभ्यर्थी",
    district: "सीतापुर",
    quote:
      "मॉक टेस्ट के विश्लेषण से समझ आया कि ग्राफ़ और तालिका वाले प्रश्नों में समय कहाँ बर्बाद हो रहा था। अभ्यास का तरीका ही बदल गया।",
    isDemo: true,
  },
];
