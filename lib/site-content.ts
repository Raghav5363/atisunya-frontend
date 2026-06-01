import {
  fallbackAboutPageContent,
  fallbackCourseCatalog,
  fallbackHomePageContent,
  fallbackTrainingPrograms,
  type AboutPageContent,
  type Course,
  type HomePageContent,
  type TrainingProgram,
} from "@/lib/site-data";

export async function getHomePageContent(): Promise<HomePageContent> {
  return fallbackHomePageContent;
}

export async function getAboutPageContent(): Promise<AboutPageContent> {
  return fallbackAboutPageContent;
}

export async function getCourses(): Promise<Course[]> {
  return fallbackCourseCatalog;
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const courses = await getCourses();
  return courses.find((course) => course.slug === slug) ?? null;
}

export async function getTrainingPrograms(): Promise<TrainingProgram[]> {
  return fallbackTrainingPrograms;
}

export async function getTrainingProgramBySlug(
  slug: string
): Promise<TrainingProgram | null> {
  const programs = await getTrainingPrograms();
  return programs.find((program) => program.slug === slug) ?? null;
}

export function getClientApiBaseUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_API_URL;

  if (configuredUrl) {
    return configuredUrl;
  }

  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;

    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return "http://localhost:5000/api";
    }

    return `${origin}/api`;
  }

  return "http://localhost:5000/api";
}
