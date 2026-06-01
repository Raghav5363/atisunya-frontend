import { SiteFrame } from "@/app/components/site-frame";
import { VerificationForm } from "@/app/components/verification-form";

export default function VerifyEmailPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-14">
        <div className="site-shell mx-auto max-w-3xl">
          <VerificationForm />
        </div>
      </section>
    </SiteFrame>
  );
}
