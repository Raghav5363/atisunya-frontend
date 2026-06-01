"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { CourseCard } from "@/app/components/course-card";
import { type Course } from "@/lib/site-data";

const sortOptions = [
  { label: "Featured first", value: "featured" },
  { label: "Highest rated", value: "rating" },
  { label: "Lowest price", value: "price-low" },
  { label: "Highest price", value: "price-high" },
  { label: "Exam code", value: "exam" },
];

export function CourseCatalogClient({
  courses,
  initialCategory = "All",
}: {
  courses: Course[];
  initialCategory?: string;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const categoryCounts = useMemo(
    () =>
      courses.reduce<Record<string, number>>((counts, course) => {
        counts[course.category] = (counts[course.category] ?? 0) + 1;
        return counts;
      }, {}),
    [courses]
  );
  const categories = useMemo(
    () => ["All", ...new Set(courses.map((course) => course.category))],
    [courses]
  );
  const levels = useMemo(
    () => ["All", ...new Set(courses.map((course) => course.level))],
    [courses]
  );
  const defaultCategory = categories.includes(initialCategory) ? initialCategory : "All";
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const [activeLevel, setActiveLevel] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const filteredCourses = useMemo(() => {
    const normalizedQuery = deferredSearchQuery.trim().toLowerCase();

    const nextCourses = courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All" || course.category === activeCategory;
      const matchesLevel = activeLevel === "All" || course.level === activeLevel;
      const matchesSearch =
        !normalizedQuery ||
        [
          course.title,
          course.examCode,
          course.category,
          course.subcategory,
          course.role,
          course.summary,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesLevel && matchesSearch;
    });

    return nextCourses.sort((left, right) => {
      if (sortBy === "rating") {
        return right.rating - left.rating;
      }

      if (sortBy === "price-low") {
        return left.price - right.price;
      }

      if (sortBy === "price-high") {
        return right.price - left.price;
      }

      if (sortBy === "exam") {
        return left.examCode.localeCompare(right.examCode);
      }

      if (left.isFeatured !== right.isFeatured) {
        return left.isFeatured ? -1 : 1;
      }

      return right.rating - left.rating;
    });
  }, [activeCategory, activeLevel, courses, deferredSearchQuery, sortBy]);

  const groupedCourses = useMemo(() => {
    return filteredCourses.reduce<Record<string, Course[]>>((groups, course) => {
      if (!groups[course.category]) {
        groups[course.category] = [];
      }

      groups[course.category].push(course);
      return groups;
    }, {});
  }, [filteredCourses]);

  const visibleCategories = useMemo(() => Object.keys(groupedCourses), [groupedCourses]);
  const featuredCount = courses.filter((course) => course.isFeatured).length;
  const heroBadges = useMemo(
    () =>
      courses
        .filter((course) => course.isFeatured)
        .slice(0, 8)
        .map((course) => ({
          examCode: course.examCode,
          category: course.category,
        })),
    [courses]
  );

  return (
    <div className="space-y-10">
      <section className="rounded-[2.4rem] border border-[#dbe8f3] bg-white px-6 py-8 shadow-[0_24px_60px_rgba(19,43,69,0.07)] md:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              Microsoft Course Catalog
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-[#132b45] md:text-5xl">
              Browse structured Microsoft courses with exam codes, levels, pricing, official study guides, and working actions.
            </h1>
            <p className="max-w-3xl text-base leading-8 text-[#60748f]">
              The catalog is now organized like a professional training website. Each course includes a
              role, exam mapping, delivery options, prerequisites, outcomes, and action-ready CTAs such as
              add to cart, buy now, and advisor support.
            </p>

            <div className="flex flex-wrap gap-2">
              {heroBadges.map((badge) => (
                <span
                  key={`${badge.examCode}-${badge.category}`}
                  className="rounded-full border border-[#d7e7f5] bg-[#f7fbff] px-3 py-1.5 text-xs font-semibold text-[#214d76]"
                >
                  {badge.examCode}
                  <span className="ml-2 text-[#60748f]">{badge.category}</span>
                </span>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                  Total Courses
                </p>
                <p className="mt-3 text-3xl font-semibold text-[#132b45]">{courses.length}</p>
              </div>
              <div className="rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                  Categories
                </p>
                <p className="mt-3 text-3xl font-semibold text-[#132b45]">{categories.length - 1}</p>
              </div>
              <div className="rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                  Featured Tracks
                </p>
                <p className="mt-3 text-3xl font-semibold text-[#132b45]">{featuredCount}</p>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-[linear-gradient(135deg,_#0b3c64_0%,_#115b90_55%,_#1980c1_100%)] p-6 text-white shadow-[0_24px_60px_rgba(19,43,69,0.18)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
              Need the right path?
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Choose between self-selection, cart checkout, or a consultation-led training plan.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/78">
              Individual learners can shortlist courses directly. Corporate teams can use the training
              section to compare academy, bootcamp, and private delivery formats before booking a call.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/training"
                className="rounded-full border border-[#cfe1f0] bg-[linear-gradient(180deg,_#ffffff_0%,_#edf7ff_100%)] px-5 py-3 text-sm font-semibold text-[#0b4068] shadow-[0_10px_24px_rgba(10,39,66,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9fc4e1]"
              >
                View training models
              </Link>
              <Link
                href="/contact?intent=book-slot&source=courses-page"
                className="rounded-full border border-[#f4b07e] bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(240,124,47,0.18)] transition-all duration-200 hover:-translate-y-0.5"
              >
                Request consultation
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.06)]">
        <div className="grid gap-5 xl:grid-cols-[1fr_auto] xl:items-end">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#132b45]">Search by title, exam code, role, or category</span>
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Try AZ-104, Power BI, Security, Architect..."
                className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#132b45]">Level</span>
              <select
                value={activeLevel}
                onChange={(event) => setActiveLevel(event.target.value)}
                className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[#132b45]">Sort by</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-sm text-[#60748f]">
            Showing <span className="font-semibold text-[#132b45]">{filteredCourses.length}</span> course
            {filteredCourses.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? "border-[#2f6ea7] bg-[#2f6ea7] text-white"
                  : "border-[#dbe8f3] bg-white text-[#132b45] hover:border-[#f07c2f] hover:text-[#f07c2f]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                  activeCategory === category
                    ? "bg-white/18 text-white"
                    : "bg-[#f5f9fd] text-[#60748f]"
                }`}
              >
                {category === "All" ? courses.length : categoryCounts[category] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </section>

      {filteredCourses.length ? (
        <div className="space-y-12">
          {visibleCategories.map((category) => (
            <section key={category} className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2f6ea7]">
                    {category}
                  </p>
                  <h2 className="text-3xl font-semibold tracking-tight text-[#132b45]">
                    {groupedCourses[category].length} course
                    {groupedCourses[category].length === 1 ? "" : "s"} in {category}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#214d76]">
                    {groupedCourses[category].filter((course) => course.isFeatured).length} featured
                  </span>
                  <span className="rounded-full border border-[#dbe8f3] bg-[#f8fbff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#60748f]">
                    {new Set(groupedCourses[category].map((course) => course.level)).size} levels
                  </span>
                </div>
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                {groupedCourses[category].map((course) => (
                  <CourseCard key={course.slug} course={course} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-10 text-center shadow-[0_18px_40px_rgba(19,43,69,0.06)]">
          <h2 className="text-3xl font-semibold tracking-tight text-[#132b45]">
            No courses matched the current filters.
          </h2>
          <p className="mt-4 text-base leading-8 text-[#60748f]">
            Clear the search or switch categories to discover more Microsoft tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
              setActiveLevel("All");
              setSortBy("featured");
            }}
            className="mt-6 rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-6 py-3 text-sm font-semibold text-white"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
