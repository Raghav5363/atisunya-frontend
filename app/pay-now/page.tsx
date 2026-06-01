import { PayNowPageClient } from "@/app/components/pay-now-page-client";
import { SiteFrame } from "@/app/components/site-frame";

export default function PayNowPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-14">
        <div className="site-shell">
          <PayNowPageClient />
        </div>
      </section>
    </SiteFrame>
  );
}
