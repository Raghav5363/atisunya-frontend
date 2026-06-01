import Link from "next/link";

const resourceGroups = [
  {
    title: "Lab and practice guidance",
    description: "Hands-on prompts, practice suggestions, and implementation-style exercises aligned to selected Microsoft tracks.",
  },
  {
    title: "Certification readiness",
    description: "Exam-focused guidance, revision checkpoints, and follow-up recommendations for learners preparing for certification.",
  },
  {
    title: "Trainer and support access",
    description: "A cleaner space for FAQs, cohort communication, escalation points, and trainer assistance during active programs.",
  },
];

export default function DashboardResourcesPage() {
  return (
    <section className="space-y-8">
      <div className="soft-card rounded-[1.8rem] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
          Resources
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-[#132b45]">
          A simple LMS-style resource layer for learning support, labs, and preparation.
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-8 text-[#60748f]">
          The platform is ready to grow into a richer LMS later. For now, this section structures the kind of learner support areas most premium training websites evolve into.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        {resourceGroups.map((resource) => (
          <div key={resource.title} className="soft-card rounded-[1.8rem] p-6">
            <h3 className="text-xl font-semibold text-[#132b45]">{resource.title}</h3>
            <p className="mt-3 text-base leading-7 text-[#60748f]">{resource.description}</p>
          </div>
        ))}
      </div>

      <div className="soft-card rounded-[1.8rem] p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              Next step
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[#132b45]">
              Need help selecting the right course or training format?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact support
            </Link>
            <Link
              href="/training"
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              View training formats
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
