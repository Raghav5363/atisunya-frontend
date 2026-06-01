import Link from "next/link";
import { SiteFrame } from "@/app/components/site-frame";

export default function NotFound() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-14">
        <div className="site-shell">
          <div className="rounded-[2rem] border border-[#d8e1ee] bg-white/96 p-10 text-center shadow-[0_24px_60px_rgba(16,33,58,0.06)]">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              Page not found
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#132b45]">
              This page is not available yet.
            </h1>
            <p className="mt-4 text-base leading-8 text-[#60748f]">
              Return to the homepage or browse the course catalog.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/"
                className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white"
              >
                Go home
              </Link>
              <Link
                href="/courses"
                className="rounded-full border border-[#d8e1ee] px-5 py-3 text-sm font-semibold text-[#132b45]"
              >
                View courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
