import { AboutGlance } from "@/app/components/about/about-glance";
import { AboutHero } from "@/app/components/about/about-hero";
import { AboutPurpose } from "@/app/components/about/about-purpose";
import { AboutReasons } from "@/app/components/about/about-reasons";
import { SiteFrame } from "@/app/components/site-frame";
import { type AboutPageContent } from "@/lib/site-data";

export function AboutPageView({ content }: { content: AboutPageContent }) {
  return (
    <SiteFrame className="pb-0">
      <AboutHero content={content} />
      <AboutReasons content={content} />
      <AboutGlance content={content} />
      <AboutPurpose content={content} />
    </SiteFrame>
  );
}
