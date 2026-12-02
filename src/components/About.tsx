import { COMPANY, TECH_STACK, WHY_ACBA } from "@/data/siteData";
import { Badge } from "@/components/ui/badge";

export function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-md">
              <img
                src="/images/about-workspace.jpg"
                alt="Modern ACBA Enterprise Solutions engineering office workspace"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              About {COMPANY.name}
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Your Dedicated Software Engineering Partner.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {COMPANY.name} partners with growing businesses to replace manual
              workarounds and disconnected spreadsheets with clean, custom-built
              software systems. Every engagement prioritizes practical business
              value, direct technical communication, and long-term maintainability.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY_ACBA.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                >
                  <h3 className="font-display text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <div className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Core Technology Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((tech) => (
                  <Badge key={tech} variant="outline" className="bg-slate-50">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
