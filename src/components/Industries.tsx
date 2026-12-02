import {
  Briefcase,
  Package,
  Receipt,
  Stethoscope,
  Truck,
  Wrench,
} from "lucide-react";
import { INDUSTRIES, type IndustryItem } from "@/data/siteData";

function IndustryIcon({ icon }: { icon: IndustryItem["icon"] }) {
  const cls = "h-5 w-5 text-blue-600";
  switch (icon) {
    case "package":
      return <Package className={cls} strokeWidth={1.75} />;
    case "truck":
      return <Truck className={cls} strokeWidth={1.75} />;
    case "stethoscope":
      return <Stethoscope className={cls} strokeWidth={1.75} />;
    case "briefcase":
      return <Briefcase className={cls} strokeWidth={1.75} />;
    case "receipt":
      return <Receipt className={cls} strokeWidth={1.75} />;
    case "wrench":
      return <Wrench className={cls} strokeWidth={1.75} />;
  }
}

export function Industries() {
  return (
    <section
      id="industries"
      className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Industries We Serve
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built for Real-World Business Workflows
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            We design systems adapted to the specific operational requirements of
            each sector we support.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                  <IndustryIcon icon={industry.icon} />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {industry.name}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {industry.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
