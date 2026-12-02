import { PROCESS_STEPS } from "@/data/siteData";

export function Process() {
  return (
    <section
      id="process"
      className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Our Delivery Process
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Structured Execution from Discovery to Launch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Clear milestones, regular staging previews, and dependable technical
            handover at every phase.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-px bg-slate-200 lg:block"
          />

          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-display text-sm font-bold text-white shadow-xs">
                  {step.number}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-3.5 text-xs font-medium text-blue-600">
                {step.deliverable}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
