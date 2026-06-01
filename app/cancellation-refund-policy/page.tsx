import { SectionHeading } from "@/app/components/section-heading";
import { SiteFrame } from "@/app/components/site-frame";

const sections = [
  {
    title: "Booking requests and preliminary confirmations",
    content:
      "A submitted enquiry or slot request is treated as an interest or planning request until AtiSunya confirms the applicable course, batch, consultation, or corporate discussion schedule.",
  },
  {
    title: "Payments and enrollment review",
    content:
      "Where a payment step is involved, final participation may still depend on seat availability, learner fit, corporate scheduling, or specific program requirements communicated by the AtiSunya team.",
  },
  {
    title: "Cancellation handling",
    content:
      "Cancellation timelines, learner substitutions, rescheduling options, and any applicable adjustments may vary by program format, corporate batch scope, or public cohort conditions.",
  },
  {
    title: "Refund guidance",
    content:
      "If a refund situation arises, it should be reviewed directly with AtiSunya along with the relevant booking details, payment reference, and communication trail so the right resolution path can be confirmed.",
  },
];

export default function CancellationRefundPolicyPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell space-y-10">
          <div className="rounded-[2.2rem] border border-[#dbe8f3] bg-white p-8 shadow-[0_24px_60px_rgba(19,43,69,0.07)]">
            <SectionHeading
              eyebrow="Policy"
              title="Cancellation and refund guidance for bookings, cohorts, and training requests."
              description="This page provides a clear baseline for how cancellation and refund conversations may be handled across the current AtiSunya website experience."
            />
          </div>

          <div className="grid gap-5">
            {sections.map((section) => (
              <div key={section.title} className="soft-card rounded-[1.8rem] p-6">
                <h2 className="text-2xl font-semibold text-[#132b45]">{section.title}</h2>
                <p className="mt-3 text-base leading-8 text-[#60748f]">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
