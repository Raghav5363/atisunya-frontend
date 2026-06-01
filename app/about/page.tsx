import { AboutPageView } from "@/app/components/about/about-page";
import { getAboutPageContent, getCourses, getTrainingPrograms } from "@/lib/site-content";

export default async function AboutPage() {
  const [content, courses, trainingPrograms] = await Promise.all([
    getAboutPageContent(),
    getCourses(),
    getTrainingPrograms(),
  ]);

  const stats = [...content.hero.stats];

  if (stats[0]) {
    stats[0] = {
      ...stats[0],
      value: String(courses.length),
    };
  }

  if (stats[1]) {
    stats[1] = {
      ...stats[1],
      value: String(trainingPrograms.length),
    };
  }

  return <AboutPageView content={{ ...content, hero: { ...content.hero, stats } }} />;
}
