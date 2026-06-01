import { SectionHeading } from "@/app/components/section-heading";
import { SiteFrame } from "@/app/components/site-frame";

const sections = [
  {
    title: "Digital-first training delivery",
    content:
      "AtiSunya primarily offers digital training, consultation, and learner support experiences. Most bookings, updates, confirmations, and materials are handled through online communication and structured coordination.",
  },
  {
    title: "Schedule changes and transfer requests",
    content:
      "Where learners or teams need to shift from one cohort, date, or training format to another, the request should be reviewed directly with AtiSunya based on availability and current program conditions.",
  },
  {
    title: "Corporate batch adjustments",
    content:
      "Enterprise or private-batch programs may involve customized timelines, learner groups, or delivery modes. In such cases, any exchange or schedule adjustment may be handled through the respective business discussion.",
  },
  {
    title: "Support and clarification",
    content:
      "For help related to a booking, schedule update, or training coordination request, users should contact AtiSunya through the available enquiry, email, or phone channels listed on the website.",
  },
];

export default function ShippingExchangePolicyPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell space-y-10">
          <div className="rounded-[2.2rem] border border-[#dbe8f3] bg-white p-8 shadow-[0_24px_60px_rgba(19,43,69,0.07)]">
            <SectionHeading
              eyebrow="Policy"
              title="Shipping and exchange guidance for digital training and related schedule changes."
              description="AtiSunya operates as a digital-first learning and consultation platform, so most exchange scenarios relate to schedules, cohort placement, or support coordination rather than physical shipping."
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
