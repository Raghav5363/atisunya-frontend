import Image from "next/image";
import { InquiryForm } from "@/app/components/inquiry-form";
import { SectionHeading } from "@/app/components/section-heading";
import { SiteFrame } from "@/app/components/site-frame";
import { fallbackHomePageContent } from "@/lib/site-data";

const supportAreas = [
  "Course selection and learner pathway guidance",
  "Corporate batch planning and role mapping",
  "Certification readiness and trainer enablement",
];

const responseSignals = [
  "Structured call-back request handling",
  "Course or training-context already prefilled from page actions",
  "Faster movement into booking, batch planning, or payment discussion",
];

function getSearchValue(
  value: string | string[] | undefined
) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const { contact } = fallbackHomePageContent;
  const intent = getSearchValue(resolvedSearchParams.intent);
  const courseTitle = getSearchValue(resolvedSearchParams.course);
  const courseSlug = getSearchValue(resolvedSearchParams.courseSlug);
  const trainingTitle = getSearchValue(resolvedSearchParams.training);
  const trainingSlug = getSearchValue(resolvedSearchParams.trainingSlug);
  const source = getSearchValue(resolvedSearchParams.source) || "contact-page";
  const isBookSlot = intent === "book-slot";
  const selectedFocus = courseTitle || trainingTitle;
  const headingTitle = isBookSlot
    ? selectedFocus
      ? `Book a consultation slot for ${selectedFocus}.`
      : "Book a consultation slot for the right training path."
    : "Start a cleaner training conversation with the AtiSunya team.";
  const headingDescription = isBookSlot
    ? "Use this form to request a call back, share your preferred slot, and tell us what outcome you want from the learning journey."
    : "Use the contact form for course inquiries, enterprise programs, trainer pathways, booking requests, or Microsoft capability-building discussions.";

  return (
    <SiteFrame className="pb-20">
      <section className="pt-12 md:pt-14">
        <div className="site-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <div className="glass-panel rounded-[2rem] p-6 md:p-8">
              <SectionHeading
                eyebrow={isBookSlot ? "Book a Slot" : "Get in Touch"}
                title={headingTitle}
                description={headingDescription}
              />

              <div className="mt-6 overflow-hidden rounded-[1.7rem] border border-[#dbe8f3] bg-white shadow-[0_18px_36px_rgba(19,43,69,0.07)]">
                <div className="relative aspect-[5/4]">
                  <Image
                    src="/real-consultation-meeting.jpg"
                    alt="AtiSunya training consultation meeting"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] p-5 shadow-[0_14px_30px_rgba(19,43,69,0.05)]">
                <p className="text-base font-semibold text-[#132b45]">Contact details</p>
                <div className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                  <p>{contact.address}</p>
                  <a href={`mailto:${contact.email}`} className="block hover:text-[#f07c2f]">
                    {contact.email}
                  </a>
                  <a href={`tel:${contact.primaryPhone}`} className="block hover:text-[#f07c2f]">
                    {contact.primaryPhone}
                  </a>
                  <a href={`tel:${contact.secondaryPhone}`} className="block hover:text-[#f07c2f]">
                    {contact.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="rounded-[1.6rem] border border-[#dbe8f3] bg-white p-5 shadow-[0_14px_30px_rgba(19,43,69,0.05)]">
                <p className="text-base font-semibold text-[#132b45]">We usually help with</p>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-[#60748f]">
                  {supportAreas.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
                {selectedFocus ? (
                  <div className="mt-5 rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                      Current request
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#132b45]">{selectedFocus}</p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <InquiryForm
              context={{
                courseSlug,
                courseTitle,
                intent: isBookSlot ? "book-slot" : "general-enquiry",
                source,
                trainingSlug,
                trainingTitle,
              }}
              copy={{
                eyebrow: isBookSlot ? "Consultation request" : "Quick enquiry",
                submitLabel: isBookSlot ? "Request slot" : "Send inquiry",
                title: isBookSlot
                  ? selectedFocus
                    ? `Request a premium slot for ${selectedFocus}.`
                    : "Request a premium consultation slot."
                  : undefined,
              }}
            />

            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="overflow-hidden rounded-[1.7rem] border border-[#dbe8f3] bg-white shadow-[0_18px_36px_rgba(19,43,69,0.07)]">
                <iframe
                  title="AtiSunya office map"
                  src="https://www.google.com/maps?q=A-522%20Tower-A%20Logix%20Technova%20Sector%20132%20Noida%20201309&output=embed"
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="rounded-[1.7rem] border border-[#dbe8f3] bg-[linear-gradient(135deg,_#0b3c64_0%,_#115b90_55%,_#1980c1_100%)] p-6 text-white shadow-[0_18px_36px_rgba(19,43,69,0.14)]">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/72">
                  Why this form works
                </p>
                <div className="mt-4 space-y-3">
                  {responseSignals.map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.2rem] border border-white/10 bg-white/10 p-4 text-sm leading-7 text-white/82"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
