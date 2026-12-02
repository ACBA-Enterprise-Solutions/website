import { ArrowRight } from "lucide-react";
import { FAQ_ITEMS } from "@/data/siteData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function FAQ() {
  return (
    <section
      id="faq"
      className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Clear Answers Before You Start
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Key details on project timelines, code ownership, integrations, and
              ongoing support.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-6 bg-white">
              <a href="#contact">
                Ask a Question
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </Button>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-2 shadow-xs">
              <Accordion
                type="single"
                collapsible
                defaultValue={FAQ_ITEMS[0].id}
              >
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="py-5 text-base font-medium text-slate-900">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
