import { ReactNode } from "react";
import { FloatingContactCta } from "@/app/components/floating-contact-cta";
import { ScrollToTopButton } from "@/app/components/scroll-to-top-button";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";

export function SiteFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <>
      <SiteHeader />
      <main className={`relative overflow-hidden ${className}`}>
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[52rem] bg-[radial-gradient(circle_at_top_left,_rgba(57,134,206,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(168,216,252,0.24),_transparent_26%),linear-gradient(180deg,_#f2f8fd_0%,_#edf5fc_55%,_#ffffff_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[30rem] -z-10 h-[34rem] bg-[radial-gradient(circle_at_center,_rgba(57,134,206,0.1),_transparent_60%)]" />
        {children}
      </main>
      <ScrollToTopButton />
      <FloatingContactCta />
      <SiteFooter />
    </>
  );
}
