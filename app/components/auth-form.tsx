"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import { useAuth } from "@/app/components/auth-provider";
import { getClientApiBaseUrl } from "@/lib/site-content";

type AuthResponse = {
  dashboardUrl?: string;
  emailSent?: boolean;
  message?: string;
  user?: {
    email: string;
    isVerified?: boolean;
    name: string;
    role: string;
  };
  verificationCodePreview?: string;
  verificationRequired?: boolean;
  verificationUrl?: string;
};

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState("");
  const [dashboardUrl, setDashboardUrl] = useState<string | null>(null);
  const [verificationPreview, setVerificationPreview] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isSignup = mode === "signup";
  const redirectTo = searchParams.get("redirect");
  const alternateModeHref = `/${isSignup ? "login" : "signup"}${
    redirectTo ? `?redirect=${encodeURIComponent(redirectTo)}` : ""
  }`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setDashboardUrl(null);
    setVerificationPreview(null);

    startTransition(async () => {
      try {
        const response = await fetch(`${getClientApiBaseUrl()}/auth/${mode}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            name,
            password,
          }),
        });

        const data = (await response.json()) as AuthResponse;

        if (!response.ok) {
          if (data.verificationRequired && data.verificationUrl) {
            const verificationUrl = redirectTo
              ? `${data.verificationUrl}${data.verificationUrl.includes("?") ? "&" : "?"}redirect=${encodeURIComponent(redirectTo)}`
              : data.verificationUrl;
            router.push(verificationUrl);
            return;
          }

          throw new Error(data.message ?? "Unable to continue");
        }

        setFeedback(data.message ?? "Success");
        setVerificationPreview(data.verificationCodePreview ?? null);

        if (data.verificationRequired && data.verificationUrl) {
          const baseVerificationUrl = redirectTo
            ? `${data.verificationUrl}${data.verificationUrl.includes("?") ? "&" : "?"}redirect=${encodeURIComponent(redirectTo)}`
            : data.verificationUrl;
          const targetUrl = data.verificationCodePreview
            ? `${baseVerificationUrl}${baseVerificationUrl.includes("?") ? "&" : "?"}previewCode=${encodeURIComponent(data.verificationCodePreview)}`
            : baseVerificationUrl;
          router.push(targetUrl);
          return;
        }

        setDashboardUrl(data.dashboardUrl ?? "/dashboard");

        if (data.user) {
          setUser(data.user);
        }

        router.push(redirectTo || data.dashboardUrl || "/dashboard");
      } catch (error) {
        setFeedback(
          error instanceof Error ? error.message : "Something went wrong."
        );
      }
    });
  }

  return (
    <div className="rounded-[2rem] border border-[#dbe8f3] bg-white/96 p-8 shadow-[0_26px_70px_rgba(19,43,69,0.08)]">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#2f6ea7]">
            {isSignup ? "Create learner account" : "Learner and team access"}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#132b45]">
            {isSignup ? "Sign up for training access" : "Login to your dashboard"}
          </h1>
          <p className="text-base leading-7 text-[#60748f]">
            {isSignup
              ? "Create your profile, verify your email, and unlock your training dashboard."
              : "Use your verified learner account to continue into the dashboard and course journey."}
          </p>
          {redirectTo ? (
            <p className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-sm text-[#60748f]">
              After this step, you will continue back to your booking flow.
            </p>
          ) : null}
        </div>

        {isSignup ? (
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Full name</span>
            <input
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your full name"
              required
            />
          </label>
        ) : null}

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#132b45]">Email</span>
          <input
            type="email"
            className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@company.com"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#132b45]">Password</span>
          <input
            type="password"
            className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter secure password"
            required
          />
          <p className="text-xs leading-6 text-[#7a8da7]">
            Use a strong password so your learner dashboard and booking history stay secure.
          </p>
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending
            ? "Please wait..."
            : isSignup
              ? "Create account"
              : "Continue to dashboard"}
        </button>

        {feedback ? (
          <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm text-[#132b45]">
            <p>{feedback}</p>
            {verificationPreview ? (
              <p className="mt-2 text-sm font-semibold text-[#f07c2f]">
                Verification code: {verificationPreview}
              </p>
            ) : null}
            {dashboardUrl ? (
              <Link
                href={dashboardUrl}
                className="mt-3 inline-flex font-semibold text-[#2f6ea7]"
              >
                Open dashboard
              </Link>
            ) : null}
          </div>
        ) : null}

        <div className="rounded-2xl border border-[#dbe8f3] bg-white p-4 text-sm text-[#60748f]">
          {isSignup ? "Already have an account?" : "New here?"}{" "}
          <Link href={alternateModeHref} className="font-semibold text-[#2f6ea7]">
            {isSignup ? "Login instead" : "Create your learner account"}
          </Link>
        </div>
      </form>
    </div>
  );
}
