import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedCourses, toCourseSummary } from "@/data/courses";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { FeaturedCoursesTabs } from "./featured-courses-tabs";

export function FeaturedCourses() {
  const courses = getFeaturedCourses(6).map(toCourseSummary);
  return (
    <section className="section border-y border-line bg-surface">
      <div className="container-page">
        <SectionHeading
          eyebrow="फ़ीचर्ड कोर्स"
          title="आपकी परीक्षा के लिए चुने हुए कोर्स"
          description="लाइव बैच में शिक्षकों के साथ पढ़ें या रिकॉर्डेड कोर्स से अपनी गति पर — हर कोर्स परीक्षा के नवीनतम पैटर्न के अनुरूप।"
          action={
            <Button asChild variant="outline">
              <Link href="/courses">
                सभी कोर्स देखें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          }
        />
        <FeaturedCoursesTabs courses={courses} />
      </div>
    </section>
  );
}
