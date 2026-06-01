"use client";

import Link from "next/link";
import { useCart } from "@/app/components/cart-provider";

export default function MyLearningPage() {
  const { items } = useCart();

  if (!items.length) {
    return (
      <section className="space-y-8">
        <div className="soft-card rounded-[1.8rem] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
            My learning
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#132b45]">
            No learning tracks linked to this account yet.
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-8 text-[#60748f]">
            Add Microsoft courses to your cart first. Once selected, they will appear here with
            modules, pricing, and next-step actions linked to your own session.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
            >
              Browse courses
            </Link>
            <Link
              href="/training"
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              Explore training formats
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div className="soft-card rounded-[1.8rem] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
          My learning
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-[#132b45]">
          Track learning paths, modules, and next learner actions.
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-8 text-[#60748f]">
          This space behaves like a lightweight learner workspace, showing the Microsoft tracks you
          personally shortlisted and the actions that can move them toward booking or delivery.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {items.map((course) => (
          <div key={course.slug} className="soft-card rounded-[1.8rem] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                  {course.examCode}
                </span>
                <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                  {course.level}
                </span>
              </div>
              <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                {course.duration}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-[#132b45]">{course.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#60748f]">{course.audience ?? "Selected learner track"}</p>

            <div className="mt-5 rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
              <p className="text-sm font-semibold text-[#132b45]">Learning modules</p>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-[#60748f]">
                {course.modules?.length ? (
                  course.modules.slice(0, 4).map((module) => <li key={module}>- {module}</li>)
                ) : (
                  <li>- Module details will appear here once this track is expanded further in the LMS.</li>
                )}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/courses/${course.slug}`}
                className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                View full course
              </Link>
              <Link
                href="/cart"
                className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
              >
                Continue booking
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
