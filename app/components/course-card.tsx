import Link from "next/link";
import { CartActions } from "@/app/components/cart-actions";
import { type Course } from "@/lib/site-data";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function CourseCard({ course }: { course: Course }) {
  const credentialCount = course.certifications.length;
  const primarySignals = [
    course.category,
    "subcategory" in course ? course.subcategory : undefined,
    course.role,
    course.format,
  ].filter(Boolean) as string[];

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_rgba(255,255,255,0.99)_0%,_rgba(247,251,255,0.96)_100%)] p-6 shadow-[0_22px_50px_rgba(19,43,69,0.07)] transition-all duration-200 hover:-translate-y-1 hover:border-[#c7dbee] hover:shadow-[0_26px_70px_rgba(19,43,69,0.1)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
            {course.examCode}
          </span>
          <span className="rounded-full border border-[#cfe0ef] bg-[#f8fbff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#245889]">
            Microsoft Learn
          </span>
          <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
            {course.level}
          </span>
          {course.isFeatured ? (
            <span className="rounded-full bg-[#fff2e9] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#f07c2f]">
              Featured
            </span>
          ) : null}
        </div>

        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60748f]">
            Course fee
          </p>
          <p className="mt-1 text-lg font-semibold text-[#132b45]">
            {currencyFormatter.format(course.price)}
          </p>
        </div>
      </div>

      <Link href={`/courses/${course.slug}`} className="block">
        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#132b45] transition-colors group-hover:text-[#f07c2f]">
          {course.title}
        </h3>
      </Link>
      <p className="mt-2 text-sm font-medium text-[#5d7190]">{course.audience}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {primarySignals.map((signal) => (
          <span
            key={`${course.slug}-${signal}`}
            className="rounded-full border border-[#d8e7f2] bg-white/88 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#214d76]"
          >
            {signal}
          </span>
        ))}
        <span className="rounded-full border border-[#e7edf4] bg-[#f6f9fc] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5b6f87]">
          {credentialCount} credential{credentialCount === 1 ? "" : "s"}
        </span>
      </div>
      <p className="mt-4 text-base leading-7 text-[#60748f]">{course.summary}</p>

      <div className="mt-5 grid gap-3 rounded-[1.5rem] border border-[#e8eff5] bg-[#f8fbff] p-4 md:grid-cols-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
            Duration
          </p>
          <p className="mt-2 text-sm font-semibold text-[#132b45]">{course.duration}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
            Format
          </p>
          <p className="mt-2 text-sm font-semibold text-[#132b45]">{course.format}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
            Rating
          </p>
          <p className="mt-2 text-sm font-semibold text-[#132b45]">
            {course.rating.toFixed(1)} / 5
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
            Credentials
          </p>
          <p className="mt-2 text-sm font-semibold text-[#132b45]">
            {credentialCount} aligned
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {course.certifications.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]"
          >
            {item}
          </span>
        ))}
      </div>

      {course.statusNote ? (
        <p className="mt-4 rounded-[1.2rem] border border-[#ffe0cd] bg-[#fff7f2] px-4 py-3 text-sm leading-6 text-[#9a5728]">
          {course.statusNote}
        </p>
      ) : null}

      <div className="mt-6 flex items-center justify-between border-t border-[#e8eff5] pt-5">
        <Link href={`/courses/${course.slug}`} className="text-sm font-semibold text-[#f07c2f]">
          View course details
        </Link>
        <a
          href={course.studyGuideUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-[#2f6ea7] transition-colors hover:text-[#173d67]"
        >
          Official study guide
        </a>
      </div>

      <div className="mt-5">
        <CartActions course={course} />
      </div>
    </article>
  );
}
