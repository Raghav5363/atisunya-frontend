import { SectionHeading } from "@/app/components/section-heading";
import { SiteFrame } from "@/app/components/site-frame";

const sections = [
  {
    title: "Information collected through forms",
    content:
      "AtiSunya may collect name, email, phone number, company details, and learning preferences when a visitor submits an enquiry, books a slot, signs up, or starts a checkout flow.",
  },
  {
    title: "Use of learner and enquiry information",
    content:
      "Submitted information is used to respond to enquiries, coordinate training discussions, confirm learner interest, and improve communication around courses, corporate programs, and support requests.",
  },
  {
    title: "Communication and service updates",
    content:
      "AtiSunya may use contact details to share relevant follow-ups such as booking confirmations, batch updates, payment directions, training schedules, and learner support information.",
  },
  {
    title: "Data handling and platform access",
    content:
      "Reasonable care is taken to manage website and learner information responsibly. Users should contact AtiSunya directly if they need clarification on submitted details, account access, or support-related communication.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell space-y-10">
          <div className="rounded-[2.2rem] border border-[#dbe8f3] bg-white p-8 shadow-[0_24px_60px_rgba(19,43,69,0.07)]">
            <SectionHeading
              eyebrow="Policy"
              title="Privacy guidance for website visitors, learners, and enquiry requests."
              description="This page outlines how AtiSunya uses enquiry, booking, and learner information within the current website and training experience."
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
