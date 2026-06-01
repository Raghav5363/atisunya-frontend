import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type AboutPageContent } from "@/lib/site-data";

export function AboutReasons({ content }: { content: AboutPageContent }) {
  return (
    <section className="pt-18 md:pt-22">
      <div className="site-shell space-y-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow={content.reasons.eyebrow}
            title={content.reasons.title}
            description={content.reasons.description}
          />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.reasons.items.map((item, index) => (
            <ScrollReveal
              key={item.title}
              className="soft-card rounded-[1.9rem] p-6"
              delay={index * 50}
              variant={index % 3 === 0 ? "left" : index % 3 === 1 ? "up" : "right"}
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e9f4ff] text-sm font-semibold text-[#1b679f]">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#102744]">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-[#5f7690]">{item.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
