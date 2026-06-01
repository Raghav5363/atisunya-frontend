import { HomePage } from "@/app/components/home/home-page";
import { getCourses, getHomePageContent } from "@/lib/site-content";

export default async function Home() {
  const [content, courses] = await Promise.all([getHomePageContent(), getCourses()]);
  return <HomePage content={content} courses={courses} />;
}
