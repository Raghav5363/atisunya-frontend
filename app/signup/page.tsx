import Image from "next/image";
import { AuthForm } from "@/app/components/auth-form";
import { SiteFrame } from "@/app/components/site-frame";

const onboardingPoints = [
  "Create your verified learner profile",
  "Move directly into course selection, cart, and buy-now checkout",
  "Use the dashboard for booking history, calendar, and resources",
];

export default function SignupPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-14">
        <div className="site-shell grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="soft-card rounded-[2rem] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              New learner signup
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#132b45]">
              Create a learner account and unlock a premium training journey.
            </h1>
            <p className="mt-4 text-base leading-8 text-[#60748f]">
              Sign up once, verify your email, and continue into the learner dashboard with the same account for booking, checkout, and follow-up.
            </p>

            <div className="mt-7 space-y-3">
              {onboardingPoints.map((item) => (
                <div key={item} className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm text-[#60748f]">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-7 overflow-hidden rounded-[1.8rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_#f8fbff_0%,_#fff5eb_100%)] p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-white">
                <Image
                  src="/real-training-presentation.jpg"
                  alt="Real Microsoft training and onboarding session"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-3xl">
            <AuthForm mode="signup" />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
