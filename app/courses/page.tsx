import { CourseCatalogClient } from "@/app/components/course-catalog-client";
import { SiteFrame } from "@/app/components/site-frame";
import { getCourses } from "@/lib/site-content";

function getSearchValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const courses = await getCourses();
  const initialCategory = getSearchValue(resolvedSearchParams.category) || "All";

  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell">
          <CourseCatalogClient
            key={initialCategory}
            courses={courses}
            initialCategory={initialCategory}
          />
        </div>
      </section>
    </SiteFrame>
  );
}
