"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import { useAuth } from "@/app/components/auth-provider";
import { getClientApiBaseUrl } from "@/lib/site-content";

type VerificationResponse = {
  dashboardUrl?: string;
  message?: string;
  user?: {
    email: string;
    isVerified?: boolean;
    name: string;
    role: string;
  };
  verificationCodePreview?: string;
};

export function VerificationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useAuth();
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState("");
  const [previewCode, setPreviewCode] = useState<string | null>(
    searchParams.get("previewCode")
  );
  const [isPending, startTransition] = useTransition();
  const redirectTo = searchParams.get("redirect");

  function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    startTransition(async () => {
      try {
        const response = await fetch(`${getClientApiBaseUrl()}/auth/verify-email`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code, email }),
        });

        const data = (await response.json()) as VerificationResponse;

        if (!response.ok) {
          throw new Error(data.message ?? "Verification failed");
        }

        setFeedback(data.message ?? "Email verified successfully.");

        if (data.user) {
          setUser(data.user);
        }

        router.push(redirectTo || data.dashboardUrl || "/dashboard");
      } catch (error) {
        setFeedback(
          error instanceof Error ? error.message : "Unable to verify right now."
        );
      }
    });
  }

  function handleResend() {
    setFeedback("");

    startTransition(async () => {
      try {
        const response = await fetch(
          `${getClientApiBaseUrl()}/auth/resend-verification`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
          }
        );

        const data = (await response.json()) as VerificationResponse;

        if (!response.ok) {
          throw new Error(data.message ?? "Unable to resend code");
        }

        setFeedback(data.message ?? "Verification code sent.");
        setPreviewCode(data.verificationCodePreview ?? null);
      } catch (error) {
        setFeedback(
          error instanceof Error ? error.message : "Unable to resend code."
        );
      }
    });
  }

  return (
    <div className="rounded-[2rem] border border-[#dbe8f3] bg-white/96 p-8 shadow-[0_26px_70px_rgba(19,43,69,0.08)]">
      <form onSubmit={handleVerify} className="space-y-5">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#2f6ea7]">
            Email verification
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#132b45]">
            Verify your learner account
          </h1>
          <p className="text-base leading-7 text-[#60748f]">
            Enter the code sent to your email. If email sending is not configured
            yet, use the preview code returned after signup.
          </p>
          {redirectTo ? (
            <p className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-sm text-[#60748f]">
              Once verified, we will take you back to your booking flow.
            </p>
          ) : null}
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#132b45]">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
            placeholder="name@company.com"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#132b45]">Verification code</span>
          <input
            type="text"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm tracking-[0.3em] text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
            placeholder="6-digit code"
            required
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? "Please wait..." : "Verify and continue"}
          </button>
          <button
            type="button"
            onClick={handleResend}
            disabled={isPending}
            className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-6 py-3 text-sm font-semibold text-[#14527f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97] disabled:cursor-not-allowed disabled:opacity-70"
          >
            Resend code
          </button>
        </div>

        {feedback ? (
          <div className="rounded-2xl border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm text-[#132b45]">
            <p>{feedback}</p>
            {previewCode ? (
              <p className="mt-2 font-semibold text-[#f07c2f]">
                Verification code: {previewCode}
              </p>
            ) : null}
          </div>
        ) : null}
      </form>
    </div>
  );
}
