"use client";

import { useEffect, useState } from "react";

function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="m7.25 14.75 4.75-4.75 4.75 4.75"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
      <path
        d="M12 18V10.25"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsVisible(window.scrollY > 420);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-36 right-4 z-[70] md:bottom-38 md:right-5">
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="group pointer-events-auto relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8bc4f2]/35 bg-[linear-gradient(135deg,_#0c4470_0%,_#14639d_100%)] text-white shadow-[0_14px_30px_rgba(10,39,66,0.18)] transition-all duration-200 hover:-translate-y-1 hover:scale-[1.04] hover:shadow-[0_18px_36px_rgba(10,39,66,0.24)]"
      >
        <ArrowUpIcon />
        <span className="pointer-events-none absolute right-[calc(100%+0.65rem)] top-1/2 hidden -translate-y-1/2 rounded-full border border-[#cfe1f0] bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#0c4069] opacity-0 shadow-[0_12px_28px_rgba(10,39,66,0.12)] transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block md:translate-x-2">
          Back to Top
        </span>
      </button>
    </div>
  );
}
