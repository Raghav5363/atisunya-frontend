"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { useAuth } from "@/app/components/auth-provider";
import { useCart } from "@/app/components/cart-provider";

const tabs = [
  { label: "Overview", href: "/dashboard" },
  { label: "My Learning", href: "/dashboard/my-learning" },
  { label: "Calendar", href: "/dashboard/calendar" },
  { label: "Resources", href: "/dashboard/resources" },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { itemCount } = useCart();

  if (!user) {
    const redirectHref = `/login?redirect=${encodeURIComponent(pathname || "/dashboard")}`;

    return (
      <div className="site-shell pt-12 md:pt-14">
        <div className="rounded-[2.2rem] border border-[#dbe8f3] bg-white/96 p-7 shadow-[0_28px_70px_rgba(19,43,69,0.08)]">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
            Learner dashboard access
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-[#132b45] md:text-5xl">
            Login required before you can open the dashboard workspace.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#60748f]">
            This keeps learner selections, calendar views, and booking follow-up tied to the right
            account instead of appearing like a public page.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              "Keep course selections linked to your own learner account",
              "Return to checkout and verification flows without losing continuity",
              "Protect dashboard-only views such as learning roadmap and resources",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm leading-7 text-[#60748f]"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={redirectHref}
              className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
            >
              Login to continue
            </Link>
            <Link
              href={`/signup?redirect=${encodeURIComponent(pathname || "/dashboard")}`}
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              Create learner account
            </Link>
            <Link
              href="/courses"
              className="rounded-full border border-[#ffd7bf] bg-[linear-gradient(180deg,_#fff7f1_0%,_#ffe9d9_100%)] px-5 py-3 text-sm font-semibold text-[#cf6421] shadow-[0_10px_24px_rgba(240,124,47,0.09)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f3a56d]"
            >
              Browse courses first
            </Link>
          </div>
        </div>
      </div>
    );
  }
  const displayName = user?.name?.trim() || "Learner";

  return (
    <div className="site-shell pt-12 md:pt-14">
      <div className="space-y-8">
        <div className="grid gap-6 rounded-[2.2rem] border border-[#dbe8f3] bg-white/96 p-7 shadow-[0_28px_70px_rgba(19,43,69,0.08)] lg:grid-cols-[1fr_0.92fr]">
          <div className="space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              Learner dashboard
            </p>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold tracking-tight text-[#132b45] md:text-5xl">
                Welcome {displayName}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[#60748f]">
                Your learner workspace connects course selections, training plans, schedule visibility, and resource access in one cleaner portal experience.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                Browse courses
              </Link>
              <Link
                href="/cart"
                className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
              >
                Open booking cart
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
                <p className="text-2xl font-semibold text-[#132b45]">{itemCount}</p>
                <p className="mt-1 text-sm text-[#60748f]">Selected courses</p>
              </div>
              <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
                <p className="text-2xl font-semibold text-[#132b45]">4</p>
                <p className="mt-1 text-sm text-[#60748f]">Upcoming batch windows</p>
              </div>
              <div className="rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4">
                <p className="text-2xl font-semibold text-[#132b45]">3</p>
                <p className="mt-1 text-sm text-[#60748f]">Resource collections</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_#f8fbff_0%,_#fff5eb_100%)] p-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-white">
              <Image
                src="/lms-portal-illustration.svg"
                alt="Learner dashboard illustration"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] p-3">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#2f6ea7] shadow-[0_10px_22px_rgba(19,43,69,0.08)]"
                    : "text-[#5f7390] hover:bg-white hover:text-[#f07c2f]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        {children}
      </div>
    </div>
  );
}
