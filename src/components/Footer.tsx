import { COMPANY, SERVICES } from "@/data/siteData";
import { BrandLogo } from "@/components/BrandLogo";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-[#0B1221] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" aria-label="Back to top">
              <BrandLogo inverted />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {COMPANY.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Industries", href: "#industries" },
                { label: "Portfolio", href: "#projects" },
                { label: "Delivery Process", href: "#process" },
                { label: "About", href: "#about" },
                { label: "FAQ", href: "#faq" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Solutions &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <a
            href={`mailto:${COMPANY.email}`}
            className="break-all transition-colors hover:text-white"
          >
            {COMPANY.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
