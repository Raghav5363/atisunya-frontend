import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/app/components/section-heading";
import { SiteFrame } from "@/app/components/site-frame";
import { getTrainingPrograms } from "@/lib/site-content";

const operatingPrinciples = [
  {
    title: "Separate formats for separate buyers",
    description: "Public learners, corporate sponsors, leadership teams, and academic partners usually need different training journeys.",
  },
  {
    title: "Delivery model before scheduling pressure",
    description: "The site now helps visitors understand the model first, then move into cart, inquiry, or consultation actions.",
  },
  {
    title: "Programs tied to real Microsoft tracks",
    description: "Every training page connects back to role-based Microsoft courses and capability outcomes rather than generic workshop language.",
  },
];

export default async function TrainingPage() {
  const trainingPrograms = await getTrainingPrograms();
  const categories = [...new Set(trainingPrograms.map((item) => item.category))];

  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell grid gap-8 xl:grid-cols-[0.98fr_1.02fr]">
          <div className="space-y-7">
            <SectionHeading
              eyebrow="Training Formats"
              title="Professional Microsoft training models for corporates, public learners, leadership teams, trainers, and academic partners."
              description="The training section is now intentionally separated from the course catalog so visitors can decide the right delivery format before they commit to a batch, a consultation, or a checkout action."
            />

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#dbe8f3] bg-white px-4 py-2 text-sm font-semibold text-[#132b45]"
                >
                  {category}
                </span>
              ))}
            </div>

            <div className="grid gap-4">
              {operatingPrinciples.map((item, index) => (
                <div key={item.title} className="soft-card rounded-[1.6rem] p-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#edf4fb] text-sm font-semibold text-[#2f6ea7]">
                    0{index + 1}
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-[#132b45]">{item.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#60748f]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.2rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_#f8fbff_0%,_#fff5eb_100%)] p-4 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.8rem] bg-white">
              <Image
                src="/hero-premium-corporate.png"
                alt="Microsoft training programs and consulting delivery visual"
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                  Formats listed
                </p>
                <p className="mt-2 text-3xl font-semibold text-[#132b45]">{trainingPrograms.length}</p>
              </div>
              <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                  Categories
                </p>
                <p className="mt-2 text-3xl font-semibold text-[#132b45]">{categories.length}</p>
              </div>
              <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60748f]">
                  Best next step
                </p>
                <p className="mt-2 text-base font-semibold leading-7 text-[#132b45]">
                  Compare formats, then book a consultation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-16 md:pt-18">
        <div className="site-shell space-y-6">
          {trainingPrograms.map((program) => (
            <article key={program.slug} className="soft-card rounded-[2rem] p-6 md:p-7">
              <div className="grid gap-6 lg:grid-cols-[0.96fr_1.04fr]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                      {program.category}
                    </span>
                    <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                      {program.startingPrice}
                    </span>
                  </div>
                  <h2 className="text-3xl font-semibold tracking-tight text-[#132b45]">{program.title}</h2>
                  <p className="text-base leading-8 text-[#60748f]">{program.summary}</p>
                  <p className="text-sm leading-7 text-[#60748f]">{program.intro}</p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-5">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                      Duration options
                    </p>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                      {program.durationOptions.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-white p-5">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                      Delivery modes
                    </p>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                      {program.deliveryModes.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-white p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                    Best for
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                    {program.idealFor.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-white p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                    What you receive
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                    {program.deliverables.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/training/${program.slug}`}
                  className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  View full training page
                </Link>
                <Link
                  href={`/contact?intent=book-slot&source=training-page&trainingSlug=${encodeURIComponent(program.slug)}&training=${encodeURIComponent(program.title)}`}
                  className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
                >
                  Discuss this format
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
