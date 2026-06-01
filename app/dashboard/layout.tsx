import { type ReactNode } from "react";
import { DashboardShell } from "@/app/components/dashboard-shell";
import { SiteFrame } from "@/app/components/site-frame";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <SiteFrame className="pb-20">
      <DashboardShell>{children}</DashboardShell>
    </SiteFrame>
  );
}
