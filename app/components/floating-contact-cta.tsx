"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M5.75 6.5h12.5A1.75 1.75 0 0 1 20 8.25v7.5a1.75 1.75 0 0 1-1.75 1.75H11l-4.25 3v-3H5.75A1.75 1.75 0 0 1 4 15.75v-7.5A1.75 1.75 0 0 1 5.75 6.5Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 11.25h7M8.5 14.25h4.5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function FloatingContactCta() {
  const pathname = usePathname();

  if (pathname.startsWith("/contact")) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-[70] md:bottom-22 md:right-5">
      <div className="floating-cta-glow absolute inset-0 rounded-full bg-[#1b679f]/18 blur-lg" />
      <Link
        href="/contact?intent=general-enquiry&source=floating-lets-talk"
        aria-label="Let's Talk"
        className="floating-cta group pointer-events-auto relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8bc4f2]/30 bg-[linear-gradient(135deg,_#0c4470_0%,_#14639d_100%)] text-white shadow-[0_14px_30px_rgba(10,39,66,0.18)] transition-all duration-200 hover:-translate-y-1 hover:scale-[1.04] hover:shadow-[0_18px_36px_rgba(10,39,66,0.24)]"
      >
        <ChatIcon />
        <span className="pointer-events-none absolute right-[calc(100%+0.65rem)] top-1/2 hidden -translate-y-1/2 rounded-full border border-[#cfe1f0] bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#0c4069] opacity-0 shadow-[0_12px_28px_rgba(10,39,66,0.12)] transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block md:translate-x-2">
          Let&apos;s Talk
        </span>
      </Link>
    </div>
  );
}
