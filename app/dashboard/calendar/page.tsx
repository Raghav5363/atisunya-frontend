import Link from "next/link";
import upcomingBatches from "@/app/data/upcoming-batches.json";

const learnerMilestones = [
  "Enrollment review and slot confirmation",
  "Pre-batch guidance and prerequisites",
  "Live cohort delivery and trainer checkpoints",
  "Follow-up support and next recommended path",
];

export default function DashboardCalendarPage() {
  return (
    <section className="space-y-8">
      <div className="soft-card rounded-[1.8rem] p-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
          Calendar
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-[#132b45]">
          Keep track of upcoming batches, learning checkpoints, and booking windows.
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-8 text-[#60748f]">
          This page acts like the scheduling layer of the learner portal. It surfaces batch options, timing cues, and readiness checkpoints in a cleaner way.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          {upcomingBatches.map((batch) => (
            <Link
              key={batch.title}
              href={batch.href}
              className="soft-card block rounded-[1.8rem] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-[#132b45]">{batch.title}</h3>
                <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold text-[#2f6ea7]">
                  {batch.dateLabel}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-[#60748f]">{batch.format}</p>
              <p className="mt-2 text-sm leading-7 text-[#60748f]">{batch.audience}</p>
            </Link>
          ))}
        </div>

        <div className="soft-card rounded-[1.8rem] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
            Learner milestones
          </p>
          <div className="mt-5 space-y-3">
            {learnerMilestones.map((item, index) => (
              <div key={item} className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f07c2f]">
                  Milestone 0{index + 1}
                </p>
                <p className="mt-2 text-sm leading-7 text-[#60748f]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
