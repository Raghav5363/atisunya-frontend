import { SectionHeading } from "@/app/components/section-heading";
import { SiteFrame } from "@/app/components/site-frame";

const sections = [
  {
    title: "Training and booking requests",
    content:
      "Submitting an enquiry, booking form, or cart request does not automatically confirm admission into a batch. AtiSunya may review learner fit, schedule availability, and program requirements before confirming the next step.",
  },
  {
    title: "Course and training information",
    content:
      "Course outlines, delivery formats, and training pathways are presented for planning and guidance purposes. Session sequence, trainer assignment, and delivery details may evolve based on learner needs or corporate requirements.",
  },
  {
    title: "Payments and confirmations",
    content:
      "Current payment flow may redirect learners to the official AtiSunya pay-now page. Final enrollment, schedule confirmation, and participation details should be validated through AtiSunya communication channels.",
  },
  {
    title: "Learner accounts and dashboard access",
    content:
      "Learners are responsible for maintaining the confidentiality of their login credentials. Dashboard access is intended for individual learner use and may be updated as the LMS experience evolves.",
  },
];

export default function TermsPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell space-y-10">
          <div className="rounded-[2.2rem] border border-[#dbe8f3] bg-white p-8 shadow-[0_24px_60px_rgba(19,43,69,0.07)]">
            <SectionHeading
              eyebrow="Legal"
              title="Terms and conditions for learner access, booking, and training engagement."
              description="These terms provide a clear baseline for using the website, learner dashboard, enquiry flow, and course or training booking process."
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
