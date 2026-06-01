import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/app/components/scroll-reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { type HomePageContent } from "@/lib/site-data";

export function HomeSignals({ content }: { content: HomePageContent }) {
  const signalRows = [
    [...content.partnerStrip, ...content.partnerStrip],
    [...content.partnerStrip.slice().reverse(), ...content.partnerStrip.slice().reverse()],
  ];

  return (
    <section className="pb-2 pt-18 md:pt-22">
      <div className="site-shell space-y-12">
        <ScrollReveal className="relative overflow-hidden rounded-[2rem] border border-[#d9e7f3] bg-white px-6 py-7 shadow-[0_18px_40px_rgba(10,39,66,0.06)] md:px-8" variant="up">
          <div className="absolute -right-12 top-8 h-28 w-28 rounded-full bg-[#dff0fd] blur-3xl" />
          <div className="absolute left-10 top-16 h-20 w-20 rounded-full bg-[#f3f8fe] blur-2xl" />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <SectionHeading
                eyebrow="Trusted Learning Areas"
                title="A more professional Microsoft learning website starts with clearer categories and stronger trust signals."
                description="AtiSunya now highlights real exam paths, training formats, and the actions a learner or sponsor can take next without confusion."
              />
            </div>
            <Link
              href="/contact?intent=general-enquiry&source=partner-strip"
              className="floating-cta rounded-full border border-[#cfe1f0] bg-[#f5fbff] px-6 py-3 text-sm font-semibold text-[#0f4775] transition-all duration-300 hover:-translate-y-1 hover:border-[#93bfe0] hover:bg-white"
            >
              Discover our services
            </Link>
          </div>

          <div className="relative mt-8 space-y-3">
            {signalRows.map((row, rowIndex) => (
              <div key={`signal-row-${rowIndex}`} className="marquee-shell">
                <div
                  className="marquee-track py-1"
                  style={{
                    animationDirection: rowIndex === 0 ? "normal" : "reverse",
                    animationDuration: rowIndex === 0 ? "30s" : "36s",
                  }}
                >
                  {row.map((item, index) => (
                    <Link
                      key={`${item}-${rowIndex}-${index}`}
                      href={index % 2 === 0 ? "/courses" : "/training"}
                      className="rounded-full border border-[#d7e7f4] bg-[linear-gradient(180deg,_#f7fbff_0%,_#eef7ff_100%)] px-5 py-3 text-sm font-semibold text-[#245889] shadow-[0_10px_26px_rgba(18,49,79,0.05)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
          <ScrollReveal className="overflow-hidden rounded-[2.2rem] border border-[#d9e7f3] bg-white shadow-[0_20px_50px_rgba(10,39,66,0.08)]" variant="left">
            <div className="relative aspect-[6/5]">
              <Link href="/contact?intent=book-slot&source=signals-image" className="block h-full w-full">
                <Image
                  src="/college-classroom-teamwork.jpg"
                  alt="Real college classroom teamwork and training session"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal className="space-y-6" delay={80} variant="right">
            <SectionHeading
              eyebrow="About AtiSunya EduTech"
              title="The site is positioned to support both discovery and decision-making."
              description="From a student exploring AZ-900 to an L&D sponsor planning a corporate academy, the experience should feel structured, current, and easy to act on."
            />

            <div className="grid gap-5 md:grid-cols-3">
              {content.capabilities.map((item, index) => (
                <Link
                  key={item.title}
                  href="/about"
                  className="soft-card rounded-[1.8rem] p-6"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e9f4ff] text-sm font-semibold text-[#1b679f]">
                    0{index + 1}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#102744]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5f7690]">{item.description}</p>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#0b3c64_0%,_#115b90_55%,_#1980c1_100%)] p-7 text-white shadow-[0_28px_70px_rgba(10,39,66,0.18)] md:p-8" delay={120} variant="zoom">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/68">
                How the journey works
              </p>
              <h3 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
                The website flow now supports discovery, planning, and checkout more cleanly.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/78">
                Visitors can start with a course search, move into the right training model, and then choose between cart, buy now, or advisory routes based on readiness.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {content.deliverySteps.map((item) => (
                <Link
                  key={item.title}
                  href={item.title === "Choose the right track" ? "/courses" : item.title === "Plan the delivery model" ? "/training" : "/cart"}
                  className="rounded-[1.7rem] border border-white/10 bg-white/10 p-5 backdrop-blur"
                >
                  <h4 className="text-lg font-semibold">{item.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-white/74">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
