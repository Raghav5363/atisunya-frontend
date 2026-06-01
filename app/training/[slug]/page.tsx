import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/app/components/site-frame";
import {
  getCourses,
  getTrainingProgramBySlug,
  getTrainingPrograms,
} from "@/lib/site-content";

export async function generateStaticParams() {
  const programs = await getTrainingPrograms();
  return programs.map((program) => ({ slug: program.slug }));
}

export default async function TrainingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = await getTrainingProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const relatedCourses = (await getCourses()).filter((course) =>
    program.relatedCourses.includes(course.slug)
  );

  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell grid gap-8 lg:grid-cols-[1.03fr_0.97fr]">
          <div className="space-y-7">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                  {program.category}
                </span>
                <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                  {program.startingPrice}
                </span>
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-[#132b45] md:text-5xl">
                {program.title}
              </h1>
              <p className="text-lg leading-8 text-[#60748f]">{program.summary}</p>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
              <h2 className="text-2xl font-semibold text-[#132b45]">Program overview</h2>
              <p className="mt-4 text-base leading-8 text-[#60748f]">{program.intro}</p>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
                <h2 className="text-2xl font-semibold text-[#132b45]">Who this is for</h2>
                <p className="mt-4 text-base leading-8 text-[#60748f]">{program.audience}</p>
              </div>

              <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
                <h2 className="text-2xl font-semibold text-[#132b45]">Delivery approach</h2>
                <p className="mt-4 text-base leading-8 text-[#60748f]">{program.delivery}</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
              <h2 className="text-2xl font-semibold text-[#132b45]">Key outcomes</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[#60748f]">
                {program.outcomes.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-[#f8fbff] p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
              <h2 className="text-2xl font-semibold text-[#132b45]">What the journey includes</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {program.deliverables.map((item) => (
                  <div key={item} className="rounded-[1.4rem] border border-[#dbe8f3] bg-white p-4">
                    <p className="text-sm leading-7 text-[#60748f]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                Delivery details
              </p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Starting price</p>
                  <p className="mt-2 text-lg font-semibold text-[#132b45]">{program.startingPrice}</p>
                </div>
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Duration options</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {program.durationOptions.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4">
                  <p className="text-sm text-[#60748f]">Delivery modes</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {program.deliveryModes.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/contact?intent=book-slot&source=training-detail&trainingSlug=${encodeURIComponent(program.slug)}&training=${encodeURIComponent(program.title)}`}
                  className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  Book a consultation slot
                </Link>
                <Link
                  href="/courses"
                  className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
                >
                  Explore related courses
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                Delivery sequence
              </p>
              <div className="mt-4 space-y-3">
                {program.agenda.map((item, index) => (
                  <div key={item} className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f07c2f]">
                      Stage 0{index + 1}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#60748f]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                Best for
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                {program.idealFor.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                Related courses
              </p>
              <div className="mt-4 space-y-3">
                {relatedCourses.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    className="block rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 transition-colors hover:border-[#f07c2f]"
                  >
                    <p className="text-sm font-semibold text-[#132b45]">
                      {course.examCode} • {course.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#60748f]">
                      {course.category}
                      {course.subcategory ? ` / ${course.subcategory}` : ""}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
