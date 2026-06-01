import Link from "next/link";
import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type AboutPageContent } from "@/lib/site-data";

export function AboutPurpose({ content }: { content: AboutPageContent }) {
  return (
    <section className="pb-20 pt-18 md:pb-24 md:pt-22">
      <div className="site-shell space-y-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow={content.missionVision.eyebrow}
            title={content.missionVision.title}
            description="A premium training brand needs a clear sense of purpose, not just course listings. This page positions AtiSunya around that larger intent."
          />
        </ScrollReveal>

        <div className="grid gap-6 xl:grid-cols-2">
          <ScrollReveal className="soft-card rounded-[2rem] p-7" variant="left">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1f5d96]">Mission</p>
            <p className="mt-4 text-2xl font-semibold leading-10 tracking-tight text-[#102744]">
              {content.missionVision.mission}
            </p>
          </ScrollReveal>

          <ScrollReveal className="soft-card rounded-[2rem] p-7" variant="right" delay={80}>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1f5d96]">Vision</p>
            <p className="mt-4 text-2xl font-semibold leading-10 tracking-tight text-[#102744]">
              {content.missionVision.vision}
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal
          className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#0b3c64_0%,_#115b90_55%,_#1980c1_100%)] px-8 py-9 text-white shadow-[0_28px_70px_rgba(10,39,66,0.2)] md:px-10"
          delay={120}
          variant="zoom"
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_auto] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                {content.cta.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                {content.cta.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/78">
                {content.cta.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/72">
                <span className="rounded-full border border-white/16 bg-white/10 px-4 py-2 backdrop-blur">
                  Explore course catalog
                </span>
                <span className="rounded-full border border-white/16 bg-white/10 px-4 py-2 backdrop-blur">
                  Compare training paths
                </span>
                <span className="rounded-full border border-white/16 bg-white/10 px-4 py-2 backdrop-blur">
                  Start consultation flow
                </span>
              </div>
            </div>

            <div className="grid gap-3 rounded-[1.8rem] border border-white/14 bg-white/10 p-3 shadow-[0_18px_40px_rgba(10,39,66,0.12)] backdrop-blur md:min-w-[320px]">
              <Link
                href={content.cta.primaryCta.href}
                className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#f4b07e] bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(240,124,47,0.22)] transition-all duration-200 hover:-translate-y-1"
              >
                {content.cta.primaryCta.label}
              </Link>
              <Link
                href={content.cta.secondaryCta.href}
                className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-white/20 bg-[rgba(255,255,255,0.14)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(10,39,66,0.16)] transition-all duration-200 hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.2)]"
              >
                {content.cta.secondaryCta.label}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
