import { BottomNav } from "@/components/landing/bottom-nav";
import { CleanByDesign } from "@/components/landing/clean-by-design";
import { SiteFooter } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { MostLoved } from "@/components/landing/most-loved";
import { SourcingBanner } from "@/components/landing/sourcing-banner";
import { TargetedSolutions } from "@/components/landing/targeted-solutions";
import { TopNav } from "@/components/landing/top-nav";

export default function Home() {
  return (
    <div className="bg-surface text-on-surface min-h-screen pb-24 md:pb-0">
      <TopNav />
      <main className="pt-20 md:pt-0">
        <Hero />
        <MostLoved />
        <TargetedSolutions />
        <CleanByDesign />
        <SourcingBanner />
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
