"use client";

import Link from "next/link";
import { useAuth } from "@/app/components/auth-provider";

function UserActionIcon({ type }: { type: "login" | "signup" | "dashboard" | "logout" }) {
  if (type === "signup") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
        <path d="M10 4.5a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5ZM4.5 15.25a5.5 5.5 0 0 1 11 0v.25h-11v-.25Z" fill="currentColor" />
      </svg>
    );
  }

  if (type === "logout") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
        <path d="M8 4.75A.75.75 0 0 1 8.75 4h4.5A1.75 1.75 0 0 1 15 5.75v8.5A1.75 1.75 0 0 1 13.25 16h-4.5a.75.75 0 0 1 0-1.5h4.5a.25.25 0 0 0 .25-.25v-8.5a.25.25 0 0 0-.25-.25h-4.5A.75.75 0 0 1 8 4.75Zm.78 1.47a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 1 1-1.06-1.06l1.97-1.97H4.75a.75.75 0 0 1 0-1.5h6l-1.97-1.97a.75.75 0 0 1 0-1.06Z" fill="currentColor" />
      </svg>
    );
  }

  if (type === "dashboard") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
        <path d="M4.75 4h3.5A1.75 1.75 0 0 1 10 5.75v3.5A1.75 1.75 0 0 1 8.25 11h-3.5A1.75 1.75 0 0 1 3 9.25v-3.5A1.75 1.75 0 0 1 4.75 4Zm7 0h3.5A1.75 1.75 0 0 1 17 5.75v1.5A1.75 1.75 0 0 1 15.25 9h-3.5A1.75 1.75 0 0 1 10 7.25v-1.5A1.75 1.75 0 0 1 11.75 4Zm0 7h3.5A1.75 1.75 0 0 1 17 12.75v1.5A1.75 1.75 0 0 1 15.25 16h-3.5A1.75 1.75 0 0 1 10 14.25v-1.5A1.75 1.75 0 0 1 11.75 11Zm-7 0h3.5A1.75 1.75 0 0 1 10 12.75v1.5A1.75 1.75 0 0 1 8.25 16h-3.5A1.75 1.75 0 0 1 3 14.25v-1.5A1.75 1.75 0 0 1 4.75 11Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
      <path d="M10 4a3.25 3.25 0 1 0 0 6.5A3.25 3.25 0 0 0 10 4Zm-5.5 11.25A5.5 5.5 0 0 1 10 9.75a5.5 5.5 0 0 1 5.5 5.5v.25h-11v-.25Z" fill="currentColor" />
    </svg>
  );
}

export function HeaderAuthControls({ compact = false }: { compact?: boolean }) {
  const { clearUser, user } = useAuth();
  const baseActionClass = compact
    ? "inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(5,23,39,0.12)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/16"
    : "rounded-full border border-[#c8dced] bg-[linear-gradient(180deg,_#ffffff_0%,_#f1f8ff_100%)] px-5 py-3 text-sm font-semibold text-[#17314e] shadow-[0_10px_22px_rgba(10,39,66,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#98bfdc] hover:text-[#1f5d96]";
  const primaryActionClass = compact
    ? "inline-flex items-center gap-2 rounded-full border border-[#f3a56d] bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(240,124,47,0.24)] transition-all duration-300 hover:-translate-y-0.5"
    : "rounded-full bg-[linear-gradient(135deg,_#0f4d82_0%,_#226fb0_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(31,93,150,0.18)] transition-all duration-300 hover:-translate-y-0.5";

  if (user) {
    const firstName = user.name.split(" ")[0] ?? user.name;

    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
          {firstName}
        </span>
        <Link href="/dashboard" className={baseActionClass}>
          <UserActionIcon type="dashboard" />
          Dashboard
        </Link>
        <button
          type="button"
          onClick={clearUser}
          className={primaryActionClass}
        >
          <UserActionIcon type="logout" />
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href="/login" className={baseActionClass}>
        <UserActionIcon type="login" />
        Login
      </Link>
      <Link href="/signup" className={primaryActionClass}>
        <UserActionIcon type="signup" />
        Sign Up
      </Link>
    </div>
  );
}
