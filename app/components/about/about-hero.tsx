import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type AboutPageContent } from "@/lib/site-data";

export function AboutHero({ content }: { content: AboutPageContent }) {
  return (
    <section className="pt-10 md:pt-14">
      <div className="site-shell grid gap-8 xl:grid-cols-[0.96fr_1.04fr]">
        <ScrollReveal className="space-y-7" variant="left">
          <SectionHeading
            eyebrow={content.hero.eyebrow}
            title={content.hero.title}
            description={content.hero.description}
          />

          <div className="flex flex-wrap gap-3">
            <Link
              href={content.hero.primaryCta.href}
              className="rounded-full bg-[linear-gradient(135deg,_#0d3f69_0%,_#1b679f_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(18,72,116,0.18)] transition-all duration-200 hover:-translate-y-1"
            >
              {content.hero.primaryCta.label}
            </Link>
            <Link
              href={content.hero.secondaryCta.href}
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-6 py-3 text-sm font-semibold text-[#14527f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              {content.hero.secondaryCta.label}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {content.hero.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.8rem] border border-[#dbe8f3] bg-white p-5 shadow-[0_16px_34px_rgba(10,39,66,0.06)]"
              >
                <p className="text-4xl font-semibold tracking-tight text-[#0f2742]">{item.value}</p>
                <p className="mt-3 text-sm leading-7 text-[#60748f]">{item.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal
          className="overflow-hidden rounded-[2.4rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_#f7fbff_0%,_#eef6ff_100%)] p-4 shadow-[0_24px_60px_rgba(10,39,66,0.08)]"
          variant="right"
          delay={80}
        >
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.9rem]">
            <Image
              src="/real-training-presentation.jpg"
              alt="Real enterprise training and Microsoft instructor session"
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {content.story.highlights.map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-[#dbe8f3] bg-white/92 px-4 py-4 text-sm leading-7 text-[#556d88]"
              >
                {item}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
