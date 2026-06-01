import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type AboutPageContent } from "@/lib/site-data";

export function AboutGlance({ content }: { content: AboutPageContent }) {
  return (
    <section className="pt-18 md:pt-22">
      <div className="site-shell grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <ScrollReveal
          className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#08355a_0%,_#0e5386_52%,_#176ea8_100%)] p-7 text-white shadow-[0_28px_70px_rgba(10,39,66,0.18)]"
          variant="left"
        >
          <SectionHeading
            eyebrow={content.glance.eyebrow}
            title={content.glance.title}
            description={content.glance.description}
          />

          <div className="mt-8 grid gap-4">
            {content.glance.operatingModel.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.7rem] border border-white/10 bg-white/10 p-5 backdrop-blur"
              >
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/76">{item.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          <ScrollReveal
            className="overflow-hidden rounded-[2.2rem] border border-[#dbe8f3] bg-white shadow-[0_22px_50px_rgba(10,39,66,0.08)]"
            variant="right"
            delay={60}
          >
            <div className="relative aspect-[5/3.6]">
              <Image
                src="/real-consultation-meeting.jpg"
                alt="Real professional consulting and training discussion"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-3">
            {content.glance.focusAreas.map((item, index) => (
              <ScrollReveal
                key={item.title}
                className="rounded-[1.8rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_#ffffff_0%,_#f6fbff_100%)] p-5 shadow-[0_16px_34px_rgba(10,39,66,0.05)]"
                delay={index * 70}
                variant={index === 0 ? "left" : index === 1 ? "up" : "right"}
              >
                <h3 className="text-xl font-semibold text-[#102744]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5f7690]">{item.description}</p>
                <Link
                  href={index === 0 ? "/courses" : "/training"}
                  className="mt-5 inline-flex text-sm font-semibold text-[#1f5d96] transition-colors hover:text-[#0d3f69]"
                >
                  Learn more
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
