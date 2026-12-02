import { ArrowRight, Check, Code2, Layers, Workflow, Wrench } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteData";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const iconClass = "h-5 w-5 text-blue-600";
  switch (icon) {
    case "code":
      return <Code2 className={iconClass} strokeWidth={1.75} />;
    case "layers":
      return <Layers className={iconClass} strokeWidth={1.75} />;
    case "workflow":
      return <Workflow className={iconClass} strokeWidth={1.75} />;
    case "wrench":
      return <Wrench className={iconClass} strokeWidth={1.75} />;
  }
}

export function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Our Solutions
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Software Solutions Engineered Around Your Operations
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Practical, dependable software built to replace fragmented spreadsheets
            and streamline everyday company workflows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
                >
                  <span>Discuss this solution</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
