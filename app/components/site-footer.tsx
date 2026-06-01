import { type ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/app/components/brand-logo";
import { QuickContactIcons } from "@/app/components/quick-contact-icons";
import { fallbackHomePageContent } from "@/lib/site-data";

function ContactLine({ children }: { children: ReactNode }) {
  return <p className="text-base leading-9 text-white/88">{children}</p>;
}

export function SiteFooter() {
  const { branding, contact, footer } = fallbackHomePageContent;

  return (
    <footer className="mt-20 bg-[linear-gradient(180deg,_#0f6fb7_0%,_#0d65a9_100%)] text-white">
      <div className="site-shell py-14">
        <div className="grid gap-12 border-b border-white/14 pb-12 lg:grid-cols-[1.08fr_0.84fr_0.98fr_1fr]">
          <div className="space-y-6">
            <Link href="/" className="brand-logo-shell inline-flex items-center">
              <BrandLogo
                src={branding.logoUrl}
                alt={`${branding.name} footer logo`}
                width={640}
                height={180}
                className="brand-logo-motion h-auto w-[215px] object-contain drop-shadow-[0_10px_24px_rgba(5,21,36,0.22)]"
              />
            </Link>

            <h2 className="text-4xl font-semibold leading-tight text-[#ffd84f]">
              About AtiSunya EduTech
            </h2>
            <p className="max-w-md text-lg leading-9 text-white/88">{footer.summary}</p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold leading-tight text-[#ffd84f]">
              Quick Links
            </h3>
            <div className="mt-8 flex flex-col gap-4">
              {footer.links.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-base font-medium text-white/88 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-4xl font-semibold leading-tight text-[#ffd84f]">
              Our Services
            </h3>
            <div className="mt-8 flex flex-col gap-4">
              {footer.serviceLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-base font-medium text-white/88 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-4xl font-semibold leading-tight text-[#ffd84f]">
              Contact Us
            </h3>

            <div className="space-y-4">
              <ContactLine>{contact.address}</ContactLine>
              <ContactLine>
                <a href={`tel:${contact.primaryPhone}`} className="transition-colors hover:text-white">
                  {contact.primaryPhone}
                </a>
              </ContactLine>
              <ContactLine>
                <a href={`tel:${contact.secondaryPhone}`} className="transition-colors hover:text-white">
                  {contact.secondaryPhone}
                </a>
              </ContactLine>
              <ContactLine>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </ContactLine>
            </div>

            <QuickContactIcons />
          </div>
        </div>

        <div className="flex flex-col gap-6 border-b border-white/14 py-7 lg:flex-row lg:flex-wrap lg:items-center lg:justify-center">
          {footer.policyLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-center text-base font-medium text-white/86 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="pt-8 text-center text-base text-white/90">
          Copyright (c) 2026 {branding.name}. Microsoft-focused courses, training, and capability building.
        </div>
      </div>
    </footer>
  );
}
