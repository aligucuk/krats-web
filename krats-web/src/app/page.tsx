import { Hero } from "@/components/site/Hero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { Pricing } from "@/components/site/Pricing";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <Pricing />

      <section className="pb-16">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-2xl font-semibold">Demo ile başlayalım</div>
              <p className="mt-2 text-sm text-muted">
                İhtiyaçlarınızı dinleyelim, size uygun kurulum ve planı önerelim.
              </p>
            </div>
            <div className="flex gap-3">
              <Button href="/demo" size="lg">Demo İste</Button>
              <Button href="/destek" variant="outline" size="lg">İletişim</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}