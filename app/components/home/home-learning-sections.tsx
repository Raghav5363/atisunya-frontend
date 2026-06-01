import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type Course, type HomePageContent } from "@/lib/site-data";

export function HomeLearningSections({
  content,
  featuredCourses,
}: {
  content: HomePageContent;
  featuredCourses: Course[];
}) {
  const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  const featuredCategories = [...new Set(featuredCourses.map((course) => course.category))].slice(
    0,
    4
  );
  const featuredCategoryLinks = featuredCategories.map((category) => ({
    count: featuredCourses.filter((course) => course.category === category).length,
    href: `/courses?category=${encodeURIComponent(category)}`,
    label: category,
  }));
  const showcaseSignals = content.hero.highlights.slice(0, 3);
  const marqueeCourses = featuredCourses.slice(0, 6);
  const marqueeRows = [
    [...marqueeCourses, ...marqueeCourses],
    [...marqueeCourses.slice().reverse(), ...marqueeCourses.slice().reverse()],
  ];

  return (
    <section className="pt-18 md:pt-22">
      <div className="site-shell space-y-12">
        <ScrollReveal
          className="rounded-[2.3rem] border border-[#d7e7f4] bg-white/96 p-7 shadow-[0_24px_60px_rgba(15,47,79,0.08)] md:p-8"
          variant="up"
        >
          <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-stretch">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1f5d96]">
                Featured Learning Tracks
              </p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-[#102744] md:text-4xl">
                Study-guide aligned Microsoft courses with cleaner structure, better spacing, and a stronger buyer-ready feel.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#5f7690]">
                These highlighted tracks cover the roles most buyers usually shortlist first: Azure
                admin, architecture, data engineering, Power BI, AI, and Microsoft 365 administration.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {featuredCategoryLinks.map((category) => (
                  <Link
                    key={category.label}
                    href={category.href}
                    className="rounded-full border border-[#d7e7f4] bg-[#f7fbff] px-4 py-2 text-sm font-semibold text-[#245889] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9fc4e1] hover:bg-white"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/courses"
                  className="rounded-full bg-[linear-gradient(135deg,_#0d3f69_0%,_#1b679f_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(10,39,66,0.18)] transition-all duration-300 hover:-translate-y-1"
                >
                  Explore all courses
                </Link>
                <Link
                  href="/training/certification-bootcamps"
                  className="rounded-full border border-[#b8d4ea] bg-[linear-gradient(180deg,_#f7fbff_0%,_#ecf6ff_100%)] px-6 py-3 text-sm font-semibold text-[#0f4775] shadow-[0_10px_22px_rgba(10,39,66,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8fbfe1]"
                >
                  View bootcamps
                </Link>
              </div>
            </div>

            <div className="relative min-h-[420px] overflow-hidden rounded-[2.1rem] border border-[#d7e7f4] bg-[radial-gradient(circle_at_top_right,_rgba(126,193,243,0.34),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(170,212,245,0.26),_transparent_24%),linear-gradient(135deg,_#fbfdff_0%,_#f2f8fd_48%,_#eaf3fb_100%)] p-5 shadow-[0_26px_64px_rgba(15,47,79,0.12)]">
              <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#b1d8f8]/40 blur-3xl" />
              <div className="absolute -left-8 bottom-6 h-28 w-28 rounded-full bg-[#dfeffc] blur-3xl" />

              <div className="relative grid gap-4 lg:grid-cols-[1.04fr_0.96fr]">
                <div className="float-slow rounded-[1.55rem] border border-white/70 bg-white/86 p-5 shadow-[0_18px_36px_rgba(10,39,66,0.08)] backdrop-blur-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f5d96]">
                    Explore By Category
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-8 text-[#102744]">
                    Open grouped course collections directly from the homepage without any clutter or oversized panels.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {featuredCategoryLinks.map((category) => (
                      <Link
                        key={`${category.label}-panel`}
                        href={category.href}
                        className="rounded-full border border-[#d7e7f4] bg-[#f7fbff] px-4 py-2 text-sm font-semibold text-[#245889] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8dbbe0] hover:bg-white"
                      >
                        {category.label} / {category.count}
                      </Link>
                    ))}
                  </div>
                </div>

                <div
                  className="float-slow rounded-[1.55rem] border border-[#17314e]/10 bg-[linear-gradient(135deg,_#123a61_0%,_#1a5d92_100%)] p-5 text-white shadow-[0_20px_40px_rgba(5,21,36,0.14)]"
                  style={{ animationDelay: "1.2s" }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                    Quick Buyer View
                  </p>
                  <div className="mt-4 grid gap-3">
                    {content.hero.stats.slice(0, 3).map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[1.1rem] border border-white/10 bg-white/10 px-4 py-3"
                      >
                        <p className="text-2xl font-semibold text-white">{item.value}</p>
                        <p className="mt-1 text-xs leading-6 text-white/72">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative mt-4 rounded-[1.55rem] border border-white/70 bg-white/76 p-4 shadow-[0_18px_34px_rgba(10,39,66,0.06)] backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f5d96]">
                  Structured Highlights
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {showcaseSignals.map((item, index) => (
                    <div
                      key={item}
                      className="float-slow rounded-[1rem] border border-[#dbe8f3] bg-[#f8fbff] px-3.5 py-3"
                      style={{ animationDelay: `${index * 0.55}s` }}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1f5d96]">
                        AtiSunya signal
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-[#17314e]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-4 space-y-3 rounded-[1.55rem] border border-white/72 bg-white/76 p-4 shadow-[0_18px_34px_rgba(10,39,66,0.06)] backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f5d96]">
                  In-Demand Paths In Motion
                </p>
                {marqueeRows.map((row, rowIndex) => (
                  <div key={`marquee-row-${rowIndex}`} className="marquee-shell">
                    <div
                      className="marquee-track py-1"
                      style={{
                        animationDirection: rowIndex === 0 ? "normal" : "reverse",
                        animationDuration: rowIndex === 0 ? "26s" : "32s",
                      }}
                    >
                      {row.map((course, index) => (
                        <Link
                          key={`${course.slug}-${rowIndex}-${index}`}
                          href={`/courses/${course.slug}`}
                          className="min-w-[15rem] rounded-[1.05rem] border border-[#dbe8f3] bg-white px-4 py-3 shadow-[0_12px_24px_rgba(10,39,66,0.05)] transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1f5d96]">
                              {course.examCode}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                              {course.level}
                            </span>
                          </div>
                          <p className="mt-3 text-sm font-semibold leading-6 text-[#17314e]">
                            {course.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#60748f]">
                            {course.role} / {course.duration}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredCourses.map((course) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className="group rounded-[1.8rem] border border-[#d7e7f4] bg-white p-5 shadow-[0_18px_46px_rgba(15,47,79,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_58px_rgba(15,47,79,0.12)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#edf6ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1f5d96]">
                    {course.examCode}
                  </span>
                  <span className="text-sm font-semibold text-[#f07c2f]">
                    {currencyFormatter.format(course.price)}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#102744] transition-colors duration-300 group-hover:text-[#1f5d96]">
                  {course.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#5f7690]">{course.summary}</p>
                <p className="mt-4 text-sm font-semibold text-[#245889]">
                  {course.role} / {course.duration}
                </p>
              </Link>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="overflow-hidden rounded-[2.2rem] border border-[#d7e7f4] bg-white shadow-[0_20px_50px_rgba(10,39,66,0.08)]" delay={120} variant="zoom">
          <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="relative min-h-[320px]">
              <Link href="/training/corporate-academy-programs" className="block h-full w-full">
                <Image
                  src="/college-classroom-teamwork.jpg"
                  alt="Students collaborating in a real classroom training environment"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </Link>
            </div>
            <div className="bg-[linear-gradient(135deg,_#0b3c64_0%,_#115b90_55%,_#1980c1_100%)] p-8 text-white md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/68">
                Training Formats
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Training models for corporates, universities, public learners, and project-driven teams.
              </h3>
              <p className="mt-5 text-base leading-8 text-white/78">
                Compare academy programs, certification bootcamps, trainer enablement, public cohorts,
                executive briefings, and project immersions without mixing every offer into one page.
              </p>
              <Link
                href="/training"
                className="mt-7 inline-flex rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(240,124,47,0.22)] transition-all duration-300 hover:-translate-y-1"
              >
                Explore training formats
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <ScrollReveal className="rounded-[2rem] border border-[#d7e7f4] bg-white p-7 shadow-[0_18px_46px_rgba(15,47,79,0.07)]" delay={160} variant="left">
            <SectionHeading
              eyebrow="Technology Focus"
              title="Training tracks across cloud, applications, automation, security, data, and AI."
              description="Each capability area is presented clearly so visitors can quickly understand what AtiSunya teaches and which path suits their team or role."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {content.technologyTracks.map((item) => (
                <Link
                  key={item.title}
                  href="/courses"
                  className="rounded-[1.7rem] border border-[#d7e7f4] bg-[linear-gradient(180deg,_#f9fcff_0%,_#f2f8fd_100%)] p-5"
                >
                  <h3 className="text-xl font-semibold text-[#102744]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#5f7690]">{item.description}</p>
                </Link>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="rounded-[2rem] bg-[linear-gradient(135deg,_#08355a_0%,_#0e5386_52%,_#176ea8_100%)] p-7 text-white shadow-[0_28px_70px_rgba(10,39,66,0.18)]" delay={220} variant="right">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/68">
              Our Track Record
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Premium training needs visible credibility and clear outcomes.
            </h3>

            <div className="mt-8 grid gap-4">
              {content.hero.stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.7rem] border border-white/10 bg-white/10 p-5 backdrop-blur"
                >
                  <p className="text-4xl font-semibold text-white">{item.value}</p>
                  <p className="mt-3 text-sm leading-7 text-white/74">{item.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
