import type { Faq } from "@/lib/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { JsonLd } from "./json-ld";

/** FAQ accordion with optional FAQPage structured data. */
export function FaqList({
  faqs,
  withSchema = false,
  defaultOpen = true,
}: {
  faqs: Faq[];
  withSchema?: boolean;
  defaultOpen?: boolean;
}) {
  return (
    <>
      <Accordion
        type="single"
        collapsible
        defaultValue={defaultOpen ? "faq-0" : undefined}
        className="rounded-card border border-line bg-surface px-5 sm:px-7"
      >
        {faqs.map((faq, i) => (
          <AccordionItem key={faq.question} value={`faq-${i}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
      )}
    </>
  );
}
