import Link from "next/link";
import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type HomePageContent } from "@/lib/site-data";

export function HomeClosing({ content }: { content: HomePageContent }) {
  return (
    <section className="pb-20 pt-18 md:pb-24 md:pt-22">
      <div className="site-shell space-y-12">
        <ScrollReveal className="space-y-8" variant="up">
          <SectionHeading
            eyebrow="Client Feedback"
            title="Happy learners and teams remember clarity, delivery quality, and useful outcomes."
            description="These testimonials reinforce the same message the homepage is designed to communicate: practical Microsoft capability building with a professional, trustworthy, and learner-friendly experience."
          />

          <div className="grid gap-6 xl:grid-cols-3">
            {content.testimonials.map((testimonial, index) => (
              <figure
                key={`${testimonial.name}-${testimonial.role}`}
                className={`rounded-[2rem] border border-[#d7e7f4] bg-white p-6 shadow-[0_18px_46px_rgba(15,47,79,0.07)] transition-transform duration-300 hover:-translate-y-1 ${
                  index === 1 ? "md:-translate-y-2" : ""
                }`}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf5ff] text-sm font-semibold text-[#1b679f]">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <blockquote className="mt-5 text-base leading-8 text-[#4f6783]">
                  <span aria-hidden="true">&ldquo;</span>
                  {testimonial.quote}
                  <span aria-hidden="true">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-6 border-t border-[#e6eff7] pt-5">
                  <p className="text-lg font-semibold text-[#102744]">{testimonial.name}</p>
                  <p className="text-sm text-[#637b96]">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#0b3c64_0%,_#115b90_55%,_#1980c1_100%)] px-8 py-9 text-white shadow-[0_28px_70px_rgba(10,39,66,0.2)] md:px-10"
          delay={120}
          variant="zoom"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                Ready to Start
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Let&apos;s plan the right Microsoft learning path for your team or career goal.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact?intent=book-slot&source=home-closing"
                className="rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(240,124,47,0.22)] transition-all duration-300 hover:-translate-y-1"
              >
                Book a Slot
              </Link>
              <Link
                href="/courses"
                className="rounded-full border border-[#8dbbe0] bg-[linear-gradient(135deg,_#0f4d82_0%,_#226fb0_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(10,39,66,0.2)] transition-all duration-300 hover:-translate-y-1"
              >
                Explore Training &amp; Courses
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
