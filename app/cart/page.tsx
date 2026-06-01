import { CartPageClient } from "@/app/components/cart-page-client";
import { SiteFrame } from "@/app/components/site-frame";

export default function CartPage() {
  return (
    <SiteFrame className="pb-20">
      <section className="pt-14">
        <div className="site-shell">
          <CartPageClient />
        </div>
      </section>
    </SiteFrame>
  );
}
