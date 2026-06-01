import Link from "next/link";
import { notFound } from "next/navigation";
import { CartActions } from "@/app/components/cart-actions";
import { SiteFrame } from "@/app/components/site-frame";
import { getCourseBySlug, getCourses } from "@/lib/site-content";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="fade-up space-y-7">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                  {course.examCode}
                </span>
                <span className="rounded-full border border-[#cfe0ef] bg-[#f8fbff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#245889]">
                  Microsoft Learn
                </span>
                <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                  {course.category}
                </span>
                {"subcategory" in course && course.subcategory ? (
                  <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                    {course.subcategory}
                  </span>
                ) : null}
                <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                  {course.level}
                </span>
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-[#132b45] md:text-5xl">
                {course.title}
              </h1>
              <p className="text-lg leading-8 text-[#60748f]">{course.summary}</p>
              {course.statusNote ? (
                <p className="rounded-[1.4rem] border border-[#ffe0cd] bg-[#fff7f2] px-5 py-4 text-sm leading-7 text-[#9a5728]">
                  {course.statusNote}
                </p>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-white p-5">
                <p className="text-sm font-semibold text-[#132b45]">Audience</p>
                <p className="mt-2 text-sm leading-7 text-[#60748f]">{course.audience}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-white p-5">
                <p className="text-sm font-semibold text-[#132b45]">Role alignment</p>
                <p className="mt-2 text-sm leading-7 text-[#60748f]">{course.role}</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
              <h2 className="text-2xl font-semibold text-[#132b45]">Outcomes</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[#60748f]">
                {course.outcomes.map((outcome) => (
                  <li key={outcome}>- {outcome}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
              <div className="grid gap-6 xl:grid-cols-2">
                <div>
                  <h2 className="text-2xl font-semibold text-[#132b45]">Modules</h2>
                  <ul className="mt-5 space-y-3 text-base leading-7 text-[#60748f]">
                    {course.modules.map((module) => (
                      <li key={module}>- {module}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-[#132b45]">Skills measured</h2>
                  <ul className="mt-5 space-y-3 text-base leading-7 text-[#60748f]">
                    {course.skillsMeasured.map((skill) => (
                      <li key={skill}>- {skill}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
                <h2 className="text-2xl font-semibold text-[#132b45]">Prerequisites</h2>
                <ul className="mt-5 space-y-3 text-base leading-7 text-[#60748f]">
                  {course.prerequisites.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
                <h2 className="text-2xl font-semibold text-[#132b45]">Tools and platform areas</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {course.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#dbe8f3] bg-[#f8fbff] px-3 py-2 text-sm font-semibold text-[#132b45]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="fade-up-delay space-y-6">
            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                    Course snapshot
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-[#132b45]">
                    {currencyFormatter.format(course.price)}
                  </p>
                </div>
                <div className="rounded-full bg-[#fff2e9] px-4 py-2 text-sm font-semibold text-[#f07c2f]">
                  {course.rating.toFixed(1)} / 5 rating
                </div>
              </div>

              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Duration</p>
                  <p className="mt-2 text-lg font-semibold text-[#132b45]">{course.duration}</p>
                </div>
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Format</p>
                  <p className="mt-2 text-lg font-semibold text-[#132b45]">{course.format}</p>
                </div>
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Delivery modes</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {course.learningModes.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Credential path</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {course.certifications.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={course.studyGuideUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
                >
                  Open official study guide
                </a>
                <a
                  href={course.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#dbe8f3] bg-[#f8fbff] px-5 py-3 text-sm font-semibold text-[#2f6ea7] transition-all duration-200 hover:-translate-y-0.5"
                >
                  Microsoft Learn page
                </a>
              </div>

              <div className="mt-6">
                <CartActions course={course} />
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`/contact?intent=book-slot&source=course-detail&courseSlug=${encodeURIComponent(course.slug)}&course=${encodeURIComponent(course.title)}`}
                  className="rounded-full bg-[#fff2e9] px-5 py-3 text-sm font-semibold text-[#f07c2f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffe8d8]"
                >
                  Book a strategy slot
                </Link>
                <Link
                  href="/training"
                  className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14527f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
                >
                  View training formats
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                Why this page works
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#60748f]">
                <li>- Clear exam-code and level visibility for faster buyer decisions</li>
                <li>- Study-guide alignment for credibility and certification planning</li>
                <li>- Direct path into cart, buy now, or consultation without losing context</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
