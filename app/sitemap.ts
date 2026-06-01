import type { MetadataRoute } from "next";
import trainingPrograms from "@/app/data/training-programs.json";
import { fallbackCourseCatalog } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://atisunya.co";

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/training",
    "/contact",
    "/login",
    "/signup",
    "/dashboard",
    "/dashboard/my-learning",
    "/dashboard/calendar",
    "/dashboard/resources",
    "/terms-and-conditions",
    "/verify-email",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const courseRoutes = fallbackCourseCatalog.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: new Date(),
  }));

  const trainingRoutes = trainingPrograms.map((program) => ({
    url: `${baseUrl}/training/${program.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...courseRoutes, ...trainingRoutes];
}
