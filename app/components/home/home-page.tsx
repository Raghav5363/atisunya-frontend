import { HomeClosing } from "@/app/components/home/home-closing";
import { HomeHero } from "@/app/components/home/home-hero";
import { HomeLearningSections } from "@/app/components/home/home-learning-sections";
import { HomeSignals } from "@/app/components/home/home-signals";
import { SiteFrame } from "@/app/components/site-frame";
import { type Course, type HomePageContent } from "@/lib/site-data";

export function HomePage({
  content,
  courses,
}: {
  content: HomePageContent;
  courses: Course[];
}) {
  const featuredCourses = courses.filter((course) => course.isFeatured).slice(0, 6);

  return (
    <SiteFrame className="pb-0">
      <HomeHero content={content} />
      <HomeSignals content={content} />
      <HomeLearningSections content={content} featuredCourses={featuredCourses} />
      <HomeClosing content={content} />
    </SiteFrame>
  );
}
