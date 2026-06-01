"use client";

import Link from "next/link";
import { useAuth } from "@/app/components/auth-provider";
import { useCart } from "@/app/components/cart-provider";

const dashboardPanels = [
  {
    title: "My learning roadmap",
    description:
      "Review selected Microsoft courses, planned modules, and the next actions in your learner path.",
    href: "/dashboard/my-learning",
  },
  {
    title: "Calendar and readiness",
    description:
      "Check upcoming public batches, corporate windows, and readiness milestones before booking.",
    href: "/dashboard/calendar",
  },
  {
    title: "Resources and support",
    description:
      "Keep access to practice guidance, certification support, and learner resources in one place.",
    href: "/dashboard/resources",
  },
];

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function DashboardPage() {
  const { user } = useAuth();
  const { itemCount, items } = useCart();
  const estimatedTotal = items.reduce((sum, item) => sum + item.price, 0);

  const quickStats = [
    { label: "Selected learning tracks", value: String(itemCount) },
    { label: "Estimated course value", value: currencyFormatter.format(estimatedTotal || 0) },
    { label: "Upcoming learner windows", value: "4" },
  ];

  return (
    <section className="space-y-8">
      <div className="grid gap-5 md:grid-cols-3">
        {quickStats.map((item) => (
          <div key={item.label} className="soft-card rounded-[1.6rem] bg-white p-5">
            <p className="text-3xl font-semibold text-[#132b45]">{item.value}</p>
            <p className="mt-2 text-sm leading-6 text-[#60748f]">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="soft-card rounded-[1.8rem] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
                Selected courses
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#132b45]">
                {itemCount
                  ? `${itemCount} course selections linked to ${user?.name ?? "your account"}`
                  : "No course selected yet"}
              </h2>
            </div>
            <Link
              href="/cart"
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              Open cart
            </Link>
          </div>

          <div className="mt-6 space-y-3">
            {items.length ? (
              items.map((item) => (
                <div
                  key={item.slug}
                  className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[#132b45]">
                      {`${item.examCode} • ${item.title}`}
                    </p>
                    <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                      {currencyFormatter.format(item.price)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[#60748f]">
                    {item.category}
                    {item.subcategory ? ` / ${item.subcategory}` : ""}
                    {" / "}
                    {item.duration}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm leading-7 text-[#60748f]">
                Browse the course catalog, add the tracks you want, and they will stay tied to your
                own session or logged-in account instead of appearing globally.
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-5">
          {dashboardPanels.map((panel) => (
            <Link key={panel.title} href={panel.href} className="soft-card rounded-[1.8rem] p-6">
              <h2 className="text-xl font-semibold text-[#132b45]">{panel.title}</h2>
              <p className="mt-3 text-base leading-7 text-[#60748f]">{panel.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
