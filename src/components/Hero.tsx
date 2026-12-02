import { ArrowRight, Cloud, Link2, ShieldCheck, Target } from "lucide-react";
import { COMPANY, type HeroPillar } from "@/data/siteData";
import { Button } from "@/components/ui/button";

function PillarIcon({ icon }: { icon: HeroPillar["icon"] }) {
  const cls = "h-4 w-4 shrink-0 text-blue-400";
  switch (icon) {
    case "target":
      return <Target className={cls} strokeWidth={1.75} />;
    case "cloud":
      return <Cloud className={cls} strokeWidth={1.75} />;
    case "link":
      return <Link2 className={cls} strokeWidth={1.75} />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={1.75} />;
  }
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1221] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Custom Software &amp; Business Systems
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Custom Software &amp; Business Systems Built for Growth.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {COMPANY.name} engineers reliable web applications, internal
              operations platforms, and automated workflows tailored to how your
              organization works.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#contact">
                  Request a Consultation
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <a href="#projects">Explore Portfolio</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-900/70 p-1.5 shadow-2xl">
              <img
                src="/images/hero-platform.jpg"
                alt="ACBA Enterprise Solutions custom software and business operations dashboard preview"
                className="aspect-[16/9] w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY.heroPillars.map((pillar) => (
            <div key={pillar.title} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5">
                <PillarIcon icon={pillar.icon} />
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
