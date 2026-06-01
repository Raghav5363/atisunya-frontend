import Image from "next/image";
import { AuthForm } from "@/app/components/auth-form";
import { SiteFrame } from "@/app/components/site-frame";

const benefits = [
  "Access your learner dashboard and tracked bookings",
  "Return to cart, checkout, and payment steps without losing progress",
  "Continue into calendar, resources, and learning follow-up",
];

export default function LoginPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-14">
        <div className="site-shell grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="soft-card rounded-[2rem] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              Learner access
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#132b45]">
              Return to your premium Microsoft learning workspace.
            </h1>
            <p className="mt-4 text-base leading-8 text-[#60748f]">
              Login with your verified account to continue with course discovery, booking, learner dashboard access, and payment-ready checkout.
            </p>

            <div className="mt-7 space-y-3">
              {benefits.map((item) => (
                <div key={item} className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm text-[#60748f]">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-7 overflow-hidden rounded-[1.8rem] border border-[#dbe8f3] bg-[linear-gradient(180deg,_#f8fbff_0%,_#fff5eb_100%)] p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-white">
                <Image
                  src="/real-boardroom-session.jpg"
                  alt="Real professional learner and team training environment"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-3xl">
            <AuthForm mode="login" />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
